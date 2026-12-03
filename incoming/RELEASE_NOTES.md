# Blink Recall 1.0.1 beta

Version code 2. Initial direct-download Android beta for Android 8.0 and later.

- Local countdown and stopwatch with an optional floating widget.
- Session checkpoint recovery, timer controls, completion chimes, and notification setup.
- Improved permission explanations, accessible controls, widget sizing, and position recovery.
- On-device preferences and sessions with app cloud backup and transfer disabled.

Download the universal APK and compare its SHA-256 checksum with `SHA256SUMS`. Open the APK and allow installation from the browser or file manager when Android requests it. Installation may also require developer verification authorization or Android's advanced install flow, depending on the device and rollout.

This beta uses a new direct-download signing key. An AI Studio prototype signed with another key cannot update to this APK in place. Preserve any settings you need before uninstalling a conflicting prototype; uninstalling removes its local data.

Validation completed locally: all 91 tests passed, and debug/release lint completed with zero errors and retained maintenance warnings. The signed APK passed an Android 15 (API 35) emulator smoke test covering offline launch, countdown alerts, notification Stop with no late completion, live settings updates, a short screen-off countdown, and floating-widget bounds on a 320dp display. Release optimization now preserves WorkManager's reflected database constructor and the preference listener's lifetime.

Long screen-off/Doze sessions, physical Samsung/Xiaomi/OnePlus battery behavior, TalkBack/switch access, large-text layouts, backup/transfer behavior, and a higher-version update preserving settings remain beta checks before a stable release. No physical-device or OEM validation is claimed.
