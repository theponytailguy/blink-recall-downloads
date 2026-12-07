# Blink Recall

An offline recall timer and stopwatch for Android 8 or later, with an optional floating widget, notification controls, local chimes, and vibration.

**Android beta · Public downloads and website**

[Download site](https://theponytailguy.github.io/blink-recall-downloads/) · [Releases](https://github.com/theponytailguy/blink-recall-downloads/releases) · [Privacy and permissions](PRIVACY.md) · [Report a problem](https://github.com/theponytailguy/blink-recall-downloads/issues)

## Download and install

Download a signed APK from [Releases](https://github.com/theponytailguy/blink-recall-downloads/releases). Each release includes the APK's SHA-256 checksum, signing certificate information, and release notes.

Open the downloaded APK on your Android device, authorize the browser or file manager as an install source if prompted, and confirm Android's installer. Android developer-verification requirements may add steps. Follow [Google's current installation guidance](https://support.google.com/android/answer/17588095) and keep Play Protect enabled.

These releases are beta builds. Physical-device and manufacturer background behavior still require wider testing; consult each release's notes for the validation performed and remaining checks.

## Features and privacy

- Countdown timer and stopwatch for study sessions.
- Optional movable floating widget and notification controls.
- Local chimes, vibration, and on-device preferences.
- No account, advertising, analytics, or INTERNET permission.

Overlay and notification permissions are optional. Read [privacy and permissions](PRIVACY.md) for storage and background behavior.

## Updating the app

Download a newer APK and install over the existing direct-download version to preserve settings.

The first direct release uses a new signing identity: an older AI Studio prototype signed with another key may require uninstalling first, which clears that prototype's settings.

## About this repository

This repository contains public release files and the download website. It does not contain the application's private source or signing key.

| Path | Purpose |
|---|---|
| `index.html`, `styles.css`, `site.js` | Download website and product presentation. |
| `privacy.html`, `PRIVACY.md` | Privacy and permission information. |
| `assets/` | App artwork and widget screenshots. |
| `release.js`, `release.json` | Website release metadata handling. |
| `incoming/` | Staged APK, release notes, checksums, and public signing-certificate details. |
| `.github/workflows/publish.yml` | Verification and publication of staged Android releases. |
| `.github/workflows/pages.yml` | Website deployment using verified published-release metadata. |

The source `release.json` is a placeholder. The Pages workflow generates deployment metadata from the verified published release.

## Preview the website locally

The website uses plain HTML, CSS, and JavaScript and needs no build step.

```bash
git clone https://github.com/theponytailguy/blink-recall-downloads.git
cd blink-recall-downloads
python3 -m http.server 4173
```

Open [http://localhost:4173](http://localhost:4173). Local preview serves the checked-in website; it does not publish an APK or run the release-verification workflows.

## Support

Report problems through [Issues](https://github.com/theponytailguy/blink-recall-downloads/issues), including the app version, Android version, and reproduction steps. Do not post private information.

APK downloads do not require a Play Store listing; Android's separate developer-verification rules still apply.

