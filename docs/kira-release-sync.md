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
