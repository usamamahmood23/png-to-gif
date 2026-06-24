import { GIFEncoder, quantize, applyPalette } from "/node_modules/.vite/deps/gifenc.js?v=2ab4fc64";
export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(new Error("Failed to load image: " + e));
    img.src = url;
  });
}
export function renderFrame({
  ctx,
  canvas,
  loadedImages,
  settings,
  progress
  // 0.0 to 1.0
}) {
  const { width, height } = canvas;
  const cx = width / 2;
  const cy = height / 2;
  ctx.save();
  if (settings.backgroundColor === "transparent") {
    ctx.clearRect(0, 0, width, height);
  } else {
    ctx.fillStyle = settings.backgroundColor;
    ctx.fillRect(0, 0, width, height);
  }
  if (loadedImages.length === 0) {
    ctx.restore();
    return;
  }
  if (settings.mode === "single" && loadedImages[0]) {
    const image = loadedImages[0];
    const imgW = image.naturalWidth || image.width;
    const imgH = image.naturalHeight || image.height;
    let drawW = width;
    let drawH = height;
    if (settings.keepAspectRatio) {
      const ratio = Math.min(width / imgW, height / imgH);
      drawW = imgW * ratio;
      drawH = imgH * ratio;
    }
    ctx.save();
    ctx.translate(cx, cy);
    switch (settings.preset) {
      case "spin": {
        const angle = progress * Math.PI * 2;
        ctx.rotate(angle);
        break;
      }
      case "kenburns": {
        const zoom = 1 + 0.25 * Math.sin(progress * Math.PI);
        const dx = 12 * Math.sin(progress * Math.PI * 2);
        const dy = 12 * Math.cos(progress * Math.PI * 2);
        ctx.translate(dx, dy);
        ctx.scale(zoom, zoom);
        break;
      }
      case "pulse": {
        const zoom = 1 + 0.22 * Math.sin(progress * Math.PI * 2);
        ctx.scale(zoom, zoom);
        break;
      }
      case "float": {
        const dy = height * 0.08 * Math.sin(progress * Math.PI * 2);
        ctx.translate(0, dy);
        break;
      }
      case "heartbeat": {
        let scale = 1;
        if (progress < 0.25) {
          scale = 1 + 0.24 * Math.sin(progress / 0.25 * Math.PI);
        } else if (progress < 0.45) {
          scale = 1;
        } else if (progress < 0.65) {
          scale = 1 + 0.14 * Math.sin((progress - 0.45) / 0.2 * Math.PI);
        } else {
          scale = 1;
        }
        ctx.scale(scale, scale);
        break;
      }
      case "glitch": {
        const isGlitchFrame = progress > 0.15 && progress < 0.22 || progress > 0.45 && progress < 0.49 || progress > 0.72 && progress < 0.79;
        if (isGlitchFrame) {
          const jitterX = (Math.random() - 0.5) * 16;
          const jitterY = (Math.random() - 0.5) * 8;
          ctx.translate(jitterX, jitterY);
        }
        break;
      }
      case "hueshift": {
        ctx.filter = `hue-rotate(${progress * 360}deg)`;
        break;
      }
      case "slide": {
        const dx = progress * width;
        ctx.translate(dx - cx, 0);
        break;
      }
      case "shake": {
        const dx = 14 * Math.sin(progress * Math.PI * 10);
        ctx.translate(dx, 0);
        break;
      }
      case "bounce": {
        const maxBounce = height * 0.15;
        const dy = -Math.abs(Math.sin(progress * Math.PI * 2)) * maxBounce;
        const bouncePercent = Math.abs(dy) / (maxBounce || 1);
        const squash = bouncePercent < 0.15 ? 1 - 0.15 * (1 - bouncePercent / 0.15) : 1;
        ctx.translate(0, dy);
        ctx.scale(2 - squash, squash);
        break;
      }
      case "swing": {
        const angle = 0.35 * Math.sin(progress * Math.PI * 2);
        ctx.rotate(angle);
        break;
      }
      case "zoomslide": {
        const zoom = 1 + 0.28 * Math.sin(progress * Math.PI);
        const dx = 24 * Math.sin(progress * Math.PI * 2);
        ctx.translate(dx, 0);
        ctx.scale(zoom, zoom);
        break;
      }
      case "rainbow": {
        ctx.filter = `hue-rotate(${progress * 360}deg) saturate(1.6) brightness(1.05)`;
        break;
      }
      case "vibrate": {
        const vx = (Math.random() - 0.5) * 12;
        const vy = (Math.random() - 0.5) * 12;
        ctx.translate(vx, vy);
        break;
      }
      case "ghost": {
        const dx = 18 * Math.sin(progress * Math.PI * 2);
        ctx.translate(dx, 0);
        break;
      }
      case "bw": {
        const zoom = 1 + 0.08 * progress;
        const brightness = 0.94 + 0.12 * Math.random();
        ctx.scale(zoom, zoom);
        ctx.filter = `grayscale(100%) contrast(1.35) brightness(${brightness})`;
        break;
      }
      case "none":
      default:
        break;
    }
    if (settings.preset === "slide") {
      ctx.drawImage(image, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.drawImage(image, -drawW / 2 - width, -drawH / 2, drawW, drawH);
    } else if (settings.preset === "ghost") {
      ctx.save();
      ctx.globalAlpha = 0.25;
      const ghost1 = 18 * Math.sin((progress - 0.12) * Math.PI * 2);
      ctx.drawImage(image, -drawW / 2 + ghost1, -drawH / 2, drawW, drawH);
      ctx.globalAlpha = 0.5;
      const ghost2 = 18 * Math.sin((progress - 0.06) * Math.PI * 2);
      ctx.drawImage(image, -drawW / 2 + ghost2, -drawH / 2, drawW, drawH);
      ctx.restore();
      ctx.drawImage(image, -drawW / 2, -drawH / 2, drawW, drawH);
    } else {
      ctx.drawImage(image, -drawW / 2, -drawH / 2, drawW, drawH);
    }
    if (settings.preset === "glitch") {
      const isGlitchFrame = progress > 0.15 && progress < 0.22 || progress > 0.45 && progress < 0.49 || progress > 0.72 && progress < 0.79;
      if (isGlitchFrame) {
        ctx.restore();
        ctx.save();
        const bands = Math.floor(Math.random() * 3) + 2;
        for (let b = 0; b < bands; b++) {
          const bandY = Math.random() * height;
          const bandH = Math.random() * 15 + 5;
          const shift = (Math.random() - 0.5) * 24;
          ctx.fillStyle = Math.random() > 0.5 ? "rgba(236, 72, 153, 0.65)" : "rgba(34, 211, 238, 0.65)";
          ctx.fillRect(0, bandY, width, bandH);
          ctx.drawImage(
            image,
            0,
            bandY / height * imgH,
            imgW,
            bandH / height * imgH,
            shift,
            bandY,
            width,
            bandH
          );
        }
      }
    }
    ctx.restore();
  } else if (settings.mode === "slideshow" && loadedImages.length > 0) {
    const M = loadedImages.length;
    const totalDuration = settings.duration;
    const currentTime = progress * totalDuration;
    const slideDuration = totalDuration / M;
    const slideIndex = Math.floor(currentTime / slideDuration) % M;
    const nextSlideIndex = (slideIndex + 1) % M;
    const currentSlideTime = currentTime % slideDuration;
    const slideRatio = currentSlideTime / slideDuration;
    const transitionPercent = 0.25;
    const isTransitioning = slideRatio > 1 - transitionPercent;
    const drawSlide = (idx, opacity, translateX = 0) => {
      const img = loadedImages[idx];
      if (!img) return;
      ctx.save();
      ctx.globalAlpha = opacity;
      const imgW = img.naturalWidth || img.width;
      const imgH = img.naturalHeight || img.height;
      let drawW = width;
      let drawH = height;
      if (settings.keepAspectRatio) {
        const ratio = Math.min(width / imgW, height / imgH);
        drawW = imgW * ratio;
        drawH = imgH * ratio;
      }
      ctx.translate(cx + translateX, cy);
      ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
      ctx.restore();
    };
    if (!isTransitioning || settings.transition === "cut") {
      drawSlide(slideIndex, 1);
    } else {
      const t = (slideRatio - (1 - transitionPercent)) / transitionPercent;
      if (settings.transition === "fade") {
        drawSlide(slideIndex, 1 - t);
        drawSlide(nextSlideIndex, t);
      } else if (settings.transition === "slide") {
        const slideShift = t * width;
        drawSlide(slideIndex, 1 - t * 0.2, -slideShift);
        drawSlide(nextSlideIndex, 1, width - slideShift);
      }
    }
  }
  if (settings.textTop || settings.textBottom) {
    ctx.save();
    const fSize = settings.fontSize || Math.round(height * 0.08);
    ctx.font = `bold ${fSize}px "Impact", "Arial Black", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const drawMemeText = (text, yPos) => {
      ctx.strokeStyle = settings.textBorderColor || "#000000";
      ctx.lineWidth = Math.max(3, fSize / 7);
      ctx.lineJoin = "round";
      ctx.strokeText(text.toUpperCase(), cx, yPos);
      ctx.fillStyle = settings.textColor || "#ffffff";
      ctx.fillText(text.toUpperCase(), cx, yPos);
    };
    if (settings.textTop) {
      drawMemeText(settings.textTop, fSize * 0.8);
    }
    if (settings.textBottom) {
      drawMemeText(settings.textBottom, height - fSize * 0.8);
    }
    ctx.restore();
  }
  ctx.restore();
}
export async function generateAnimatedGIF({
  loadedImages,
  settings,
  onProgress
}) {
  const { width, height, fps, duration } = settings;
  const totalFrames = Math.max(2, Math.round(fps * duration));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    throw new Error("Could not create offscreen 2D canvas context.");
  }
  const encoder = GIFEncoder();
  const delay = Math.round(1e3 / fps);
  for (let f = 0; f < totalFrames; f++) {
    const progress = f / totalFrames;
    renderFrame({
      ctx,
      canvas,
      loadedImages,
      settings,
      progress
    });
    const imageData = ctx.getImageData(0, 0, width, height);
    const { data: rawPixels } = imageData;
    const pixelCount = width * height;
    const cleanPixels = new Uint8ClampedArray(rawPixels.length);
    let hasTransparency = false;
    if (settings.backgroundColor === "transparent") {
      for (let i = 0; i < pixelCount; i++) {
        const r = rawPixels[i * 4];
        const g = rawPixels[i * 4 + 1];
        const b = rawPixels[i * 4 + 2];
        const a = rawPixels[i * 4 + 3];
        if (a < 128) {
          cleanPixels[i * 4] = 255;
          cleanPixels[i * 4 + 1] = 0;
          cleanPixels[i * 4 + 2] = 255;
          cleanPixels[i * 4 + 3] = 255;
          hasTransparency = true;
        } else {
          cleanPixels[i * 4] = r;
          cleanPixels[i * 4 + 1] = g;
          cleanPixels[i * 4 + 2] = b;
          cleanPixels[i * 4 + 3] = 255;
        }
      }
    } else {
      for (let i = 0; i < pixelCount; i++) {
        cleanPixels[i * 4] = rawPixels[i * 4];
        cleanPixels[i * 4 + 1] = rawPixels[i * 4 + 1];
        cleanPixels[i * 4 + 2] = rawPixels[i * 4 + 2];
        cleanPixels[i * 4 + 3] = 255;
      }
    }
    let palette;
    if (hasTransparency) {
      palette = quantize(cleanPixels, Math.min(settings.colorCount, 255));
      palette.unshift([255, 0, 255]);
    } else {
      palette = quantize(cleanPixels, settings.colorCount);
    }
    const format = "rgb565";
    const indexes = applyPalette(cleanPixels, palette, format);
    if (hasTransparency) {
      for (let i = 0; i < pixelCount; i++) {
        const a = rawPixels[i * 4 + 3];
        if (a < 128) {
          indexes[i] = 0;
        }
      }
    }
    encoder.writeFrame(indexes, width, height, {
      palette,
      delay,
      transparent: hasTransparency,
      transparentIndex: hasTransparency ? 0 : void 0
    });
    onProgress((f + 1) / totalFrames);
    if (f % 5 === 0) {
      await new Promise((r) => setTimeout(r, 0));
    }
  }
  encoder.finish();
  const bytes = encoder.bytes();
  return new Blob([bytes], { type: "image/gif" });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImdpZlV0aWxzLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEdJRkVuY29kZXIsIHF1YW50aXplLCBhcHBseVBhbGV0dGUgfSBmcm9tIFwiZ2lmZW5jXCI7XG5pbXBvcnQgeyBHSUZTZXR0aW5ncywgVXBsb2FkZWRJbWFnZSB9IGZyb20gXCIuLi90eXBlc1wiO1xuXG4vKipcbiAqIExvYWRzIGFuIGltYWdlIGZyb20gYSBVUkwgb3IgRmlsZSBwcmV2aWV3IFVSTCBpbnRvIGFuIEhUTUxJbWFnZUVsZW1lbnRcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGxvYWRJbWFnZSh1cmw6IHN0cmluZyk6IFByb21pc2U8SFRNTEltYWdlRWxlbWVudD4ge1xuICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGNvbnN0IGltZyA9IG5ldyBJbWFnZSgpO1xuICAgIGltZy5jcm9zc09yaWdpbiA9IFwiYW5vbnltb3VzXCI7XG4gICAgaW1nLm9ubG9hZCA9ICgpID0+IHJlc29sdmUoaW1nKTtcbiAgICBpbWcub25lcnJvciA9IChlKSA9PiByZWplY3QobmV3IEVycm9yKFwiRmFpbGVkIHRvIGxvYWQgaW1hZ2U6IFwiICsgZSkpO1xuICAgIGltZy5zcmMgPSB1cmw7XG4gIH0pO1xufVxuXG4vKipcbiAqIERyYXdzIGEgc2luZ2xlIGZyYW1lIG9mIHRoZSBhbmltYXRpb24gb250byB0aGUgY2FudmFzIGJhc2VkIG9uIHRoZSBzZXR0aW5ncyBhbmQgcHJvZ3Jlc3MuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXJGcmFtZSh7XG4gIGN0eCxcbiAgY2FudmFzLFxuICBsb2FkZWRJbWFnZXMsXG4gIHNldHRpbmdzLFxuICBwcm9ncmVzcywgLy8gMC4wIHRvIDEuMFxufToge1xuICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcbiAgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgbG9hZGVkSW1hZ2VzOiBIVE1MSW1hZ2VFbGVtZW50W107XG4gIHNldHRpbmdzOiBHSUZTZXR0aW5ncztcbiAgcHJvZ3Jlc3M6IG51bWJlcjtcbn0pIHtcbiAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSBjYW52YXM7XG4gIGNvbnN0IGN4ID0gd2lkdGggLyAyO1xuICBjb25zdCBjeSA9IGhlaWdodCAvIDI7XG5cbiAgY3R4LnNhdmUoKTtcblxuICAvLyAxLiBDbGVhciBDYW52YXMgLyBGaWxsIEJhY2tncm91bmRcbiAgaWYgKHNldHRpbmdzLmJhY2tncm91bmRDb2xvciA9PT0gXCJ0cmFuc3BhcmVudFwiKSB7XG4gICAgY3R4LmNsZWFyUmVjdCgwLCAwLCB3aWR0aCwgaGVpZ2h0KTtcbiAgfSBlbHNlIHtcbiAgICBjdHguZmlsbFN0eWxlID0gc2V0dGluZ3MuYmFja2dyb3VuZENvbG9yO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3aWR0aCwgaGVpZ2h0KTtcbiAgfVxuXG4gIGlmIChsb2FkZWRJbWFnZXMubGVuZ3RoID09PSAwKSB7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgICByZXR1cm47XG4gIH1cblxuICBpZiAoc2V0dGluZ3MubW9kZSA9PT0gXCJzaW5nbGVcIiAmJiBsb2FkZWRJbWFnZXNbMF0pIHtcbiAgICAvLyBTSU5HTEUgSU1BR0UgQU5JTUFUSU9OIE1PREVcbiAgICBjb25zdCBpbWFnZSA9IGxvYWRlZEltYWdlc1swXTtcbiAgICBjb25zdCBpbWdXID0gaW1hZ2UubmF0dXJhbFdpZHRoIHx8IGltYWdlLndpZHRoO1xuICAgIGNvbnN0IGltZ0ggPSBpbWFnZS5uYXR1cmFsSGVpZ2h0IHx8IGltYWdlLmhlaWdodDtcblxuICAgIGxldCBkcmF3VyA9IHdpZHRoO1xuICAgIGxldCBkcmF3SCA9IGhlaWdodDtcblxuICAgIGlmIChzZXR0aW5ncy5rZWVwQXNwZWN0UmF0aW8pIHtcbiAgICAgIGNvbnN0IHJhdGlvID0gTWF0aC5taW4od2lkdGggLyBpbWdXLCBoZWlnaHQgLyBpbWdIKTtcbiAgICAgIGRyYXdXID0gaW1nVyAqIHJhdGlvO1xuICAgICAgZHJhd0ggPSBpbWdIICogcmF0aW87XG4gICAgfVxuXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHgudHJhbnNsYXRlKGN4LCBjeSk7XG5cbiAgICAvLyBBcHBseSBzcGVjaWZpYyBlZmZlY3QgdHJhbnNmb3Jtc1xuICAgIHN3aXRjaCAoc2V0dGluZ3MucHJlc2V0KSB7XG4gICAgICBjYXNlIFwic3BpblwiOiB7XG4gICAgICAgIGNvbnN0IGFuZ2xlID0gcHJvZ3Jlc3MgKiBNYXRoLlBJICogMjtcbiAgICAgICAgY3R4LnJvdGF0ZShhbmdsZSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSBcImtlbmJ1cm5zXCI6IHtcbiAgICAgICAgLy8gU21vb3RoIHNjYWxlIG9zY2lsbGF0aW9uIGJldHdlZW4gMS4wIGFuZCAxLjI1LCB3aXRoIHN1YnRsZSBwYW5uaW5nXG4gICAgICAgIGNvbnN0IHpvb20gPSAxLjAgKyAwLjI1ICogTWF0aC5zaW4ocHJvZ3Jlc3MgKiBNYXRoLlBJKTtcbiAgICAgICAgY29uc3QgZHggPSAxMiAqIE1hdGguc2luKHByb2dyZXNzICogTWF0aC5QSSAqIDIpO1xuICAgICAgICBjb25zdCBkeSA9IDEyICogTWF0aC5jb3MocHJvZ3Jlc3MgKiBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC50cmFuc2xhdGUoZHgsIGR5KTtcbiAgICAgICAgY3R4LnNjYWxlKHpvb20sIHpvb20pO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJwdWxzZVwiOiB7XG4gICAgICAgIC8vIENsZWFuIGxvb3Bpbmcgem9vbSBwdWxzZVxuICAgICAgICBjb25zdCB6b29tID0gMS4wICsgMC4yMiAqIE1hdGguc2luKHByb2dyZXNzICogTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguc2NhbGUoem9vbSwgem9vbSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSBcImZsb2F0XCI6IHtcbiAgICAgICAgLy8gVmVydGljYWwgZmxvYXRpbmcgYm91bmNlXG4gICAgICAgIGNvbnN0IGR5ID0gKGhlaWdodCAqIDAuMDgpICogTWF0aC5zaW4ocHJvZ3Jlc3MgKiBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC50cmFuc2xhdGUoMCwgZHkpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJoZWFydGJlYXRcIjoge1xuICAgICAgICAvLyBTdGFuZGFyZCBkb3VibGUgYmVhdCBwdWxzaW5nIHBhdHRlcm5cbiAgICAgICAgbGV0IHNjYWxlID0gMS4wO1xuICAgICAgICBpZiAocHJvZ3Jlc3MgPCAwLjI1KSB7XG4gICAgICAgICAgc2NhbGUgPSAxLjAgKyAwLjI0ICogTWF0aC5zaW4oKHByb2dyZXNzIC8gMC4yNSkgKiBNYXRoLlBJKTtcbiAgICAgICAgfSBlbHNlIGlmIChwcm9ncmVzcyA8IDAuNDUpIHtcbiAgICAgICAgICBzY2FsZSA9IDEuMDtcbiAgICAgICAgfSBlbHNlIGlmIChwcm9ncmVzcyA8IDAuNjUpIHtcbiAgICAgICAgICBzY2FsZSA9IDEuMCArIDAuMTQgKiBNYXRoLnNpbigoKHByb2dyZXNzIC0gMC40NSkgLyAwLjIpICogTWF0aC5QSSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgc2NhbGUgPSAxLjA7XG4gICAgICAgIH1cbiAgICAgICAgY3R4LnNjYWxlKHNjYWxlLCBzY2FsZSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSBcImdsaXRjaFwiOiB7XG4gICAgICAgIC8vIEppdHRlciB0cmFuc2xhdGlvbiBvbiBnbGl0Y2gga2V5ZnJhbWUgZnJhbWVzXG4gICAgICAgIGNvbnN0IGlzR2xpdGNoRnJhbWUgPVxuICAgICAgICAgIChwcm9ncmVzcyA+IDAuMTUgJiYgcHJvZ3Jlc3MgPCAwLjIyKSB8fFxuICAgICAgICAgIChwcm9ncmVzcyA+IDAuNDUgJiYgcHJvZ3Jlc3MgPCAwLjQ5KSB8fFxuICAgICAgICAgIChwcm9ncmVzcyA+IDAuNzIgJiYgcHJvZ3Jlc3MgPCAwLjc5KTtcbiAgICAgICAgaWYgKGlzR2xpdGNoRnJhbWUpIHtcbiAgICAgICAgICBjb25zdCBqaXR0ZXJYID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTY7XG4gICAgICAgICAgY29uc3Qgaml0dGVyWSA9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDg7XG4gICAgICAgICAgY3R4LnRyYW5zbGF0ZShqaXR0ZXJYLCBqaXR0ZXJZKTtcbiAgICAgICAgfVxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJodWVzaGlmdFwiOiB7XG4gICAgICAgIC8vIEN5Y2xlIGNvbG9ycyB0aHJvdWdoIGh1ZS1yb3RhdGUgZmlsdGVyXG4gICAgICAgIGN0eC5maWx0ZXIgPSBgaHVlLXJvdGF0ZSgke3Byb2dyZXNzICogMzYwfWRlZylgO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJzbGlkZVwiOiB7XG4gICAgICAgIC8vIFNsaWRlIGxlZnQgdG8gcmlnaHQgc2VhbWxlc3NseVxuICAgICAgICBjb25zdCBkeCA9IHByb2dyZXNzICogd2lkdGg7XG4gICAgICAgIGN0eC50cmFuc2xhdGUoZHggLSBjeCwgMCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgICAgY2FzZSBcInNoYWtlXCI6IHtcbiAgICAgICAgLy8gSGlnaCBmcmVxdWVuY3kgaG9yaXpvbnRhbCBzaGFrZVxuICAgICAgICBjb25zdCBkeCA9IDE0ICogTWF0aC5zaW4ocHJvZ3Jlc3MgKiBNYXRoLlBJICogMTApO1xuICAgICAgICBjdHgudHJhbnNsYXRlKGR4LCAwKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIFwiYm91bmNlXCI6IHtcbiAgICAgICAgLy8gTG9vcCBib3VuY3kgZHluYW1pY3NcbiAgICAgICAgY29uc3QgbWF4Qm91bmNlID0gaGVpZ2h0ICogMC4xNTtcbiAgICAgICAgY29uc3QgZHkgPSAtTWF0aC5hYnMoTWF0aC5zaW4ocHJvZ3Jlc3MgKiBNYXRoLlBJICogMikpICogbWF4Qm91bmNlO1xuICAgICAgICAvLyBTcXVhc2ggY29tcHJlc3Npb24gYXQgdGhlIGJhc2VcbiAgICAgICAgY29uc3QgYm91bmNlUGVyY2VudCA9IE1hdGguYWJzKGR5KSAvIChtYXhCb3VuY2UgfHwgMSk7XG4gICAgICAgIGNvbnN0IHNxdWFzaCA9IGJvdW5jZVBlcmNlbnQgPCAwLjE1ID8gMS4wIC0gMC4xNSAqICgxLjAgLSBib3VuY2VQZXJjZW50IC8gMC4xNSkgOiAxLjA7XG4gICAgICAgIGN0eC50cmFuc2xhdGUoMCwgZHkpO1xuICAgICAgICBjdHguc2NhbGUoMi4wIC0gc3F1YXNoLCBzcXVhc2gpO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJzd2luZ1wiOiB7XG4gICAgICAgIC8vIFBlbmR1bHVtIHN0eWxlIHJvdGF0aW9uIHN3aW5nXG4gICAgICAgIGNvbnN0IGFuZ2xlID0gMC4zNSAqIE1hdGguc2luKHByb2dyZXNzICogTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHgucm90YXRlKGFuZ2xlKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIFwiem9vbXNsaWRlXCI6IHtcbiAgICAgICAgLy8gU2ltdWx0YW5lb3VzIHNsaWRlciBhbmQgem9vbSBzY2FsaW5nXG4gICAgICAgIGNvbnN0IHpvb20gPSAxLjAgKyAwLjI4ICogTWF0aC5zaW4ocHJvZ3Jlc3MgKiBNYXRoLlBJKTtcbiAgICAgICAgY29uc3QgZHggPSAyNCAqIE1hdGguc2luKHByb2dyZXNzICogTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHgudHJhbnNsYXRlKGR4LCAwKTtcbiAgICAgICAgY3R4LnNjYWxlKHpvb20sIHpvb20pO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJyYWluYm93XCI6IHtcbiAgICAgICAgLy8gTXVsdGktY2hhbm5lbCBjaHJvbWF0aWMgaHVlIGFuZCBicmlnaHRuZXNzIGN5Y2xlXG4gICAgICAgIGN0eC5maWx0ZXIgPSBgaHVlLXJvdGF0ZSgke3Byb2dyZXNzICogMzYwfWRlZykgc2F0dXJhdGUoMS42KSBicmlnaHRuZXNzKDEuMDUpYDtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIFwidmlicmF0ZVwiOiB7XG4gICAgICAgIC8vIENoYW90aWMgaW50ZW5zZSB2aWJyYXRpb24gaml0dGVyXG4gICAgICAgIGNvbnN0IHZ4ID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTI7XG4gICAgICAgIGNvbnN0IHZ5ID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTI7XG4gICAgICAgIGN0eC50cmFuc2xhdGUodngsIHZ5KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgICBjYXNlIFwiZ2hvc3RcIjoge1xuICAgICAgICAvLyBTZWFtbGVzcyBmbG9hdCB3aXRoIHRyYWlsaW5nIGVjaG9lc1xuICAgICAgICBjb25zdCBkeCA9IDE4ICogTWF0aC5zaW4ocHJvZ3Jlc3MgKiBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC50cmFuc2xhdGUoZHgsIDApO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJid1wiOiB7XG4gICAgICAgIC8vIENpbmVtYXRpYyBvbGQgbW92aWUgZmVlbCAoc2NhbGUgdXAgKyBjb250cmFzdCBmaWx0ZXIgKyByYW5kb20gbGlnaHRpbmcgc3Ryb2JlKVxuICAgICAgICBjb25zdCB6b29tID0gMS4wICsgMC4wOCAqIHByb2dyZXNzO1xuICAgICAgICBjb25zdCBicmlnaHRuZXNzID0gMC45NCArIDAuMTIgKiBNYXRoLnJhbmRvbSgpO1xuICAgICAgICBjdHguc2NhbGUoem9vbSwgem9vbSk7XG4gICAgICAgIGN0eC5maWx0ZXIgPSBgZ3JheXNjYWxlKDEwMCUpIGNvbnRyYXN0KDEuMzUpIGJyaWdodG5lc3MoJHticmlnaHRuZXNzfSlgO1xuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICAgIGNhc2UgXCJub25lXCI6XG4gICAgICBkZWZhdWx0OlxuICAgICAgICBicmVhaztcbiAgICB9XG5cbiAgICAvLyBEcmF3IHRoZSBpbWFnZSBjZW50ZXJlZFxuICAgIGlmIChzZXR0aW5ncy5wcmVzZXQgPT09IFwic2xpZGVcIikge1xuICAgICAgY3R4LmRyYXdJbWFnZShpbWFnZSwgLWRyYXdXIC8gMiwgLWRyYXdIIC8gMiwgZHJhd1csIGRyYXdIKTtcbiAgICAgIGN0eC5kcmF3SW1hZ2UoaW1hZ2UsIC1kcmF3VyAvIDIgLSB3aWR0aCwgLWRyYXdIIC8gMiwgZHJhd1csIGRyYXdIKTtcbiAgICB9IGVsc2UgaWYgKHNldHRpbmdzLnByZXNldCA9PT0gXCJnaG9zdFwiKSB7XG4gICAgICAvLyBEcmF3IHRyYWlscyAocGFzdCBmcmFtZXMpIHdpdGggZmFkaW5nIG9wYWNpdHlcbiAgICAgIGN0eC5zYXZlKCk7XG4gICAgICBjdHguZ2xvYmFsQWxwaGEgPSAwLjI1O1xuICAgICAgLy8gR2hvc3QgZWNobyAxXG4gICAgICBjb25zdCBnaG9zdDEgPSAxOCAqIE1hdGguc2luKChwcm9ncmVzcyAtIDAuMTIpICogTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LmRyYXdJbWFnZShpbWFnZSwgLWRyYXdXIC8gMiArIGdob3N0MSwgLWRyYXdIIC8gMiwgZHJhd1csIGRyYXdIKTtcbiAgICAgIC8vIEdob3N0IGVjaG8gMlxuICAgICAgY3R4Lmdsb2JhbEFscGhhID0gMC41O1xuICAgICAgY29uc3QgZ2hvc3QyID0gMTggKiBNYXRoLnNpbigocHJvZ3Jlc3MgLSAwLjA2KSAqIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5kcmF3SW1hZ2UoaW1hZ2UsIC1kcmF3VyAvIDIgKyBnaG9zdDIsIC1kcmF3SCAvIDIsIGRyYXdXLCBkcmF3SCk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgICAvLyBNYWluIGltYWdlXG4gICAgICBjdHguZHJhd0ltYWdlKGltYWdlLCAtZHJhd1cgLyAyLCAtZHJhd0ggLyAyLCBkcmF3VywgZHJhd0gpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjdHguZHJhd0ltYWdlKGltYWdlLCAtZHJhd1cgLyAyLCAtZHJhd0ggLyAyLCBkcmF3VywgZHJhd0gpO1xuICAgIH1cblxuICAgIC8vIFBvc3QtcmVuZGVyIGZpbHRlcnMgZm9yIEdsaXRjaCAobGlrZSBuZW9uIGNvbG9yZWQgYmFycyBhbmQgc2xpY2VzKVxuICAgIGlmIChzZXR0aW5ncy5wcmVzZXQgPT09IFwiZ2xpdGNoXCIpIHtcbiAgICAgIGNvbnN0IGlzR2xpdGNoRnJhbWUgPVxuICAgICAgICAocHJvZ3Jlc3MgPiAwLjE1ICYmIHByb2dyZXNzIDwgMC4yMikgfHxcbiAgICAgICAgKHByb2dyZXNzID4gMC40NSAmJiBwcm9ncmVzcyA8IDAuNDkpIHx8XG4gICAgICAgIChwcm9ncmVzcyA+IDAuNzIgJiYgcHJvZ3Jlc3MgPCAwLjc5KTtcbiAgICAgIGlmIChpc0dsaXRjaEZyYW1lKSB7XG4gICAgICAgIGN0eC5yZXN0b3JlKCk7IC8vIHJlc3RvcmUgdG8gcmVsYXRpdmUgY29vcmRpbmF0ZXMgZm9yIGRyYXdpbmcgZ2xpdGNoIGxpbmVzXG4gICAgICAgIGN0eC5zYXZlKCk7XG4gICAgICAgIC8vIEFkZCByYW5kb20gbmVvbiBob3Jpem9udGFsIG5vaXNlIGJhbmRzXG4gICAgICAgIGNvbnN0IGJhbmRzID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMykgKyAyO1xuICAgICAgICBmb3IgKGxldCBiID0gMDsgYiA8IGJhbmRzOyBiKyspIHtcbiAgICAgICAgICBjb25zdCBiYW5kWSA9IE1hdGgucmFuZG9tKCkgKiBoZWlnaHQ7XG4gICAgICAgICAgY29uc3QgYmFuZEggPSBNYXRoLnJhbmRvbSgpICogMTUgKyA1O1xuICAgICAgICAgIGNvbnN0IHNoaWZ0ID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMjQ7XG5cbiAgICAgICAgICBjdHguZmlsbFN0eWxlID0gTWF0aC5yYW5kb20oKSA+IDAuNSA/IFwicmdiYSgyMzYsIDcyLCAxNTMsIDAuNjUpXCIgOiBcInJnYmEoMzQsIDIxMSwgMjM4LCAwLjY1KVwiOyAvLyBIb3QgUGluayAmIEN5YW5cbiAgICAgICAgICBjdHguZmlsbFJlY3QoMCwgYmFuZFksIHdpZHRoLCBiYW5kSCk7XG5cbiAgICAgICAgICAvLyBSZW5kZXIgYSBzbGljZWQgb2Zmc2V0IHNlZ21lbnQgb2YgdGhlIGltYWdlXG4gICAgICAgICAgY3R4LmRyYXdJbWFnZShcbiAgICAgICAgICAgIGltYWdlLFxuICAgICAgICAgICAgMCxcbiAgICAgICAgICAgIChiYW5kWSAvIGhlaWdodCkgKiBpbWdILFxuICAgICAgICAgICAgaW1nVyxcbiAgICAgICAgICAgIChiYW5kSCAvIGhlaWdodCkgKiBpbWdILFxuICAgICAgICAgICAgc2hpZnQsXG4gICAgICAgICAgICBiYW5kWSxcbiAgICAgICAgICAgIHdpZHRoLFxuICAgICAgICAgICAgYmFuZEhcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfSBlbHNlIGlmIChzZXR0aW5ncy5tb2RlID09PSBcInNsaWRlc2hvd1wiICYmIGxvYWRlZEltYWdlcy5sZW5ndGggPiAwKSB7XG4gICAgLy8gTVVMVElQTEUgSU1BR0UgU0xJREVTSE9XIE1PREVcbiAgICBjb25zdCBNID0gbG9hZGVkSW1hZ2VzLmxlbmd0aDtcbiAgICBjb25zdCB0b3RhbER1cmF0aW9uID0gc2V0dGluZ3MuZHVyYXRpb247XG4gICAgY29uc3QgY3VycmVudFRpbWUgPSBwcm9ncmVzcyAqIHRvdGFsRHVyYXRpb247XG5cbiAgICAvLyBTbGlkZSBkdXJhdGlvbiBpbiBzZWNvbmRzXG4gICAgY29uc3Qgc2xpZGVEdXJhdGlvbiA9IHRvdGFsRHVyYXRpb24gLyBNO1xuICAgIGNvbnN0IHNsaWRlSW5kZXggPSBNYXRoLmZsb29yKGN1cnJlbnRUaW1lIC8gc2xpZGVEdXJhdGlvbikgJSBNO1xuICAgIGNvbnN0IG5leHRTbGlkZUluZGV4ID0gKHNsaWRlSW5kZXggKyAxKSAlIE07XG5cbiAgICBjb25zdCBjdXJyZW50U2xpZGVUaW1lID0gY3VycmVudFRpbWUgJSBzbGlkZUR1cmF0aW9uO1xuICAgIGNvbnN0IHNsaWRlUmF0aW8gPSBjdXJyZW50U2xpZGVUaW1lIC8gc2xpZGVEdXJhdGlvbjtcblxuICAgIC8vIFRyYW5zaXRpb24gdGhyZXNob2xkIChlLmcuLCAyMCUgb2YgdGhlIHNsaWRlIHRpbWUgb3IgMC40cyBtYXgpXG4gICAgY29uc3QgdHJhbnNpdGlvblBlcmNlbnQgPSAwLjI1O1xuXG4gICAgY29uc3QgaXNUcmFuc2l0aW9uaW5nID0gc2xpZGVSYXRpbyA+IDEuMCAtIHRyYW5zaXRpb25QZXJjZW50O1xuXG4gICAgY29uc3QgZHJhd1NsaWRlID0gKGlkeDogbnVtYmVyLCBvcGFjaXR5OiBudW1iZXIsIHRyYW5zbGF0ZVg6IG51bWJlciA9IDApID0+IHtcbiAgICAgIGNvbnN0IGltZyA9IGxvYWRlZEltYWdlc1tpZHhdO1xuICAgICAgaWYgKCFpbWcpIHJldHVybjtcblxuICAgICAgY3R4LnNhdmUoKTtcbiAgICAgIGN0eC5nbG9iYWxBbHBoYSA9IG9wYWNpdHk7XG5cbiAgICAgIGNvbnN0IGltZ1cgPSBpbWcubmF0dXJhbFdpZHRoIHx8IGltZy53aWR0aDtcbiAgICAgIGNvbnN0IGltZ0ggPSBpbWcubmF0dXJhbEhlaWdodCB8fCBpbWcuaGVpZ2h0O1xuXG4gICAgICBsZXQgZHJhd1cgPSB3aWR0aDtcbiAgICAgIGxldCBkcmF3SCA9IGhlaWdodDtcblxuICAgICAgaWYgKHNldHRpbmdzLmtlZXBBc3BlY3RSYXRpbykge1xuICAgICAgICBjb25zdCByYXRpbyA9IE1hdGgubWluKHdpZHRoIC8gaW1nVywgaGVpZ2h0IC8gaW1nSCk7XG4gICAgICAgIGRyYXdXID0gaW1nVyAqIHJhdGlvO1xuICAgICAgICBkcmF3SCA9IGltZ0ggKiByYXRpbztcbiAgICAgIH1cblxuICAgICAgY3R4LnRyYW5zbGF0ZShjeCArIHRyYW5zbGF0ZVgsIGN5KTtcbiAgICAgIGN0eC5kcmF3SW1hZ2UoaW1nLCAtZHJhd1cgLyAyLCAtZHJhd0ggLyAyLCBkcmF3VywgZHJhd0gpO1xuICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICB9O1xuXG4gICAgaWYgKCFpc1RyYW5zaXRpb25pbmcgfHwgc2V0dGluZ3MudHJhbnNpdGlvbiA9PT0gXCJjdXRcIikge1xuICAgICAgLy8gSnVzdCByZW5kZXIgdGhlIGN1cnJlbnQgc2xpZGVcbiAgICAgIGRyYXdTbGlkZShzbGlkZUluZGV4LCAxLjApO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBJbiB0cmFuc2l0aW9uIHBoYXNlXG4gICAgICBjb25zdCB0ID0gKHNsaWRlUmF0aW8gLSAoMS4wIC0gdHJhbnNpdGlvblBlcmNlbnQpKSAvIHRyYW5zaXRpb25QZXJjZW50OyAvLyAwLjAgdG8gMS4wXG5cbiAgICAgIGlmIChzZXR0aW5ncy50cmFuc2l0aW9uID09PSBcImZhZGVcIikge1xuICAgICAgICAvLyBDcm9zc2ZhZGVcbiAgICAgICAgZHJhd1NsaWRlKHNsaWRlSW5kZXgsIDEuMCAtIHQpO1xuICAgICAgICBkcmF3U2xpZGUobmV4dFNsaWRlSW5kZXgsIHQpO1xuICAgICAgfSBlbHNlIGlmIChzZXR0aW5ncy50cmFuc2l0aW9uID09PSBcInNsaWRlXCIpIHtcbiAgICAgICAgLy8gU2xpZGUgbGVmdCB0cmFuc2l0aW9uXG4gICAgICAgIGNvbnN0IHNsaWRlU2hpZnQgPSB0ICogd2lkdGg7XG4gICAgICAgIGRyYXdTbGlkZShzbGlkZUluZGV4LCAxLjAgLSB0ICogMC4yLCAtc2xpZGVTaGlmdCk7IC8vIGZhZGUgc2xpZ2h0bHkgYXMgaXQgc2xpZGVzIGF3YXlcbiAgICAgICAgZHJhd1NsaWRlKG5leHRTbGlkZUluZGV4LCAxLjAsIHdpZHRoIC0gc2xpZGVTaGlmdCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gMy4gRHJhdyBNZW1lL1RleHQgT3ZlcmxheVxuICBpZiAoc2V0dGluZ3MudGV4dFRvcCB8fCBzZXR0aW5ncy50ZXh0Qm90dG9tKSB7XG4gICAgY3R4LnNhdmUoKTtcblxuICAgIGNvbnN0IGZTaXplID0gc2V0dGluZ3MuZm9udFNpemUgfHwgTWF0aC5yb3VuZChoZWlnaHQgKiAwLjA4KTtcbiAgICBjdHguZm9udCA9IGBib2xkICR7ZlNpemV9cHggXCJJbXBhY3RcIiwgXCJBcmlhbCBCbGFja1wiLCBzYW5zLXNlcmlmYDtcbiAgICBjdHgudGV4dEFsaWduID0gXCJjZW50ZXJcIjtcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gXCJtaWRkbGVcIjtcblxuICAgIGNvbnN0IGRyYXdNZW1lVGV4dCA9ICh0ZXh0OiBzdHJpbmcsIHlQb3M6IG51bWJlcikgPT4ge1xuICAgICAgLy8gU3Ryb2tlIChCb3JkZXIpIGZpcnN0LCB0aGVuIEZpbGwgZm9yIGhpZ2ggbGVnaWJpbGl0eVxuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gc2V0dGluZ3MudGV4dEJvcmRlckNvbG9yIHx8IFwiIzAwMDAwMFwiO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IE1hdGgubWF4KDMsIGZTaXplIC8gNyk7XG4gICAgICBjdHgubGluZUpvaW4gPSBcInJvdW5kXCI7XG4gICAgICBjdHguc3Ryb2tlVGV4dCh0ZXh0LnRvVXBwZXJDYXNlKCksIGN4LCB5UG9zKTtcblxuICAgICAgY3R4LmZpbGxTdHlsZSA9IHNldHRpbmdzLnRleHRDb2xvciB8fCBcIiNmZmZmZmZcIjtcbiAgICAgIGN0eC5maWxsVGV4dCh0ZXh0LnRvVXBwZXJDYXNlKCksIGN4LCB5UG9zKTtcbiAgICB9O1xuXG4gICAgaWYgKHNldHRpbmdzLnRleHRUb3ApIHtcbiAgICAgIGRyYXdNZW1lVGV4dChzZXR0aW5ncy50ZXh0VG9wLCBmU2l6ZSAqIDAuOCk7XG4gICAgfVxuXG4gICAgaWYgKHNldHRpbmdzLnRleHRCb3R0b20pIHtcbiAgICAgIGRyYXdNZW1lVGV4dChzZXR0aW5ncy50ZXh0Qm90dG9tLCBoZWlnaHQgLSBmU2l6ZSAqIDAuOCk7XG4gICAgfVxuXG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxuXG4gIGN0eC5yZXN0b3JlKCk7XG59XG5cbi8qKlxuICogRW5jb2RlcyBjYW52YXMgZnJhbWVzIGludG8gYSBoaWdoLXF1YWxpdHkgbG9vcGluZyBhbmltYXRlZCBHSUZcbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdlbmVyYXRlQW5pbWF0ZWRHSUYoe1xuICBsb2FkZWRJbWFnZXMsXG4gIHNldHRpbmdzLFxuICBvblByb2dyZXNzLFxufToge1xuICBsb2FkZWRJbWFnZXM6IEhUTUxJbWFnZUVsZW1lbnRbXTtcbiAgc2V0dGluZ3M6IEdJRlNldHRpbmdzO1xuICBvblByb2dyZXNzOiAocHJvZ3Jlc3M6IG51bWJlcikgPT4gdm9pZDtcbn0pOiBQcm9taXNlPEJsb2I+IHtcbiAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0LCBmcHMsIGR1cmF0aW9uIH0gPSBzZXR0aW5ncztcbiAgY29uc3QgdG90YWxGcmFtZXMgPSBNYXRoLm1heCgyLCBNYXRoLnJvdW5kKGZwcyAqIGR1cmF0aW9uKSk7XG5cbiAgLy8gQ3JlYXRlIHRlbXBvcmFyeSBvZmZzY3JlZW4gY2FudmFzIGZvciByZW5kZXJpbmcgZnJhbWVzXG4gIGNvbnN0IGNhbnZhcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJjYW52YXNcIik7XG4gIGNhbnZhcy53aWR0aCA9IHdpZHRoO1xuICBjYW52YXMuaGVpZ2h0ID0gaGVpZ2h0O1xuXG4gIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KFwiMmRcIiwgeyB3aWxsUmVhZEZyZXF1ZW50bHk6IHRydWUgfSk7XG4gIGlmICghY3R4KSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiQ291bGQgbm90IGNyZWF0ZSBvZmZzY3JlZW4gMkQgY2FudmFzIGNvbnRleHQuXCIpO1xuICB9XG5cbiAgLy8gQ29uZmlndXJlIEdJRiBlbmNvZGVyXG4gIGNvbnN0IGVuY29kZXIgPSBHSUZFbmNvZGVyKCk7XG4gIGNvbnN0IGRlbGF5ID0gTWF0aC5yb3VuZCgxMDAwIC8gZnBzKTtcblxuICAvLyBXZSBsb29wIG92ZXIgZWFjaCBmcmFtZSwgZHJhdyB0aGUgZnJhbWUgdG8gY2FudmFzLCBleHRyYWN0IHBpeGVsIGRhdGEsIHF1YW50aXplLCBhbmQgd3JpdGUgdG8gZW5jb2RlclxuICBmb3IgKGxldCBmID0gMDsgZiA8IHRvdGFsRnJhbWVzOyBmKyspIHtcbiAgICBjb25zdCBwcm9ncmVzcyA9IGYgLyB0b3RhbEZyYW1lczsgLy8gMC4wIHRvIDEuMFxuXG4gICAgLy8gUmVuZGVyIHRoZSBhY3RpdmUgZnJhbWVcbiAgICByZW5kZXJGcmFtZSh7XG4gICAgICBjdHgsXG4gICAgICBjYW52YXMsXG4gICAgICBsb2FkZWRJbWFnZXMsXG4gICAgICBzZXR0aW5ncyxcbiAgICAgIHByb2dyZXNzLFxuICAgIH0pO1xuXG4gICAgLy8gRXh0cmFjdCByYXcgUkdCQSBpbWFnZSBkYXRhXG4gICAgY29uc3QgaW1hZ2VEYXRhID0gY3R4LmdldEltYWdlRGF0YSgwLCAwLCB3aWR0aCwgaGVpZ2h0KTtcbiAgICBjb25zdCB7IGRhdGE6IHJhd1BpeGVscyB9ID0gaW1hZ2VEYXRhOyAvLyBVaW50OENsYW1wZWRBcnJheSBvZiBzaXplIHdpZHRoICogaGVpZ2h0ICogNFxuICAgIGNvbnN0IHBpeGVsQ291bnQgPSB3aWR0aCAqIGhlaWdodDtcblxuICAgIC8vIEJ1ZmZlciBmb3IgcXVhbnRpemF0aW9uIChlaXRoZXIgdHJhbnNwYXJlbnQgbWFnZW50YSBtYXBwaW5nIG9yIHN0YW5kYXJkIG9wYXF1ZSBjb3B5KVxuICAgIGNvbnN0IGNsZWFuUGl4ZWxzID0gbmV3IFVpbnQ4Q2xhbXBlZEFycmF5KHJhd1BpeGVscy5sZW5ndGgpO1xuICAgIGxldCBoYXNUcmFuc3BhcmVuY3kgPSBmYWxzZTtcblxuICAgIGlmIChzZXR0aW5ncy5iYWNrZ3JvdW5kQ29sb3IgPT09IFwidHJhbnNwYXJlbnRcIikge1xuICAgICAgLy8gTWFwIHRyYW5zcGFyZW50IHBpeGVscyB0byBoaWdoLWNvbnRyYXN0IE1hZ2VudGEga2V5IGNvbG9yIFsyNTUsIDAsIDI1NV1cbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcGl4ZWxDb3VudDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHIgPSByYXdQaXhlbHNbaSAqIDRdO1xuICAgICAgICBjb25zdCBnID0gcmF3UGl4ZWxzW2kgKiA0ICsgMV07XG4gICAgICAgIGNvbnN0IGIgPSByYXdQaXhlbHNbaSAqIDQgKyAyXTtcbiAgICAgICAgY29uc3QgYSA9IHJhd1BpeGVsc1tpICogNCArIDNdO1xuXG4gICAgICAgIGlmIChhIDwgMTI4KSB7XG4gICAgICAgICAgY2xlYW5QaXhlbHNbaSAqIDRdID0gMjU1O1xuICAgICAgICAgIGNsZWFuUGl4ZWxzW2kgKiA0ICsgMV0gPSAwO1xuICAgICAgICAgIGNsZWFuUGl4ZWxzW2kgKiA0ICsgMl0gPSAyNTU7XG4gICAgICAgICAgY2xlYW5QaXhlbHNbaSAqIDQgKyAzXSA9IDI1NTtcbiAgICAgICAgICBoYXNUcmFuc3BhcmVuY3kgPSB0cnVlO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNsZWFuUGl4ZWxzW2kgKiA0XSA9IHI7XG4gICAgICAgICAgY2xlYW5QaXhlbHNbaSAqIDQgKyAxXSA9IGc7XG4gICAgICAgICAgY2xlYW5QaXhlbHNbaSAqIDQgKyAyXSA9IGI7XG4gICAgICAgICAgY2xlYW5QaXhlbHNbaSAqIDQgKyAzXSA9IDI1NTsgLy8gTWFrZSBmdWxseSBvcGFxdWUgaW4gcXVhbnRpemF0aW9uIHNwYWNlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgLy8gU3RhbmRhcmQgY29weVxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwaXhlbENvdW50OyBpKyspIHtcbiAgICAgICAgY2xlYW5QaXhlbHNbaSAqIDRdID0gcmF3UGl4ZWxzW2kgKiA0XTtcbiAgICAgICAgY2xlYW5QaXhlbHNbaSAqIDQgKyAxXSA9IHJhd1BpeGVsc1tpICogNCArIDFdO1xuICAgICAgICBjbGVhblBpeGVsc1tpICogNCArIDJdID0gcmF3UGl4ZWxzW2kgKiA0ICsgMl07XG4gICAgICAgIGNsZWFuUGl4ZWxzW2kgKiA0ICsgM10gPSAyNTU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQnVpbGQgdGhlIGNvbG9yIHBhbGV0dGUuIElmIHdlIG5lZWQgdHJhbnNwYXJlbmN5LCB3ZSByZXNlcnZlIDI1NSBjb2xvcnMgYW5kIGluc2VydCBNYWdlbnRhIGF0IGluZGV4IDBcbiAgICBsZXQgcGFsZXR0ZTogbnVtYmVyW11bXTtcbiAgICBpZiAoaGFzVHJhbnNwYXJlbmN5KSB7XG4gICAgICBwYWxldHRlID0gcXVhbnRpemUoY2xlYW5QaXhlbHMsIE1hdGgubWluKHNldHRpbmdzLmNvbG9yQ291bnQsIDI1NSkpO1xuICAgICAgLy8gRm9yY2UgaW5kZXggMCB0byBiZSBNYWdlbnRhIGtleSBjb2xvclxuICAgICAgcGFsZXR0ZS51bnNoaWZ0KFsyNTUsIDAsIDI1NV0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBwYWxldHRlID0gcXVhbnRpemUoY2xlYW5QaXhlbHMsIHNldHRpbmdzLmNvbG9yQ291bnQpO1xuICAgIH1cblxuICAgIC8vIE1hcCBwaXhlbCB2YWx1ZXMgdG8gdGhlIG5lYXJlc3QgY29sb3IgaW5kZXggaW4gdGhlIHBhbGV0dGVcbiAgICBjb25zdCBmb3JtYXQgPSBcInJnYjU2NVwiO1xuICAgIGNvbnN0IGluZGV4ZXMgPSBhcHBseVBhbGV0dGUoY2xlYW5QaXhlbHMsIHBhbGV0dGUsIGZvcm1hdCk7XG5cbiAgICAvLyBPdmVycmlkZSBhbnkgdHJhbnNwYXJlbnQgcGl4ZWwncyBtYXBwZWQgaW5kZXggdG8gYmUgZXhhY3RseSBpbmRleCAwXG4gICAgaWYgKGhhc1RyYW5zcGFyZW5jeSkge1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwaXhlbENvdW50OyBpKyspIHtcbiAgICAgICAgY29uc3QgYSA9IHJhd1BpeGVsc1tpICogNCArIDNdO1xuICAgICAgICBpZiAoYSA8IDEyOCkge1xuICAgICAgICAgIGluZGV4ZXNbaV0gPSAwO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gV3JpdGUgZnJhbWUgdG8gdGhlIGVuY29kZXJcbiAgICBlbmNvZGVyLndyaXRlRnJhbWUoaW5kZXhlcywgd2lkdGgsIGhlaWdodCwge1xuICAgICAgcGFsZXR0ZSxcbiAgICAgIGRlbGF5LFxuICAgICAgdHJhbnNwYXJlbnQ6IGhhc1RyYW5zcGFyZW5jeSxcbiAgICAgIHRyYW5zcGFyZW50SW5kZXg6IGhhc1RyYW5zcGFyZW5jeSA/IDAgOiB1bmRlZmluZWQsXG4gICAgfSk7XG5cbiAgICBvblByb2dyZXNzKChmICsgMSkgLyB0b3RhbEZyYW1lcyk7XG4gICAgXG4gICAgLy8gVGlueSB5aWVsZCB0byBrZWVwIGJyb3dzZXIgVUkgcmVzcG9uc2l2ZSBkdXJpbmcgZW5jb2RpbmdcbiAgICBpZiAoZiAlIDUgPT09IDApIHtcbiAgICAgIGF3YWl0IG5ldyBQcm9taXNlKChyKSA9PiBzZXRUaW1lb3V0KHIsIDApKTtcbiAgICB9XG4gIH1cblxuICBlbmNvZGVyLmZpbmlzaCgpO1xuICBjb25zdCBieXRlcyA9IGVuY29kZXIuYnl0ZXMoKTtcblxuICByZXR1cm4gbmV3IEJsb2IoW2J5dGVzXSwgeyB0eXBlOiBcImltYWdlL2dpZlwiIH0pO1xufVxuIl0sIm1hcHBpbmdzIjoiQUFBQSxTQUFTLFlBQVksVUFBVSxvQkFBb0I7QUFNNUMsZ0JBQVMsVUFBVSxLQUF3QztBQUNoRSxTQUFPLElBQUksUUFBUSxDQUFDLFNBQVMsV0FBVztBQUN0QyxVQUFNLE1BQU0sSUFBSSxNQUFNO0FBQ3RCLFFBQUksY0FBYztBQUNsQixRQUFJLFNBQVMsTUFBTSxRQUFRLEdBQUc7QUFDOUIsUUFBSSxVQUFVLENBQUMsTUFBTSxPQUFPLElBQUksTUFBTSwyQkFBMkIsQ0FBQyxDQUFDO0FBQ25FLFFBQUksTUFBTTtBQUFBLEVBQ1osQ0FBQztBQUNIO0FBS08sZ0JBQVMsWUFBWTtBQUFBLEVBQzFCO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUFBO0FBQ0YsR0FNRztBQUNELFFBQU0sRUFBRSxPQUFPLE9BQU8sSUFBSTtBQUMxQixRQUFNLEtBQUssUUFBUTtBQUNuQixRQUFNLEtBQUssU0FBUztBQUVwQixNQUFJLEtBQUs7QUFHVCxNQUFJLFNBQVMsb0JBQW9CLGVBQWU7QUFDOUMsUUFBSSxVQUFVLEdBQUcsR0FBRyxPQUFPLE1BQU07QUFBQSxFQUNuQyxPQUFPO0FBQ0wsUUFBSSxZQUFZLFNBQVM7QUFDekIsUUFBSSxTQUFTLEdBQUcsR0FBRyxPQUFPLE1BQU07QUFBQSxFQUNsQztBQUVBLE1BQUksYUFBYSxXQUFXLEdBQUc7QUFDN0IsUUFBSSxRQUFRO0FBQ1o7QUFBQSxFQUNGO0FBRUEsTUFBSSxTQUFTLFNBQVMsWUFBWSxhQUFhLENBQUMsR0FBRztBQUVqRCxVQUFNLFFBQVEsYUFBYSxDQUFDO0FBQzVCLFVBQU0sT0FBTyxNQUFNLGdCQUFnQixNQUFNO0FBQ3pDLFVBQU0sT0FBTyxNQUFNLGlCQUFpQixNQUFNO0FBRTFDLFFBQUksUUFBUTtBQUNaLFFBQUksUUFBUTtBQUVaLFFBQUksU0FBUyxpQkFBaUI7QUFDNUIsWUFBTSxRQUFRLEtBQUssSUFBSSxRQUFRLE1BQU0sU0FBUyxJQUFJO0FBQ2xELGNBQVEsT0FBTztBQUNmLGNBQVEsT0FBTztBQUFBLElBQ2pCO0FBRUEsUUFBSSxLQUFLO0FBQ1QsUUFBSSxVQUFVLElBQUksRUFBRTtBQUdwQixZQUFRLFNBQVMsUUFBUTtBQUFBLE1BQ3ZCLEtBQUssUUFBUTtBQUNYLGNBQU0sUUFBUSxXQUFXLEtBQUssS0FBSztBQUNuQyxZQUFJLE9BQU8sS0FBSztBQUNoQjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLEtBQUssWUFBWTtBQUVmLGNBQU0sT0FBTyxJQUFNLE9BQU8sS0FBSyxJQUFJLFdBQVcsS0FBSyxFQUFFO0FBQ3JELGNBQU0sS0FBSyxLQUFLLEtBQUssSUFBSSxXQUFXLEtBQUssS0FBSyxDQUFDO0FBQy9DLGNBQU0sS0FBSyxLQUFLLEtBQUssSUFBSSxXQUFXLEtBQUssS0FBSyxDQUFDO0FBQy9DLFlBQUksVUFBVSxJQUFJLEVBQUU7QUFDcEIsWUFBSSxNQUFNLE1BQU0sSUFBSTtBQUNwQjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLEtBQUssU0FBUztBQUVaLGNBQU0sT0FBTyxJQUFNLE9BQU8sS0FBSyxJQUFJLFdBQVcsS0FBSyxLQUFLLENBQUM7QUFDekQsWUFBSSxNQUFNLE1BQU0sSUFBSTtBQUNwQjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLEtBQUssU0FBUztBQUVaLGNBQU0sS0FBTSxTQUFTLE9BQVEsS0FBSyxJQUFJLFdBQVcsS0FBSyxLQUFLLENBQUM7QUFDNUQsWUFBSSxVQUFVLEdBQUcsRUFBRTtBQUNuQjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLEtBQUssYUFBYTtBQUVoQixZQUFJLFFBQVE7QUFDWixZQUFJLFdBQVcsTUFBTTtBQUNuQixrQkFBUSxJQUFNLE9BQU8sS0FBSyxJQUFLLFdBQVcsT0FBUSxLQUFLLEVBQUU7QUFBQSxRQUMzRCxXQUFXLFdBQVcsTUFBTTtBQUMxQixrQkFBUTtBQUFBLFFBQ1YsV0FBVyxXQUFXLE1BQU07QUFDMUIsa0JBQVEsSUFBTSxPQUFPLEtBQUssS0FBTSxXQUFXLFFBQVEsTUFBTyxLQUFLLEVBQUU7QUFBQSxRQUNuRSxPQUFPO0FBQ0wsa0JBQVE7QUFBQSxRQUNWO0FBQ0EsWUFBSSxNQUFNLE9BQU8sS0FBSztBQUN0QjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLEtBQUssVUFBVTtBQUViLGNBQU0sZ0JBQ0gsV0FBVyxRQUFRLFdBQVcsUUFDOUIsV0FBVyxRQUFRLFdBQVcsUUFDOUIsV0FBVyxRQUFRLFdBQVc7QUFDakMsWUFBSSxlQUFlO0FBQ2pCLGdCQUFNLFdBQVcsS0FBSyxPQUFPLElBQUksT0FBTztBQUN4QyxnQkFBTSxXQUFXLEtBQUssT0FBTyxJQUFJLE9BQU87QUFDeEMsY0FBSSxVQUFVLFNBQVMsT0FBTztBQUFBLFFBQ2hDO0FBQ0E7QUFBQSxNQUNGO0FBQUEsTUFDQSxLQUFLLFlBQVk7QUFFZixZQUFJLFNBQVMsY0FBYyxXQUFXLEdBQUc7QUFDekM7QUFBQSxNQUNGO0FBQUEsTUFDQSxLQUFLLFNBQVM7QUFFWixjQUFNLEtBQUssV0FBVztBQUN0QixZQUFJLFVBQVUsS0FBSyxJQUFJLENBQUM7QUFDeEI7QUFBQSxNQUNGO0FBQUEsTUFDQSxLQUFLLFNBQVM7QUFFWixjQUFNLEtBQUssS0FBSyxLQUFLLElBQUksV0FBVyxLQUFLLEtBQUssRUFBRTtBQUNoRCxZQUFJLFVBQVUsSUFBSSxDQUFDO0FBQ25CO0FBQUEsTUFDRjtBQUFBLE1BQ0EsS0FBSyxVQUFVO0FBRWIsY0FBTSxZQUFZLFNBQVM7QUFDM0IsY0FBTSxLQUFLLENBQUMsS0FBSyxJQUFJLEtBQUssSUFBSSxXQUFXLEtBQUssS0FBSyxDQUFDLENBQUMsSUFBSTtBQUV6RCxjQUFNLGdCQUFnQixLQUFLLElBQUksRUFBRSxLQUFLLGFBQWE7QUFDbkQsY0FBTSxTQUFTLGdCQUFnQixPQUFPLElBQU0sUUFBUSxJQUFNLGdCQUFnQixRQUFRO0FBQ2xGLFlBQUksVUFBVSxHQUFHLEVBQUU7QUFDbkIsWUFBSSxNQUFNLElBQU0sUUFBUSxNQUFNO0FBQzlCO0FBQUEsTUFDRjtBQUFBLE1BQ0EsS0FBSyxTQUFTO0FBRVosY0FBTSxRQUFRLE9BQU8sS0FBSyxJQUFJLFdBQVcsS0FBSyxLQUFLLENBQUM7QUFDcEQsWUFBSSxPQUFPLEtBQUs7QUFDaEI7QUFBQSxNQUNGO0FBQUEsTUFDQSxLQUFLLGFBQWE7QUFFaEIsY0FBTSxPQUFPLElBQU0sT0FBTyxLQUFLLElBQUksV0FBVyxLQUFLLEVBQUU7QUFDckQsY0FBTSxLQUFLLEtBQUssS0FBSyxJQUFJLFdBQVcsS0FBSyxLQUFLLENBQUM7QUFDL0MsWUFBSSxVQUFVLElBQUksQ0FBQztBQUNuQixZQUFJLE1BQU0sTUFBTSxJQUFJO0FBQ3BCO0FBQUEsTUFDRjtBQUFBLE1BQ0EsS0FBSyxXQUFXO0FBRWQsWUFBSSxTQUFTLGNBQWMsV0FBVyxHQUFHO0FBQ3pDO0FBQUEsTUFDRjtBQUFBLE1BQ0EsS0FBSyxXQUFXO0FBRWQsY0FBTSxNQUFNLEtBQUssT0FBTyxJQUFJLE9BQU87QUFDbkMsY0FBTSxNQUFNLEtBQUssT0FBTyxJQUFJLE9BQU87QUFDbkMsWUFBSSxVQUFVLElBQUksRUFBRTtBQUNwQjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLEtBQUssU0FBUztBQUVaLGNBQU0sS0FBSyxLQUFLLEtBQUssSUFBSSxXQUFXLEtBQUssS0FBSyxDQUFDO0FBQy9DLFlBQUksVUFBVSxJQUFJLENBQUM7QUFDbkI7QUFBQSxNQUNGO0FBQUEsTUFDQSxLQUFLLE1BQU07QUFFVCxjQUFNLE9BQU8sSUFBTSxPQUFPO0FBQzFCLGNBQU0sYUFBYSxPQUFPLE9BQU8sS0FBSyxPQUFPO0FBQzdDLFlBQUksTUFBTSxNQUFNLElBQUk7QUFDcEIsWUFBSSxTQUFTLDZDQUE2QyxVQUFVO0FBQ3BFO0FBQUEsTUFDRjtBQUFBLE1BQ0EsS0FBSztBQUFBLE1BQ0w7QUFDRTtBQUFBLElBQ0o7QUFHQSxRQUFJLFNBQVMsV0FBVyxTQUFTO0FBQy9CLFVBQUksVUFBVSxPQUFPLENBQUMsUUFBUSxHQUFHLENBQUMsUUFBUSxHQUFHLE9BQU8sS0FBSztBQUN6RCxVQUFJLFVBQVUsT0FBTyxDQUFDLFFBQVEsSUFBSSxPQUFPLENBQUMsUUFBUSxHQUFHLE9BQU8sS0FBSztBQUFBLElBQ25FLFdBQVcsU0FBUyxXQUFXLFNBQVM7QUFFdEMsVUFBSSxLQUFLO0FBQ1QsVUFBSSxjQUFjO0FBRWxCLFlBQU0sU0FBUyxLQUFLLEtBQUssS0FBSyxXQUFXLFFBQVEsS0FBSyxLQUFLLENBQUM7QUFDNUQsVUFBSSxVQUFVLE9BQU8sQ0FBQyxRQUFRLElBQUksUUFBUSxDQUFDLFFBQVEsR0FBRyxPQUFPLEtBQUs7QUFFbEUsVUFBSSxjQUFjO0FBQ2xCLFlBQU0sU0FBUyxLQUFLLEtBQUssS0FBSyxXQUFXLFFBQVEsS0FBSyxLQUFLLENBQUM7QUFDNUQsVUFBSSxVQUFVLE9BQU8sQ0FBQyxRQUFRLElBQUksUUFBUSxDQUFDLFFBQVEsR0FBRyxPQUFPLEtBQUs7QUFDbEUsVUFBSSxRQUFRO0FBR1osVUFBSSxVQUFVLE9BQU8sQ0FBQyxRQUFRLEdBQUcsQ0FBQyxRQUFRLEdBQUcsT0FBTyxLQUFLO0FBQUEsSUFDM0QsT0FBTztBQUNMLFVBQUksVUFBVSxPQUFPLENBQUMsUUFBUSxHQUFHLENBQUMsUUFBUSxHQUFHLE9BQU8sS0FBSztBQUFBLElBQzNEO0FBR0EsUUFBSSxTQUFTLFdBQVcsVUFBVTtBQUNoQyxZQUFNLGdCQUNILFdBQVcsUUFBUSxXQUFXLFFBQzlCLFdBQVcsUUFBUSxXQUFXLFFBQzlCLFdBQVcsUUFBUSxXQUFXO0FBQ2pDLFVBQUksZUFBZTtBQUNqQixZQUFJLFFBQVE7QUFDWixZQUFJLEtBQUs7QUFFVCxjQUFNLFFBQVEsS0FBSyxNQUFNLEtBQUssT0FBTyxJQUFJLENBQUMsSUFBSTtBQUM5QyxpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsZ0JBQU0sUUFBUSxLQUFLLE9BQU8sSUFBSTtBQUM5QixnQkFBTSxRQUFRLEtBQUssT0FBTyxJQUFJLEtBQUs7QUFDbkMsZ0JBQU0sU0FBUyxLQUFLLE9BQU8sSUFBSSxPQUFPO0FBRXRDLGNBQUksWUFBWSxLQUFLLE9BQU8sSUFBSSxNQUFNLDZCQUE2QjtBQUNuRSxjQUFJLFNBQVMsR0FBRyxPQUFPLE9BQU8sS0FBSztBQUduQyxjQUFJO0FBQUEsWUFDRjtBQUFBLFlBQ0E7QUFBQSxZQUNDLFFBQVEsU0FBVTtBQUFBLFlBQ25CO0FBQUEsWUFDQyxRQUFRLFNBQVU7QUFBQSxZQUNuQjtBQUFBLFlBQ0E7QUFBQSxZQUNBO0FBQUEsWUFDQTtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxRQUFJLFFBQVE7QUFBQSxFQUNkLFdBQVcsU0FBUyxTQUFTLGVBQWUsYUFBYSxTQUFTLEdBQUc7QUFFbkUsVUFBTSxJQUFJLGFBQWE7QUFDdkIsVUFBTSxnQkFBZ0IsU0FBUztBQUMvQixVQUFNLGNBQWMsV0FBVztBQUcvQixVQUFNLGdCQUFnQixnQkFBZ0I7QUFDdEMsVUFBTSxhQUFhLEtBQUssTUFBTSxjQUFjLGFBQWEsSUFBSTtBQUM3RCxVQUFNLGtCQUFrQixhQUFhLEtBQUs7QUFFMUMsVUFBTSxtQkFBbUIsY0FBYztBQUN2QyxVQUFNLGFBQWEsbUJBQW1CO0FBR3RDLFVBQU0sb0JBQW9CO0FBRTFCLFVBQU0sa0JBQWtCLGFBQWEsSUFBTTtBQUUzQyxVQUFNLFlBQVksQ0FBQyxLQUFhLFNBQWlCLGFBQXFCLE1BQU07QUFDMUUsWUFBTSxNQUFNLGFBQWEsR0FBRztBQUM1QixVQUFJLENBQUMsSUFBSztBQUVWLFVBQUksS0FBSztBQUNULFVBQUksY0FBYztBQUVsQixZQUFNLE9BQU8sSUFBSSxnQkFBZ0IsSUFBSTtBQUNyQyxZQUFNLE9BQU8sSUFBSSxpQkFBaUIsSUFBSTtBQUV0QyxVQUFJLFFBQVE7QUFDWixVQUFJLFFBQVE7QUFFWixVQUFJLFNBQVMsaUJBQWlCO0FBQzVCLGNBQU0sUUFBUSxLQUFLLElBQUksUUFBUSxNQUFNLFNBQVMsSUFBSTtBQUNsRCxnQkFBUSxPQUFPO0FBQ2YsZ0JBQVEsT0FBTztBQUFBLE1BQ2pCO0FBRUEsVUFBSSxVQUFVLEtBQUssWUFBWSxFQUFFO0FBQ2pDLFVBQUksVUFBVSxLQUFLLENBQUMsUUFBUSxHQUFHLENBQUMsUUFBUSxHQUFHLE9BQU8sS0FBSztBQUN2RCxVQUFJLFFBQVE7QUFBQSxJQUNkO0FBRUEsUUFBSSxDQUFDLG1CQUFtQixTQUFTLGVBQWUsT0FBTztBQUVyRCxnQkFBVSxZQUFZLENBQUc7QUFBQSxJQUMzQixPQUFPO0FBRUwsWUFBTSxLQUFLLGNBQWMsSUFBTSxzQkFBc0I7QUFFckQsVUFBSSxTQUFTLGVBQWUsUUFBUTtBQUVsQyxrQkFBVSxZQUFZLElBQU0sQ0FBQztBQUM3QixrQkFBVSxnQkFBZ0IsQ0FBQztBQUFBLE1BQzdCLFdBQVcsU0FBUyxlQUFlLFNBQVM7QUFFMUMsY0FBTSxhQUFhLElBQUk7QUFDdkIsa0JBQVUsWUFBWSxJQUFNLElBQUksS0FBSyxDQUFDLFVBQVU7QUFDaEQsa0JBQVUsZ0JBQWdCLEdBQUssUUFBUSxVQUFVO0FBQUEsTUFDbkQ7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUdBLE1BQUksU0FBUyxXQUFXLFNBQVMsWUFBWTtBQUMzQyxRQUFJLEtBQUs7QUFFVCxVQUFNLFFBQVEsU0FBUyxZQUFZLEtBQUssTUFBTSxTQUFTLElBQUk7QUFDM0QsUUFBSSxPQUFPLFFBQVEsS0FBSztBQUN4QixRQUFJLFlBQVk7QUFDaEIsUUFBSSxlQUFlO0FBRW5CLFVBQU0sZUFBZSxDQUFDLE1BQWMsU0FBaUI7QUFFbkQsVUFBSSxjQUFjLFNBQVMsbUJBQW1CO0FBQzlDLFVBQUksWUFBWSxLQUFLLElBQUksR0FBRyxRQUFRLENBQUM7QUFDckMsVUFBSSxXQUFXO0FBQ2YsVUFBSSxXQUFXLEtBQUssWUFBWSxHQUFHLElBQUksSUFBSTtBQUUzQyxVQUFJLFlBQVksU0FBUyxhQUFhO0FBQ3RDLFVBQUksU0FBUyxLQUFLLFlBQVksR0FBRyxJQUFJLElBQUk7QUFBQSxJQUMzQztBQUVBLFFBQUksU0FBUyxTQUFTO0FBQ3BCLG1CQUFhLFNBQVMsU0FBUyxRQUFRLEdBQUc7QUFBQSxJQUM1QztBQUVBLFFBQUksU0FBUyxZQUFZO0FBQ3ZCLG1CQUFhLFNBQVMsWUFBWSxTQUFTLFFBQVEsR0FBRztBQUFBLElBQ3hEO0FBRUEsUUFBSSxRQUFRO0FBQUEsRUFDZDtBQUVBLE1BQUksUUFBUTtBQUNkO0FBS0Esc0JBQXNCLG9CQUFvQjtBQUFBLEVBQ3hDO0FBQUEsRUFDQTtBQUFBLEVBQ0E7QUFDRixHQUlrQjtBQUNoQixRQUFNLEVBQUUsT0FBTyxRQUFRLEtBQUssU0FBUyxJQUFJO0FBQ3pDLFFBQU0sY0FBYyxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sTUFBTSxRQUFRLENBQUM7QUFHMUQsUUFBTSxTQUFTLFNBQVMsY0FBYyxRQUFRO0FBQzlDLFNBQU8sUUFBUTtBQUNmLFNBQU8sU0FBUztBQUVoQixRQUFNLE1BQU0sT0FBTyxXQUFXLE1BQU0sRUFBRSxvQkFBb0IsS0FBSyxDQUFDO0FBQ2hFLE1BQUksQ0FBQyxLQUFLO0FBQ1IsVUFBTSxJQUFJLE1BQU0sK0NBQStDO0FBQUEsRUFDakU7QUFHQSxRQUFNLFVBQVUsV0FBVztBQUMzQixRQUFNLFFBQVEsS0FBSyxNQUFNLE1BQU8sR0FBRztBQUduQyxXQUFTLElBQUksR0FBRyxJQUFJLGFBQWEsS0FBSztBQUNwQyxVQUFNLFdBQVcsSUFBSTtBQUdyQixnQkFBWTtBQUFBLE1BQ1Y7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRixDQUFDO0FBR0QsVUFBTSxZQUFZLElBQUksYUFBYSxHQUFHLEdBQUcsT0FBTyxNQUFNO0FBQ3RELFVBQU0sRUFBRSxNQUFNLFVBQVUsSUFBSTtBQUM1QixVQUFNLGFBQWEsUUFBUTtBQUczQixVQUFNLGNBQWMsSUFBSSxrQkFBa0IsVUFBVSxNQUFNO0FBQzFELFFBQUksa0JBQWtCO0FBRXRCLFFBQUksU0FBUyxvQkFBb0IsZUFBZTtBQUU5QyxlQUFTLElBQUksR0FBRyxJQUFJLFlBQVksS0FBSztBQUNuQyxjQUFNLElBQUksVUFBVSxJQUFJLENBQUM7QUFDekIsY0FBTSxJQUFJLFVBQVUsSUFBSSxJQUFJLENBQUM7QUFDN0IsY0FBTSxJQUFJLFVBQVUsSUFBSSxJQUFJLENBQUM7QUFDN0IsY0FBTSxJQUFJLFVBQVUsSUFBSSxJQUFJLENBQUM7QUFFN0IsWUFBSSxJQUFJLEtBQUs7QUFDWCxzQkFBWSxJQUFJLENBQUMsSUFBSTtBQUNyQixzQkFBWSxJQUFJLElBQUksQ0FBQyxJQUFJO0FBQ3pCLHNCQUFZLElBQUksSUFBSSxDQUFDLElBQUk7QUFDekIsc0JBQVksSUFBSSxJQUFJLENBQUMsSUFBSTtBQUN6Qiw0QkFBa0I7QUFBQSxRQUNwQixPQUFPO0FBQ0wsc0JBQVksSUFBSSxDQUFDLElBQUk7QUFDckIsc0JBQVksSUFBSSxJQUFJLENBQUMsSUFBSTtBQUN6QixzQkFBWSxJQUFJLElBQUksQ0FBQyxJQUFJO0FBQ3pCLHNCQUFZLElBQUksSUFBSSxDQUFDLElBQUk7QUFBQSxRQUMzQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGLE9BQU87QUFFTCxlQUFTLElBQUksR0FBRyxJQUFJLFlBQVksS0FBSztBQUNuQyxvQkFBWSxJQUFJLENBQUMsSUFBSSxVQUFVLElBQUksQ0FBQztBQUNwQyxvQkFBWSxJQUFJLElBQUksQ0FBQyxJQUFJLFVBQVUsSUFBSSxJQUFJLENBQUM7QUFDNUMsb0JBQVksSUFBSSxJQUFJLENBQUMsSUFBSSxVQUFVLElBQUksSUFBSSxDQUFDO0FBQzVDLG9CQUFZLElBQUksSUFBSSxDQUFDLElBQUk7QUFBQSxNQUMzQjtBQUFBLElBQ0Y7QUFHQSxRQUFJO0FBQ0osUUFBSSxpQkFBaUI7QUFDbkIsZ0JBQVUsU0FBUyxhQUFhLEtBQUssSUFBSSxTQUFTLFlBQVksR0FBRyxDQUFDO0FBRWxFLGNBQVEsUUFBUSxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUM7QUFBQSxJQUMvQixPQUFPO0FBQ0wsZ0JBQVUsU0FBUyxhQUFhLFNBQVMsVUFBVTtBQUFBLElBQ3JEO0FBR0EsVUFBTSxTQUFTO0FBQ2YsVUFBTSxVQUFVLGFBQWEsYUFBYSxTQUFTLE1BQU07QUFHekQsUUFBSSxpQkFBaUI7QUFDbkIsZUFBUyxJQUFJLEdBQUcsSUFBSSxZQUFZLEtBQUs7QUFDbkMsY0FBTSxJQUFJLFVBQVUsSUFBSSxJQUFJLENBQUM7QUFDN0IsWUFBSSxJQUFJLEtBQUs7QUFDWCxrQkFBUSxDQUFDLElBQUk7QUFBQSxRQUNmO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFHQSxZQUFRLFdBQVcsU0FBUyxPQUFPLFFBQVE7QUFBQSxNQUN6QztBQUFBLE1BQ0E7QUFBQSxNQUNBLGFBQWE7QUFBQSxNQUNiLGtCQUFrQixrQkFBa0IsSUFBSTtBQUFBLElBQzFDLENBQUM7QUFFRCxnQkFBWSxJQUFJLEtBQUssV0FBVztBQUdoQyxRQUFJLElBQUksTUFBTSxHQUFHO0FBQ2YsWUFBTSxJQUFJLFFBQVEsQ0FBQyxNQUFNLFdBQVcsR0FBRyxDQUFDLENBQUM7QUFBQSxJQUMzQztBQUFBLEVBQ0Y7QUFFQSxVQUFRLE9BQU87QUFDZixRQUFNLFFBQVEsUUFBUSxNQUFNO0FBRTVCLFNBQU8sSUFBSSxLQUFLLENBQUMsS0FBSyxHQUFHLEVBQUUsTUFBTSxZQUFZLENBQUM7QUFDaEQ7IiwibmFtZXMiOltdfQ==