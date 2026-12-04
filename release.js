"use strict";
(async () => {
  try {
    const response = await fetch("release.json", { cache: "no-cache" });
    if (!response.ok) return;
    const release = await response.json();
    const repo = "https://github.com/theponytailguy/blink-recall-downloads";
    const versionPattern = /^\d+\.\d+\.\d+(?:[-.][a-zA-Z0-9]+)*$/;
    const checksumPattern = /^[a-f0-9]{64}$/;
    const url = new URL(release.downloadUrl);
    if (release.published !== true || !versionPattern.test(release.version) ||
        url.origin !== "https://github.com" || url.username || url.password || url.search || url.hash ||
        !url.pathname.startsWith("/theponytailguy/blink-recall-downloads/releases/download/") ||
        !url.pathname.endsWith(".apk") || !checksumPattern.test(release.sha256) ||
        !checksumPattern.test(release.certificateSha256) ||
        !Number.isFinite(release.sizeMiB) || release.sizeMiB <= 0 ||
        !/^\d{4}-\d{2}-\d{2}$/.test(release.date)) return;
    document.querySelectorAll("[data-download]").forEach((link) => { link.href = url.href; });
    document.getElementById("version").textContent = `Free · Android 8+ · ${release.sizeMiB} MB · v${release.version} beta`;
    document.getElementById("release-status").textContent = `Version ${release.version} beta · Released ${release.date}. Physical-device and manufacturer testing is ongoing.`;
    document.getElementById("checksum").textContent = release.sha256;
    document.getElementById("certificate").textContent = release.certificateSha256;
    document.getElementById("notes").href = `${repo}/releases/tag/v${release.version}`;
  } catch {
    // The verified, versioned APK link works even without JavaScript or metadata.
  }
})();
