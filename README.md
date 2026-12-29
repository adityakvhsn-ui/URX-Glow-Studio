# URX Glow Studio

## Version 2.0.6 · Windows desktop and playlists

[Windows x64 app](dist/URX-Glow-Studio-2.0.6.exe) · [Optional browser edition](dist/URX-Glow-Studio-2.0.6.html)

Open the EXE and choose **Connect USB** for the complete effect library. The app uses the Windows WebView2 Runtime and includes the Studio interface, desktop controller and WebView2 SDK components. It runs offline without a browser window, Python or a local server. Quit any older copy first to free the keyboard and global shortcuts. For the 2.4 GHz receiver, choose **Connect 2.4G** and use native effects in playlists.

### Smoother USB motion

The All tab starts with all 53 native entries in firmware order. The Studio selection opens with Sunset Waves, Magma Ice and Aurora Waves, then mixes categories based on colour coverage, motion and variety. Saved looks and playlists still use stable IDs.

The standalone Windows app requests a USB frame every 16 ms (roughly 60 FPS). Browser WebHID keeps the 33 ms cadence. Windows receives all 82 LED colours and levels together and sends the 11 VIA reports in order. If a write takes longer than a frame, Windows keeps only one pending request and samples fresh colours when the write finishes. Real throughput depends on the device. A short brightness filter softens sudden jumps and resets for each new stream. Key reactions, clock digits and music retain direct timing. The speed slider still starts at zero, with about 60% faster continuous motion at the default 44% slider position and 80% faster motion at maximum compared with 2.0.2. Native firmware speeds and wireless update rates are unchanged.

### Save and play effects

1. Choose a motion in **Effects**. Click the heart above the keyboard or open **Playlists**.
   You can also click **+** beside the effect name and pick any playlist directly. A check mark means the effect is already there.
2. Select a slot from 1 to 9, give it a name and click **Add**. Choose another motion and repeat. Use the arrows in a row to reorder the effects. The × on a row removes it.
3. Choose a duration from 5 seconds to 5 minutes, or **Manual**. The default is 30 seconds per effect. Playlists loop in order using each effect’s current saved settings.
4. Click **Play** or press **Shift + 1** through **Shift + 9** on the top number row to start that list from the beginning. **Shift + ↑ / ↓** steps forward or back within the playing list. **Stop** leaves the current effect running and returns the arrows to the whole library. Selecting an effect directly also ends playback.

Only populated slots reserve a number shortcut. Clearing a slot frees its shortcut and leaves other slots in place. **Shift + → / ←** adjusts speed and **Shift + Page Up / Page Down** changes palettes. To type symbols such as ! or @ in another app, pause **Global shortcuts** from the sidebar or tray. The lighting and playlist will continue. A shortcut already claimed by another app is flagged in the sidebar.

### Background operation

In the Windows EXE, switch windows, minimize or click **X** to leave the controller in the system tray. Hover over the tray icon to check for live USB output, backup animation, or a disconnected device. Double-click the tray icon or open the EXE again to return. Use **Quit** in the tray menu to end the app. USB lighting uses an independent Windows thread-pool timer and a separate playlist heartbeat while the preview is hidden. Sleep and device disconnection interrupt streaming. The Windows controller restores configured global shortcuts on focus loss even if the search field was selected.

**Background key lighting** is off by default. In the portable Windows app, connect the Core75 over USB, choose a Studio reactive effect and enable the checkbox in the sidebar. This is a separate opt-in from the old anonymous pulses. When another window has focus, Studio uses physical press and release positions from the USB Core75 for lighting, including in password fields. These positions can reveal typing. The app does not translate them into text, save a typing log or send them over the network. Turn the checkbox off to stop background reactions. Other keyboards, unknown positions and firmware-only Fn combinations have no fallback pulse. Remapped firmware keys may report a different position.

If the interface stalls while Studio is in the background and stops supplying continuous USB animation for over 105 ms, the controller plays up to 120 recent LED frames back and forth until live output resumes. The fallback requires at least two frames and clears on stream changes. It excludes reactive, clock, music and screen capture modes. Fresh reactions, playlist changes and shortcuts still require a responsive app.

The Windows edition saves its own data under `%LOCALAPPDATA%\URX Glow Studio\Desktop`. To move saved looks from a previous edition, use **Profiles → Export profiles** there, then **Import profiles** in this app. The optional HTML edition handles shortcuts only in the active tab and is subject to browser background limits.

### Build and test

Run `.\build-portable.ps1` in PowerShell on x64 Windows with the .NET Framework compiler. It uses the cached Microsoft.Web.WebView2 1.0.2903.40 NuGet package or downloads it on first build. For an offline build, pass `-WebView2Sdk` with the unpacked SDK folder or a directory containing its .NET Framework Core and WinForms assemblies plus the x64 WebView2Loader DLL.

Add `-TestDesktop` to build the isolated test executable. Launch that test build in an empty working directory and check `desktop-result.txt`. Launch it a second time in the same directory to check persistence. It simulates the keyboard and hotkey registration, disables the worker and checks frames while minimized, timed transitions in the tray and shortcut dispatch. Run `tests/playlists-ui.js` after the application in a fresh browser test page to exercise all nine slots. The test build is for development only.

## Version 1.9.1

[Windows portable app](dist/URX-Glow-Studio-1.9.1.exe) · [Standalone HTML](dist/URX-Glow-Studio-1.9.1.html)

Reactive Studio effects start and finish at zero brightness, including older saved mixes. Switching between continuous USB animations replaces the active frame directly. On first entry and when switching to reactive lighting, the clock or music, Studio mutes the old buffer until the first frame is ready. Bright midtones raises intermediate levels while preserving black and the maximum level.

Launch the Windows app, connect over USB and select a moving Studio effect. You can switch windows or minimise Studio. Keep the portable window and its tray controller running. The global shortcut switch can be off.

The portable Windows controller and Electron main process now supply lighting ticks independently of browser timers. Each live USB animation targets 20 frames per second. Screen sync and wireless audio retain their lower rates. Only the on-screen preview pauses when hidden. Late ticks are combined and one transient USB write error no longer stops the animation. The browser worker remains available if the controller disconnects.

The standalone HTML still depends on browser scheduling. System sleep and closing the portable app stop the stream. Key-reactive effects still require Studio focus to receive new typing. The controller only handles the six configured shortcuts.

Run `node tests/cadence.cjs` to check timing, recovery and cleanup. The isolated browser test `tests/background-stream.js` disables the worker and checks changing 82-LED USB packets during simulated focus loss, including a dropped write.

## Version 1.9.0

[Windows portable app](dist/URX-Glow-Studio-1.9.0.exe) · [Standalone HTML](dist/URX-Glow-Studio-1.9.0.html)

**Global shortcuts** starts enabled in the Windows app. Connect the Core75, then minimise Studio or switch windows. The portable app needs its window open and the tray controller running. Closing the portable window stops the stream and releases the shortcuts. The Electron installer build can also close to the tray. The HTML version handles shortcuts only when focused.

| Shortcut | Action |
| --- | --- |
| Shift + ↑ / ↓ | Next / previous effect |
| Shift + → / ← | Faster / slower |
| Shift + Page Up / Page Down | Next / previous palette |

These combinations take priority over text selection in other programs. Pause **Global shortcuts** in the sidebar or right-click the tray icon to return them to those apps. Studio remembers your preference. Editing an input in Studio temporarily releases the shortcuts. The status shows conflicts if another program already owns a combination. After resolving a conflict, switch global shortcuts off and on to retry.

The portable launcher keeps the existing Edge profile. Its Windows controller registers the six combinations and sends action names to the page over a per-launch loopback event stream. No keyboard hook is installed. The controller exits after the page disconnects. The Electron version uses the main process and an isolated preload.

Use the arrows beside the preview title to browse effects, or adjust speed next to brightness. The header colours follow your active palette.

## Version 1.8.0

[Windows portable app](dist/URX-Glow-Studio-1.8.0.exe) · [Standalone HTML](dist/URX-Glow-Studio-1.8.0.html)

Connect the Core75 over USB and select **Clock** beside the brightness slider. **Keyboard Clock** lights the top five rows with your computer's local hours and minutes. Keep Studio open for live updates. You can preview it without a keyboard. The 2.4 GHz receiver doesn't stream this effect.

The clock starts in 12-hour mode with a steady separator. In **Effect controls**, enable **Large digits** to alternate two five-column digits every 1–10 seconds. A left marker identifies hours and a right marker identifies minutes. Adjust the horizontal position to suit your viewing angle. The compact layout shows both pairs together and supports a pulsing separator. Speed affects only that pulse.

Both layouts support 24-hour time, a local time offset in minutes, optional markers, and a seconds bar with separate brightness. The five swatches set the two hour digits, the marker and the two minute digits. With **Bright midtones** on, nonblack clock digits use the full master brightness. Turn it off to keep the brightness of individual swatches. The clock remembers settings in profiles and between effect changes.

If a USB frame is canceled, Studio retries with fresh frames at increasing intervals and temporarily lowers the update rate. After persistent failures, check the USB connection and choose **Apply to keyboard**. If the device has disconnected, reconnect it first. Closing the Windows window to the tray keeps playback running. Choosing **Quit** ends the process.

| With Studio focused | Action |
| --- | --- |
| Shift + ↑ | Next effect |
| Shift + ↓ | Previous effect |
| Shift + → | Increase speed by about 5% of the slider range |
| Shift + ← | Decrease speed by about 5% of the slider range |
| Shift + Page Up | Next palette |
| Shift + Page Down | Previous palette |

Effects and palettes wrap through the filtered results. The shortcuts ignore held repeats, input fields and other applications. Stop Screen sync before using them. For a native effect, a palette shortcut switches to its editable Studio equivalent in preview or over USB. Wireless native colours stay under firmware control.

## Version 1.7.0

[Windows portable app](https://github.com/adityakvhsn-ui/URX-Glow-Studio/raw/main/dist/URX-Glow-Studio-1.7.0.exe) · [Standalone HTML](https://github.com/adityakvhsn-ui/URX-Glow-Studio/raw/main/dist/URX-Glow-Studio-1.7.0.html)

Use **Palettes → New 20** to try the new five-colour sets with any Studio animation. Start with Afterglow for orange and violet, Laser Lagoon for blue and lime, or Cosmic Dust for a white centre between cyan and pink. The palette picker above the preview opens the library. Search by name, colour description or hex value.

**Smooth** blends in RGB. **Vivid** holds each colour longer and keeps the transition bright. **Exact** switches between the original swatches. The slider lets you set a value in between for each effect. Bright midtones lifts partial brightness while preserving black, full brightness and the hue of each sample. USB streaming still uses your Core75 calibration. Native firmware effects control their own colours.

The updated collection keeps the original palette names and includes 20 new palettes. Your personal palettes move with their saved references when you open the update in the same browser profile. The portable build requires Edge on Windows. For standalone HTML, use Chrome or Edge.

## Version 1.6.2

[Windows portable app](dist/URX-Glow-Studio-1.6.2.exe) · [Standalone HTML](dist/URX-Glow-Studio-1.6.2.html)

Close other Studio windows, wake the keyboard and select **Connect 2.4G**. Studio retries the VIA version check and can also recognise a response to a basic lighting read. It skips the large per-key reads on the wireless receiver.

If you see **Receiver only**, the dongle opened but the keyboard has yet to confirm communication. Check that you can type wirelessly and choose **Retry 2.4G**. To test whether lighting commands reach the keyboard, select **Native → Breathing → Send to receiver** and watch the keys. This sends the effect, brightness and speed once without issuing a save command. Use USB for live Studio effects or if the keyboard stays unresponsive.

Run `node tests/wireless.cjs` to check receiver handling with simulated HID reports.

## Version 1.6.1

[Windows portable app](https://github.com/adityakvhsn-ui/URX-Glow-Studio/raw/main/dist/URX-Glow-Studio-1.6.1.exe) · [Standalone HTML](https://github.com/adityakvhsn-ui/URX-Glow-Studio/raw/main/dist/URX-Glow-Studio-1.6.1.html)

All 685 effect cards use the same five-bar icon. Select an effect to see it on the keyboard preview or effect canvas above the library. Connect via USB and keep the app open or minimised for live lighting. The portable Windows app requires Edge. For the HTML version, download the file and open it in Edge or Chrome.

Run `.\build-portable.ps1` in PowerShell to rebuild the versioned portable files. Run `node tests/renderer.cjs`, `node tests/prism.cjs` and `node tests/colour-response.cjs` to test the renderers.

## Portable 1.6.0

Use `dist/URX-Glow-Studio-1.6.0.exe` on Windows or the matching HTML in Edge or Chrome. Connect via USB for live playback.

**Palette sharpness** sits under the colour swatches. Each Studio effect remembers its own value. At 0% the gradient blends RGB channels as before. The 68% default holds each target longer and interpolates hue through the shorter arc, preserving saturation and peak intensity between vivid swatches. At 100% the sampler picks the closest stop by position. Shading, dots, colour mixing within a pattern and final Core75 calibration still apply. Bright midtones now gives dim frames a stronger lift. Turn it off for linear brightness. Existing HEX values and manual calibration are preserved.

**Reactive** includes 24 new motions (4000–4023). The 13 earlier entries at 211–223 also respond directly to the pressed key. These 37 have independent spread and fade controls. Try Star Stitch with two keys or Chord Halo with a chord. Type with Studio focused, click keys in the preview or use Test key to simulate G. Input outside Studio is unavailable. Key positions are kept briefly in memory and are never saved in a profile.

Run `node tests/colour-response.cjs` to verify the palette sampler and new key responses. The simulated HID checks in `tests/background-stream.js` cover sharpness changes, preview taps and switching effects.

## Portable 1.5.0

Open `dist/URX-Glow-Studio-1.5.0.exe` on Windows with Edge installed. You can also open the matching HTML in Chrome or Edge. Connect with USB. Keep the launcher window open or minimised during playback. A suspended browser tab cannot stream.

Select **Prism** in the motion browser. These 24 original renderers (IDs 3000–3023) interpret the themes in the reference gallery. They run locally with no assets, account or software from SignalRGB. Color Tracking draws simulated paths. Average Color blends the selected palette. Use Screen sync for live display sampling.

- Pick any Studio motion and click a swatch or type a hex value. Changes stay with that effect. Choosing a named palette replaces its current colours.
- **Motion** controls animation rate and palette movement separately. Prism adds three controls per effect. Try Comets with a long tail and low descent, or change the number of arms in Galaxies.
- **Position** has an X/Y pad, rotation, repeats, scale, dark gap and mirror. The pad sets sampling offsets. Static colours have no spatial pattern to move.
- **Dots** adds up to 40 orbiting lights with a separate centre, colour, size and speed. Zero dots disables this layer. Several points may land on one LED or outside the 82-key field.
- **Reset** restores just the active effect. Use Profiles for multiple versions of a look and JSON export. A loaded profile previews locally until applied.
- **Edit in Studio** selects a related host effect for a firmware mode. Firmware retains its own colours and controls. The last two PaletteFX entries share firmware slot 52 in the existing map and have separate Studio equivalents.

Run `node tests/prism.cjs` and `node tests/renderer.cjs` in the project folder. The simulated keyboard test in `tests/background-stream.js` runs after the app scripts in a clean test profile and checks for changes to outgoing packets while hidden.

## Portable 1.4.0

Open `dist/URX-Glow-Studio-1.4.0.exe` on Windows or use the matching HTML file in Edge or Chrome. The EXE keeps the same Edge profile as 1.2.1. Keep the app open for live effects.

Select **New 300** to browse 300 independent renderers. Search by name or theme, including Kinetic, Weather, Architecture, Living world, Deep space, Pixel art, Digital, Percussion, Quiet light, Festival, Arcade and Key response. The 25 key-response effects use presses while Studio has focus. Live playback requires USB.

The 337 earlier entries retain their original IDs. The retired variation IDs 1216–1515 are unused. The new patterns have IDs 2000–2299. Loading a preset with a retired effect restores the colours and settings and prompts you to choose a motion.

The preview and brightness controls sit above the browser. Studio playback defaults to 100% brightness. Bright midtones lifts dim effects while leaving black off. The White and Pink shortcuts select a solid Studio effect. Their tuned outputs are #FF6596 and #FF095C. Use Fine-tune LED colours → Original to restore the measured #FF5A89 and #FF0056. Physical colour and intensity depend on the keyboard.

The renderer test checks 516 patterns on 82 keys at ten times and compares brightness signatures across the 300 additions. The background-stream test simulates USB, preview controls and restoring the Studio slider after reconnect.

## Portable 1.2.0

Use `dist/URX-Glow-Studio-1.2.0.exe` for background USB streaming. Keep the window open or minimized. The launcher uses an isolated Edge profile with background throttling disabled. Export profiles from the prior build and import them under Profiles. Grant the keyboard permission again. The standalone HTML file uses the browser's usual background rules.

Under Effect parameters, select Fine-tune LED colours. Select a target, choose Test solid colour and adjust the LED output. Original restores the previous reference for that colour. Tuned restores the new starting value. Gold is estimated. Edits are local to this profile. Firmware modes control their own colours.

The hidden-preview test in `tests/background-stream.js` uses simulated WebHID. Run it in an isolated browser test page after app.js with real timers. It checks startup reads, the layout, frame delivery and distinct encoded colours.

## Local build 1.1.0

Open `dist/URX-Glow-Studio.html` in Edge or Chrome. On Windows, `dist/URX-Glow-Studio.exe` extracts the embedded page to `%LOCALAPPDATA%\URX Glow Studio Portable\Studio.html` and opens it in an Edge app window. This unsigned portable launcher requires Microsoft Edge. Closing the window ends the stream. The Electron tray build is separate.

1. Connect the Core75 via USB and choose **Connect USB**. Select an effect after the keyboard settings load.
2. Filter by **F75** for 200 independent interpretations, **Signal** for 16 original patterns, or **Original** for existing Studio patterns. Firmware previews are illustrative. The F75 and Signal collections use the Core75 layout and never send IDs from other keyboards.
3. Adjust speed, brightness, scale and gap. Layout offsets and mirroring apply to the two new collections. Reactive effects use focused keyboard events. Click the preview after typing in a field.
4. Open **Build a five-colour palette**. Name it, set five HEX colours or use the pickers, then save. Enter intended colours. The ten measured Core75 references already apply at output. Use **New** to duplicate a palette under a different name.
5. Save a preset with **+**. Saved looks include the layout and a copy of the custom palette. The HTML file, launcher and Electron app may use separate local storage. Use Profiles to export and import looks.

The [AULA reference catalogue](https://github.com/ShadowHunterX222/AULA-F75-Max-Studio) informed the pattern list. The renderers are independent implementations. Signal-style patterns do not require SignalRGB or its plugins.

Run `node tests/renderer.cjs` for frame checks. See the latest build instructions above.

The older published links and release notes below refer to the upstream 1.0.11 build.

A local lighting studio for the URX Core75. It uses the keyboard's QMK VIA HID interface and does not flash firmware.

## Web version

[Open the URX Glow Studio web driver](https://adityakvhsn-ui.github.io/URX-Glow-Studio/) in Chrome or Edge. The web app runs over HTTPS so supported Chromium browsers can request WebHID access. The browser page must remain open to stream custom effects. Browsers may throttle background tabs, and closing the tab ends its lighting stream. A service worker caches the app shell for offline loading; it does not keep keyboard effects running after the page closes.

Connect by USB for all custom Studio effects. Music Sync supports reduced-rate 2.4 GHz streaming.

## Windows app

The current Windows app closes to the system tray. There is also an Electron installer build. Build it locally with `npm install` and `npm run dist:win`, or use the [Windows installer workflow](https://github.com/adityakvhsn-ui/URX-Glow-Studio/actions/workflows/release-windows.yml) for tagged releases.

## Local development

1. Connect the keyboard by USB, or connect the URX 2.4 GHz dongle with the keyboard paired and switched to 2.4G.
2. Double-click `START-URX-GLOW.bat` for the desktop app, run `python launch.py` for browser development, or run `npm install` and `npm start` for the desktop wrapper.
3. In Chrome or Edge, click **Connect USB** for the cable, or **Connect 2.4G** for the paired receiver. Select the matching URX device in the browser prompt. The USB keyboard reports `VID 36B0 / PID 3130`; the 2.4 GHz receiver reports `VID 36B0 / PID 3002`.

The Python development server serves the page from `127.0.0.1` because WebHID and microphone capture need a secure browser context. Keep the command window open while using Studio.

## Lighting features

- 53 firmware labels, including six PaletteFX entries. Two labels share slot 52.
- 632 Studio entries, including the Prism collection and key-triggered effects.
- Built-in colour palettes including Core75 calibrated, a custom colour picker, fixed Core75 colour mapping, speed and brightness controls.
- An 82-key per-key colour editor and local profiles with import/export.
- A dedicated Music Sync page with microphone-based Equalizer mode.
- A Screen Sync page that samples a selected display locally and maps its colours across the keys, with ambient wash and smoothing controls.

Software-rendered patterns stream per-key values through the Core75 VIA custom channel over USB. Keep Studio open and connected while one is running. Screen Sync samples the selected display locally and sends a softened colour map over USB; it requires explicit capture permission in the web version, and the Windows app can keep sampling while hidden in the tray. Audio and screen frames are not recorded or uploaded. Music Sync's Equalizer also works over 2.4 GHz in a reduced-rate mode: it sends the selected colors once, then updates only per-key brightness from audio levels. Other custom effects remain preview-only over 2.4 GHz. The curated palettes apply to Studio patterns; they are not aliases for the keyboard's separate built-in PaletteFX presets. **Core75 colour correction** interpolates ten measured references, including white (#FF5A89) and pink (#FF0056). The app maps colours before converting to 8-bit hue and saturation. Pure red, green, blue and cyan stay unchanged. Studio streams, Screen Sync and per-key saves use this mapping. Firmware effects are unchanged. Readback approximates original colours. The per-frame values are volatile; use **Save colours to keyboard** only when you want a static scene stored in keyboard memory. Firmware lighting settings use the VIA save command.

## Wireless notes

The app accepts the Core75's wired PID `3130` and the 2.4 GHz receiver PID `3002`. URX documents VIA and URX HUB over 2.4 GHz as experimental. Built-in firmware effects and basic settings can be changed over 2.4 GHz; Music Sync Equalizer uses a lower-bandwidth custom mode, while other continuous custom effects and Screen Sync require USB. Wireless writes are unacknowledged and the music animation may update more slowly than USB. 2.4 GHz is not Bluetooth. The keyboard must be paired to the receiver.

## Protocol basis

The app targets the Core75 QMK definitions (`VID 36B0`, wired `PID 3130`, receiver `PID 3002`, 82 RGB-matrix LEDs), QMK VIA Raw HID (`FF60:0061`), and the custom VIA values for per-LED HSV and brightness. The AULA F75 Max reference software has a separate protocol and is not used as the hardware target.

Sources reviewed: [URX Core75 QMK keyboard definition](https://github.com/ShadowHunterX222/qmk_firmware/tree/core75/keyboards/urx/core75), [wired VIA lighting menu](https://github.com/ShadowHunterX222/qmk_firmware/blob/core75/keyboards/urx/core75/URX_Core75_VIA.json), [2.4 GHz VIA lighting menu](https://github.com/ShadowHunterX222/qmk_firmware/blob/core75/keyboards/urx/core75/URX_Core75_VIA_24G.json), and [official URX software guide](https://wiki.urx.co.in/core75/software_firmware/).
