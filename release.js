"use strict";
(async () => {
  try {
    const response = await fetch("release.json", { cache: "no-cache" });
    if (!response.ok) return;
    const release = await response.json();
    const repo = "https://github.com/theponytailguy/blink-recall-downloads";
    if (!release.published || !release.downloadUrl?.startsWith(repo + "/releases/download/")) return;
    const download = document.getElementById("download");
    download.href = release.downloadUrl;
    download.textContent = "Download Android APK";
    document.getElementById("version").textContent = `Version ${release.version} · ${release.sizeMiB} MB · Android 8+`;
    document.getElementById("release-status").textContent = `Version ${release.version}, released ${release.date}. Initial direct-download beta; physical-device and OEM testing is ongoing.`;
    document.getElementById("checksum").textContent = release.sha256;
    document.getElementById("certificate").textContent = release.certificateSha256;
  } catch {
    // The release link remains available without JavaScript or metadata.
  }
})();
