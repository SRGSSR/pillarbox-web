import Pillarbox from '../../src/pillarbox.js';
import DataProvider from '../dataProvider/services/DataProvider.js';
import Image from '../utils/Image.js';
import Drm from '../utils/Drm.js';
import AkamaiTokenService from '../utils/AkamaiTokenService.js';
import SRGAnalytics from '../trackers/SRGAnalytics.js';
import PillarboxMonitoring from '../trackers/PillarboxMonitoring.js';
import MediaComposition from '../dataProvider/model/MediaComposition.js';

// Translations
import '../lang/de.js';
import '../lang/en.js';
import '../lang/fr.js';
import '../lang/it.js';
import '../lang/rm.js';

/** @import Player from 'video.js/dist/types/player' */
/** @import log from 'video.js/dist/types/utils/log' */
/** @import {Chapter, MainResource, Segment, Subtitle, TimeInterval} from '../dataProvider/model/typedef' */
/** @import {ComposedSrcMediaData, MainResourceWithKeySystems} from './typedef' */

/**
 * @ignore
 * @type {typeof log}
 */
const SrgSsrMiddlewareLogger = Pillarbox.createLogger('SrgSsrMiddleware');

/**
 * @class SrgSsr
 */
class SrgSsr {
  /**
   * Adds blocked segments to the player.
   *
   * @param {Player} player
   * @param {Array<Segment>} [segments=[]]
   */
  static async addBlockedSegments(player, segments = []) {
    const trackId = 'srgssr-blocked-segments';
    const blockedSegmentsToAdd = this.getBlockedSegments(segments);

    await this.createTextTrack(player, trackId, blockedSegmentsToAdd);
  }

  /**
   * Adds remote text tracks from an array of subtitles.
   *
   * @param {Player} player
   * @param {Array<Subtitle>} [subtitles=[]]
   */
  static addRemoteTextTracks(player, subtitles = []) {
    if (!Array.isArray(subtitles)) return;

    subtitles.forEach(({
      type,
      language: label,
      locale: language,
      url: src
    }) => {
      player.addRemoteTextTrack({
        kind: type === 'SDH' ? 'captions' : 'subtitles',
        label,
        language,
        src
      });
    });
  }

  /**
   * Add a new cue to a text track with the given data.
   *
   * @param {TextTrack} textTrack
   * @param {
   *   Segment |
   *   Chapter |
   *   TimeInterval
   * } data SRG SSR's cue-like representation
   */
  static addTextTrackCue(textTrack, data) {
    const startTime = (Number.isFinite(data.markIn)
      ? data.markIn : data.fullLengthMarkIn) / 1_000;
    const endTime = (Number.isFinite(data.markOut)
      ? data.markOut : data.fullLengthMarkOut) / 1_000;
    const text = JSON.stringify(data);
    const cue = new VTTCue(startTime, endTime, text);

    if (data.urn) {
      cue.id = data.urn;
    }

    textTrack.addCue(cue);
  }

  /**
   * Add a new cues to a text track with the given array.
   *
   * @param {TextTrack} textTrack
   * @param {Array.<
   *   Segment |
   *   Chapter |
   *   TimeInterval>
   * } cues SRG SSR's cues-like representation
   */
  static addTextTrackCues(textTrack, cues = []) {
    if (!Array.isArray(cues)) return;

    cues.forEach(cue => {
      this.addTextTrackCue(textTrack, cue);
    });
  }

  /**
   * Add multiple text tracks to the player.
   *
   * @param {Player} player
   * @param {ComposedSrcMediaData} srcMediaObj
   */
  static addTextTracks(player, { mediaData }) {
    this.addRemoteTextTracks(player, mediaData.subtitles);
    this.addChapters(player, mediaData.urn, mediaData.chapters);
    this.addBlockedSegments(player, mediaData.blockedSegments);
    this.addIntervals(player, mediaData.intervals);
  }

  /**
   * Adds chapters to the player.
   *
   * @param {Player} player
   * @param {string} chapterUrn The URN of the main chapter.
   * @param {Array.<Chapter>} [chapters=[]]
   */
  static async addChapters(player, chapterUrn, chapters = []) {
    const trackId = 'srgssr-chapters';
    const chaptersToAdd = this.getChapters(chapterUrn, chapters);

    await this.createTextTrack(player, trackId, chaptersToAdd);
  }

  /**
   * Adds intervals to the player.
   *
   * @param {Player} player
   * @param {Array.<TimeInterval>} [intervals=[]]
   */
  static async addIntervals(player, intervals = []) {
    const trackId = 'srgssr-intervals';
    const instervalsToAdd = this.getIntervals(intervals);

    await this.createTextTrack(player, trackId, instervalsToAdd);
  }

  /**
   * Set a blocking reason according to the block reason returned
   * by mediaData.
   *
   * @param {Player} player
   * @param {ComposedSrcMediaData} srcMediaObj
   *
   * @returns {undefined|Boolean}
   */
  static blockingReason(player, srcMediaObj) {
    if (!srcMediaObj.mediaData.blockReason) return;

    const message = player.localize(srcMediaObj.mediaData.blockReason);

    this.error(player, {
      code: MediaError.MEDIA_ERR_ABORTED,
      message,
      metadata: {
        errorType: srcMediaObj.mediaData.blockReason,
        src: srcMediaObj
      },
    });

    return true;
  }

  /**
   * Add the Akamai token to all resources
   * if at least one of them has tokenType
   * set to Akamai.
   *
   * @param {Array.<MainResourceWithKeySystems>} resources
   *
   * @returns {Promise<Array.<MainResourceWithKeySystems>>}
   */
  static async composeAkamaiResources(resources = []) {
    if (!AkamaiTokenService.hasToken(resources)) {
      return Promise.resolve(resources);
    }

    // TODO allow to modify the Akamai URL
    return AkamaiTokenService.tokenizeSources(resources);
  }

  /**
   * Add the keySystems property to all resources
   * if at least one of them has DRM.
   *
   * @param {Array.<MainResource>} resources
   * @param {Player} player the player instance
   *
   * @returns {Array.<MainResourceWithKeySystems>}
   */
  static composeKeySystemsResources(resources = [], player) {
    if (!Drm.hasDrm(resources)) return resources;

    const isLegacyFairplay = Boolean(
      player &&
      player.eme &&
      player.eme.legacyFairplayIsUsed
    );

    const resourcesWithKeySystems = resources.map((resource) => ({
      ...resource,
      ...Drm.buildKeySystems(resource.drmList, isLegacyFairplay),
    }));

    return resourcesWithKeySystems;
  }

  /**
   * Get the main resources from a mediaComposition.
   * May add an Akamai token or key systems if required by the resource.
   *
   * @param {MediaComposition} mediaComposition
   * @param {Player} player the player instance
   *
   * @returns {Promise<Array.<MainResourceWithKeySystems>>}
   */
  static composeMainResources(mediaComposition, player) {
    return this.composeAkamaiResources(
      this.composeKeySystemsResources(
        mediaComposition.getMainResources(),
        player
      )
    );
  }

  /**
   * Compose source options with media data.
   * MediaData properties from source options overwrite mediaData from IL.
   *
   * @param {any} srcObj
   * @param {any} srcObj.mediaData overrides or adds metadata to the composed mediaData.
   * @param {boolean} srcObj.disableTrackers
   * @param {MainResourceWithKeySystems} resource
   *
   * @returns {ComposedSrcMediaData}
   */
  static composeSrcMediaData(
    { mediaData: srcMediaData, disableTrackers },
    resource
  ) {
    const {
      url,
      mimeType,
      keySystems,
      ...mediaData
    } = Pillarbox.obj.merge(resource, srcMediaData);

    return {
      src: url,
      type: mimeType,
      keySystems,
      disableTrackers,
      mediaData,
    };
  }

  /**
   * Create a new metadata text track and add it to the player.
   *
   * If a text track with the same trackId exists, it is deleted beforehand.
   *
   * @param {Player} player
   * @param {String} trackId Text track unique ID
   * @param {Array.<
   *   Segment |
   *   Chapter |
   *   TimeInterval>
   * } cues SRG SSR's cues-like representation
   *
   * @returns {Promise<TextTrack>}
   */
  static async createTextTrack(player, trackId, cues = []) {
    const removeTrack = player.remoteTextTracks().getTrackById(trackId);

    if (removeTrack) {
      player.removeRemoteTextTrack(removeTrack);
    }

    const textTrack = player.addRemoteTextTrack({
      id: trackId,
      kind: 'metadata',
      label: trackId,
    });

    // See https://github.com/videojs/video.js/issues/8519
    await new Promise(resolve => setTimeout(resolve, 100));

    // Safari
    textTrack.track.mode = 'hidden';

    // See https://github.com/videojs/video.js/issues/8519
    await new Promise(resolve => setTimeout(resolve, 100));

    this.addTextTrackCues(textTrack.track, cues);

    return textTrack.track;
  }

  /**
   * Proxy SRG SSR chapters and intervals cuechange events at player level.
   *
   * @param {Player} player
   */
  static cuechangeEventProxy(player) {
    const trackEventMap = {
      'srgssr-chapters': 'srgssr/chapter',
      'srgssr-intervals': 'srgssr/interval',
    };

    player.textTracks().on('addtrack', /** @param {{ track: TextTrack }} */({ track }) => {
      const type = trackEventMap[track.id];

      if (!type) return;

      track.addEventListener('cuechange', () => {
        const [cue] = Array.from(track.activeCues || []);

        try {
          const data = SrgSsr.parseCueData(cue);

          player.trigger({
            type,
            data
          });
        } catch (error) {
          SrgSsrMiddlewareLogger.error(error);
        }
      });
    });
  }

  /**
   * SRG SSR data provider singleton.
   *
   * @param {Player} player
   *
   * @returns {DataProvider}
   */
  static dataProvider(player, drmCapability) {
    if (!player.options().srgOptions.dataProvider) {
      const {
        dataProviderHeaders,
        dataProviderHost,
        dataProviderUrlHandler
      } = player.options().srgOptions;
      const dataProvider = new DataProvider(dataProviderHost);
      const requestHandler = dataProvider
        .handleRequest(
          dataProviderUrlHandler,
          dataProviderHeaders,
          drmCapability
        );

      player.options({
        srgOptions: {
          dataProvider: requestHandler,
        },
      });
    }

    return player.options().srgOptions.dataProvider;
  }

  /**
   * Set an error if something goes wrong with the data provider.
   *
   * @param {Player} player
   * @param {Object} error
   *
   * @returns {undefined|true}
   */
  static dataProviderError(player, error) {
    if (!error) return;

    const statusText = error.statusText ? error.statusText : error.message;

    this.error(player, {
      code: 0,
      message: player.localize('UNKNOWN'),
      metadata: {
        errorType: 'UNKNOWN',
        urn: player.src(),
        status: error.status,
        statusText,
        url: error.url,
      },
    });

    return true;
  }

  /**
   * Checks the player's DRM support and returns the supported vendors
   * with their security levels.
   *
   * @param {Object} player the player instance
   *
   * @returns {Promise<Object<string, string>|undefined>} DRM capability with format { drmPlayerCapabilities: "{vendor};{level},..." }, or undefined
   */
  static async drmCapability(player) {
    if (!player.drmSupport) return undefined;

    const capabilities = Object
      .entries(await player.drmSupport.check())
      .filter(([key, value]) => Drm.vendors[key.toUpperCase()] && value)
      .map(([key, value]) => `${Drm.vendors[key.toUpperCase()]};${value.level}`)
      .join(',');

    return capabilities ? { drmPlayerCapabilities: capabilities } : undefined;
  }

  /**
   * Set player error.
   *
   * @param {Player} player
   * @param {Object} error
   */
  static error(player, { code, message, metadata }) {
    player.error(null);

    player.error({
      code,
      message,
      metadata,
    });
  }

  /**
   * Get the current blocked segment from the player.
   *
   * @param {Player} player
   *
   * @returns {VTTCue|undefined} The blocked segment cue object, or undefined
   */
  static getBlockedSegment(player) {
    const trackId = 'srgssr-blocked-segments';
    const blockedSegmentsTrack = player.textTracks().getTrackById(trackId);

    if (!blockedSegmentsTrack) return;

    /** @type {VTTCue} */
    const [blockedCue] = Array.from(blockedSegmentsTrack.activeCues || []);

    return blockedCue;
  }

  /**
   * Get the VTT cue of a blocked segment.
   *
   * @param {Player} player
   * @param {Number} currentTime
   *
   * @returns {VTTCue|undefined} The VTT cue of a blocked segment, or undefined
   */
  static getBlockedSegmentByTime(player, currentTime) {
    const blockedSegment = this.getBlockedSegment(player);

    if (!blockedSegment) return;

    const isBlocked = currentTime >= blockedSegment.startTime &&
      currentTime < blockedSegment.endTime;

    return isBlocked ? blockedSegment : undefined;
  }

  /**
   * Get blocked segments.
   *
   * @param {Player} player
   * @param {Array<Segment>} [segments=[]]
   *
   * @returns {Array<Segment>}
   */
  static getBlockedSegments(segments = []) {
    if (!Array.isArray(segments) || !segments.length) return [];

    return segments.filter(segment => segment.blockReason);
  }

  /**
   * Get chapters related to the main chapter.
   *
   * @param {string} chapterUrn The URN of the main chapter.
   * @param {Array.<Chapter>} [chapters=[]]
   *
   * @returns {Array.<Chapter>}
   */
  static getChapters(chapterUrn, chapters = []) {
    if (!Array.isArray(chapters) || !chapters.length) return [];

    return chapters.filter(chapter => chapterUrn === chapter.fullLengthUrn);
  }

  /**
   * Get intervals.
   *
   * @param {Array<TimeInterval>} [segments=[]]
   *
   * @returns {Array<TimeInterval>}
   */
  static getIntervals(intervals = []) {
    if (!Array.isArray(intervals) || !intervals.length) return [];

    return intervals;
  }

  /**
   * Get mediaComposition from an URN.
   *
   * @param {String} urn
   * @param {Function} requestHandler
   *
   * @returns {Promise<MediaComposition>}
   */
  static async getMediaComposition(
    urn,
    handleRequest = new DataProvider().handleRequest()
  ) {
    const data = await handleRequest(urn);

    return Object.assign(new MediaComposition(), data);
  }

  /**
   * Get the mediaData from a mediaComposition.
   *
   * @param {MediaComposition} mediaComposition
   * @param {Player} player the player instance
   *
   * @returns {Promise<MainResourceWithKeySystems|MainResource|undefined>}
   */
  static async getMediaData(mediaComposition, player) {
    if (!mediaComposition) return undefined;

    const [mediaData] =
      (await this.composeMainResources(mediaComposition, player)) || [];

    if (!mediaData) {
      return {
        blockReason: mediaComposition.getMainChapter().blockReason,
        imageUrl: mediaComposition.getMainChapterImageUrl(),
      };
    }

    return mediaData;
  }

  /**
   * Get the source media object.
   *
   * @param {Player} player
   * @param {any} srcObj
   *
   * @returns {Promise<ComposedSrcMediaData>} - The composed source media data.
   */
  static async getSrcMediaObj(player, srcObj) {
    if (this.pillarboxMonitoring(player)) {
      this.pillarboxMonitoring(player).sessionStart();
    }

    const { src: urn, ...srcOptions } = srcObj;
    const drmCapability = await this.drmCapability(player);
    const mediaComposition = await this.getMediaComposition(
      urn,
      await this.dataProvider(player, drmCapability)
    );
    const mediaData = await this.getMediaData(mediaComposition, player);

    return this.composeSrcMediaData(srcOptions, mediaData);
  }

  /**
   * Handles the middleware's currentTime function.
   * - If the current time is between the start and end of a blocked segment,
   *   the blocked portion will be skipped.
   *
   * _Note_: This function should disappear as soon as this behavior is
   *         supported on the packaging side.
   *
   * @param {Player} player
   * @param {number} currentTime
   *
   * @returns {number}
   */
  static handleCurrentTime(player, currentTime) {
    const blockedSegment = SrgSsr
      .getBlockedSegmentByTime(player, currentTime);

    if (!blockedSegment || !Number.isFinite(blockedSegment.endTime)) {
      return currentTime;
    }

    // as a workaround, add 0.1 seconds to avoid getting stuck on endTime on
    // some safaris.
    const endTimeWithTolerance = blockedSegment.endTime + 0.1;

    try {
      const data = {
        ...SrgSsr.parseCueData(blockedSegment),
        endTime: endTimeWithTolerance
      };

      // proxy for handling cuechange events at the player level
      player.trigger({ type: 'srgssr/blocked-segment', data });
    } catch (error) {
      SrgSsrMiddlewareLogger.error(error);
    }

    player.currentTime(endTimeWithTolerance);

    return endTimeWithTolerance;
  }

  /**
   * Handles the middleware's setCurrentTime function.
   * - Modify the current time if the value is between the start and end of a
   *   blocked segment.
   *
   * _Note_: This function should disappear as soon as this behavior is
   *         supported on the packaging side.
   *
   * @param {Player} player
   * @param {number} currentTime
   *
   * @returns {number}
   */
  static handleSetCurrentTime(player, currentTime) {
    const { endTime: blockedSegmentEndTime } = SrgSsr
      .getBlockedSegmentByTime(player, currentTime) || {};

    return Number
      .isFinite(blockedSegmentEndTime) ? blockedSegmentEndTime : currentTime;
  }

  /**
   * Handles the middleware's setSource function.
   *
   * This function allows to:
   * - resolve a URN into media that can be played by the player
   * - initialize media playback tracking
   * - update the title bar
   * - handle blocking reasons
   * - add remote subtitles
   *
   * @param {Player} player
   * @param {any} srcObj
   * @param {function} next
   *
   * @returns {Promise<any>}
   */
  static async handleSetSource(player, srcObj, next) {
    try {
      const srcMediaObj = await this.getSrcMediaObj(player, srcObj);

      if (player.isDisposed()) return;

      this.srgAnalytics(player);
      this.updateTitleBar(player, srcMediaObj);
      this.updatePoster(player, srcMediaObj);

      if (this.blockingReason(player, srcMediaObj)) return;

      this.addTextTracks(player, srcMediaObj);

      return next(null, srcMediaObj);
    } catch (error) {
      return this.handleSetSourceError(player, error, next);
    }
  }

  /**
   * Handles an error thrown while the middleware's setSource function was
   * resolving a source.
   *
   * Nothing can nor should be done with a player that was disposed in the
   * meantime, not even reporting the error: its reference to the player is
   * released by `Component#dispose`.
   *
   * @param {Player} player
   * @param {Object} error
   * @param {function} next
   *
   * @returns {any}
   */
  static handleSetSourceError(player, error, next) {
    if (player.isDisposed() || this.dataProviderError(player, error)) return;

    return next(error);
  }

  /**
   * Parses a text track cue into a normalized data object.
   *
   * @param {VTTCue} [cue]
   *
   * @returns {Object|undefined}
   */
  static parseCueData(cue) {
    if (!cue) return undefined;

    return {
      startTime: cue.startTime,
      endTime: cue.endTime,
      ...JSON.parse(cue.text || null)
    };
  }

  /**
   * SRG SSR analytics singleton.
   *
   * @param {Player} player
   */
  static srgAnalytics(player) {
    if (player.options().trackers.srgAnalytics === false) return;

    if (!player.options().trackers.srgAnalytics) {
      const srgAnalytics = new SRGAnalytics(player, {
        debug: player.debug(),
        environment: player.options().srgOptions.analyticsEnvironment,
        playerVersion: Pillarbox.VERSION.pillarbox,
        tagCommanderScriptURL:
          player.options().srgOptions.tagCommanderScriptURL,
      });

      player.options({
        trackers: {
          srgAnalytics,
        },
      });
    }
  }

  /**
   * PillarboxMonitoring monitoring singleton.
   *
   * @param {Player} player
   *
   * @returns {PillarboxMonitoring} instance of PillarboxMonitoring
   */
  static pillarboxMonitoring(player) {
    if (player.options().trackers.pillarboxMonitoring === false) return;

    if (!player.options().trackers.pillarboxMonitoring) {
      const pillarboxMonitoring = new PillarboxMonitoring(player, {
        debug: player.debug(),
        playerVersion: Pillarbox.VERSION.pillarbox,
        playerName: 'Pillarbox',
      });

      player.options({
        trackers: {
          pillarboxMonitoring,
        },
      });
    }

    return player.options().trackers.pillarboxMonitoring;
  }

  /**
   * Update player's poster.
   *
   * @param {Player} player
   * @param {ComposedSrcMediaData} srcMediaObj
   * @param {Image} imageService
   */
  static updatePoster(player, srcMediaObj, imageService = Image) {
    player.poster(
      imageService.scale({
        url: srcMediaObj.mediaData.imageUrl,
      })
    );
  }

  /**
   * Update player titleBar with title and description.
   *
   * @param {Player} player
   * @param {ComposedSrcMediaData} srcMediaObj
   */
  static updateTitleBar(player, srcMediaObj) {
    if (!player.titleBar) return;

    player.titleBar.update({
      title: srcMediaObj.mediaData.vendor,
      description: srcMediaObj.mediaData.title,
    });
  }

  /**
   * Middleware to resolve SRG SSR URNs into playable media.
   *
   * @param {Player} player
   *
   * @returns {Object}
   */
  static middleware(player) {
    this.pillarboxMonitoring(player);
    this.cuechangeEventProxy(player);

    return {
      currentTime: (currentTime) =>
        this.handleCurrentTime(player, currentTime),
      setCurrentTime: (currentTime) =>
        this.handleSetCurrentTime(player, currentTime),
      setSource: async (srcObj, next) =>
        this.handleSetSource(player, srcObj, next),
    };
  }
}

Pillarbox.use('srgssr/urn', (player) => SrgSsr.middleware(player));

// Add Middleware specific options
Pillarbox.options.srgOptions = {
  dataProvider: undefined,
  dataProviderHost: undefined,
  dataProviderUrlHandler: undefined,
  analyticsEnvironment: undefined,
  tagCommanderScriptURL: undefined,
};

export default SrgSsr;
