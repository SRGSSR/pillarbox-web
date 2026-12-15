import SrgSsr from '../../src/middleware/srgssr.js';
import DataProvider from '../../src/dataProvider/services/DataProvider.js';
import Image from '../../src/utils/Image.js';
import MediaComposition from '../../src/dataProvider/model/MediaComposition.js';
import urnCredits from '../__mocks__/urn:rts:video:10313496-credits.json';
import urnGeoblockAndUndefinedResourceList from '../__mocks__/urn:geoblock:and:undefined:resourcelist.json';
import srcMediaObj from '../__mocks__/srcMediaObj.json';
import mainResource from '../__mocks__/mainResource.json';
import Pillarbox from '../../src/pillarbox.js';
import AkamaiTokenService from '../../src/utils/AkamaiTokenService.js';
import Drm from '../../src/utils/Drm.js';
import pillarbox from '../../src/pillarbox.js';

jest.mock('../../src/dataProvider/services/DataProvider.js');
jest.mock('../../src/utils/Image.js');
jest.mock('../../src/pillarbox.js', () => {
  const mockedModule = jest.createMockFromModule('../../src/pillarbox.js');

  mockedModule.default.createLogger.mockReturnValue({
    error: jest.fn(),
  });

  return mockedModule;
});

window.MediaError = jest.fn().mockRejectedValue({ MEDIA_ERR_ABORTED: 1 });

describe('SrgSsr', () => {
  let player;

  beforeAll(() => {
    Pillarbox.obj.merge.mockImplementation((...params) => {
      // does not handle video.js deep merge
      return Object.assign(...params);
    });

    DataProvider.mockImplementation(() => {
      return {
        handleRequest: (fn) => {
          return (urn) => {
            if (fn) fn(urn);
            if (!urn) throw new Error('Error');

            return Promise.resolve(Object.assign(new MediaComposition(), urnCredits));
          };
        },
      };
    });
    AkamaiTokenService.tokenize = jest.fn((source) => Promise.resolve(source));

    Image.scale = jest.fn(({ url }) => `https://mock-scale.ch/${url}`);

    player = {
      addRemoteTextTrack: jest.fn().mockImplementation((options, _) => {
        const { kind, label, id, src, srcLang = '' } = options;
        const cues = [];

        return {
          kind,
          label,
          src,
          srcLang,
          track: {
            kind,
            label,
            id,
            mode: 'disabled',
            cues,
            addCue: jest.fn((cue) => {
              cues.push(cue);
            })
          }
        };
      }),
      currentTime: jest.fn(),
      debug: jest.fn(),
      drmSupport: {
        check: jest.fn().mockResolvedValue({}),
      },
      eme: {
        legacyFairplayIsUsed: false
      },
      error: jest.fn(),
      isDisposed: jest.fn().mockReturnValue(false),
      localize: jest.fn(),
      on: jest.fn(),
      one: jest.fn(),
      options: jest.fn().mockReturnValue({ srgOptions: {}, trackers: {}}),
      poster: (url) => url,
      remoteTextTracks: jest.fn().mockReturnValue({ getTrackById: jest.fn() }),
      removeRemoteTextTrack: jest.fn(),
      src: jest.fn(),
      tech: jest.fn(),
      textTracks: jest.fn().mockReturnValue({ getTrackById: jest.fn(), removeTrack: jest.fn(), addTrack: jest.fn(), on: jest.fn() }),
      titleBar: {
        update: ({ title, description }) => ({ title, description }),
      },
      trigger: jest.fn(),
    };
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  /**
   *****************************************************************************
   * addBlockedSegments ********************************************************
   *****************************************************************************
   */
  describe('addBlockedSegments', () => {
    it('should create track when blocked segments is missing or empty', async () => {
      const spyOnAddRemoteTextTrack = jest.spyOn(player, 'addRemoteTextTrack');
      const trackType = 'srgssr-blocked-segments';

      await SrgSsr.addBlockedSegments(player, []);

      expect(spyOnAddRemoteTextTrack).toHaveBeenCalledWith(
        expect.objectContaining({
          id: trackType,
          kind: 'metadata',
          label: trackType,
        })
      );
    });

    it('should not call addTextTrackCue if the segments parameter is not an array or if the array is empty', async () => {
      jest.useFakeTimers();
      const spyOnAddTextTrackCue = jest.spyOn(SrgSsr, 'addTextTrackCue');

      SrgSsr.addBlockedSegments(player, true);
      SrgSsr.addBlockedSegments(player, null);
      SrgSsr.addBlockedSegments(player, '');
      SrgSsr.addBlockedSegments(player, undefined);

      await jest.runAllTimersAsync();

      expect(await spyOnAddTextTrackCue).not.toHaveBeenCalled();
    });

    it('should remove blocked segments track if any', async () => {
      const spyOnRemoveRemoteTextTrack = jest.spyOn(player, 'removeRemoteTextTrack');

      player.remoteTextTracks().getTrackById.mockReturnValueOnce({});
      SrgSsr.addBlockedSegments(player);

      expect(spyOnRemoveRemoteTextTrack).toHaveBeenCalled();
    });

    it('Should not add blocked segments if none exist', async () => {
      jest.useFakeTimers();
      const spyOnAddRemoteTextTrack = jest.spyOn(player, 'addRemoteTextTrack');

      SrgSsr.addBlockedSegments(player, [{}, {}]);

      await jest.runAllTimersAsync();

      expect(await spyOnAddRemoteTextTrack.mock.results[0].value.track.addCue).not.toHaveBeenCalled();
    });

    it('Should add 2 blocked segments', async () => {
      jest.useFakeTimers();
      const spyOnAddRemoteTextTrack = jest.spyOn(player, 'addRemoteTextTrack');

      SrgSsr.addBlockedSegments(player, [{
        blockReason: 'GEOBLOCK',
        markIn: 10_0000,
        markOut: 25_0000
      }, {
        markIn: 25_0000,
        markOut: 50_0000
      }, {

        blockReason: 'ENDDATE',
        markIn: 50_0000,
        markOut: 60_0000
      }, {
        markIn: 60_0000,
        markOut: 70_0000
      }]);

      await jest.runAllTimersAsync();

      expect(await spyOnAddRemoteTextTrack.mock.results[0].value.track.addCue).toHaveBeenCalledTimes(2);
    });
  });

  /**
   *****************************************************************************
   * addChapters ***************************************************************
   *****************************************************************************
   */
  describe('addChapters', () => {
    it('should create track when chapters is missing or empty', async () => {
      const spyOnAddRemoteTextTrack = jest.spyOn(player, 'addRemoteTextTrack');
      const chapterUrn = 'urn:full:length';
      const trackType = 'srgssr-chapters';

      await SrgSsr.addChapters(player, chapterUrn, []);

      expect(spyOnAddRemoteTextTrack).toHaveBeenCalledWith(
        expect.objectContaining({
          id: trackType,
          kind: 'metadata',
          label: trackType,
        })
      );
    });

    it('should not call addTextTrackCue if the chapters parameter is not an array or if the array is empty', async () => {
      jest.useFakeTimers();
      const spyOnAddTextTrackCue = jest.spyOn(SrgSsr, 'addTextTrackCue');

      SrgSsr.addChapters(player, true);
      SrgSsr.addChapters(player, null);
      SrgSsr.addChapters(player, '');
      SrgSsr.addChapters(player, undefined);

      await jest.runAllTimersAsync();

      expect(await spyOnAddTextTrackCue).not.toHaveBeenCalled();
    });

    it('should remove chapters track if any', async () => {
      const spyOnRemoveRemoteTextTrack = jest.spyOn(player, 'removeRemoteTextTrack');

      player.remoteTextTracks().getTrackById.mockReturnValueOnce({});
      SrgSsr.addChapters(player);

      expect(spyOnRemoveRemoteTextTrack).toHaveBeenCalled();
    });

    it('should not add the chapter if the only available chapter is the main chapter', async () => {
      jest.useFakeTimers();
      const spyOnAddRemoteTextTrack = jest.spyOn(player, 'addRemoteTextTrack');

      const chapterUrn = 'urn:full:length';

      SrgSsr.addChapters(player, chapterUrn, [{
        fullLengthMarkIn: 0,
        fullLengthMarkOut: 10000
      }]);

      await jest.runAllTimersAsync();

      expect(await spyOnAddRemoteTextTrack.mock.results[0].value.track.addCue).not.toHaveBeenCalled();
    });

    it('should add all chapters that are not the main chapter', async () => {
      jest.useFakeTimers();

      const spyOnAddRemoteTextTrack = jest.spyOn(player, 'addRemoteTextTrack');
      const chapterUrn = 'urn:full:length';

      SrgSsr.addChapters(player, chapterUrn, [{
        fullLengthMarkIn: 0,
        fullLengthMarkOut: 10000
      }, {
        fullLengthUrn: chapterUrn,
        fullLengthMarkIn: 2500,
        fullLengthMarkOut: 5000
      }, {
        fullLengthUrn: chapterUrn,
        fullLengthMarkIn: 6000,
        fullLengthMarkOut: 9500
      }]);

      await jest.runAllTimersAsync();

      const spyOnTrack = await spyOnAddRemoteTextTrack.mock.results[0].value.track;

      expect(spyOnTrack.addCue).toHaveBeenCalledTimes(2);
      expect(spyOnTrack.cues).toHaveLength(2);
      expect(spyOnTrack.cues[0].startTime).toBe(2.5);
      expect(spyOnTrack.cues[0].endTime).toBe(5);
      expect(spyOnTrack.cues[1].startTime).toBe(6);
      expect(spyOnTrack.cues[1].endTime).toBe(9.5);
    });
  });

  /**
   *****************************************************************************
   * addIntervals **************************************************************
   *****************************************************************************
   */
  describe('addIntervals', () => {
    it('should create track when intervals is missing or empty', async () => {
      jest.useFakeTimers();

      const spyOnAddRemoteTextTrack = jest.spyOn(player, 'addRemoteTextTrack');
      const trackType = 'srgssr-intervals';

      SrgSsr.addIntervals(player, []);

      await jest.runAllTimersAsync();

      expect(await spyOnAddRemoteTextTrack).toHaveBeenCalledWith(
        expect.objectContaining({
          id: trackType,
          kind: 'metadata',
          label: trackType,
        })
      );
    });

    it('should not call addTextTrackCue if the intervals parameter is not an array or if the array is empty', async () => {
      jest.useFakeTimers();

      const spyOnAddTextTrackCue = jest.spyOn(SrgSsr, 'addTextTrackCue');

      SrgSsr.addIntervals(player, true);
      SrgSsr.addIntervals(player, null);
      SrgSsr.addIntervals(player, '');
      SrgSsr.addIntervals(player, undefined);

      await jest.runAllTimersAsync();

      expect(await spyOnAddTextTrackCue).not.toHaveBeenCalled();
    });

    it('should remove intervals track if any', async () => {
      const spyOnRemoveRemoteTextTrack = jest.spyOn(player, 'removeRemoteTextTrack');

      player.remoteTextTracks().getTrackById.mockReturnValueOnce({});
      SrgSsr.addIntervals(player);

      expect(spyOnRemoveRemoteTextTrack).toHaveBeenCalled();
    });

    it('should add intervals to the player', async () => {
      jest.useFakeTimers();

      const spyOnAddRemoteTextTrack = jest.spyOn(player, 'addRemoteTextTrack');

      SrgSsr.addIntervals(player, [{
        markIn: 1_000,
        markOut: 2_000,
        type: 'OPENING_CREDITS'
      }, {
        markIn: 10_000,
        markOut: 15_000,
        type: 'CLOSING_CREDITS'
      }]);

      await jest.runAllTimersAsync();

      const spyOnTrack = await spyOnAddRemoteTextTrack.mock.results[0].value.track;

      expect(spyOnTrack.addCue).toHaveBeenCalledTimes(2);
      expect(spyOnTrack.cues).toHaveLength(2);
      expect(JSON.parse(spyOnTrack.cues[0].text).type).toBe('OPENING_CREDITS');
      expect(JSON.parse(spyOnTrack.cues[1].text).type).toBe('CLOSING_CREDITS');
    });
  });

  /**
   *****************************************************************************
   * addRemoteTextTracks *******************************************************
   *****************************************************************************
   */
  describe('addRemoteTextTracks', () => {
    it('should not call addRemoteTextTracks if subtitles variable is not an array or if the array is empty', async () => {
      const spyOnAddRemoteTextTracks = jest.spyOn(player, 'addRemoteTextTrack');

      SrgSsr.addRemoteTextTracks(player, true);
      SrgSsr.addRemoteTextTracks(player, null);
      SrgSsr.addRemoteTextTracks(player, '');
      SrgSsr.addRemoteTextTracks(player, undefined);

      expect(spyOnAddRemoteTextTracks).not.toHaveBeenCalled();
    });

    it('should add a captions-type text track', async () => {
      const spyOnAddRemoteTextTracks = jest.spyOn(player, 'addRemoteTextTrack');

      SrgSsr.addRemoteTextTracks(player, [{
        type: 'SDH',
        language: 'English',
        locale: 'EN',
        url: 'https://url.com/en.vtt'
      }]);

      expect(spyOnAddRemoteTextTracks).toHaveBeenCalledWith({
        kind: 'captions',
        label: 'English',
        language: 'EN',
        src: 'https://url.com/en.vtt'
      });
    });

    it('should add a subtitles text track if the type is different from SDH', async () => {
      const spyOnAddRemoteTextTracks = jest.spyOn(player, 'addRemoteTextTrack');

      SrgSsr.addRemoteTextTracks(player, [{
        type: 'something-else',
        language: 'English',
        locale: 'EN',
        url: 'https://url.com/en.vtt'
      }]);

      expect(spyOnAddRemoteTextTracks).toHaveBeenCalledWith({
        kind: 'subtitles',
        label: 'English',
        language: 'EN',
        src: 'https://url.com/en.vtt'
      });
    });
  });

  /**
   *****************************************************************************
   * addTextTrackCue ***********************************************************
   *****************************************************************************
   */

  describe('addTextTrackCue', () => {
    it('should have and empty an ID if there is not URN', () => {
      const data = {
        markIn: 0,
        markOut: 0,
      };
      const result = [];


      Pillarbox.TextTrack
        .prototype
        .addCue
        .mockImplementation((cue) => result.push(cue));

      const textTrack = new Pillarbox.TextTrack();

      SrgSsr.addTextTrackCue(textTrack, data);

      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty('id');
      expect(result[0].id).toBe('');
    });

    it('should contain an ID if there is an URN', () => {
      const data = {
        urn: 'urn:1',
        markIn: 0,
        markOut: 0,
      };
      const result = [];


      Pillarbox.TextTrack
        .prototype
        .addCue
        .mockImplementation((cue) => result.push(cue));

      const textTrack = new Pillarbox.TextTrack();

      SrgSsr.addTextTrackCue(textTrack, data);

      expect(result).toHaveLength(1);
      expect(result[0]).toHaveProperty('id');
      expect(result[0].id).toBe(data.urn);
    });
  });

  /**
   *****************************************************************************
   * addTextTrackCues **********************************************************
   *****************************************************************************
   */

  describe('addTextTrackCues', () => {
    it('should not call try to add a cue if the cue parameter is not an array', async () => {
      const result = [];

      Pillarbox.TextTrack
        .prototype
        .addCue
        .mockImplementation((cue) => result.push(cue));

      const textTrack = new pillarbox.TextTrack();
      const spyOnAddTextTrackCue = jest.spyOn(SrgSsr, 'addTextTrackCue');

      SrgSsr.addTextTrackCues(textTrack, null);
      SrgSsr.addTextTrackCues(textTrack, undefined);
      SrgSsr.addTextTrackCues(textTrack, 1);
      SrgSsr.addTextTrackCues(textTrack, true);
      SrgSsr.addTextTrackCues(textTrack, 'not-an-array');

      expect(spyOnAddTextTrackCue).not.toHaveBeenCalled();
      expect(result).toHaveLength(0);
      spyOnAddTextTrackCue.mockRestore();
      Pillarbox.TextTrack.prototype.addCue.mockRestore();
    });

    it('should add cues to the text track', async () => {
      const result = [];

      Pillarbox.TextTrack
        .prototype
        .addCue
        .mockImplementation((cue) => result.push(cue));
      const textTrack = new pillarbox.TextTrack();
      const spyOnAddTextTrackCue = jest.spyOn(SrgSsr, 'addTextTrackCue');
      const cues = [
        {
          markIn: 0,
          markOut: 2,
          text: 'cue 1'
        },
        {
          markIn: 4,
          markOut: 6,
          text: 'cue 2'
        }
      ];

      SrgSsr.addTextTrackCues(textTrack, cues);

      expect(spyOnAddTextTrackCue).toHaveBeenCalled();
      expect(result).toHaveLength(2);
      spyOnAddTextTrackCue.mockRestore();
      Pillarbox.TextTrack.prototype.addCue.mockRestore();
    });
  });

  /**
   *****************************************************************************
   * blockingReason ************************************************************
   *****************************************************************************
   */
  describe('blockingReason', () => {
    it('should return undefined if the block reason is undefined', async () => {
      const spyOnLocalize = jest.spyOn(player, 'localize');

      expect(SrgSsr.blockingReason(player, { mediaData: {}})).toBeUndefined();
      expect(spyOnLocalize).not.toHaveBeenCalled();
    });

    it('should return true and generate an error', async () => {
      const spyOnLocalize = jest.spyOn(player, 'localize');
      const spyOnPlayerError = jest.spyOn(player, 'error');
      const spyOnError = jest.spyOn(SrgSsr, 'error');

      expect(SrgSsr.blockingReason(player, { mediaData: { blockReason: 'STARTDATE' }})).toBe(true);
      expect(spyOnLocalize).toHaveBeenCalled();
      expect(spyOnError).toHaveBeenCalledWith(player, expect.any(Object));
      expect(spyOnPlayerError.mock.calls[1]).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ metadata: { errorType: 'STARTDATE', src: expect.any(Object) }})
        ])
      );
    });
  });

  /**
   *****************************************************************************
   * composeAkamaiResources ****************************************************
   *****************************************************************************
   */
  describe('composeAkamaiResources', () => {
    it('should return an empty array if the resources are not defined or if the array is empty', async () => {
      expect(await SrgSsr.composeAkamaiResources()).toHaveLength(0);
      expect(await SrgSsr.composeAkamaiResources([])).toHaveLength(0);
    });

    it('should not tokenize a resource', () => {
      const spyOnTokenizeSources = jest.spyOn(AkamaiTokenService, 'tokenizeSources');
      const resources = [
        {
          streaming: 'HLS',
          tokenType: 'NONE',
        }
      ];

      SrgSsr.composeAkamaiResources(resources);

      expect(spyOnTokenizeSources).not.toHaveBeenCalled();
    });

    it('should return an array of resources', async () => {
      const resources = [
        {
          streaming: 'HLS',
          tokenType: 'AKAMAI',
        }
      ];

      expect(await SrgSsr.composeAkamaiResources(resources)).toHaveLength(1);
    });
  });

  /**
   *****************************************************************************
   * composeKeySystemsResources ************************************************
   *****************************************************************************
   */
  describe('composeKeySystemsResources', () => {
    it('should return an empty array if the resources are not defined or if the array is empty', () => {
      expect(SrgSsr.composeKeySystemsResources()).toHaveLength(0);
      expect(SrgSsr.composeKeySystemsResources([])).toHaveLength(0);
    });

    it('should not add the keySystems property if no resource has DRM', () => {
      const resources = [
        {
          src: 'https://fake-url.com/resource.m3u8',
          type: 'application/x-mpegURL',
        }, {
          src: 'https://fake-url.com/resource.mpd',
          type: 'application/dash+xml',
        }
      ];
      const resourcesNoKeySystems =
        SrgSsr.composeKeySystemsResources(resources);

      expect(resourcesNoKeySystems).toEqual(resources);
    });

    it('should add the keySystems property if at least one resource has DRM', () => {
      const resources = [
        {
          streaming: 'DASH',
          drmList: [{ type: 'WIDEVINE', licenseUrl: 'https://license.url' }],
        },
        {
          streaming: 'DASH',
        },
        {
          streaming: 'HLS',
          drmList: [
            {
              type: 'FAIRPLAY',
              licenseUrl: 'https://license.url',
              certificateUrl: 'https://certificate.url',
            }
          ],
        },
        {
          streaming: 'HLS',
        }
      ];

      const expectedResources = [
        {
          streaming: 'DASH',
          drmList: [{ type: 'WIDEVINE', licenseUrl: 'https://license.url' }],
          keySystems: { 'com.widevine.alpha': 'https://license.url' },
        },
        {
          streaming: 'DASH',
          keySystems: {},
        },
        {
          streaming: 'HLS',
          drmList: [
            {
              type: 'FAIRPLAY',
              licenseUrl: 'https://license.url',
              certificateUrl: 'https://certificate.url',
            }
          ],
          keySystems: {
            'com.apple.fps.1_0': {
              certificateUri: 'https://certificate.url',
              getContentId: expect.any(Function),
              getLicense: expect.any(Function),
            },
          },
        },
        {
          streaming: 'HLS',
          keySystems: {},
        }
      ];

      const resourcesWithKeySystems =
        SrgSsr.composeKeySystemsResources(resources);

      expect(resourcesWithKeySystems).toMatchObject(expectedResources);
    });

    it('should handle legacy FairPlay when player.eme.legacyFairplayIsUsed is true', () => {
      const spyOnBuildKeySystems = jest.spyOn(Drm, 'buildKeySystems');
      const drmList = [
        {
          type: 'FAIRPLAY',
          licenseUrl: 'https://ze.license.url',
          certificateUrl: 'https://ze.certificate.url',
        }
      ];
      const resources = [{ streaming: 'HLS', drmList }];

      // update default value
      player.eme.legacyFairplayIsUsed = true;

      SrgSsr.composeKeySystemsResources(resources, player);

      expect(spyOnBuildKeySystems).toHaveBeenCalledWith(drmList, true);

      // restore default value
      player.eme.legacyFairplayIsUsed = false;
    });
  });

  /**
   *****************************************************************************
   * composeMainResources ******************************************************
   *****************************************************************************
   */
  describe('composeMainResources', () => {
    it('should return the composed main resources for a mediaComposition', async () => {
      const mediaComposition = Object.assign(
        new MediaComposition(),
        urnCredits
      );
      const resources = await SrgSsr.composeMainResources(mediaComposition);

      expect(resources).toEqual(expect.any(Array));
      expect(resources[0]).toMatchObject({
        streaming: 'HLS',
        tokenType: 'NONE',
      });
    });

    it('should return an empty array when the mediaComposition does not contain resources', async () => {
      const mediaComposition = Object.assign(
        new MediaComposition(),
        urnGeoblockAndUndefinedResourceList
      );
      const resources = await SrgSsr.composeMainResources(mediaComposition);

      expect(resources).toEqual([]);
    });
  });

  /**
   *****************************************************************************
   * composeSrcMediaData *******************************************************
   *****************************************************************************
   */
  describe('composeSrcMediaData', () => {
    it('should return a source object', async () => {
      expect(SrgSsr.composeSrcMediaData({}, mainResource)).toMatchObject({
        src: mainResource.url,
        type: mainResource.mimeType,
        keySystems: undefined,
        disableTrackers: undefined,
        mediaData: expect.any(Object),
      });
    });

    it('should override the resource URL', async () => {
      const url = 'https://fake-url.com/resource.m3u8';

      expect(SrgSsr.composeSrcMediaData({
        mediaData: {
          url
        }
      }, mainResource)).toMatchObject({
        src: url,
        type: mainResource.mimeType,
        keySystems: undefined,
        disableTrackers: undefined,
        mediaData: expect.any(Object),
      });
    });
  });

  /**
   *****************************************************************************
   * createTextTrack ***********************************************************
   *****************************************************************************
   */
  describe('createTextTrack', () => {
    it('should not add cues when cues parameter is when omitted', async () => {
      jest.useFakeTimers();
      const spyOnAddTextTrackCue = jest.spyOn(SrgSsr, 'addTextTrackCue');

      SrgSsr.createTextTrack(player, 'trackId');

      await jest.runAllTimersAsync();

      expect(await spyOnAddTextTrackCue).not.toHaveBeenCalled();

      spyOnAddTextTrackCue.mockRestore();
    });

    it('should not add cues to the text track', async () => {
      jest.useFakeTimers();

      const spyOnAddTextTrackCue = jest.spyOn(SrgSsr, 'addTextTrackCue');

      SrgSsr.createTextTrack(player, 'trackId', null);

      await jest.runAllTimersAsync();

      expect(await spyOnAddTextTrackCue).not.toHaveBeenCalled();

      spyOnAddTextTrackCue.mockRestore();
    });

    it('should add cues to the text track', async () => {
      jest.useFakeTimers();

      const spyOnAddRemoteTextTrack = jest.spyOn(player, 'addRemoteTextTrack');
      const cues = [
        {
          markIn: 0,
          markOut: 2,
          text: 'cue 1'
        },
        {
          markIn: 4,
          markOut: 6,
          text: 'cue 2'
        }
      ];

      SrgSsr.createTextTrack(player, 'trackId', cues);

      await jest.runAllTimersAsync();

      const spyOnTrack = await spyOnAddRemoteTextTrack.mock.results[0].value.track;

      expect(spyOnAddRemoteTextTrack).toHaveBeenCalled();
      expect(spyOnTrack.addCue).toHaveBeenCalledTimes(2);
      expect(spyOnTrack.cues).toHaveLength(2);
    });
  });

  /**
   *****************************************************************************
   * cuechangeEventProxy *******************************************************
   *****************************************************************************
   */
  describe('cuechangeEventProxy', () => {
    it('should add an event listener to the addtrack event', async () => {
      SrgSsr.cuechangeEventProxy(player);

      player.addRemoteTextTrack({
        type: 'SDH',
        language: 'English',
        locale: 'EN',
        url: 'https://url.com/en.vtt'
      });

      expect(player.textTracks().on).toHaveBeenCalledWith('addtrack', expect.any(Function));
    });

    it('should not add a cuechange listener if the track does not match the condition', () => {
      SrgSsr.cuechangeEventProxy(player);

      const metadataCue = {
        startTime: 10,
        endTime: 20,
        text: 'metadata 1',
      };
      const metadataTrack = {
        id: 'metadata',
        activeCues: [metadataCue],
        addEventListener: jest.fn(),
      };
      const addTrackCallback = player.textTracks().on.mock.calls[0][1];

      addTrackCallback({ track: metadataTrack });

      expect(metadataTrack.addEventListener).not.toHaveBeenCalled();
    });

    it('should trigger a srgssr/chapter event when cue changes', () => {
      SrgSsr.cuechangeEventProxy(player);

      const chapter = { title: 'chapter 1' };
      const chapterCue = {
        startTime: 10,
        endTime: 20,
        text: JSON.stringify(chapter),
      };
      const data = {
        startTime: 10,
        endTime: 20,
        ...chapter
      };
      const chaptersTrack = {
        id: 'srgssr-chapters',
        activeCues: [chapterCue],
        addEventListener: jest.fn(),
      };
      const addTrack = player.textTracks().on.mock.calls[0][1];

      addTrack({ track: chaptersTrack });

      const cueChange = chaptersTrack.addEventListener.mock.calls[0][1];

      cueChange();

      expect(player.trigger).toHaveBeenCalledWith({
        type: 'srgssr/chapter',
        data
      });
    });

    it('should trigger a srgssr-intervals event when cue changes', () => {
      SrgSsr.cuechangeEventProxy(player);

      const interval = { type: 'OPENING_CREDITS' };
      const intervalCue = {
        startTime: 10,
        endTime: 20,
        text: JSON.stringify(interval),
      };
      const data = {
        startTime: 10,
        endTime: 20,
        ...interval
      };
      const intervalsTrack = {
        id: 'srgssr-intervals',
        activeCues: [intervalCue],
        addEventListener: jest.fn(),
      };
      const addTrack = player.textTracks().on.mock.calls[0][1];

      addTrack({ track: intervalsTrack });

      const cueChange = intervalsTrack.addEventListener.mock.calls[0][1];

      cueChange();

      expect(player.trigger).toHaveBeenCalledWith({
        type: 'srgssr/interval',
        data,
      });
    });

    it('should log an error and not trigger an event when cue text is invalid JSON', () => {
      SrgSsr.cuechangeEventProxy(player);

      const logger = Pillarbox.createLogger();
      const invalidCue = {
        startTime: 10,
        endTime: 20,
        text: '{invalid json',
      };
      const chaptersTrack = {
        id: 'srgssr-chapters',
        activeCues: [invalidCue],
        addEventListener: jest.fn(),
      };
      const addTrack = player.textTracks().on.mock.calls[0][1];

      addTrack({ track: chaptersTrack });

      const cueChange = chaptersTrack.addEventListener.mock.calls[0][1];

      cueChange();

      expect(player.trigger).not.toHaveBeenCalled();
      expect(logger.error).toHaveBeenCalledWith(expect.any(SyntaxError));
    });
  });

  /**
   *****************************************************************************
   * dataProvider **************************************************************
   *****************************************************************************
   */
  describe('dataProvider', () => {
    it('should return the dataProvider if the property is not undefined', () => {
      player.options().srgOptions = {
        dataProvider: Function
      };

      const dataProvider = SrgSsr.dataProvider(player);

      expect(dataProvider).toBe(Function);

      player.options().srgOptions = {};
    });

    it('should instantiate the dataProvider if it is undefined', () => {
      SrgSsr.dataProvider(player);

      expect(DataProvider).toHaveBeenCalledTimes(1);
    });

    it('should pass drmCapability to handleRequest when instantiating the dataProvider', () => {
      const drmCapability = { drmPlayerCapabilities: 'com.widevine.alpha;L1' };
      const mockHandleRequest = jest.fn();

      DataProvider.mockImplementationOnce(() => ({
        handleRequest: mockHandleRequest,
      }));

      SrgSsr.dataProvider(player, drmCapability);

      expect(mockHandleRequest).toHaveBeenCalledWith(
        undefined,
        undefined,
        drmCapability
      );
    });
  });

  /**
   *****************************************************************************
   * dataProviderError *********************************************************
   *****************************************************************************
   */
  describe('dataProviderError', () => {
    it('should not generate an error if the error parameter is undefined', async () => {
      const spyOnError = jest.spyOn(SrgSsr, 'error');

      expect(SrgSsr.dataProviderError(player, undefined)).toBeUndefined();
      expect(spyOnError).not.toHaveBeenCalled();
    });

    it('should generate an error', async () => {
      const spyOnError = jest.spyOn(SrgSsr, 'error');

      expect(
        SrgSsr.dataProviderError(player, {
          url: 'http://mock.url.ch',
          status: 404,
          statusText: 'Not Found',
        })
      ).toBe(true);
      expect(spyOnError).toHaveBeenCalledWith(player, expect.any(Object));
    });
  });

  /**
   *****************************************************************************
   * drmCapability *************************************************************
   *****************************************************************************
   */
  describe('drmCapability', () => {
    it('should return undefined if drmSupport is not available on player', async () => {
      expect(await SrgSsr.drmCapability({})).toBeUndefined();
    });

    it('should return undefined if no supported DRM vendor is found', async () => {
      const fakePlayer = {
        drmSupport: {
          check: jest.fn().mockResolvedValue({
            widevine: null,
            fairplay: null,
            playready: null,
            clearKey: { level: 'Supported', hdcp: null },
          }),
        },
      };

      expect(await SrgSsr.drmCapability(fakePlayer)).toBeUndefined();
    });

    it('should return the DRM capability for a single supported vendor', async () => {
      const fakePlayer = {
        drmSupport: {
          check: jest.fn().mockResolvedValue({
            widevine: { level: 'L1', hdcp: '2.2' },
            playready: null,
            fairplay: null,
          }),
        },
      };

      expect(await SrgSsr.drmCapability(fakePlayer)).toEqual({
        drmPlayerCapabilities: 'com.widevine.alpha;L1',
      });
    });

    it('should return DRM capabilities separated by a comma when multiple vendors are supported', async () => {
      const fakePlayer = {
        drmSupport: {
          check: jest.fn().mockResolvedValue({
            widevine: { level: 'L1', hdcp: '2.2' },
            playready: { level: 'SL3000', hdcp: '2.2' },
            fairplay: null,
            clearKey: { level: 'Supported', hdcp: null },
          }),
        },
      };

      expect(await SrgSsr.drmCapability(fakePlayer)).toEqual({
        drmPlayerCapabilities:
          'com.widevine.alpha;L1,com.microsoft.playready;SL3000',
      });
    });
  });

  /**
   *****************************************************************************
   * getBlockedSegment *********************************************************
   *****************************************************************************
   */
  describe('getBlockedSegment', () => {
    it('should return undefined if not blocked segments track is found', () => {
      player.textTracks().getTrackById.mockReturnValueOnce(undefined);

      expect(SrgSsr.getBlockedSegment(player)).toBeUndefined();
    });

    it('should return undefined if activeCues is an empty array', () => {
      player.textTracks().getTrackById.mockReturnValueOnce({
        activeCues: []
      });

      expect(SrgSsr.getBlockedSegment(player)).toBeUndefined();
    });

    it('should return a blocked segment', () => {
      const blockedSegmentCue = {
        startTime: 10,
        endTime: 20
      };

      player.textTracks().getTrackById.mockReturnValueOnce({
        activeCues: [blockedSegmentCue]
      });

      expect(SrgSsr.getBlockedSegment(player)).toEqual(blockedSegmentCue);
    });
  });

  /**
   *****************************************************************************
   * getBlockedSegmentEndTime **************************************************
   *****************************************************************************
   */
  describe('getBlockedSegmentEndTime', () => {
    it('should return undefined if there is no blocked segment', () => {
      const currentTime = 10;

      expect(SrgSsr.getBlockedSegmentByTime(player, currentTime)).toBeUndefined();
    });

    it('should return undefined if the current time is smaller than the start time of a blocked segment', () => {
      const currentTime = 9;
      const blockedSegmentCue = {
        startTime: 10,
        endTime: 20
      };

      player.textTracks().getTrackById.mockReturnValueOnce({
        activeCues: [blockedSegmentCue]
      });

      expect(SrgSsr.getBlockedSegmentByTime(player, currentTime)).toBeUndefined();
    });

    it('should return undefined if the current time is greater than the end time of a blocked segment', () => {
      const currentTime = 21;
      const blockedSegmentCue = {
        startTime: 10,
        endTime: 20
      };

      player.textTracks().getTrackById.mockReturnValueOnce({
        activeCues: [blockedSegmentCue]
      });

      expect(SrgSsr.getBlockedSegmentByTime(player, currentTime)).toBeUndefined();
    });

    it('should return the blocked segment end time if the current time lies between the start and end of a blocked segment', () => {
      const currentTime = 13;
      const blockedSegmentCue = {
        startTime: 10,
        endTime: 20
      };

      player.textTracks().getTrackById.mockReturnValueOnce({
        activeCues: [blockedSegmentCue]
      });

      expect(SrgSsr.getBlockedSegmentByTime(player, currentTime).endTime).toBe(blockedSegmentCue.endTime);
    });
  });

  /**
   *****************************************************************************
   * getBlockedSegments ********************************************************
   *****************************************************************************
   */
  describe('getBlockedSegments', () => {
    it('should return an empty array when segments parameter is omitted', () => {
      expect(SrgSsr.getBlockedSegments()).toHaveLength(0);
    });

    it('should filter out segments without blocking reason', () => {
      const segments = [
        {
          id: 1,
          blockReason: 'GEOBLOCK',
        },
        {
          id: 2,
        },
        {
          id: 1,
          blockReason: 'LEGAL',
        }
      ];

      expect(SrgSsr.getBlockedSegments(segments)).toHaveLength(2);
    });
  });

  /**
   *****************************************************************************
   * getChapters ***************************************************************
   *****************************************************************************
   */
  describe('getChapters', () => {
    it('should return an empty array when chapters parameter is omitted', () => {
      expect(SrgSsr.getChapters('urn:xyz:420')).toHaveLength(0);
    });

    it('should filter out segments without blocking reason', () => {
      const chapterUrn = 'urn:xyz:420';
      const chapters = [
        {
          id: 1,
          fullLengthUrn: chapterUrn,
        },
        {
          id: 2,
          fullLengthUrn: 'urn:something:else'
        },
        {
          id: 1,
          fullLengthUrn: chapterUrn,
        }
      ];

      expect(SrgSsr.getChapters(chapterUrn, chapters)).toHaveLength(2);
    });
  });

  /**
   *****************************************************************************
   * getIntervals **************************************************************
   *****************************************************************************
   */
  describe('getIntervals', () => {
    it('should return an empty array when intervals parameter is omitted', () => {
      expect(SrgSsr.getIntervals()).toHaveLength(0);
    });

    it('should filter out intervals without blocking reason', () => {
      const intervals = [
        {
          id: 1
        },
        {
          id: 2
        }
      ];

      expect(SrgSsr.getIntervals(intervals)).toHaveLength(2);
    });
  });

  /**
   *****************************************************************************
   * getMediaComposition *******************************************************
   *****************************************************************************
   */
  describe('getMediaComposition', () => {
    it('should use the default request handler', async () => {
      const mediaComposition = await SrgSsr.getMediaComposition('urn:fake');

      expect(mediaComposition).toBeInstanceOf(MediaComposition);
    });

    it('should call the request handler', async () => {
      const mockDataProvider = new DataProvider();
      const spyOnHandleRequest = jest.spyOn(
        mockDataProvider,
        'handleRequest'
      ).mockReturnValueOnce(jest.fn(urn => urn));

      await SrgSsr.getMediaComposition(
        'urn:fake',
        spyOnHandleRequest
      );

      expect(spyOnHandleRequest).toHaveBeenCalledWith('urn:fake');
    });
  });

  /**
   *****************************************************************************
   * getMediaData **************************************************************
   *****************************************************************************
   */
  describe('getMediaData', () => {
    it('should return the first composed main resource from a mediaComposition', async () => {
      const mediaComposition = Object.assign(new MediaComposition(), urnCredits);
      const resource = await SrgSsr.getMediaData(mediaComposition);

      expect(resource).toMatchObject({
        streaming: 'HLS',
        tokenType: 'NONE',
      });
    });

    it('should return a fallback mediaData containing a blocking reason when the mediaComposition does not contain resources', async () => {
      const mediaComposition = Object.assign(new MediaComposition(), urnGeoblockAndUndefinedResourceList);
      const resource = await SrgSsr.getMediaData(mediaComposition);

      expect(resource).toEqual({
        blockReason: 'GEOBLOCK',
        imageUrl: 'https://img.rts.ch/medias/2023/image/y2zvzo-26927888.image/16x9',
      });
    });

    it('should return undefined if mediaComposition is undefined', async () => {
      expect(await SrgSsr.getMediaData()).toBeUndefined();
    });
  });

  /**
   *****************************************************************************
   * getSrcMediaObj ************************************************************
   *****************************************************************************
   */
  describe('getSrcMediaObj', () => {
    it('should return a value', async () => {
      const result = await SrgSsr.getSrcMediaObj(player, { src: 'urn:fake' });

      expect(result).toEqual(expect.any(Object));
    });

    it('should return an empty src and a mediaData containing a blocking reason and a poster when the mediaComposition does not contain a resourceList', async () => {
      jest.spyOn(SrgSsr, 'getMediaComposition')
        .mockResolvedValueOnce(
          Object.assign(
            new MediaComposition(),
            urnGeoblockAndUndefinedResourceList
          )
        );
      const result = await SrgSsr.getSrcMediaObj(
        player,
        { src: 'urn:geoblock:and:undefined:resourcelist' }
      );

      expect(result).toEqual({
        src: undefined,
        type: undefined,
        keySystems: undefined,
        disableTrackers: undefined,
        mediaData: {
          blockReason: 'GEOBLOCK',
          imageUrl: 'https://img.rts.ch/medias/2023/image/y2zvzo-26927888.image/16x9'
        }
      });
    });
  });
  /**
   *****************************************************************************
   * error *************************************************************
   *****************************************************************************
   */

  describe('error', () => {
    it('should generate an error', async () => {
      const spyOnPlayerError = jest.spyOn(player, 'error');
      const error = {
        code: 1,
        message: 'error message',
        metadata: { errorType: 'error metadata' },
      };

      SrgSsr.error(player, error);

      expect(spyOnPlayerError).toHaveBeenNthCalledWith(1, null);
      expect(spyOnPlayerError).toHaveBeenNthCalledWith(2, error);
    });
  });

  /**
   *****************************************************************************
   * srgAnalytics **************************************************************
   *****************************************************************************
   */
  describe('srgAnalytics', () => {
    it('should not initialize the srgAnalytics', () => {
      player.options().trackers.srgAnalytics = false;

      const spyOnOptions = jest.spyOn(player, 'options');

      SrgSsr.srgAnalytics(player);

      expect(player.options().trackers.srgAnalytics).toBe(false);
      expect(spyOnOptions).not.toHaveBeenLastCalledWith(expect.objectContaining({ trackers: { srgAnalytics: expect.any(Object) }}));
    });

    it('should initialize the srgAnalytics', () => {
      player.options().trackers.srgAnalytics = undefined;

      const spyOnOptions = jest.spyOn(player, 'options');

      SrgSsr.srgAnalytics(player);

      expect(spyOnOptions).toHaveBeenLastCalledWith(expect.objectContaining({ trackers: { srgAnalytics: expect.any(Object) }}));
    });

    it('should not reinitialize the srgAnalytics', () => {
      player.options().trackers.srgAnalytics = {};

      const spyOnOptions = jest.spyOn(player, 'options');

      SrgSsr.srgAnalytics(player);

      expect(spyOnOptions).not.toHaveBeenLastCalledWith(expect.objectContaining({ trackers: { srgAnalytics: expect.any(Object) }}));
    });
  });

  /**
   *****************************************************************************
   * parseCueData **************************************************************
   *****************************************************************************
   */
  describe('parseCueData', () => {
    it('should return undefined when cue is undefined', () => {
      expect(SrgSsr.parseCueData()).toBeUndefined();
    });

    it('should return startTime and endTime when cue text is empty', () => {
      const cue = {
        startTime: 69,
        endTime: 420,
        text: '',
      };

      expect(SrgSsr.parseCueData(cue)).toEqual({
        startTime: 69,
        endTime: 420,
      });
    });

    it('should merge startTime, endTime and parsed JSON from cue text', () => {
      const metadata = { title: 'chapter 1', urn: 'urn:rts:video:123' };
      const cue = {
        startTime: 69,
        endTime: 420,
        text: JSON.stringify(metadata),
      };

      expect(SrgSsr.parseCueData(cue)).toEqual({
        startTime: 69,
        endTime: 420,
        ...metadata,
      });
    });

    it('should throw a SyntaxError when cue text is invalid JSON', () => {
      const cue = {
        startTime: 69,
        endTime: 420,
        text: '{invalid json',
      };

      expect(() => SrgSsr.parseCueData(cue)).toThrow(SyntaxError);
    });
  });

  /**
   *****************************************************************************
   * pillarboxMonitoring *******************************************************
   *****************************************************************************
   */
  describe('pillarboxMonitoring', () => {
    it('should not initialize the pillarboxMonitoring', () => {
      player.options().trackers.pillarboxMonitoring = false;

      const spyOnOptions = jest.spyOn(player, 'options');

      SrgSsr.pillarboxMonitoring(player);

      expect(player.options().trackers.pillarboxMonitoring).toBe(false);
      expect(spyOnOptions).not.toHaveBeenLastCalledWith(expect.objectContaining({ trackers: { pillarboxMonitoring: expect.any(Object) }}));
    });

    it('should initialize the pillarboxMonitoring', () => {
      player.options().trackers.pillarboxMonitoring = undefined;

      const spyOnOptions = jest.spyOn(player, 'options');

      SrgSsr.pillarboxMonitoring(player);

      expect(spyOnOptions).toHaveBeenNthCalledWith(4, expect.objectContaining({ trackers: { pillarboxMonitoring: expect.any(Object) }}));
    });

    it('should not reinitialize the pillarboxMonitoring', () => {
      player.options().trackers.pillarboxMonitoring = {};

      const spyOnOptions = jest.spyOn(player, 'options');

      SrgSsr.pillarboxMonitoring(player);

      expect(spyOnOptions).not.toHaveBeenLastCalledWith(expect.objectContaining({ trackers: { pillarboxMonitoring: expect.any(Object) }}));
    });
  });

  /**
   *****************************************************************************
   * updatePoster **************************************************************
   *****************************************************************************
   */
  describe('updatePoster', () => {
    it('should use the default Image class', async () => {
      const imageUrl = 'https://image.to.scale.ch/chapter.jpg';
      const imageUrlResult = `https://mock-scale.ch/${imageUrl}`;

      const spyOnScale = jest.spyOn(Image, 'scale');
      const spyOnPoster = jest.spyOn(player, 'poster');

      SrgSsr.updatePoster(player, {
        mediaData: {
          imageUrl: imageUrl
        }
      });

      // Image
      expect(spyOnScale).toHaveBeenCalledWith({ url: imageUrl });
      expect(spyOnScale.mock.results[0].value).toBe(imageUrlResult);

      // Poster
      expect(spyOnPoster).toHaveBeenCalledWith(imageUrlResult);
      expect(spyOnPoster.mock.results[0].value).toBe(imageUrlResult);
    });

    it('should update the player\'s poster', async () => {
      const imageUrl = 'https://image.to.scale.ch/chapter.jpg';
      const imageUrlResult = `https://mock-scale.ch/${imageUrl}`;

      const spyOnScale = jest.spyOn(Image, 'scale');
      const spyOnPoster = jest.spyOn(player, 'poster');

      SrgSsr.updatePoster(player, {
        mediaData: {
          imageUrl: imageUrl
        }
      }, Image);

      // Image
      expect(spyOnScale).toHaveBeenCalledWith({ url: imageUrl });
      expect(spyOnScale.mock.results[0].value).toBe(imageUrlResult);

      // Poster
      expect(spyOnPoster).toHaveBeenCalledWith(imageUrlResult);
      expect(spyOnPoster.mock.results[0].value).toBe(imageUrlResult);
    });
  });

  /**
   *****************************************************************************
   * updateTitleBar ************************************************************
   *****************************************************************************
   */
  describe('updateTitleBar', () => {
    it('should do nothing if titleBar is undefined', async () => {
      const srcObj = {
        mediaData: {
          vendor: 'BU',
          title: 'Media Title'
        }
      };
      const cacheTitleBar = player.titleBar;

      delete player.titleBar;

      SrgSsr.updateTitleBar(player, srcObj);

      expect(player).not.toHaveProperty('titleBar');

      player.titleBar = cacheTitleBar;
    });

    it('should update the player\'s title bar', async () => {
      const srcObj = {
        mediaData: {
          vendor: 'BU',
          title: 'Media Title'
        }
      };
      const result = {
        title: srcObj.mediaData.vendor,
        description: srcObj.mediaData.title
      };
      const spyOnUpate = jest.spyOn(player.titleBar, 'update');

      SrgSsr.updateTitleBar(player, srcObj);

      expect(spyOnUpate).toHaveBeenCalledWith(result);
      expect(spyOnUpate.mock.results[0].value).toMatchObject(result);
    });
  });

  /**
   *****************************************************************************
   * middleware ****************************************************************
   *****************************************************************************
   */
  describe('middleware', () => {
    describe('currentTime', () => {
      it('should return the same value if there is no blocked segment', () => {
        const middleware = SrgSsr.middleware(player);
        const currentTime = 10;

        expect(middleware.currentTime(currentTime)).toBe(currentTime);
      });

      it('should return the blocked segment end time with a 0.1 second tolerance', () => {
        const spyOnPlayerCurrentTime = jest.spyOn(player, 'currentTime');
        const spyOnPlayerTrigger = jest.spyOn(player, 'trigger');
        const middleware = SrgSsr.middleware(player);
        const currentTime = 13;
        const blockedSegment = {
          blockReason: 'LEGAL'
        };
        const blockedSegmentCue = {
          startTime: 10,
          endTime: 20,
          text: JSON.stringify(blockedSegment)
        };
        const endTimeWithTolerance = blockedSegmentCue.endTime + 0.1;
        const data = {
          startTime: 10,
          endTime: endTimeWithTolerance,
          ...blockedSegment
        };

        player.textTracks().getTrackById.mockReturnValueOnce({
          activeCues: [blockedSegmentCue]
        });

        expect(middleware.currentTime(currentTime)).toBe(endTimeWithTolerance);
        expect(spyOnPlayerCurrentTime).toHaveBeenCalledWith(endTimeWithTolerance);
        expect(spyOnPlayerTrigger)
          .toHaveBeenCalledWith({ 'type': 'srgssr/blocked-segment', data });
      });

      it('should log an error and still skip the blocked segment when cue text is invalid JSON', () => {
        const spyOnPlayerCurrentTime = jest.spyOn(player, 'currentTime');
        const spyOnPlayerTrigger = jest.spyOn(player, 'trigger');
        const logger = Pillarbox.createLogger();
        const middleware = SrgSsr.middleware(player);
        const currentTime = 13;
        const blockedSegmentCue = {
          startTime: 10,
          endTime: 20,
          text: '{invalid json'
        };
        const endTimeWithTolerance = blockedSegmentCue.endTime + 0.1;

        player.textTracks().getTrackById.mockReturnValueOnce({
          activeCues: [blockedSegmentCue]
        });

        expect(middleware.currentTime(currentTime)).toBe(endTimeWithTolerance);
        expect(spyOnPlayerCurrentTime).toHaveBeenCalledWith(endTimeWithTolerance);
        expect(spyOnPlayerTrigger).not.toHaveBeenCalled();
        expect(logger.error).toHaveBeenCalledWith(expect.any(SyntaxError));
      });
    });

    describe('setCurrentTime', () => {
      it('should return the same value if there is no blocked segment', () => {
        const middleware = SrgSsr.middleware(player);
        const currentTime = 10;

        expect(middleware.setCurrentTime(currentTime)).toBe(currentTime);
      });

      it('should return the blocked segment end time', () => {
        const middleware = SrgSsr.middleware(player);
        const currentTime = 13;
        const blockedSegmentCue = {
          startTime: 10,
          endTime: 20
        };

        player.textTracks().getTrackById.mockReturnValueOnce({
          activeCues: [blockedSegmentCue]
        });

        expect(middleware.setCurrentTime(currentTime)).toBe(blockedSegmentCue.endTime);
      });
    });

    describe('setSource', () => {
      it('Should call handle set source', async () => {
        const spyOnHandleSetSource = jest.spyOn(
          SrgSsr,
          'handleSetSource'
        );

        jest.spyOn(
          SrgSsr,
          'getSrcMediaObj'
        ).mockResolvedValueOnce(srcMediaObj);
        const middleware = SrgSsr.middleware(player);
        const srcObj = { src: 'urn:fake' };
        const next = async (_err, _srcObj) => { };

        await middleware.setSource({ src: 'urn:fake' }, next);

        expect(spyOnHandleSetSource).toHaveBeenCalledWith(player, srcObj, next);
      });

      it('Should call the next middleware without error', async () => {
        jest.spyOn(
          SrgSsr,
          'getSrcMediaObj'
        ).mockResolvedValueOnce(srcMediaObj);

        const middleware = SrgSsr.middleware(player);

        await middleware.setSource({ src: 'urn:fake' }, async (err, srcObj) => {
          expect(err).toBeNull();
          expect(srcObj).toEqual(expect.any(Object));
        });

        expect(middleware).toMatchObject({
          setSource: expect.any(Function),
        });
      });

      it('Should catch and error if the source is not defined', async () => {
        const spyOnComposeAkamaiResources = jest.spyOn(
          SrgSsr,
          'composeAkamaiResources'
        );
        const spyOnComposeKeySystemsResources = jest.spyOn(
          SrgSsr,
          'composeKeySystemsResources'
        );
        const spyOnGetMediaComposition = jest.spyOn(
          SrgSsr,
          'getMediaComposition'
        );
        const spyOnGetMediaData = jest.spyOn(SrgSsr, 'getMediaData');
        const spyOnComposeSrcMediaData = jest.spyOn(
          SrgSsr,
          'composeSrcMediaData'
        );
        const spyOnUpdateTitleBar = jest.spyOn(SrgSsr, 'updateTitleBar');
        const spyOnUpdatePoster = jest.spyOn(SrgSsr, 'updatePoster');
        const middleware = SrgSsr.middleware(player, Image);

        await middleware.setSource(undefined, async (err) => {
          expect(err).toEqual(expect.any(Error));
        });

        expect(middleware).toMatchObject({
          setSource: expect.any(Function),
        });
        expect(spyOnGetMediaComposition).not.toHaveBeenCalled();
        expect(spyOnComposeKeySystemsResources).not.toHaveBeenCalled();
        expect(spyOnComposeAkamaiResources).not.toHaveBeenCalled();
        expect(spyOnGetMediaData).not.toHaveBeenCalled();
        expect(spyOnComposeSrcMediaData).not.toHaveBeenCalled();
        expect(spyOnUpdateTitleBar).not.toHaveBeenCalled();
        expect(spyOnUpdatePoster).not.toHaveBeenCalled();
      });

      it('Should return undefined and generate an error if the media has a block reason', async () => {
        srcMediaObj.mediaData.blockReason = 'STARTDATE';

        jest.spyOn(
          SrgSsr,
          'getSrcMediaObj'
        ).mockResolvedValueOnce(srcMediaObj);

        const spyOnBlockingReason = jest.spyOn(SrgSsr, 'blockingReason');
        const result = await SrgSsr.middleware(player).setSource(
          { src: 'urn:fake' },
          jest.fn().mockResolvedValue(true)
        );

        expect(result).toBeUndefined();
        expect(spyOnBlockingReason).toHaveBeenCalledWith(
          player,
          srcMediaObj
        );
      });

      it('Should return undefined and generate an error the URN doest not exist', async () => {
        const spyOnDataProvider = jest
          .spyOn(SrgSsr, 'dataProvider')
          .mockReturnValue({
            baseUrl: 'http://mock.url.ch',
          });
        const spyOnError = jest.spyOn(SrgSsr, 'error');
        const spyOnDataProviderError = jest.spyOn(SrgSsr, 'dataProviderError');

        jest.spyOn(SrgSsr, 'getMediaComposition').mockRejectedValueOnce({
          status: '404',
          statusText: 'Not Found',
          url: 'http://mock.url.ch',
        });

        const next = jest.fn().mockResolvedValue(true);

        const result = await SrgSsr.middleware(player).setSource(
          { src: 'urn:fake' },
          next
        );

        expect(result).toBeUndefined();
        expect(spyOnDataProviderError.mock.results[0].value).toBe(true);
        expect(spyOnError).toHaveBeenCalledWith(player, expect.any(Object));
        expect(next).not.toHaveBeenCalled();

        spyOnDataProvider.mockReset();
      });

      it('Should do nothing if the player is disposed while the source is resolved', async () => {
        jest.spyOn(SrgSsr, 'getSrcMediaObj').mockResolvedValueOnce(srcMediaObj);

        const spyOnSrgAnalytics = jest.spyOn(SrgSsr, 'srgAnalytics');
        const spyOnUpdateTitleBar = jest.spyOn(SrgSsr, 'updateTitleBar');
        const spyOnAddTextTracks = jest.spyOn(SrgSsr, 'addTextTracks');
        const next = jest.fn();

        player.isDisposed.mockReturnValueOnce(true);

        const result = await SrgSsr.middleware(player).setSource(
          { src: 'urn:fake' },
          next
        );

        expect(result).toBeUndefined();
        expect(spyOnSrgAnalytics).not.toHaveBeenCalled();
        expect(spyOnUpdateTitleBar).not.toHaveBeenCalled();
        expect(spyOnAddTextTracks).not.toHaveBeenCalled();
        expect(next).not.toHaveBeenCalled();
      });

      it('Should do nothing if the player is disposed while the source fails to resolve', async () => {
        jest
          .spyOn(SrgSsr, 'getSrcMediaObj')
          .mockRejectedValueOnce({
            status: '404',
            statusText: 'Not Found',
            url: 'http://mock.url.ch',
          });

        const spyOnDataProviderError = jest.spyOn(SrgSsr, 'dataProviderError');
        const spyOnError = jest.spyOn(SrgSsr, 'error');
        const next = jest.fn();

        player.isDisposed.mockReturnValueOnce(true);

        const result = await SrgSsr.middleware(player).setSource(
          { src: 'urn:fake' },
          next
        );

        expect(result).toBeUndefined();
        expect(spyOnDataProviderError).not.toHaveBeenCalled();
        expect(spyOnError).not.toHaveBeenCalled();
        expect(next).not.toHaveBeenCalled();
      });
    });
  });
});
