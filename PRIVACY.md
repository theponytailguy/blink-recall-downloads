# Blink Recall privacy and permissions

Effective 2 December 2026. Blink Recall works offline, with no account, advertising, analytics, or remote app server. It does not request internet access.

Private app storage holds preferences, widget position, and a current-session checkpoint for recovery after process termination. The app does not record a history of study sessions or reading activity. Android cloud backup and device-transfer rules exclude app data; manufacturers can differ in transfer behavior. Clearing app storage or uninstalling removes local data.

Optional overlay access draws a movable timer without reading or recording other apps. Optional notification access provides timer controls and completion alerts. Foreground service and wake-lock access support active sessions. Battery restrictions can still interrupt background delivery; battery exemption and reminder notifications are optional. Chimes and vibration run locally.

During the same device boot, a restored session uses its monotonic deadline. After a reboot or unavailable boot identity, the last checkpoint restores paused. Force-stop interrupts background operation. There is no automatic reboot restart.

Android’s background scheduler contributes connection-state and reboot permissions for optional reminders. These do not give the app internet access or automatically restart a timer.

The Updates/support actions open your browser. GitHub hosts this repository and downloads and can log requests under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). This is separate from the offline Android app. The static download site uses no analytics scripts or cookies of its own.

Report problems through [Issues](https://github.com/theponytailguy/blink-recall-downloads/issues). Avoid including private information in public issues.
