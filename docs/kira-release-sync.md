# KIRA: Golden Shadow website sync — 2026-12-01

## Sources
- Public App Store listing: https://apps.apple.com/us/app/kira-golden-shadow/id6766583123 (version 2.6, November 9; iPhone/iPad, iOS/iPadOS 17.6+, 22 languages).
- Native repository: ShadyGhalab/Neon-Ninja---Kira at d14ff8eac444861c9e650a55943354d56659c0e8.
- fastlane/metadata/en-US/{name,description,release_notes}.txt, Neon Ninja Run/Managers/StoreManager.swift (Full Game is the only offer for new customers in the inspected source; legacy IDs retained for restoration), GameModeManager.swift.
- Rebrand/campaign commits 1d55fab3b1941e7fdc7ed62142864166587ad5cb and 38432dc01ec9924db5c0b628718ea6b66720a713.

## Media provenance
The following files are byte-identical copies; Git blob SHAs checked after transfer. Native captures are labeled development previews, not guaranteed final release screenshots.

| Website file | Native repository path | Git blob SHA |
|---|---|---|
| public/images/kira-app-icon.png | output/branding/app-icons-2026-10-23/compiled-icon-preview.png | a79b1a850d90777f9d12fedbf1277910dff46590 |
| public/images/kira-preview-poster.jpg | fastlane/approval/marketing-preview-v7-2026-10-24/poster.jpg | 20a60f3091c91e1933d05be92e6201d09ec96519 |
| public/images/repository-preview/dodge-the-shot.png | fastlane/approval/iphone-required-final/interactive-combat/01-dodge-the-shot.png | 1b0636f74f98208a5b0a0f987ea11b95e932dd6c |
| public/images/repository-preview/parry-counter.png | fastlane/approval/iphone-required-final/interactive-combat/04-parry-counter.png | ef261eead7f370ec9f659b1d3e22a25f82d5376a |
| public/images/repository-preview/boss-rhythm.png | fastlane/approval/iphone-required-final/interactive-combat/06-boss-rhythm.png | cbf24ca15c85ca2e95f6ae2b754a812f44b04336 |
| public/images/repository-preview/jump-the-slam.png | fastlane/approval/iphone-required-final/interactive-combat/03-jump-the-slam.png | 3efd714ef4169e3c3cc0198d16f2fd0de524f2bb |

The full-size native app icon and launch backdrop returned empty binary payloads through the current connection; use the compiled icon preview for the site and the source marketing poster for the hero. Large final video and storefront screenshots were not transferred. Existing chapter and combat video captures are retained as development previews. Before publishing, review all images in the browser, validate mobile layout and contrast, and test the optional parry exercise, screenshot dialog, local build and links. Manual publishing only; no automatic CI changes. Legal text is preserved except product identity; this is not a legal review.


## Ten-round follow-up (2026-12-01)

Public App Store version 2.7 was verified on December 1, 2026. The inspected native project still reports marketing version 2.5; therefore release 2.7 changes are drawn from the public listing rather than attributed to an unverified native source build. The native `Chapter.swift`, `PlayerProgress.swift`, `StoreView.swift`, `ChapterMastery.swift`, `SettingsView.swift` and `AccessibilityManager.swift` supply campaign, purchase, progression and settings details. Full Game is the only offer exposed to new customers in the inspected code; the public listing still contains legacy IAP entries. Do not claim full VoiceOver support or assume all legacy products are removed.

Additional byte-identical assets:

| Website file | Native path under fastlane/approval/ | Git blob SHA |
|---|---|---|
| public/images/repository-preview/awakening-grove.png | daylight-store-2026-10-15/delivery/screenshots/en-US/iPhone 17 Pro-03-awakening-grove.png | 140c1cdbdb999b884605acf5cee4fd19f9c52028 |
| public/images/repository-preview/volcanic-depths.png | daylight-store-2026-10-15/delivery/screenshots/en-US/iPhone 17 Pro-05-volcanic-depths.png | 4787f47eb12c994be0f3666b7a6ab990b1ea35c2 |
| public/images/repository-preview/sunset-beach.png | daylight-store-2026-10-15/delivery/screenshots/en-US/iPhone 17 Pro-01-sunset-beach.png | 2bf36d7eee0a7a829813d334496c69255de4bba4 |
| public/images/repository-preview/nexus-prime.png | iphone-required-final/enemy-polish/screenshots/en-US/iPhone 17 Pro-02-nexus-prime.png | 9934ce56f521abb4d0d9827b262db8d922a3fdf5 |
| public/images/repository-preview/boss-checkpoint.png | iphone-required-final/gameplay-flow/03-boss-checkpoint.png | d61504a88d301ada4ddb4cd66ef8a33c615b739b |
| public/media/dodge-the-shot.mp4 | iphone-required-final/interactive-combat/01-dodge-the-shot.mp4 | b3d56002dc8f66dc3c9e0b9e950b365dc07ea9ed |
| public/media/parry-counter.mp4 | iphone-required-final/interactive-combat/04-parry-counter.mp4 | 981c63c0d1d3b74864499e21b40915dfedcc4ebc |
| public/media/boss-rhythm.mp4 | iphone-required-final/interactive-combat/06-boss-rhythm.mp4 | 135b32305d661579d5237106e1d6862dcba6f137 |

## Local review checklist

- Run `npm ci`, `npm run check:build`, and `npm run preview`.
- At 320, 390, 768, 1024 and 1440 px, check headline wrapping, navigation, arc cards, chapter gallery, clips, guide and FAQ.
- Use keyboard only to test the menu, 11-image gallery, enlarged image scroll, Escape and focus restoration; exercise untimed and timed browser practice.
- Verify visual content, audio/captions and public suitability of all development previews. Preview clips require deliberate playback, are muted by default, and have short written summaries. Audio and captions have not been independently reviewed.
- Confirm iPhone/iPad App Store links, correct regional purchase offer and privacy/support content. Manual publishing only.

## Rounds 21–30 (December 1, 2026)

App Store version 2.7 was released November 20, 2026. The US listing showed Action, 236.4 MB, 9+, and 22 languages when checked. Native `Chapter.swift` supplied the chapter mechanics and boss labels; these are hidden as optional spoilers. Touch controls were checked against `TouchControlsOverlay.swift`. Do not treat development footage as the final store trailer.

| Website asset | Native source under fastlane/approval/iphone-required-final/ | Verified Git blob |
|---|---|---|
| public/images/repository-preview/break-the-guard.png | interactive-combat/02-break-the-guard.png | 1320e32f9d0c0a1771707f4f183da81bb8baf17b |
| public/images/repository-preview/timed-hazards.png | interactive-combat/05-timed-hazards.png | 4771cbcf4ffc5dbdafeb774f97ddfc90fc1704d7 |
| public/media/break-the-guard.mp4 | interactive-combat/02-break-the-guard.mp4 | 34b840246d33b2c6db30d16048c19628340f95db |
| public/media/jump-the-slam.mp4 | interactive-combat/03-jump-the-slam.mp4 | 8511989bc5f2c9b6739f6c478efa27e719719a9c |
| public/media/timed-hazards.mp4 | interactive-combat/05-timed-hazards.mp4 | db2ea592c650b6cc15668dbf31702f6224097713 |
| public/images/repository-preview/three-hearts.png | gameplay-flow/01-full-health.png | 98420c204b7490442f78dde003cc6ff4bd09177e |
| public/images/repository-preview/hit-recovery.png | gameplay-flow/02-recovery.png | 7a18e20a948bc442ac52769d90459dc437918a73 |

The eye-laser image did not transfer; no placeholder or unverified image was added. Full browser/build checks remain required before publication.
