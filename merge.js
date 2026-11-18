(function () {
  "use strict";

  const defaultConfig = {
    files: [],
    basePath: "",
    debug: true,
  };

  const config = Object.assign(
    {},
    defaultConfig,
    window.fileMergerConfig || {},
  );
  window.mergedFiles = window.mergedFiles || {};

  const mergeStatus = {};
  const mergeProgress = {};

  let loadingDiv;
  let loadingContent;

  function initializeUI() {
    loadingDiv = document.createElement("div");
    loadingDiv.id = "file-merger-loading";
    loadingDiv.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 30px 40px;
      border-radius: 10px;
      font-family: monospace;
      font-size: 16px;
      z-index: 10000;
      min-width: 300px;
      text-align: center;
    `;

    loadingContent = document.createElement("div");
    loadingContent.id = "file-merger-content";
    loadingDiv.appendChild(loadingContent);
    document.body.appendChild(loadingDiv);
  }

  function updateLoadingDisplay() {
    if (!loadingContent) return;

    const lines = [
      '<div style="font-size: 18px; margin-bottom: 15px;">loading...</div>',
      '<a href="https://discord.gg/PTkMp379S2" target="_blank" rel="noopener noreferrer" style="font-size: 15px; font-weight: 700; text-decoration: underline; margin-bottom: 10px; display: block; background: linear-gradient(135deg, #ff00ff 0%, #7b2cbf 100%); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;">Join the Discord server!</a>',
    ];

    config.files.forEach((file) => {
      const status = mergeStatus[file.name] || "waiting";
      const progress = mergeProgress[file.name] || {
        current: 0,
        total: file.parts,
      };

      let statusText = "";
      let color = "#888";

      if (status === "merging") {
        statusText = ` merging... ${progress.current}/${progress.total}`;
        color = "#ffa500";
      } else if (status === "ready") {
        statusText = "done";
        color = "#00ff00";
      } else if (status === "failed") {
        statusText = "failed";
        color = "#ff0000";
      } else {
        statusText = "Waiting...";
      }

      lines.push(
        `<div style="margin: 8px 0; color: ${color};">${file.name}: ${statusText}</div>`,
      );
    });
    loadingContent.innerHTML = lines.join("");

    const allDone = config.files.every(
      (file) =>
        mergeStatus[file.name] === "ready" ||
        mergeStatus[file.name] === "failed",
    );

    if (allDone) {
      setTimeout(() => {
        loadingDiv.style.opacity = "0";
        loadingDiv.style.transition = "opacity 0.5s";
        setTimeout(() => loadingDiv.remove(), 500);
      }, 1000);
    }
  }

  function log(...args) {
    if (config.debug) console.log("[FileMerger]", ...args);
  }

  function error(...args) {
    console.error("[FileMerger]", ...args);
  }

  function normalizeUrl(url) {
    try {
      // Ruffle (and other libraries) pass a Request object to fetch; use its
      // resolved URL instead of "[object Request]".
      if (url && typeof url === "object" && typeof url.url === "string") {
        url = url.url;
      }
      return decodeURIComponent(url.toString().split("?")[0]);
    } catch (e) {
      return url;
    }
  }

  // Resolve any URL (absolute or relative) to a decoded, leading-slash-free
  // path using the page's base URL. Comparing these paths instead of loose
  // basenames stops "index.data" from shadowing "sonic2/index.data" while
  // still working when a page sets <base href="..."> (e.g. dashmetry).
  function pathKey(url) {
    try {
      let u = url;
      if (u && typeof u === "object" && typeof u.url === "string") u = u.url;
      return decodeURIComponent(new URL(u.toString(), document.baseURI).pathname).replace(/^\/+/, "");
    } catch (e) {
      return normalizeUrl(url).replace(/^\/+/, "");
    }
  }

  function baseName(path) {
    return path.split("/").pop();
  }

  // How specifically does requestPath match targetPath?
  //   3 = identical paths
  //   2 = one is a suffix of the other on a path-segment boundary
  //   1 = same file name (last-resort fallback)
  //   0 = no match
  function matchScore(requestPath, targetPath) {
    if (!requestPath || !targetPath) return 0;
    if (requestPath === targetPath) return 3;
    if (
      requestPath.endsWith("/" + targetPath) ||
      targetPath.endsWith("/" + requestPath)
    ) {
      return 2;
    }
    if (baseName(requestPath) === baseName(targetPath)) return 1;
    return 0;
  }

  function urlsMatch(url1, url2) {
    return matchScore(pathKey(url1), pathKey(url2)) > 0;
  }

  async function mergeSplitFiles(filePath, numParts, fileName) {
    fileName = fileName || filePath.split("/").pop();
    mergeProgress[fileName] = { current: 0, total: numParts };
    updateLoadingDisplay();

    try {
      const parts = [];
      for (let i = 1; i <= numParts; i++) {
        parts.push(`${filePath}.part${String(i).padStart(3, "0")}`);
      }

      log(`Merging ${filePath} from ${numParts} parts...`);

      const buffers = [];
      for (let i = 0; i < parts.length; i++) {
        const response = await window.originalFetch(parts[i]);

        if (!response.ok) {
          if (response.status === 403 || response.status === 404) {
            throw new Error(`Part missing: ${parts[i]}`);
          }
          throw new Error(
            `failed to load sowwy (make a report in bug-reports in the discord) ${parts[i]}: ${response.status}`,
          );
        }

        const buffer = await response.arrayBuffer();
        buffers.push(buffer);

        mergeProgress[fileName].current = i + 1;
        updateLoadingDisplay();
      }

      const totalSize = buffers.reduce((sum, buf) => sum + buf.byteLength, 0);
      const mergedArray = new Uint8Array(totalSize);
      let offset = 0;

      for (const buffer of buffers) {
        mergedArray.set(new Uint8Array(buffer), offset);
        offset += buffer.byteLength;
      }

      log(` ${filePath} done: ${(totalSize / 1024 / 1024).toFixed(2)} MB`);
      return mergedArray.buffer;
    } catch (err) {
      error(`Failed to merge ${filePath}:`, err);
      throw err;
    }
  }

  function shouldInterceptFile(url) {
    const urlStr = normalizeUrl(url);
    if (urlStr.includes(".part")) return null;

    const requestPath = pathKey(url);
    let best = null;
    let bestScore = 0;
    let bestLength = 0;

    for (const file of config.files) {
      const fileName = file.name;
      const fullPath = config.basePath
        ? `${config.basePath}${fileName}`
        : fileName;

      const candidates = [
        fileName,
        fullPath,
        fileName + ".br",
        fullPath + ".br",
      ];

      for (const candidate of candidates) {
        const candidatePath = pathKey(candidate);
        const score = matchScore(requestPath, candidatePath);
        if (score === 0) continue;

        // Prefer the most specific match; break ties with the longer path.
        if (
          score > bestScore ||
          (score === bestScore && candidatePath.length > bestLength)
        ) {
          best = fileName;
          bestScore = score;
          bestLength = candidatePath.length;
        }
      }
    }

    return best;
  }

  function getMergedFile(filename) {
    if (window.mergedFiles[filename]) return window.mergedFiles[filename];

    const filenamePath = pathKey(filename);
    let best = null;
    let bestScore = 0;
    let bestLength = 0;

    for (const [key, value] of Object.entries(window.mergedFiles)) {
      const keyPath = pathKey(key);
      const score = matchScore(keyPath, filenamePath);
      if (score === 0) continue;

      if (
        score > bestScore ||
        (score === bestScore && keyPath.length > bestLength)
      ) {
        best = value;
        bestScore = score;
        bestLength = keyPath.length;
      }
    }

    return best;
  }

  if (!window.originalFetch) window.originalFetch = window.fetch;

  function contentTypeFor(name) {
    const lower = String(name).split("?")[0].toLowerCase();
    if (lower.endsWith(".wasm")) return "application/wasm";
    if (lower.endsWith(".swf")) return "application/x-shockwave-flash";
    if (lower.endsWith(".js")) return "text/javascript";
    if (lower.endsWith(".json")) return "application/json";
    return "application/octet-stream";
  }

  window.fetch = function (url, ...args) {
    const filename = shouldInterceptFile(url);

    if (filename) {
      log("Intercepting fetch for:", filename);

      // Libraries such as Ruffle read response.url (and use it to resolve
      // relative loads / query params / SharedObjects), so preserve the
      // requested absolute URL instead of leaving it empty.
      const requestedUrl =
        url && typeof url === "object" && typeof url.url === "string"
          ? url.url
          : String(url);
      let absoluteUrl = requestedUrl;
      try {
        absoluteUrl = new URL(requestedUrl, document.baseURI).href;
      } catch (e) {}

      return new Promise((resolve, reject) => {
        const maxWait = 300000;
        const startTime = Date.now();

        const check = setInterval(() => {
          const buffer = getMergedFile(filename);

          if (buffer) {
            clearInterval(check);
            const response = new Response(buffer, {
              status: 200,
              statusText: "OK",
              headers: {
                "Content-Type": contentTypeFor(filename),
                "Content-Length": buffer.byteLength.toString(),
              },
            });
            try {
              Object.defineProperty(response, "url", { value: absoluteUrl });
            } catch (e) {}
            resolve(response);
          } else if (mergeStatus[filename] === "failed") {
            clearInterval(check);
            reject(new Error(`Merge failed for ${filename}`));
          } else if (Date.now() - startTime > maxWait) {
            clearInterval(check);
            reject(new Error(`Timeout waiting for ${filename}`));
          }
        }, 100);
      });
    }

    return window.originalFetch.call(this, url, ...args);
  };

  if (!window.OriginalXMLHttpRequest)
    window.OriginalXMLHttpRequest = window.XMLHttpRequest;

  window.XMLHttpRequest = function (options) {
    const xhr = new window.OriginalXMLHttpRequest(options);
    const originalOpen = xhr.open;
    const originalSend = xhr.send;
    let requestUrl = "";

    xhr.open = function (method, url, ...args) {
      requestUrl = url;
      return originalOpen.call(this, method, url, ...args);
    };

    xhr.send = function (...args) {
      const filename = shouldInterceptFile(requestUrl);

      if (filename) {
        log("Intercepting XHR for:", filename);

        let absoluteUrl = requestUrl;
        try {
          absoluteUrl = new URL(
            requestUrl && typeof requestUrl === "object" && typeof requestUrl.url === "string"
              ? requestUrl.url
              : String(requestUrl),
            document.baseURI,
          ).href;
        } catch (e) {}

        const waitForMerge = () => {
          const buffer = getMergedFile(filename);

          if (buffer) {
            Object.defineProperties(xhr, {
              status: { value: 200 },
              statusText: { value: "OK" },
              response: { value: buffer },
              responseType: { value: "arraybuffer" },
              readyState: { value: 4 },
              responseURL: { value: absoluteUrl },
            });

            xhr.getResponseHeader = function (name) {
              const lower = String(name).toLowerCase();
              if (lower === "content-type") return contentTypeFor(filename);
              if (lower === "content-length") return buffer.byteLength.toString();
              return null;
            };

            setTimeout(() => {
              if (xhr.onreadystatechange) xhr.onreadystatechange();
              if (xhr.onload) xhr.onload({ type: "load", target: xhr });
            }, 1);
          } else if (mergeStatus[filename] === "failed") {
            if (xhr.onerror) xhr.onerror(new Error("Merge Failed"));
          } else {
            setTimeout(waitForMerge, 100);
          }
        };

        waitForMerge();
        return;
      }

      return originalSend.call(this, ...args);
    };

    return xhr;
  };

  async function autoMergeFiles() {
    if (!config.files.length) return;

    updateLoadingDisplay();

    try {
      const promises = config.files.map((file) => {
        const fullPath = config.basePath
          ? `${config.basePath}${file.name}`
          : file.name;

        mergeStatus[file.name] = "merging";
        updateLoadingDisplay();

        return mergeSplitFiles(fullPath, file.parts, file.name)
          .then((buffer) => {
            window.mergedFiles[file.name] = buffer;
            window.mergedFiles[fullPath] = buffer;
            mergeStatus[file.name] = "ready";
            updateLoadingDisplay();
          })
          .catch((err) => {
            mergeStatus[file.name] = "failed";
            updateLoadingDisplay();
            error(err);
          });
      });

      await Promise.all(promises);
    } catch (e) {
      error(e);
    }
  }
  function init() {
    if (document.body) {
      initializeUI();
      autoMergeFiles();
    } else {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
          initializeUI();
          autoMergeFiles();
        });
      } else {
        setTimeout(init, 10);
      }
    }
  }

  init();
})();
