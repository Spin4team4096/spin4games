# Shared Todo

### Mods
- folder-based mods: `mods/<id>/mod.json`, `client.js`, optional `server.go`
- `mod.json`: id, name, version, game/API version, client/server entry
- client: simple loader reads a mods list, loads declared mods only, version-checks before running
- server: compile-time Go packages registered in a curated list; official server runs allowlisted mods only
- minimal hooks instead of replacing core functions: client `loadMods()`, `initMods()`, `tickMods(dt)`, `renderMods()`; equivalent server init/tick hooks
- mods only add files under `mods/<id>/` plus one registry entry; never edit core/shared code
- no external dependencies; enforce later only if cheap
- mod README + template for humans/agents; port the neural-bot mod as the first server mod
- revisit after the client shared refactor is stable and server sharing starts

- wheel scroll binds (`scrollup`/`scrolldown`) → actions (cobbled hotbar)
- keybind settings UI
- FPS/MSPF counters → shared
- shared pickServer/connect/packet framing
- data-driven localStorageLoop()
- per-game config.js (paths, sounds, tips, fov)
- tips.json
- debug panel from data + settings show/hide
- parseMarkdown(): disable markdown parsing inside backtick/monospace spans (inline code must stay literal)
- changelog images: image nodes in the renderer + changelog updater support (URLs/local assets, alt text)
- gamemode list from server configs
- drawRect() rounded corners
- shared mobile/gamepad controls
- shared Go packages
- root dev.sh for all games (+ no-cache headers)
- changelog updater: global, multi-game
- old cobbled announcements → changelog data