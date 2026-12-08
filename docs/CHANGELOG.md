# [1.41.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.40.4...v1.41.0) (2026-12-08)


### Features

* **media-composition:** expose chapters for scheduled livestreams ([7e074ca](https://github.com/SRGSSR/pillarbox-web/commit/7e074ca68d999ef0e2422ae6811014fa5827ed22))

## [1.40.4](https://github.com/SRGSSR/pillarbox-web/compare/v1.40.3...v1.40.4) (2026-10-22)


### Bug Fixes

* **pillarbox-monitoring:** format DRM capability keys in snake_case ([a98c69b](https://github.com/SRGSSR/pillarbox-web/commit/a98c69bb26ae1a47f18b3976c12ef80ac4ba735a)), closes [SRGSSR/pillarbox-documentation#204](https://github.com/SRGSSR/pillarbox-documentation/issues/204)

## [1.40.3](https://github.com/SRGSSR/pillarbox-web/compare/v1.40.2...v1.40.3) (2026-10-06)


### Bug Fixes

* **pillarbox-monitoring:** detect DRM capabilities on older browsers ([26ccdbc](https://github.com/SRGSSR/pillarbox-web/commit/26ccdbca503f3ab408a3ed06e5afb464b678659a))

## [1.40.2](https://github.com/SRGSSR/pillarbox-web/compare/v1.40.1...v1.40.2) (2026-09-25)


### Bug Fixes

* guard source loading against a disposed player ([155d95c](https://github.com/SRGSSR/pillarbox-web/commit/155d95c23e6711ab4addba43bb37a5da897ae6b3)), closes [#422](https://github.com/SRGSSR/pillarbox-web/issues/422)

## [1.40.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.40.0...v1.40.1) (2026-09-03)


### Bug Fixes

* **middleware:** handle legacy FairPlay license URI ([c90a6d6](https://github.com/SRGSSR/pillarbox-web/commit/c90a6d6230bb804f44e03edd3069dbd24602c3af))

# [1.40.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.39.1...v1.40.0) (2026-08-26)


### Features

* **data-provider:** drm resource selection ([287f73d](https://github.com/SRGSSR/pillarbox-web/commit/287f73d3ae16d8ed5eac37a790e2312fc6dc06b2)), closes [#412](https://github.com/SRGSSR/pillarbox-web/issues/412)

## [1.39.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.39.0...v1.39.1) (2026-08-24)


### Bug Fixes

* **release:** use default relese note generator preset ([2625640](https://github.com/SRGSSR/pillarbox-web/commit/26256402bd66313f7a6fc74083f914760a043880))

## 1.39.0 (2026-08-07)

* feat(middleware): add data provider http headers property options ([e4baea8](https://github.com/SRGSSR/pillarbox-web/commit/e4baea8)), closes [#421](https://github.com/SRGSSR/pillarbox-web/issues/421)

## 1.38.0 (2026-07-30)

* feat(media-composition): expose the aspectRatio property ([1d99973](https://github.com/SRGSSR/pillarbox-web/commit/1d99973)), closes [#415](https://github.com/SRGSSR/pillarbox-web/issues/415)
* feat(middleware): remove incompatible source filter ([5695b0f](https://github.com/SRGSSR/pillarbox-web/commit/5695b0f)), closes [#414](https://github.com/SRGSSR/pillarbox-web/issues/414)
* feat(monitoring): add DRM info to START event ([00e2110](https://github.com/SRGSSR/pillarbox-web/commit/00e2110)), closes [#413](https://github.com/SRGSSR/pillarbox-web/issues/413)
* feat(monitoring): add player language code ([81f7cb6](https://github.com/SRGSSR/pillarbox-web/commit/81f7cb6)), closes [#396](https://github.com/SRGSSR/pillarbox-web/issues/396)
* fix(drm-support): reduce console noise from DRM check errors ([d531c76](https://github.com/SRGSSR/pillarbox-web/commit/d531c76))

## 1.37.0 (2026-07-28)

* feat: add DRM and HDCP detection support ([d29be75](https://github.com/SRGSSR/pillarbox-web/commit/d29be75)), closes [#410](https://github.com/SRGSSR/pillarbox-web/issues/410)

## <small>1.36.3 (2026-06-30)</small>

* fix(middleware): media playback blocked by Safari track mode switch ([9e946b6](https://github.com/SRGSSR/pillarbox-web/commit/9e946b6))

## <small>1.36.2 (2026-06-25)</small>

* fix(middleware): execution context ([3cc483d](https://github.com/SRGSSR/pillarbox-web/commit/3cc483d))

## <small>1.36.1 (2026-06-15)</small>

* fix(middleware): safari metadata text track ([444d152](https://github.com/SRGSSR/pillarbox-web/commit/444d152)), closes [#404](https://github.com/SRGSSR/pillarbox-web/issues/404)

## 1.36.0 (2026-06-03)

* feat(docPiP): add firefox Document Picture-in-Picture support ([5c6c7db](https://github.com/SRGSSR/pillarbox-web/commit/5c6c7db))

## <small>1.35.1 (2026-05-28)</small>

* fix(monitoring): player null reference ([f65282f](https://github.com/SRGSSR/pillarbox-web/commit/f65282f))

## 1.35.0 (2026-05-22)

* fix(mediaComposition): empty main chapter fallback ([927cdcf](https://github.com/SRGSSR/pillarbox-web/commit/927cdcf)), closes [#397](https://github.com/SRGSSR/pillarbox-web/issues/397)
* fix(npm): pre-release action ([77980ad](https://github.com/SRGSSR/pillarbox-web/commit/77980ad))
* fix(npm): semantic-release package version ([f0a6ced](https://github.com/SRGSSR/pillarbox-web/commit/f0a6ced)), closes [#401](https://github.com/SRGSSR/pillarbox-web/issues/401)
* fix(pillarbox): remove ghost audio track on Chrome Linux ([90b0333](https://github.com/SRGSSR/pillarbox-web/commit/90b0333))
* chore: re-run release ([6475e97](https://github.com/SRGSSR/pillarbox-web/commit/6475e97))
* chore(release): 1.35.0 [skip ci] ([fb1d77b](https://github.com/SRGSSR/pillarbox-web/commit/fb1d77b))
* feat(image): export utility class ([de09f50](https://github.com/SRGSSR/pillarbox-web/commit/de09f50))

## [1.35.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.34.2...v1.35.0) (2026-05-20)


### Enhancements and Bug Fixes 🐛

* **mediaComposition:** empty main chapter fallback ([927cdcf](https://github.com/SRGSSR/pillarbox-web/commit/927cdcf7bfcb628b50c285f6630f2b72860dfba1)), closes [#397](https://github.com/SRGSSR/pillarbox-web/issues/397)
* **pillarbox:** remove ghost audio track on Chrome Linux ([90b0333](https://github.com/SRGSSR/pillarbox-web/commit/90b0333fc3a96d96afdf3ad46b377b0a6a9479e3))


### New Features 🚀

* **image:** export utility class ([de09f50](https://github.com/SRGSSR/pillarbox-web/commit/de09f506e213e442aba66172a608eae0c5b61daa))

## [1.34.2](https://github.com/SRGSSR/pillarbox-web/compare/v1.34.1...v1.34.2) (2026-05-11)


### Enhancements and Bug Fixes 🐛

* **srg-analytics:** navigation_environment property not correctly initialized ([1f712ea](https://github.com/SRGSSR/pillarbox-web/commit/1f712ea8df1a549a3b083d03bf3aa4daed038957))

## [1.34.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.34.0...v1.34.1) (2026-04-28)


### Enhancements and Bug Fixes 🐛

* **srg-analytics:** media_google_cast wrong value type ([37cf256](https://github.com/SRGSSR/pillarbox-web/commit/37cf256446544505eaf32e6e8d36dab8dc06b736))

## [1.34.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.33.1...v1.34.0) (2026-04-27)


### New Features 🚀

* **srg-analytics:** add Google Cast receiver tracking ([9e0d8e6](https://github.com/SRGSSR/pillarbox-web/commit/9e0d8e66d7dacb9a496297a2ade3973632f8ec9f))


### CI 🔁

* **crowdin:** add content write permission to allow workflow to make changes ([b9585e3](https://github.com/SRGSSR/pillarbox-web/commit/b9585e3ae19c253fa3a7f8d6db4305d52a2dd376))
* **crowdin:** fix base_path property in upload crowding workflow ([912fa77](https://github.com/SRGSSR/pillarbox-web/commit/912fa77cb0b65ae5382b343022d2bcb4bcdda986))

## [1.33.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.33.0...v1.33.1) (2026-03-30)


### Enhancements and Bug Fixes 🐛

* **mediaComposition:** chapters inconsistent type ([af1be4b](https://github.com/SRGSSR/pillarbox-web/commit/af1be4bf5391916301e891b93adfd3844871dbd7))

## [1.33.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.32.2...v1.33.0) (2026-03-30)


### Enhancements and Bug Fixes 🐛

* **npm:** update video.js ([13e9bc7](https://github.com/SRGSSR/pillarbox-web/commit/13e9bc73c8c3413e2bb7a7918dd863b75428fa88))


### New Features 🚀

* **drm:** update FairPlay license retrieval strategy ([8b6c7a6](https://github.com/SRGSSR/pillarbox-web/commit/8b6c7a60356e1ab03cf467aad7e930ae21facb09))


### Chore 🧹

* **vite:** configure vite server to allow custom host resolution ([dddac42](https://github.com/SRGSSR/pillarbox-web/commit/dddac424a08139e2c6870a3aad990615162a20d8))


### CI 🔁

* **crowdin:** fix base_path property in crowdin action ([35262c4](https://github.com/SRGSSR/pillarbox-web/commit/35262c4de9584d0e3b716dab4ce162c4ff5cd110))
* implement GitHub App token for ruleset bypassing ([d52174b](https://github.com/SRGSSR/pillarbox-web/commit/d52174be14935dbbf825971a5e20b737ef18d843))
* **preview:** restrict preview deployment to internal branches only ([bed3cf8](https://github.com/SRGSSR/pillarbox-web/commit/bed3cf812c08679de3070c379f131f7e85e16505))

## [1.32.2](https://github.com/SRGSSR/pillarbox-web/compare/v1.32.1...v1.32.2) (2026-03-13)


### Enhancements and Bug Fixes 🐛

* **github-actions:** nvmrc file does not exist ([7223ff7](https://github.com/SRGSSR/pillarbox-web/commit/7223ff7afeb70c55e3d5971782fdefb701d1cf5f))

## [1.32.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.32.0...v1.32.1) (2026-03-11)


### Enhancements and Bug Fixes 🐛

* **audio-tracks:** missing AD icon in Safari ([0ae2098](https://github.com/SRGSSR/pillarbox-web/commit/0ae2098b74da26156562ce2dfe846f7479a618f9))
* run build to catch missing types when merging ([dd0a2cc](https://github.com/SRGSSR/pillarbox-web/commit/dd0a2cce3cd980c85f4d210c758757095be2214e)), closes [#375](https://github.com/SRGSSR/pillarbox-web/issues/375)


### Docs 📖

* fix link to .nvmrc documentation ([3c3eab2](https://github.com/SRGSSR/pillarbox-web/commit/3c3eab2367520e90d66f35bf47fe9f6a3b514b1b))

## [1.32.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.31.0...v1.32.0) (2026-02-25)


### New Features 🚀

* **srg-analytics:** allow passing analytics env via SRG specific opts ([842134d](https://github.com/SRGSSR/pillarbox-web/commit/842134d66b7e0baa4f7a3fae5634b2af9e11cec1))


### Chore 🧹

* introduce .nvmrc file to specify the recommended node version ([80f3e42](https://github.com/SRGSSR/pillarbox-web/commit/80f3e42fe8fc3ba378a847d453a7adaf682cdb53))

## [1.31.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.30.0...v1.31.0) (2026-01-30)


### New Features 🚀

* **srgssr-middleware:** set VTTCue id from data.urn when present ([bccbe18](https://github.com/SRGSSR/pillarbox-web/commit/bccbe18369ad5773b77f708d2aaceefe8d85e41f))

## [1.30.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.29.0...v1.30.0) (2026-01-28)


### New Features 🚀

* **srgssr-middleware:** add SRG SSR cues to text track as soon as possible ([a57ac95](https://github.com/SRGSSR/pillarbox-web/commit/a57ac95d5a12d2a64633a497df67a1fa32430d85))

## [1.29.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.28.0...v1.29.0) (2026-01-21)


### Refactor 🔩

* **srgssr-middleware:** deduplicate text track logic ([adc955d](https://github.com/SRGSSR/pillarbox-web/commit/adc955dac79853d67d9ad54543523599dcad47c8))


### New Features 🚀

* **srgssr-middleware:** initialize srgssr metadata text tracks by default ([22a7e5d](https://github.com/SRGSSR/pillarbox-web/commit/22a7e5dc7e2947c2ddc92623236ce01220b71ca9))

## [1.28.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.27.0...v1.28.0) (2026-01-16)


### New Features 🚀

* **monitoring:** add played ranges to error and status events ([de840d2](https://github.com/SRGSSR/pillarbox-web/commit/de840d2a485566ea0a15c4df786f4a65c2ee1d5f)), closes [#317](https://github.com/SRGSSR/pillarbox-web/issues/317)

## [1.27.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.26.0...v1.27.0) (2026-01-08)


### Enhancements and Bug Fixes 🐛

* reset tech before reloading source ([6330c24](https://github.com/SRGSSR/pillarbox-web/commit/6330c2468a5fd325be08c8279dac918c4d5caeda))


### New Features 🚀

* **media-composition:** add validFrom and validTo to main resources ([8d77d51](https://github.com/SRGSSR/pillarbox-web/commit/8d77d51e9b14058dc85451b148a56ba76fc02d74))

## [1.26.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.25.0...v1.26.0) (2025-12-01)


### New Features 🚀

* fix some rumansh translations ([7d8d3f5](https://github.com/SRGSSR/pillarbox-web/commit/7d8d3f56fac10739dfe00cb3aaa9ceabbe9dc2a9))


### Chore 🧹

* restore prepare script ([fbcd829](https://github.com/SRGSSR/pillarbox-web/commit/fbcd8294b34d7dbab4ef4c6137dbb01b36dca57a)), closes [#346](https://github.com/SRGSSR/pillarbox-web/issues/346)

## [1.25.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.24.1...v1.25.0) (2025-11-21)


### New Features 🚀

* **media-composition:** add description to main resources ([430cc1f](https://github.com/SRGSSR/pillarbox-web/commit/430cc1f9f15ba981040d8b345891c4400a29551f))


### Tests ✅

* **player:** mock undefined window.CSS.supports ([ef1dfcf](https://github.com/SRGSSR/pillarbox-web/commit/ef1dfcfc62b637395198c1c19b839c13a4828784))

## [1.24.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.24.0...v1.24.1) (2025-10-10)


### Enhancements and Bug Fixes 🐛

* text track display issue in minified builds ([73748af](https://github.com/SRGSSR/pillarbox-web/commit/73748af31b2323d09f9d90edf50eb56f573e2e8c)), closes [#341](https://github.com/SRGSSR/pillarbox-web/issues/341)

## [1.24.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.23.3...v1.24.0) (2025-10-03)


### New Features 🚀

* **media-composition:** expose spriteSheet property ([47a8a0c](https://github.com/SRGSSR/pillarbox-web/commit/47a8a0c04df045dced27e643e232db2c84c377cd)), closes [#339](https://github.com/SRGSSR/pillarbox-web/issues/339)

## [1.23.3](https://github.com/SRGSSR/pillarbox-web/compare/v1.23.2...v1.23.3) (2025-09-25)


### Enhancements and Bug Fixes 🐛

* **npm:** drm playback on safari ([3d71a55](https://github.com/SRGSSR/pillarbox-web/commit/3d71a555d74779a8d4e7008fee84036c20aa0cbe))

## [1.23.2](https://github.com/SRGSSR/pillarbox-web/compare/v1.23.1...v1.23.2) (2025-09-11)


### Enhancements and Bug Fixes 🐛

* exports.types in package.json for correct typescript entry point ([2bdc2fd](https://github.com/SRGSSR/pillarbox-web/commit/2bdc2fd5d4fc573c47987f4bab1c3ce427627d08))


### Docs 📖

* adds a tutorial on how to integrate ecma scripts modules through a CDN ([faad1f9](https://github.com/SRGSSR/pillarbox-web/commit/faad1f9bbc44775ac21f43f586c5029eb703aea1)), closes [#333](https://github.com/SRGSSR/pillarbox-web/issues/333) [#331](https://github.com/SRGSSR/pillarbox-web/issues/331)
* remove note about yarn deduplication issue with video.js ([d23c1cb](https://github.com/SRGSSR/pillarbox-web/commit/d23c1cb7363460d0c06d02dfd5507abc08e6d3b4)), closes [#222](https://github.com/SRGSSR/pillarbox-web/issues/222)


### CI 🔁

* upgrade node version to 22 in ci workflow ([209577d](https://github.com/SRGSSR/pillarbox-web/commit/209577d7a35f259d29370b20e283ad9ae6ba8d3d))

## [1.23.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.23.0...v1.23.1) (2025-07-25)


### Enhancements and Bug Fixes 🐛

* **pillarbox-monitoring:** undefined getVideoPlaybackQuality ([598639d](https://github.com/SRGSSR/pillarbox-web/commit/598639db914fb1f773abf10224d56fa55149586e))

## [1.23.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.22.0...v1.23.0) (2025-07-23)


### New Features 🚀

* **build:** unify export strategy across ESM, UMD, and CJS builds ([9d49ead](https://github.com/SRGSSR/pillarbox-web/commit/9d49ead29f42c1564723d76113e7752f176541be)), closes [#310](https://github.com/SRGSSR/pillarbox-web/issues/310)

## [1.22.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.21.2...v1.22.0) (2025-07-03)


### New Features 🚀

* move video.js to peer dependencies ([b0bded8](https://github.com/SRGSSR/pillarbox-web/commit/b0bded8abf89c35ab0f1589bc5821b65ee3b43a5))

## [1.21.2](https://github.com/SRGSSR/pillarbox-web/compare/v1.21.1...v1.21.2) (2025-05-27)


### Enhancements and Bug Fixes 🐛

* **github-actions:** github page workflow ([1b6c9bb](https://github.com/SRGSSR/pillarbox-web/commit/1b6c9bb10e2d2a139b6eeed235582e5c9743d3ea)), closes [#309](https://github.com/SRGSSR/pillarbox-web/issues/309)

## [1.21.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.21.0...v1.21.1) (2025-05-22)


### Enhancements and Bug Fixes 🐛

* **media-composition:** remove chapters if the media is not type of EPISODE ([caafece](https://github.com/SRGSSR/pillarbox-web/commit/caafece619f210f972f27b1d679aba7b964110fb)), closes [#321](https://github.com/SRGSSR/pillarbox-web/issues/321) [#146](https://github.com/SRGSSR/pillarbox-web/issues/146) [/github.com/SRGSSR/pillarbox-documentation/issues/146#issuecomment-2883013095](https://github.com/SRGSSR//github.com/SRGSSR/pillarbox-documentation/issues/146/issues/issuecomment-2883013095)

## [1.21.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.20.0...v1.21.0) (2025-04-28)


### New Features 🚀

* **lang:** add VPN blocking reason ([ffc3b4d](https://github.com/SRGSSR/pillarbox-web/commit/ffc3b4d2e7b33b1e54a2ba9ba3ba189c59d676d0)), closes [#311](https://github.com/SRGSSR/pillarbox-web/issues/311)

## [1.20.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.19.1...v1.20.0) (2025-04-14)


### New Features 🚀

* **pillarbox-monitoring:** add subtitles and audio track language ([abd50ce](https://github.com/SRGSSR/pillarbox-web/commit/abd50ce64470bc69054694b2208661e8a9a5c306)), closes [#305](https://github.com/SRGSSR/pillarbox-web/issues/305)

## [1.19.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.19.0...v1.19.1) (2025-04-10)


### Enhancements and Bug Fixes 🐛

* **layout:** progress bar displayed in tiny/x-small on live stream without DVR ([3f6641b](https://github.com/SRGSSR/pillarbox-web/commit/3f6641b89326bfaaa01fdc1b7f8cecee94b786dc))

## [1.19.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.18.0...v1.19.0) (2025-04-01)


### New Features 🚀

* **media-composition:** add media container ([c55af4a](https://github.com/SRGSSR/pillarbox-web/commit/c55af4a95ade0da60c028a03efb8c4997d8aae55))

## [1.18.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.17.0...v1.18.0) (2025-03-14)


### New Features 🚀

* make analytics, data source and monitoring classes public ([48a2e3f](https://github.com/SRGSSR/pillarbox-web/commit/48a2e3f20eae75d148b4129931030f2f6178831f)), closes [#297](https://github.com/SRGSSR/pillarbox-web/issues/297)


### Styles 🎨

* **data-provider:** update import statement and remove `ignore` tag ([af49990](https://github.com/SRGSSR/pillarbox-web/commit/af499903513db677cf827265e3c4188e90c8844f))
* **media-composition:** move typedef to the beginning of the file ([9617ca6](https://github.com/SRGSSR/pillarbox-web/commit/9617ca63a587d0ff56e9baa459d2dbf4fed2ce52))
* **player:** update import statement ([cf0f94f](https://github.com/SRGSSR/pillarbox-web/commit/cf0f94f9e802cf2ecb2c61c75b0437b730545a9b))
* **srgssr-middleware:** update import statement ([1d511e2](https://github.com/SRGSSR/pillarbox-web/commit/1d511e269ef1a83481afea4cda953d86eaee99b9))

## [1.17.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.16.0...v1.17.0) (2025-01-31)


### New Features 🚀

* **remaining-time-display:** displays remaining time in x-small or tiny ([7ccf660](https://github.com/SRGSSR/pillarbox-web/commit/7ccf6600ad1ed5af14ae0c70c0ce32d625b20857))

## [1.16.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.15.2...v1.16.0) (2025-01-24)


### New Features 🚀

* **progress-control:** remove play progress time tooltip ([6b3c0a4](https://github.com/SRGSSR/pillarbox-web/commit/6b3c0a459b27a05160611707614213efa24ade0c))


### Chore 🧹

* **npm:** update to video.js and videojs-contrib-eme ([75d9b88](https://github.com/SRGSSR/pillarbox-web/commit/75d9b88243959f61d9df802bc3700a30e740a78d))


### Enhancements and Bug Fixes 🐛

* **srgssr-middleware:** geoblocked mediaComposition without resourceList ([66328dc](https://github.com/SRGSSR/pillarbox-web/commit/66328dcf24b0c2819cb595dbda4d7e2754a5e3be))

## [1.15.2](https://github.com/SRGSSR/pillarbox-web/compare/v1.15.1...v1.15.2) (2024-12-16)


### Enhancements and Bug Fixes 🐛

* **pillarbox-monitoring:** inconsistent error name value ([0e311be](https://github.com/SRGSSR/pillarbox-web/commit/0e311be4eb32e65fedefbb168bab6aa87daa258b)), closes [#283](https://github.com/SRGSSR/pillarbox-web/issues/283)

## [1.15.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.15.0...v1.15.1) (2024-10-31)


### Enhancements and Bug Fixes 🐛

* update urls for custom domain setup ([d369998](https://github.com/SRGSSR/pillarbox-web/commit/d3699985d686277b8195503e28b48287b7ce484b))

## [1.15.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.14.1...v1.15.0) (2024-10-29)


### New Features 🚀

* **analytics:** track the type of audio track ([cda0d7a](https://github.com/SRGSSR/pillarbox-web/commit/cda0d7a913c7c31852aaeb9ccd921ca3b957bc53)), closes [#265](https://github.com/SRGSSR/pillarbox-web/issues/265)


### Chore 🧹

* **build:** migrate build system from rollup and parcel to vite ([606126f](https://github.com/SRGSSR/pillarbox-web/commit/606126f7db269fdbb555a82ff9d34a53291b895b))
* **github-actions:** add registry url to release action ([5eee634](https://github.com/SRGSSR/pillarbox-web/commit/5eee634811399565b533b7bbe240808660cd7f21))

## [1.14.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.14.0...v1.14.1) (2024-10-22)


### Enhancements and Bug Fixes 🐛

* **pillarbox-monitoring:** remove severity property from error event ([614ed7f](https://github.com/SRGSSR/pillarbox-web/commit/614ed7f552ed7fc7953df1bdd22dda51ded30168)), closes [#277](https://github.com/SRGSSR/pillarbox-web/issues/277)

## [1.14.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.13.1...v1.14.0) (2024-10-14)


### Enhancements and Bug Fixes 🐛

* **pillarbox-monitoring:** invalid service URL ([acf45d4](https://github.com/SRGSSR/pillarbox-web/commit/acf45d47a1576f880fe85cc59b07fe82cf7ba822))
* **pillarbox-monitoring:** update endpoint url ([2b31e9b](https://github.com/SRGSSR/pillarbox-web/commit/2b31e9baab6691ca3d0dbdd81872622626d55f16))
* **pillarbox-monitoring:** use capital case to align with spec ([4778d43](https://github.com/SRGSSR/pillarbox-web/commit/4778d432965ce38487ac4a2b7bf626fdc8f81b7e))


### New Features 🚀

* add playback monitoring ([e867456](https://github.com/SRGSSR/pillarbox-web/commit/e867456cb12cdc6c61b1395ee593056efdd839d2)), closes [#262](https://github.com/SRGSSR/pillarbox-web/issues/262)
* **pillarbox-monitoring:** add frame drops ([ec67109](https://github.com/SRGSSR/pillarbox-web/commit/ec671098a5c4751db69d8e235643050b175356e1)), closes [#269](https://github.com/SRGSSR/pillarbox-web/issues/269)


### Tests ✅

* rename test/analytics folder to test/trackers ([d1c85c2](https://github.com/SRGSSR/pillarbox-web/commit/d1c85c2acbe7792aa86e97c0fc5498213db4b722))

## [1.13.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.13.0...v1.13.1) (2024-09-30)


### Enhancements and Bug Fixes 🐛

* **srgssr-middleware:** add missing return statement for DRM check ([210bfaf](https://github.com/SRGSSR/pillarbox-web/commit/210bfafe08503872209caf79b37ee6aeafba4e3e))

## [1.13.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.12.2...v1.13.0) (2024-07-08)


### New Features 🚀

* **lang:** add journalistic blocking reason ([b6b5ada](https://github.com/SRGSSR/pillarbox-web/commit/b6b5adaab39453f9b5058b111278f5044a3b23d9)), closes [#253](https://github.com/SRGSSR/pillarbox-web/issues/253)

## [1.12.2](https://github.com/SRGSSR/pillarbox-web/compare/v1.12.1...v1.12.2) (2024-07-02)


### Enhancements and Bug Fixes 🐛

* publish pillarbox-web to npm ([895e5fd](https://github.com/SRGSSR/pillarbox-web/commit/895e5fdb6aba8cd143e89b1c44185710e5a58114)), closes [#260](https://github.com/SRGSSR/pillarbox-web/issues/260)


### Docs 📖

* fix link to `pillarbox-web-demo` in `README.md` ([72417f4](https://github.com/SRGSSR/pillarbox-web/commit/72417f43ee436ddb58f39241237248037ea90897))
* remove crossorigin attribute from video-js tag in the examples ([25308cd](https://github.com/SRGSSR/pillarbox-web/commit/25308cd4eeb3747ec09d9193c2345f61c431c07a))

## [1.12.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.12.0...v1.12.1) (2024-04-30)


### Enhancements and Bug Fixes 🐛

* add 'core' export and mapping for single files ([e8612a7](https://github.com/SRGSSR/pillarbox-web/commit/e8612a7a1d9ee7d28b6678fdedd012971c919dbc))

## [1.12.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.11.1...v1.12.0) (2024-04-26)


### Docs 📖

* link to pillarbox-web-suite ([29bd933](https://github.com/SRGSSR/pillarbox-web/commit/29bd933b6e1a7fe0a73280e29ab5fd467b752b1a))


### New Features 🚀

* add exports field to package.json ([cadf774](https://github.com/SRGSSR/pillarbox-web/commit/cadf77437eae17248aa28737eeaf8ea645135341))

## [1.11.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.11.0...v1.11.1) (2024-04-24)


### Enhancements and Bug Fixes 🐛

* **media-composition:** remove audio chapters ([48e3c6d](https://github.com/SRGSSR/pillarbox-web/commit/48e3c6dfe4406fa4ecb81ac32cf1b8f4d780c915)), closes [#245](https://github.com/SRGSSR/pillarbox-web/issues/245)

## [1.11.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.10.0...v1.11.0) (2024-04-15)


### New Features 🚀

* **srgssr-middleware:** allow overriding of resource properties ([7e12ef7](https://github.com/SRGSSR/pillarbox-web/commit/7e12ef7a6be61bd7107e33121c98e22198078e08))


### Chore 🧹

* **npm:** update video.js to v8.11.8 ([31724d7](https://github.com/SRGSSR/pillarbox-web/commit/31724d743d82988909ae56453c9918279ce6d61f))

## [1.10.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.9.0...v1.10.0) (2024-04-03)


### New Features 🚀

* add custom data handler ([7d924a4](https://github.com/SRGSSR/pillarbox-web/commit/7d924a4be669117497e235220b5e4f8c7b07eda3)), closes [#241](https://github.com/SRGSSR/pillarbox-web/issues/241)


### Docs 📖

* improve api documentation ([cc47173](https://github.com/SRGSSR/pillarbox-web/commit/cc47173e1ef87953b2ac42573c6b451b7952cd11))
* link theme editor in the documentation ([820b6e5](https://github.com/SRGSSR/pillarbox-web/commit/820b6e51097988b7d294b9bf1683f03cd7204f10))

## [1.9.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.8.0...v1.9.0) (2024-03-28)


### New Features 🚀

* **player:** add playedPercent and playedRanges helpers ([bbf6049](https://github.com/SRGSSR/pillarbox-web/commit/bbf60496b2a551f5b76fb4c40aa0c774d3491a67))

## [1.8.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.7.0...v1.8.0) (2024-03-28)


### New Features 🚀

* **player:** add seekableRanges helper function ([5030afe](https://github.com/SRGSSR/pillarbox-web/commit/5030afefbcda1bbec4975cc2b10ed55cb775ac1b))

## [1.7.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.6.0...v1.7.0) (2024-03-28)


### New Features 🚀

* **player:** add bufferedRanges helper function ([c3094c1](https://github.com/SRGSSR/pillarbox-web/commit/c3094c19dfb632ab5e987dc1936304d8332d304b)), closes [/github.com/videojs/http-streaming/issues/1369#issuecomment-1475965185](https://github.com/SRGSSR//github.com/videojs/http-streaming/issues/1369/issues/issuecomment-1475965185)

## [1.6.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.5.0...v1.6.0) (2024-03-22)


### Docs 📖

* add tutorial for middleware options ([094f51c](https://github.com/SRGSSR/pillarbox-web/commit/094f51cefe427017a92b2b0e1300f4532b17e738))


### New Features 🚀

* add URL handler ([4b1be76](https://github.com/SRGSSR/pillarbox-web/commit/4b1be76e5981c2df2006ed4126876a6a2554210d))

## [1.5.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.4.3...v1.5.0) (2024-03-22)


### New Features 🚀

* add pillarbox-js css as main theme ([a18e19d](https://github.com/SRGSSR/pillarbox-web/commit/a18e19dfbdcb6e7799d302359d3ed5aeebe7354a))


### Chore 🧹

* **bundle:** add babel transpilation ([cedf945](https://github.com/SRGSSR/pillarbox-web/commit/cedf945c6f215040af2668e1ed303092f46f8795)), closes [#230](https://github.com/SRGSSR/pillarbox-web/issues/230)


### Docs 📖

* add custom events tutorial ([6243382](https://github.com/SRGSSR/pillarbox-web/commit/624338251f554c0b44d3027b2e8a859dd819b04d))
* default fill option value ([84c1ffc](https://github.com/SRGSSR/pillarbox-web/commit/84c1ffcb07af5fae67b9de41dc6c51b5f9f015ee))

## [1.4.3](https://github.com/SRGSSR/pillarbox-web/compare/v1.4.2...v1.4.3) (2024-03-18)


### Enhancements and Bug Fixes 🐛

* **srgssr-middleware:** incompatibility of older browsers with nullish coalescing ([b739502](https://github.com/SRGSSR/pillarbox-web/commit/b73950201b96cdbe5480ca512a29242b83c8027b))


### Chore 🧹

* **npm:** add packge lock to semantic release config file ([0d1a1c3](https://github.com/SRGSSR/pillarbox-web/commit/0d1a1c350fd89f9690a99de7903b5e500f62dc41))

## [1.4.2](https://github.com/SRGSSR/pillarbox-web/compare/v1.4.1...v1.4.2) (2024-03-15)


### Enhancements and Bug Fixes 🐛

* **control-bar:** end value in align-items is not compatible with old Safari ([e7f7637](https://github.com/SRGSSR/pillarbox-web/commit/e7f7637cfefdb034367ae81fa334aad7fc5d6294))

## [1.4.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.4.0...v1.4.1) (2024-03-15)


### Enhancements and Bug Fixes 🐛

* **srgssr-middleware:** safari stalls at end of blocked segment ([c0f5105](https://github.com/SRGSSR/pillarbox-web/commit/c0f5105a64b501919a374d757b471c9ba4000a5c))


### Docs 📖

* update known issues for yarn ([8629f66](https://github.com/SRGSSR/pillarbox-web/commit/8629f66740f7e9437e46880a5908323e64973299)), closes [#222](https://github.com/SRGSSR/pillarbox-web/issues/222)

## [1.4.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.3.0...v1.4.0) (2024-03-14)


### New Features 🚀

* **srgssr-middleware:** add custom text tracks cuechange event proxy ([e2d2762](https://github.com/SRGSSR/pillarbox-web/commit/e2d27624da8c5ab3e79ed2d939203cf117d65b0c))

## [1.3.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.2.1...v1.3.0) (2024-03-14)


### New Features 🚀

* activate fill option by default ([6ecfbe6](https://github.com/SRGSSR/pillarbox-web/commit/6ecfbe6ac56452c7f8a72479eb6b90b145ba41f8))


### Enhancements and Bug Fixes 🐛

* initialize default plugins in player.js ([eaf0d2f](https://github.com/SRGSSR/pillarbox-web/commit/eaf0d2fe25d2407ece97b0b77edb8bf160c2ae08))


### Docs 📖

* fixed npm install command in the readme ([445a2ac](https://github.com/SRGSSR/pillarbox-web/commit/445a2ac4a1064747a866379afa3736e6840c5fd6))
* update types and documentation ([d3771b4](https://github.com/SRGSSR/pillarbox-web/commit/d3771b4a5371f2fc00b5cb0fe0510d87f741ce52)), closes [#216](https://github.com/SRGSSR/pillarbox-web/issues/216)

## [1.2.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.2.0...v1.2.1) (2024-03-04)


### Enhancements and Bug Fixes 🐛

* **srgssr-middleware:** text tracks do not load on safari ([d136f2e](https://github.com/SRGSSR/pillarbox-web/commit/d136f2e221c3f7090625946e420f4814d71ddc31))

## [1.2.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.1.1...v1.2.0) (2024-03-04)


### Refactor 🔩

* **srgssr-middleware:** simplifies middleware ([9fb933f](https://github.com/SRGSSR/pillarbox-web/commit/9fb933fe50a9ab0e18b7d997ef659b6c942b73b5)), closes [#215](https://github.com/SRGSSR/pillarbox-web/issues/215)


### New Features 🚀

* **mediaComposition:** expose media title and image url ([76ecb2b](https://github.com/SRGSSR/pillarbox-web/commit/76ecb2bc2fa18c143388ded7707d8078862f86cd))

## [1.1.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.1.0...v1.1.1) (2024-02-29)


### Enhancements and Bug Fixes 🐛

* typings generation for the player ([ea1ed09](https://github.com/SRGSSR/pillarbox-web/commit/ea1ed098ef2c9034f0d6144e729e862bad221d17))

## [1.1.0](https://github.com/SRGSSR/pillarbox-web/compare/v1.0.1...v1.1.0) (2024-02-23)


### Refactor 🔩

* **srgssr-middleware:** move srgssr specific options declaration ([1138f89](https://github.com/SRGSSR/pillarbox-web/commit/1138f8928193f7c748824c3c3d6e68127aaeba4c))
* **srgssrg-middleware:** extraction of duplicated code in text tracks ([4ff0bc8](https://github.com/SRGSSR/pillarbox-web/commit/4ff0bc838c759cf89de1e688b854d334292c8cb5))


### New Features 🚀

* **mediaComposition:** exposes the media URN through the main resources ([4b4c5a5](https://github.com/SRGSSR/pillarbox-web/commit/4b4c5a50d2504b44c9b39d411b182e72ee62c565))
* **srgssr-middleware:** add blocked segments support ([ad4e906](https://github.com/SRGSSR/pillarbox-web/commit/ad4e906b1f286488ab3aa0562f8716b9c2c63f25)), closes [#211](https://github.com/SRGSSR/pillarbox-web/issues/211)
* **srgssr-middleware:** add chapters support ([62ff02a](https://github.com/SRGSSR/pillarbox-web/commit/62ff02a4cbf29ff9ba857efcc27f3e3e1c6c9832)), closes [#204](https://github.com/SRGSSR/pillarbox-web/issues/204)
* **srgssr-middleware:** add intervals support ([00ad42c](https://github.com/SRGSSR/pillarbox-web/commit/00ad42c1fd6672baf93116ffec857dab6ad7adac)), closes [#212](https://github.com/SRGSSR/pillarbox-web/issues/212)
* **srgssr-middleware:** add support for remote subtitles ([dbe9eb4](https://github.com/SRGSSR/pillarbox-web/commit/dbe9eb4a6be49919fc1181aa971078e21f7f8295)), closes [#203](https://github.com/SRGSSR/pillarbox-web/issues/203)


### CI 🔁

* add pull request previews ([a50f20d](https://github.com/SRGSSR/pillarbox-web/commit/a50f20d746a0999870b324c69ff92facf56f4d4d)), closes [#196](https://github.com/SRGSSR/pillarbox-web/issues/196)


### Docs 📖

* **analytics:** add tracking limitations section to known issues ([a69c916](https://github.com/SRGSSR/pillarbox-web/commit/a69c916934b3c0f1be2735f2668a4610a45f2431)), closes [#208](https://github.com/SRGSSR/pillarbox-web/issues/208)

## [1.0.1](https://github.com/SRGSSR/pillarbox-web/compare/v1.0.0...v1.0.1) (2024-02-13)


### Enhancements and Bug Fixes 🐛

* **css:** bundle videojs css in pillarbox theme ([4b60c6d](https://github.com/SRGSSR/pillarbox-web/commit/4b60c6d0c007b51df472c3b79fbe171ed49072f5)), closes [#202](https://github.com/SRGSSR/pillarbox-web/issues/202)
* **types:** export player class in main typings entry point ([b7d91a7](https://github.com/SRGSSR/pillarbox-web/commit/b7d91a7803fb9ef219da2ae86cfdb786497892b2)), closes [#205](https://github.com/SRGSSR/pillarbox-web/issues/205)


### Docs 📖

* update quick start guide ([8353dd8](https://github.com/SRGSSR/pillarbox-web/commit/8353dd8e7d7943d3a9f3ea5b171ac71c31f59116))

## 1.0.0 (2024-02-09)


### Enhancements and Bug Fixes 🐛

* **analytics:** use new textrack API ([096234a](https://github.com/SRGSSR/pillarbox-web/commit/096234a9fdef752a4ed23f75b356b3c6ad71373f)), closes [#52](https://github.com/SRGSSR/pillarbox-web/issues/52)
* **data-provider:** onlyChapters parameter default value ([3da1e7f](https://github.com/SRGSSR/pillarbox-web/commit/3da1e7fe4f94b8da22017b1d567552c8936bf12a))
* demo page not working on github ([f0f303d](https://github.com/SRGSSR/pillarbox-web/commit/f0f303d9de5848df3d4abf1632dc904e963de6bf)), closes [#185](https://github.com/SRGSSR/pillarbox-web/issues/185)
* **media-composition:** missing block reason property ([bd1182f](https://github.com/SRGSSR/pillarbox-web/commit/bd1182f6ddcce35ef668184f234ae5389b7ae9af))
* **mediaComposition:** replace bu by vendor to comply with standard naming ([1fa3003](https://github.com/SRGSSR/pillarbox-web/commit/1fa300390bfbbb600a24a795433988e6d393b8e2))
* **pillarbox:** eme plugin name does not survive minification ([4df0b65](https://github.com/SRGSSR/pillarbox-web/commit/4df0b65cc94e1706ae5517b1d522bc8c45c4ea38))
* **player:** audio track disabled if no selection criteria met ([5e5880c](https://github.com/SRGSSR/pillarbox-web/commit/5e5880cd4268110028c4e897216c535359d31dae))
* **srg-analytics:** error when transitioning from URL to URN ([e8e213c](https://github.com/SRGSSR/pillarbox-web/commit/e8e213c17e991c5a1148e544e926b19c9fac5184))
* **srg-analytics:** playhead position is not updated ([336701e](https://github.com/SRGSSR/pillarbox-web/commit/336701eb332ebd01b756e72f021c84e414212d5c)), closes [#60](https://github.com/SRGSSR/pillarbox-web/issues/60)
* **srg-analytics:** seek event sent before first play in live streams with DVR ([9b59828](https://github.com/SRGSSR/pillarbox-web/commit/9b5982869be3a804b47b5dfdca92d812004b7a99))
* **srgssr-middleware:** akamai token generation ([0efdc6d](https://github.com/SRGSSR/pillarbox-web/commit/0efdc6daa456ee5409bd92dae50a17189ca2c273))
* **srgssr-middleware:** throw an error when the titleBar is disabled ([bde23b0](https://github.com/SRGSSR/pillarbox-web/commit/bde23b071dd882f5ea068b9c7e7412ee5f38b323))
* update build and distribution configuration ([9291ae7](https://github.com/SRGSSR/pillarbox-web/commit/9291ae7db5a1eff4bdae195be570f832e9841730)), closes [SRGSSR/pillarbox-web-demo#7](https://github.com/SRGSSR/pillarbox-web-demo/issues/7)


### Chore 🧹

* add .gitignore file ([75f2416](https://github.com/SRGSSR/pillarbox-web/commit/75f2416bb41c294426c7a98e07ef2fd461e4817b))
* add package.json file ([47d1a69](https://github.com/SRGSSR/pillarbox-web/commit/47d1a69f4be353e9d57ebd507d28d3823d6e46c0))
* add player test page ([11ee029](https://github.com/SRGSSR/pillarbox-web/commit/11ee029426ec6373e80ae9011ded212f8a1fbe31)), closes [#157](https://github.com/SRGSSR/pillarbox-web/issues/157)
* **commitlint:** add dependency and conf file ([60d02ae](https://github.com/SRGSSR/pillarbox-web/commit/60d02ae3d1a1212896a4685ddbd0d3ff58d93646))
* **demo:** remove demo ([8024491](https://github.com/SRGSSR/pillarbox-web/commit/802449179bb0576161db2bb6d83778eec8c512d7))
* **editorconfig:** maintain a consistent code style ([c92902d](https://github.com/SRGSSR/pillarbox-web/commit/c92902df1d5bd7ba5a124bf481fa93d6380b9040))
* **eslint:** add javascript linter ([e143460](https://github.com/SRGSSR/pillarbox-web/commit/e14346002042ea38583d2c1a4c5f9f49c9f3d7e8))
* **eslint:** allow unused vars ([fddf8f0](https://github.com/SRGSSR/pillarbox-web/commit/fddf8f0a58aa5f1cfc403e199046337140e77267))
* **eslint:** allow unused vars prefixed by _ ([7e14ad6](https://github.com/SRGSSR/pillarbox-web/commit/7e14ad6bfef19b81053914ecffe8713fe167003c))
* **eslint:** configuration update ([18b7717](https://github.com/SRGSSR/pillarbox-web/commit/18b771713c628c46f0230357b0e0a09cbbb744ae))
* **eslint:** disable complexity rule for test files ([19eb27c](https://github.com/SRGSSR/pillarbox-web/commit/19eb27c3097e2cf28d5537eda032075ae41a6043))
* **github-action:** add github page ([145feca](https://github.com/SRGSSR/pillarbox-web/commit/145fecaa521d1c4f30b27c750039e0a26fc3f7f8))
* **github-actions:** add code coverage ([a940e5d](https://github.com/SRGSSR/pillarbox-web/commit/a940e5d70a4b6d0cf1c405da0145854cf404aa27))
* **github-actions:** add Crowdin workflows ([7b34569](https://github.com/SRGSSR/pillarbox-web/commit/7b345698508bba8ea6ac8e2c137cbd7892a65976)), closes [#70](https://github.com/SRGSSR/pillarbox-web/issues/70)
* **github-actions:** add merge queue ([d78a692](https://github.com/SRGSSR/pillarbox-web/commit/d78a692a2d181f2b1f4d9a676bf8f7e023d5c3ac))
* **github-actions:** add pre-release and release configuration ([1fbdda1](https://github.com/SRGSSR/pillarbox-web/commit/1fbdda1622c38b309b1bb3bd0d9c53f934f1aff9))
* **github-actions:** add quality workflow ([a5a3a8b](https://github.com/SRGSSR/pillarbox-web/commit/a5a3a8b6d0f9d5ab1ad0e006601c3ca33f6b65a4))
* **github-actions:** enable npm package distribution ([c780b6e](https://github.com/SRGSSR/pillarbox-web/commit/c780b6e8ea2c163227d408f4638ec02b184b8c89))
* **github-actions:** publish selected pre-release tag as the latest dist-tag ([17254a7](https://github.com/SRGSSR/pillarbox-web/commit/17254a79a75e1c1a2765fba4d08d8d3474a169a0))
* **github-actions:** rename pre-release job ([8b9d3ac](https://github.com/SRGSSR/pillarbox-web/commit/8b9d3ac951cae1c0e1b6c9e3e28778c7082b64ad))
* **github:** add PR template file ([c158c7a](https://github.com/SRGSSR/pillarbox-web/commit/c158c7aec9e10e3649f6c669da0f398daef37404))
* **gitignore:** restore previous .gitignore ([14c0987](https://github.com/SRGSSR/pillarbox-web/commit/14c09870c65beb7cdd22c8910d760f677fb905cf))
* **husky:** add commitlint to commit-msg hook ([65a1647](https://github.com/SRGSSR/pillarbox-web/commit/65a16478856d7268e0070ea1e1f48e8a4b1e5de9))
* **husky:** add dev dependency ([8fd109e](https://github.com/SRGSSR/pillarbox-web/commit/8fd109e218a3e28632d02cc05321d5154bcd6231))
* **husky:** add pre-push hook ([540364d](https://github.com/SRGSSR/pillarbox-web/commit/540364dcece6984583ff52dd311a0dd998593855))
* **jest:** add jsdom environment ([a9340f1](https://github.com/SRGSSR/pillarbox-web/commit/a9340f15c936a66a5dd5816977be52f105925186))
* **npm:** add buffer dev dependency ([149c7d8](https://github.com/SRGSSR/pillarbox-web/commit/149c7d86395813a7e5841d9b6ea340de459eacb0))
* **npm:** add player page to github-page ([f895c4c](https://github.com/SRGSSR/pillarbox-web/commit/f895c4c7892eeecd3509acec116c5d4e2376005e))
* **npm:** add script to check for outdated packages ([6a04204](https://github.com/SRGSSR/pillarbox-web/commit/6a042045a2846d1532d796af2db7cc81b20b2ab9))
* **npm:** generate npm pack friendly compiled files ([ccccea0](https://github.com/SRGSSR/pillarbox-web/commit/ccccea04f945f26b79e3e7ad1e60b6214c094dfc)), closes [#42](https://github.com/SRGSSR/pillarbox-web/issues/42)
* **npm:** github page destination folder ([6c02a2b](https://github.com/SRGSSR/pillarbox-web/commit/6c02a2bae316008c6360c4eb1c373912ac9a8186))
* **npm:** script property update ([557536a](https://github.com/SRGSSR/pillarbox-web/commit/557536a479f0d5a17a72ebcc093b2a503071f1f7))
* **npm:** update dev dependencies ([ddceef3](https://github.com/SRGSSR/pillarbox-web/commit/ddceef307b48293f5ac463c43ca748289f3bc4b7)), closes [#181](https://github.com/SRGSSR/pillarbox-web/issues/181)
* **npm:** update dev dependencies ([03d5eb6](https://github.com/SRGSSR/pillarbox-web/commit/03d5eb60d11615fa38cd4e718e583b132f3c7bf1))
* **npm:** update dev dependencies ([023c897](https://github.com/SRGSSR/pillarbox-web/commit/023c89752957ca69b0da86fb27af14244c74e859))
* **npm:** update dev dependencies ([2c7f4b7](https://github.com/SRGSSR/pillarbox-web/commit/2c7f4b7e3185bb44eb30d1280877ed1a0e402865))
* **npm:** update semantic-release to version 23.0.0 ([7697dc7](https://github.com/SRGSSR/pillarbox-web/commit/7697dc7edc20db772f7d7ba0d795b9a280c17480)), closes [/github.com/SRGSSR/pillarbox-web/issues/181#issuecomment-1926655838](https://github.com/SRGSSR//github.com/SRGSSR/pillarbox-web/issues/181/issues/issuecomment-1926655838)
* **npm:** update to video.js version 8.10.0 ([edea680](https://github.com/SRGSSR/pillarbox-web/commit/edea680102bf0ae4ef45f4886bb72ce3b1392450))
* **npm:** update to video.js version 8.9.0 ([c786f8d](https://github.com/SRGSSR/pillarbox-web/commit/c786f8df80faf59f88a5ef04cd9ea93cd522bffb))
* **npm:** update video.js to v8.5.3 ([dd093c0](https://github.com/SRGSSR/pillarbox-web/commit/dd093c0e02c25afc0b826fc2014b6b06457ec35d))
* **npm:** update video.js to v8.6.1 ([c0a03cb](https://github.com/SRGSSR/pillarbox-web/commit/c0a03cb8c0f3df684e7e22cf6a74b936545aefd9))
* **npm:** update video.js to version 8.5.2 ([839d7bc](https://github.com/SRGSSR/pillarbox-web/commit/839d7bc1fee832f81635a4a34b97dfd61106cf11))
* **npm:** update videojs-contrib-eme to version 3.11.2 ([2a792a6](https://github.com/SRGSSR/pillarbox-web/commit/2a792a64798d4fd20e2ac2a6ef188eddf84df2d9))
* **package:** add extra configuration ([049c038](https://github.com/SRGSSR/pillarbox-web/commit/049c038bc7584401123900408f341411b7c2995a))
* **parcel:** add .parcel-cache to gitignore ([908f19a](https://github.com/SRGSSR/pillarbox-web/commit/908f19ac4b653f9b7f6fcd769ea961a48df293c1))
* **parcel:** add conf file ([7608af1](https://github.com/SRGSSR/pillarbox-web/commit/7608af17f206b33c1d6654b20dd064267a2e7dbd))
* **parcel:** add dev dependency ([6c27b9e](https://github.com/SRGSSR/pillarbox-web/commit/6c27b9e0b03bc358c4d9777e715c16263d090e38))
* **parcel:** configuration update ([15c2f26](https://github.com/SRGSSR/pillarbox-web/commit/15c2f26f125d7e4c5a6dbcb2a46bfe38f8571c15))
* **semantic-release:** add configuration ([3d3384d](https://github.com/SRGSSR/pillarbox-web/commit/3d3384d7e1fa3fb41ab53b5ce1726d2ac1d843fe))
* **semantic-release:** add dev dependency ([0fd6b34](https://github.com/SRGSSR/pillarbox-web/commit/0fd6b349ac9e75e71ecbbba4267bc0658dbc5276))
* **semantic-release:** add missing dev dependencies ([cf3b5c0](https://github.com/SRGSSR/pillarbox-web/commit/cf3b5c04b7a3dd628b7b67482c0cf68420a45c40))
* **semantic-release:** add script ([fc214b3](https://github.com/SRGSSR/pillarbox-web/commit/fc214b3b6ede67f68762acb164d08c1fd2a554db))
* **sematic-release:** add conf file ([eb77942](https://github.com/SRGSSR/pillarbox-web/commit/eb779428b22d839866b44098bfb41f96ac564d48))
* **stylelint:** add css linter ([47317ff](https://github.com/SRGSSR/pillarbox-web/commit/47317ffaadde611901c475f8dcdb2a12c79a6705))


### Docs 📖

* generate api documentation with jsdoc ([b74b7d0](https://github.com/SRGSSR/pillarbox-web/commit/b74b7d02494a02ebb96e1e32b5b20fb8ce15de2d)), closes [#186](https://github.com/SRGSSR/pillarbox-web/issues/186)
* move wiki articles to generated jsdoc site ([31ad0b5](https://github.com/SRGSSR/pillarbox-web/commit/31ad0b51bf2698900bf005e0784ef88f8b15c3b3))
* readme draft and contribution guide ([3e2feef](https://github.com/SRGSSR/pillarbox-web/commit/3e2feef2e9d60cfee2106b5eb6e03952314d6948))
* **srgssr-middleware:** update jsdoc parameters ([560035d](https://github.com/SRGSSR/pillarbox-web/commit/560035dcc45d770013e0654e9d01ab6a97877272))
* start position workaround for ios safari ([a13bd74](https://github.com/SRGSSR/pillarbox-web/commit/a13bd74bfb198c179c89b29d6988a35a15af998e))
* update function description ([0b72f37](https://github.com/SRGSSR/pillarbox-web/commit/0b72f37e4ade3614b5273c84505ac95f3081707c))


### Refactor 🔩

* apply suggested changes ([9471302](https://github.com/SRGSSR/pillarbox-web/commit/9471302eeb2504179dbd4d2dbdd8d0931e3a09f5))
* **data-provider:** readability of the getMediaCompositionByUrn function ([a540671](https://github.com/SRGSSR/pillarbox-web/commit/a54067119e0d3f19ca1e9a7981283f75a26bbbe3))
* **dataDrovider:** reverse the condition in getMediaCompositionByUrn ([865ff1b](https://github.com/SRGSSR/pillarbox-web/commit/865ff1b314695e6ff14de4368299f8dd42d7d8ec))
* **player:** update class extension ([4570755](https://github.com/SRGSSR/pillarbox-web/commit/4570755d729ce502cb704b5fa8df3f403c801b17))
* **srg-analytics:** simplifies mediaData detection condition ([bd73b8c](https://github.com/SRGSSR/pillarbox-web/commit/bd73b8ca67b35dc395ac3c63222ca98792831a43))
* use function instead of class ([c0c7a0f](https://github.com/SRGSSR/pillarbox-web/commit/c0c7a0fd837a578130fd2856c1d39db52b28c477)), closes [#182](https://github.com/SRGSSR/pillarbox-web/issues/182)


### New Features 🚀

* **analytics:** add support for tracking control ([548be84](https://github.com/SRGSSR/pillarbox-web/commit/548be84295af9eb472b08c086757467bda3c6abf)), closes [#32](https://github.com/SRGSSR/pillarbox-web/issues/32)
* **dataProviderService:** use IL 2.1 ([2401866](https://github.com/SRGSSR/pillarbox-web/commit/2401866995e21f19daf3bb5a7ffc09852b6a3344))
* **demo:** add demo page displaying pillarbox version ([579ff78](https://github.com/SRGSSR/pillarbox-web/commit/579ff787283321f2823569294a883659d9f5bb36))
* drm content playback ([c9d7394](https://github.com/SRGSSR/pillarbox-web/commit/c9d7394e010ebef91d763b79fa16d06f19c795b4)), closes [#27](https://github.com/SRGSSR/pillarbox-web/issues/27)
* **image:** adds scaling url generation ([5028de3](https://github.com/SRGSSR/pillarbox-web/commit/5028de3ff33cfb63a1b7b3a8df881b6208bea092))
* **lang:** add support for i18n ([ae0f02d](https://github.com/SRGSSR/pillarbox-web/commit/ae0f02d4011db87208cc30d07edbddd7d9b04319)), closes [#48](https://github.com/SRGSSR/pillarbox-web/issues/48)
* **mediaComposition:** add data model used by SRGSSR ([bdece55](https://github.com/SRGSSR/pillarbox-web/commit/bdece55a570a60856c089926d7521eaba26f43b9))
* **pillarbox:** add default options for pillarbox ([d2c14c9](https://github.com/SRGSSR/pillarbox-web/commit/d2c14c99a8014c35c0f30a2f14b81e0cb6111b21)), closes [#167](https://github.com/SRGSSR/pillarbox-web/issues/167)
* **pillarbox:** basic media playback ([4c3abe5](https://github.com/SRGSSR/pillarbox-web/commit/4c3abe5e4aef49efdf680dd90fb3e49a939e3c8d)), closes [#19](https://github.com/SRGSSR/pillarbox-web/issues/19)
* **pillarbox:** enable smooth seeking by default ([375ed92](https://github.com/SRGSSR/pillarbox-web/commit/375ed9277ae2119030e5b8535b462ecca8746682)), closes [#155](https://github.com/SRGSSR/pillarbox-web/issues/155)
* play unprotected SRG SSR contents from urns ([64e32b9](https://github.com/SRGSSR/pillarbox-web/commit/64e32b9c2dce821f5da5f26c6400f699db6ec08e)), closes [#24](https://github.com/SRGSSR/pillarbox-web/issues/24)
* **player:** add default css skin ([8045be6](https://github.com/SRGSSR/pillarbox-web/commit/8045be63ddcd7e66e9d92e83b76a20e6ac1d8a17)), closes [#165](https://github.com/SRGSSR/pillarbox-web/issues/165)
* **player:** simplifies audio track handling ([ef81d39](https://github.com/SRGSSR/pillarbox-web/commit/ef81d39767da1b60417caa3cc434605244d4667a)), closes [#38](https://github.com/SRGSSR/pillarbox-web/issues/38)
* **player:** simplifies text track handling ([865be77](https://github.com/SRGSSR/pillarbox-web/commit/865be77e21dbd1c7719b23c38ec04653c89eedc5)), closes [#35](https://github.com/SRGSSR/pillarbox-web/issues/35)
* split demo and migrate to rollup ([62acb36](https://github.com/SRGSSR/pillarbox-web/commit/62acb3668e2b6048acd17424d0910a1ffcbcaca0)), closes [#179](https://github.com/SRGSSR/pillarbox-web/issues/179) [SRGSSR/pillarbox-web-demo#1](https://github.com/SRGSSR/pillarbox-web-demo/issues/1)
* **srg-analytics:** enable debug mode on the fly ([7912233](https://github.com/SRGSSR/pillarbox-web/commit/79122336b64dd0b7d971049fb3800b8ce11eedc0))
* **srg-analytics:** standardize seek event tracking ([1089979](https://github.com/SRGSSR/pillarbox-web/commit/1089979082b12faa12671234243dc841f1eb5028)), closes [#36](https://github.com/SRGSSR/pillarbox-web/issues/36)
* **srgssr-middleware:** add support for SRG SSR blocking reasons ([02c13a4](https://github.com/SRGSSR/pillarbox-web/commit/02c13a4cc6a6d44c628a3479be856aea18f32669)), closes [#39](https://github.com/SRGSSR/pillarbox-web/issues/39)
* **srgssr-middleware:** filter incompatible resources ([c11d0a0](https://github.com/SRGSSR/pillarbox-web/commit/c11d0a00af001fc2df63ca70e1c36d3230c80a25))
* **srgssr-middleware:** handle custom mediaData ([07e5b2d](https://github.com/SRGSSR/pillarbox-web/commit/07e5b2d93abc77d6764c327a212a55ba2d9b8a57)), closes [#32](https://github.com/SRGSSR/pillarbox-web/issues/32)
* **srgssr-middleware:** use metadata instead of cause when an error occurs ([06ea595](https://github.com/SRGSSR/pillarbox-web/commit/06ea59502a3d88e9af89d443c6a8def877d0a022))
* token-protected content playback ([45be2df](https://github.com/SRGSSR/pillarbox-web/commit/45be2dfa13eb36915a7e237aec81dbebdb615c19)), closes [#28](https://github.com/SRGSSR/pillarbox-web/issues/28)


### Styles 🎨

* **babel:** add blank line ([742aeec](https://github.com/SRGSSR/pillarbox-web/commit/742aeecb3bc92ca14bb05212ebd33101a37c482a))
* **srg-analytics:** fix test case indentation ([b187428](https://github.com/SRGSSR/pillarbox-web/commit/b187428e6107008cda9414d644e90b419e1ebfa1))


### Tests ✅

* **pillarbox:** player initialization ([56ee947](https://github.com/SRGSSR/pillarbox-web/commit/56ee94712d512771fc025777e2e7d5b98df95d3e))
* **pillarbox:** the class version ([639671f](https://github.com/SRGSSR/pillarbox-web/commit/639671ffb42a6e7bc4fca0bbc3167d4b06de8155))
