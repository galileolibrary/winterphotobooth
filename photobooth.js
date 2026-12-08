// The photo booth engine. You shouldn't need to change this file:
// everything you'd want to customize is in settings.js.
(() => {
  const S = SETTINGS;
  const $ = (id) => document.getElementById(id);
  const canvas = $("canvas"), ctx = canvas.getContext("2d");
  const video = $("video");
  const faceCanvas = document.createElement("canvas");
  const fctx = faceCanvas.getContext("2d");

  let stream = null, scene = null, bg = new Image(), photoURL = null, snapping = false;
  let zoom = S.zoom || 1.8;

  // ---- page setup from settings ----
  document.title = S.title;
  $("title").textContent = S.title;
  $("tagline").textContent = S.tagline;
  const root = document.documentElement.style;
  root.setProperty("--page", S.pageColor);
  root.setProperty("--accent", S.accentColor);
  root.setProperty("--banner", S.bannerColor);
  $("zoom").value = zoom;
  $("zoom").addEventListener("input", (e) => (zoom = +e.target.value));

  // ---- scene picker ----
  S.scenes.forEach((sc, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = `<img src="${sc.image}" alt=""><span></span>`;
    b.querySelector("span").textContent = sc.name;
    b.addEventListener("click", () => pickScene(i));
    $("scenes").appendChild(b);
  });

  function pickScene(i) {
    scene = S.scenes[i];
    $("picker").hidden = true;
    $("booth").hidden = false;
    window.scrollTo({ top: 0 });
    bg = new Image();
    bg.onload = () => { canvas.width = bg.naturalWidth; canvas.height = bg.naturalHeight; };
    bg.src = scene.image;
    updateGuide();
  }

  function updateGuide() {
    if (!scene) return;
    const multi = scene.faces.some((f) => f.camera === "left" || f.camera === "right");
    $("guide").classList.toggle("offscreen", !(multi && stream));
  }

  // ---- which part of the (mirrored) camera picture goes in each oval ----
  function sourceRect(face) {
    const vw = video.videoWidth, vh = video.videoHeight;
    let ax = 0, aw = vw; // the area to take from, in mirrored screen terms
    if (face.camera === "left") aw = vw / 2;
    if (face.camera === "right") { ax = vw / 2; aw = vw / 2; }
    const aspect = face.rx / face.ry;
    // biggest box with the oval's shape that fits the area, then zoom in
    let h = Math.min(vh, aw / aspect), w = h * aspect;
    w /= zoom; h /= zoom;
    const mx = ax + (aw - w) / 2, my = (vh - h) / 2;
    return { sx: vw - (mx + w), sy: my, w, h }; // convert back to raw (unmirrored) video pixels
  }

  function drawFace(face) {
    const w = Math.round(face.rx * 2), h = Math.round(face.ry * 2);
    faceCanvas.width = w; faceCanvas.height = h;
    fctx.save();
    const r = sourceRect(face);
    fctx.translate(w, 0); fctx.scale(-1, 1); // mirror, like a mirror
    fctx.drawImage(video, r.sx, r.sy, r.w, r.h, 0, 0, w, h);
    fctx.restore();
    // feather the edge
    fctx.save();
    fctx.globalCompositeOperation = "destination-in";
    fctx.translate(w / 2, h / 2);
    fctx.scale(1, face.ry / face.rx);
    const g = fctx.createRadialGradient(0, 0, face.rx * 0.72, 0, 0, face.rx);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    fctx.fillStyle = g;
    fctx.beginPath(); fctx.arc(0, 0, face.rx, 0, Math.PI * 2); fctx.fill();
    fctx.restore();
    if (face.tint) {
      fctx.save();
      fctx.globalCompositeOperation = "source-atop";
      fctx.fillStyle = face.tint;
      fctx.fillRect(0, 0, w, h);
      fctx.restore();
    }
    ctx.drawImage(faceCanvas, face.x - face.rx, face.y - face.ry);
  }

  function drawPlaceholder(face, n) {
    ctx.save();
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.strokeStyle = S.accentColor;
    ctx.lineWidth = Math.max(2, face.rx / 25);
    ctx.setLineDash([face.rx / 8, face.rx / 12]);
    ctx.beginPath(); ctx.ellipse(face.x, face.y, face.rx, face.ry, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = S.bannerColor;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const fs = face.rx / 3.6;
    ctx.font = `700 ${fs}px system-ui, sans-serif`;
    const label = n > 1 ? (face.camera === "left" ? "left face" : face.camera === "right" ? "right face" : "face") : "your face";
    ctx.fillText(label, face.x, face.y - fs * 0.6);
    ctx.fillText("HERE!", face.x, face.y + fs * 0.6);
    ctx.restore();
  }

  function draw() {
    if (scene && bg.complete && bg.naturalWidth && canvas.width === bg.naturalWidth) {
      ctx.drawImage(bg, 0, 0);
      const live = stream && video.readyState >= 2 && video.videoWidth;
      scene.faces.forEach((f) => (live ? drawFace(f) : drawPlaceholder(f, scene.faces.length)));
    }
    requestAnimationFrame(draw);
  }

  // ---- camera ----
  async function startCamera() {
    $("error").hidden = true;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false,
      });
      video.srcObject = stream;
      await video.play();
      $("startBtn").hidden = true;
      $("snapBtn").hidden = false;
      $("zoomWrap").hidden = false;
      updateGuide();
    } catch (err) {
      stream = null;
      $("error").hidden = false;
      $("error").textContent = !window.isSecureContext
        ? "The camera only works when the site is opened over https (for example on GitHub Pages)."
        : "Couldn't turn on the camera. Check that you allowed camera access. (Some school-managed laptops block it.)";
    }
  }

  function stopCamera() {
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
    video.srcObject = null;
    updateGuide();
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  async function snap() {
    if (snapping) return;
    snapping = true;
    $("snapBtn").disabled = true;
    const cd = $("countdown");
    cd.hidden = false;
    for (const n of [3, 2, 1]) { cd.textContent = n; await wait(1000); }
    cd.hidden = true;
    $("flash").classList.remove("go"); void $("flash").offsetWidth; $("flash").classList.add("go");

    // final frame with the banner underneath
    const bannerH = Math.round(canvas.height * 0.1);
    const out = document.createElement("canvas");
    out.width = canvas.width; out.height = canvas.height + bannerH;
    const o = out.getContext("2d");
    ctx.drawImage(bg, 0, 0);
    scene.faces.forEach(drawFace);
    o.drawImage(canvas, 0, 0);
    stopCamera();

    o.fillStyle = S.bannerColor;
    o.fillRect(0, canvas.height, out.width, bannerH);
    o.fillStyle = S.bannerTextColor;
    o.textAlign = "center"; o.textBaseline = "middle";
    let fs = bannerH * 0.45;
    o.font = `700 ${fs}px system-ui, sans-serif`;
    while (o.measureText(S.bannerText).width > out.width * 0.92 && fs > 8) {
      fs -= 1; o.font = `700 ${fs}px system-ui, sans-serif`;
    }
    o.fillText(S.bannerText, out.width / 2, canvas.height + bannerH / 2);

    out.toBlob(showResult, "image/jpeg", 0.92);
  }

  function showResult(blob) {
    snapping = false;
    $("snapBtn").disabled = false;
    if (photoURL) URL.revokeObjectURL(photoURL);
    photoURL = URL.createObjectURL(blob);
    $("photo").src = photoURL;
    $("saveBtn").href = photoURL;
    $("saveBtn").download = S.downloadName;

    const file = new File([blob], S.downloadName, { type: "image/jpeg" });
    const canShare = navigator.canShare && navigator.canShare({ files: [file] });
    $("shareBtn").hidden = !canShare;
    $("shareBtn").onclick = () =>
      navigator.share({ files: [file], title: S.title, text: S.shareText }).catch(() => {});
    $("tip").textContent = canShare
      ? "Tap Share to send it to Instagram, Messages, AirDrop and more, or Save to keep it."
      : "Tap Save to download your photo.";

    $("booth").hidden = true;
    $("result").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function retake() {
    if (photoURL) URL.revokeObjectURL(photoURL);
    photoURL = null;
    $("photo").removeAttribute("src");
    $("result").hidden = true;
    $("booth").hidden = false;
    startCamera();
  }

  function setHint() {
    const hint = $("tapHint");
    hint.hidden = snapping;
    hint.textContent = stream ? "👆 Tap the picture to take your photo" : "👆 Tap the picture to turn on the camera";
  }
  $("canvas").addEventListener("click", () => {
    if (snapping) return;
    if (stream) snap(); else startCamera();
  });
  setInterval(setHint, 250);

  $("landing").addEventListener("click", () => {
    $("landing").hidden = true;
    $("app").hidden = false;
    window.scrollTo({ top: 0 });
  });

  $("startBtn").addEventListener("click", startCamera);
  $("snapBtn").addEventListener("click", snap);
  $("retakeBtn").addEventListener("click", retake);

  $("backBtn").addEventListener("click", () => {
    stopCamera();
    $("startBtn").hidden = false;
    $("snapBtn").hidden = true;
    $("zoomWrap").hidden = true;
    $("booth").hidden = true;
    $("picker").hidden = false;
    scene = null;
    window.scrollTo({ top: 0 });
  });
  requestAnimationFrame(draw);
})();
