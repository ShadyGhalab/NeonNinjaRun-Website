# Corrective publish after rounds 61–70

Run 46698552388 passed source checks but stopped during Astro compilation at combat.astro. Extracted combat, recovery, media and academy card rendering into small components and moved computed fields into frontmatter. Simplified mode and release list rendering. Added a preflight using the existing lockfile's Astro compiler and esbuild to report failures across all .astro templates; no new dependencies or automatic CI. The full Astro build and public revision checks remain required.

Concurrent PR #30 (OpenSEO) is preserved. Its external combat playback script is retained. The next publish includes all merged SEO changes as well as rounds 41–70.

Run 46699763775 preflight confirmed that all templates except index.astro compile. The generated code truncated a string immediately before imports placed after the highlights array. Move all homepage imports to the top of frontmatter, preserving the concurrent SEO title and content.
