# Small Theft Auto Player Manual

Small Theft Auto is a third-person 3D driving and city sandbox game set on a coastal island with traffic, pedestrians, timed delivery missions, police pursuits, and an elevated practice raceway.

## Requirements

- Web browser with WebGL 2 and hardware acceleration enabled. If WebGL 2 is unavailable or the graphics context is lost, the game displays an error panel instead of starting.
- Web Audio API support for procedural engine sound, sirens, effects, and car radio. The game remains playable with sound disabled if audio initialization fails.
- Keyboard and mouse on desktop, or a touch screen on mobile and tablet devices.
- Access via https://andyrosa.github.io/small_theft_auto/ or by opening `index.html` directly in a browser.

## Starting and Demo Mode

On load, the game starts in Demo mode, playing a repeating scripted chase along the south shore road. A sports car races east while two police cruisers pursue from the southwest corner turn and a third police cruiser joins from a side street.

- Camera schedule in Demo mode: chase view from ahead of the car at 0 seconds, satellite view at 5.5 seconds, and a fixed roadside camera on the seawall side at 8 seconds.
- Looping: a demo run ends and restarts after every chasing vehicle passes the roadside camera or after 30 seconds.
- Starting live play: click or tap `Play`, or press any key except `M`. Pressing `M` (or tapping `Sound` on a touch screen) activates or mutes audio while keeping Demo mode active.
- Returning to Demo mode: press `R` or tap `Restart`.

## The Island

The playable city forms a 10-by-5 city-block grid surrounded by a 43-foot (13 m) perimeter deck, a 2.4-foot (0.72 m) seawall parapet, a sloping sandy beach, shallow turquoise reef water, and deep ocean.

- City district: the western 8 by 5 city blocks hold sidewalks, crosswalks, corner streetlamps, parks with trees, 6.0-foot (1.8 m) narrow alleys on alternating blocks, and taller buildings downtown in the center of the island.
- Practice raceway: the eastern 2 by 5 city blocks contain an oval raceway with red-and-white rumble curbs, dashed center lines, a grass infield, and a checkered start/finish strip on the west straightaway. The north end rises up to a 25-foot (7.6 m) elevation and the south curve tilts at an 18-degree bank.
- Offshore islets: five small sand-and-grass islets sit in the water beyond the main island beach.
- World population: 30 parked cars (including the starter car across the road from the starting sidewalk), 54 moving traffic cars, 42 walking pedestrians, and 8 parked police cruisers stationed around the city. Ten percent of non-starter cars spawn as sports cars on each run.

## On Foot, Ocean, and Islets

The player begins on the west sidewalk facing east across the street toward the parked starter car.

- Movement speeds: walking forward moves at 12 mph (5.4 m/s), walking backward moves at 9.0 mph (4.0 m/s), and sprinting forward moves at 22 mph (9.8 m/s).
- Ocean wading and drowning: walking past the seawall parapet leads down the beach slope and into the ocean up to 1.5 miles (2.4 km) from the island edge. When the ground lies more than 5.8 ft (1.8 m) below the water surface, an `Air` countdown appears in the top-left panel. Remaining underwater for 20 seconds triggers `WASTED`.
- Islet auto-jump: walking forward toward an offshore islet automatically jumps onto its higher sand or grass surface.
- Vehicle impacts on foot: a moving car launches an on-foot player into the air, followed by a brief recovery delay after landing. A closing impact speed of 25 mph (11 m/s) or higher triggers `WASTED`.

## Vehicles and Driving

The player can enter any non-wrecked vehicle moving slower than 45 mph (20 m/s) from within 14 ft (4.3 m). Exiting a vehicle requires slowing below 18 mph (8.0 m/s) (or sitting in a totaled wreck) with clear space beside or behind the car.

| Vehicle Class | Top Speed | Tire Grip | Max Steering Lock | Engine Audio |
| --- | --- | --- | --- | --- |
| Family sedan (traffic, parked, police) | 100 mph (45 m/s) | 0.9 g | 29 degrees | 3-speed gearbox |
| Sports car (10% of fleet, Cheat car) | 150 mph (67 m/s) | 1.2 g | 27 degrees | 6-speed gearbox |

- Reverse gear reaches up to 30 mph (13 m/s) in a family sedan and 35 mph (16 m/s) in a sports car.
- Steering and handbrake: steering lock narrows as speed rises so turns stay within tire grip limits. Holding the handbrake locks the rear wheels to swing the vehicle into a drift slide; releasing the handbrake restores rear grip and straightens the heading toward travel.
- Raceway slopes and banking: climbing or descending the raceway slopes alters speed, and driving onto the banked curve assists turning.
- Traffic behavior: civilian traffic cars follow lanes, brake to avoid cars and pedestrians ahead, execute U-turns along the seawall and raceway borders, and reverse briefly when stuck for 2.0 seconds.
- Streetlamps and pedestrians: hitting a corner streetlamp faster than 5.0 mph (2.2 m/s) knocks it down, slows the car slightly, and cuts its bulb light; hitting pedestrians launches them into the air.
- Crash damage: colliding with a wall, building, tree, or other vehicle at 35 mph (16 m/s) or faster totals the car into a dark, crooked wreck that can no longer drive. Colliding at 70 mph (31 m/s) or faster triggers `WASTED` immediately.

## Delivery Missions, Cash, and Winning

A spinning gold beacon and ground ring mark the active mission objective, while the gold arrow in the top-left HUD points toward it relative to the camera direction.

- Starting a job: drive into the gold pickup ring to start a timed 3-stop or 4-stop delivery route.
- Checkpoints and payout: reaching each checkpoint ring before the countdown reaches zero advances to the next stop. Completing the final stop awards cash (at least \$300, scaled to route distance) and assigns a new mission.
- Time expiry: letting the timer expire cancels the active run and moves the marker back to the pickup ring.
- Persistent cash and win target: cash earned outside Cheat mode persists in browser `localStorage` across reloads, restarts, and calendar days until the player reaches \$1,000. The top-left HUD displays progress toward the target (for example, `$450 / $1,000`) alongside the remaining daily play time.
- Celebration scene and 7-day break: reaching \$1,000 without using Cheat mode immediately records a 7-day play lock and resets saved cash to \$0, then plays a 10-second 3D celebration scene with an orbiting camera, fireworks, confetti, a victory fanfare, and a `YOU WIN` banner. Once the celebration ends, live play remains locked for 7 days while the lock panel displays the unlock date and countdown.

## Daily Play Limit and Browser Mode Checks

- Daily allowance: live play is limited to 15 minutes per local calendar day. Time counts only during unpaused live play while the browser tab is visible and focused; Demo mode, pauses, background tabs, and the celebration scene do not consume daily time.
- Multi-tab and clock handling: remaining time syncs across open tabs through `localStorage`, and the highest observed wall-clock timestamp is stored so setting the system clock backward does not restore daily time or shorten the 7-day post-win lock.
- Daily lock: when daily time reaches zero, live play ends and returns to the Demo mode background with `Play` hidden until local midnight.
- Private and Guest Mode checks: the game requires working `localStorage` and runs best-effort browser checks for Chromium Guest Mode, Chromium Incognito storage quotas, Safari Private Browsing, and Firefox Private Browsing. When a private, Guest, or storage-blocked session is detected, live play is blocked with a notice to open a regular browser profile.

## Police Pursuit and WASTED

The top-left HUD displays active heat as one to three stars alongside cash progress, remaining daily time, speed, distance to target, and frame rate.

- Gaining heat: commandeering a moving traffic car or any police cruiser adds 1 heat star; colliding with a moving traffic car faster than 40 mph (18 m/s) adds 1 heat star (with a 1.7-second cooldown between reports). Heat caps at 3 stars.
- Pursuit: up to 3 police cruisers from the city fleet activate flashing red-and-blue roof bars and pursue the player along streets using line-of-sight and road waypoints. A pursuing cruiser that gets stuck for 2.0 seconds reverses while steering to clear the obstacle.
- Escaping: staying out of police line of sight for 10 seconds clears all heat stars and ends the pursuit.
- WASTED: being caught by a pursuing police cruiser (within 12 ft (3.7 m) while on foot and grounded, or while driving slower than 20 mph (8.9 m/s)), drowning, or crashing at 70 mph (31 m/s) or faster triggers a 2.4-second `WASTED` overlay. A fine of up to \$100 is deducted from cash (never below \$0), and the player respawns on foot at the starting sidewalk (or inside an existing intact sports car, or a regular car if no intact sports cars remain, at the raceway start when Cheat mode is active).

## Cameras

- Chase camera: tracks behind the actor, flips to look ahead when reversing faster than 5.0 mph (2.2 m/s), pulls inward to avoid clipping inside buildings, and stays at least 2.0 ft (0.61 m) above water level.
- Satellite camera: looks down at a 45-degree angle from high behind the actor. Height scales with vehicle speed (minimum 80 ft (24 m), reaching 600 ft (180 m) at 100 mph (45 m/s)), the sun is hidden while clouds remain visible, and distance haze is reduced.
- Camera orbit: dragging horizontally rotates the camera around the actor. Releasing the drag smoothly returns the camera behind the actor.

## Audio and Car Radio

- Sound effects: synthesized multi-gear engine pitch with upshift dips, proximity-scaled police sirens, footsteps, car doors, soft and metallic crashes, streetlamp hits and ground impacts, and mission/WASTED cues.
- Procedural car radio: the radio plays 14 synthesized multi-section songs across 14 styles (Roots-Rock Reggae, 70s Funk, 16-Bit Chiptune, Dance-Pop / Disco-Pop, Pop-Rock / Classic Rock, Rap / Hip-Hop, Hard Rock, Latin Pop / Reggaeton, EDM / Progressive House, Alt-Rock / Pop-Punk, Classic Country / Honky-Tonk, Chicago Blues Shuffle, Slow Minor Blues, and Acoustic World / Art-Rock). Entering a working civilian car selects a random song without repeating the song that played last. Entering a police cruiser starts on Kingston Crossroads (Roots-Rock Reggae), and the Demo mode chase plays Westside 808 (Rap / Hip-Hop).
- Changing songs: pressing `N` or clicking or tapping `Next Song` in the top-right bar while driving a working car advances to the next song in the 14-song cycle and displays `Radio: <song title>` for 2.2 seconds.
- Automatic silence: audio fades out automatically when the game is paused, muted, in a background tab, or unfocused.

## Controls

| Input Mode | Action | Control |
| --- | --- | --- |
| Keyboard | Forward / gas | `W` or `Up Arrow` |
| Keyboard | Backward / brake / reverse | `S` or `Down Arrow` |
| Keyboard | Steer or turn left / right | `A` / `D` or `Left` / `Right Arrow` |
| Keyboard | Sprint (on foot) | `Shift` |
| Keyboard | Handbrake (in car) | `Space` |
| Keyboard | Enter / exit / commandeer vehicle | `E` |
| Keyboard | Toggle chase / satellite view | `C` |
| Keyboard | Toggle mute | `M` |
| Keyboard | Pause / resume (or release pointer lock) | `Esc` |
| Keyboard | Return to Demo mode | `R` |
| Keyboard | Next radio song (in working car) | `N` |
| Mouse | Steer / turn | Move left / right from screen center (or move while captured) |
| Mouse | Gas / brake (walk / back) | Move up / down from screen center (or move while captured) |
| Mouse | Toggle chase / satellite view | Left click |
| Mouse | Handbrake | Hold right button |
| Mouse | Orbit camera | Middle-button drag (any button while paused) |
| Mouse | Capture / lock cursor | Double-click canvas (`Esc` releases) |
| Touch | Move / gas / brake / steer | Bottom-left 2D joystick |
| Touch | Sprint / Handbrake | Bottom-right `Sprint` / `Handbrake` hold button |
| Touch | Enter / exit / commandeer | Bottom-right `Enter` / `Exit` / `Commandeer` button |
| Touch | Toggle view | Bottom-right `Satellite` / `Chase` button |
| Touch | Mute / pause / restart | Top-right `Mute` / `Pause` / `Restart` bar |
| Mouse / Touch | Next radio song (in working car) | Top-right `Next Song` button |

Note on mouse steering: pressing a keyboard steering or throttle key hands that axis back to keyboard control until the mouse moves again.

## Cheat Mode

- Activating: type `sta` during play, or toggle mute/unmute 4 times within 2 seconds.
- Effects: commandeers an existing intact sports car (or an existing intact regular car if no intact sports cars remain) at the raceway start line, prevents collisions from totaling the car or triggering `WASTED` (crashes bounce off instead), and disables winning and cash persistence for the rest of that run until the player restarts with Cheat mode turned off.
- Persistence and deactivating: Cheat mode remains active across restarts and `WASTED` respawns. Type `sta` again or click/tap the `Cheat` button in the top-right bar to turn it off.
