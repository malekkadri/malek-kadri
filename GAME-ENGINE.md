# Game engine V13

The Phaser scene owns the simulation clock after successful initialization. A shared 60 Hz fixed-step simulation integrates velocity using a standalone Phaser Arcade body and manually stepped world. The result is then constrained by the existing authored walkable polygons/solid footprints, since rectangular Arcade collision shapes alone do not match the illustrated rooms. Classic rendering and the same deterministic floor solver remain available if Phaser fails. The fallback requestAnimationFrame does not advance the simulation while Phaser is active.

Performance: cached world dimensions, bounded catch-up work, one position update per simulation frame, no layout reads in the movement loop, Eco mode (75% canvas resolution on demand and less decorative motion; coarse-pointer devices default to Eco). Not a measured benchmark. Test with desktop/mobile developer tools.

Recruiter speedrun: /game/recruiter, a separate lightweight five-stop guided tour, no game engine boot, no mandatory timer and no changes to saved RPG progress. Contribution counts identify live/fallback sources. No CV file currently exists in the repository; use Contact.

Run pnpm test:game and pnpm lint. Browser verification still required for Phaser context loss, scene transitions, sprint, walls, joystick, quality resize and fullscreen.

## V13.1 reliability polish
The fallback clock detects a stalled renderer (750 ms without a visible-tab frame), hides its canvas, and resumes classic movement. Context loss also switches to the classic renderer. Original room backgrounds stay beneath the transparent canvas. Mobile joystick tracks its own pointer, so sprint can be pressed first or simultaneously. Arcade spatial-tree updates are disabled for the single standalone motion body. The homepage links directly to the recruiter tour; the tour has keyboard navigation and a direct email link. These are code-level improvements, not a real-device performance benchmark.
