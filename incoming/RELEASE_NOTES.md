# Blink Recall 1.0.2 beta

Version code 3. Direct-download Android beta for Android 8.0 and later.

- Redesigned floating controls as a compact, single-row graphite capsule with a peach progress ring and pause/resume button, reset, and minimize controls.
- Tap the timer to choose a duration. The menu highlights the selected option and presents 1, 3, 5, 10, 15, and 25 minutes first; additional presets are available by scrolling.
- Opening the menu preserves the running countdown. Selecting a duration starts that countdown and keeps the controls expanded.
- Controls retain 48 dp touch targets and stay on one row on narrow screens and with large text. The duration menu scrolls on short screens.

Download the universal APK and compare its SHA-256 checksum with `SHA256SUMS`. Open the APK and allow installation from the browser or file manager when Android requests it. Installation may also require developer verification authorization or Android's advanced install flow, depending on the device and rollout.

This update retains the application ID and permanent signing key from the GitHub 1.0.1 beta. Install it over that version to preserve local settings. An AI Studio prototype or debug build signed with another key cannot update to this APK in place; uninstalling a conflicting build removes its local data.

Validation: all 97 local tests passed, including narrow-screen, 200% font-size, short-landscape menu, duration-selection, and gesture checks. The signed release build and release lint passed with zero errors and retained maintenance warnings. The exact signed APK passed an Android 15 (API 35) emulator smoke covering offline launch, countdown alerts, notification Stop, live preferences, a 30-second screen-off countdown, and actual floating-widget bounds. An in-place upgrade from the GitHub 1.0.1 APK preserved seeded duration and vibration settings on that emulator.

Long screen-off/Doze sessions, physical Samsung/Xiaomi/OnePlus battery behavior, TalkBack/switch access, and backup/transfer behavior remain beta checks before a stable release. No physical-device or OEM validation is claimed.
