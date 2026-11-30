# Game renderer — V11

Phaser 3.90.0 is loaded on the client only, using a dynamic import. It renders the current room artwork, foot-anchored player, shadow and four-frame walking animation. The existing React game state remains the source of truth for movement, room-specific floor polygons, pathfinding, saved progress, dialogs and controls. This is the first stage of migration, not a replacement of the collision engine.

The classic CSS/SVG renderer remains visible until Phaser finishes loading. Missing room images use the existing background. No new API keys or external runtime CDN are required. The existing audio engine stays separate.

Validation after deployment: enter each room, check alignment with markers, walk and sprint against wall boundaries, collect a key, open NPC dialogue and the guide, switch overview/follow, rotate a phone, and enter/exit fullscreen. Verify that disabling WebGL or blocking the renderer preserves classic gameplay.
