import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=2ab4fc64"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/node_modules/.vite/deps/react.js?v=2ab4fc64"; const useEffect = __vite__cjsImport1_react["useEffect"]; const useRef = __vite__cjsImport1_react["useRef"]; const useState = __vite__cjsImport1_react["useState"];
import { loadImage, renderFrame } from "/src/lib/gifUtils.ts";
import { Play, Pause, RefreshCw, Eye } from "/node_modules/.vite/deps/lucide-react.js?v=2ab4fc64";
export default function LivePreview({ images, settings }) {
  const canvasRef = useRef(null);
  const [loadedImages, setLoadedImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [scrubProgress, setScrubProgress] = useState(0);
  const animationRef = useRef(null);
  const startTimeRef = useRef(null);
  const loadedImagesCache = useRef(/* @__PURE__ */ new Map());
  useEffect(() => {
    let active = true;
    async function loadAll() {
      if (images.length === 0) {
        setLoadedImages([]);
        return;
      }
      setIsLoading(true);
      try {
        const promises = images.map(async (img) => {
          if (loadedImagesCache.current.has(img.previewUrl)) {
            return loadedImagesCache.current.get(img.previewUrl);
          }
          const loaded = await loadImage(img.previewUrl);
          loadedImagesCache.current.set(img.previewUrl, loaded);
          return loaded;
        });
        const results = await Promise.all(promises);
        if (active) {
          setLoadedImages(results);
        }
      } catch (err) {
        console.error("Error preloading images for preview:", err);
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }
    loadAll();
    return () => {
      active = false;
    };
  }, [images]);
  useEffect(() => {
    return () => {
      loadedImagesCache.current.clear();
    };
  }, []);
  useEffect(() => {
    if (loadedImages.length === 0 || isLoading) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let localAnimId;
    const tick = (timestamp) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }
      if (isPlaying) {
        const totalDurationMs = settings.duration * 1e3;
        const elapsedMs = timestamp - startTimeRef.current;
        const progress = elapsedMs % totalDurationMs / totalDurationMs;
        setScrubProgress(progress);
        renderFrame({
          ctx,
          canvas,
          loadedImages,
          settings,
          progress
        });
      } else {
        renderFrame({
          ctx,
          canvas,
          loadedImages,
          settings,
          progress: scrubProgress
        });
      }
      localAnimId = requestAnimationFrame(tick);
      animationRef.current = localAnimId;
    };
    localAnimId = requestAnimationFrame(tick);
    animationRef.current = localAnimId;
    return () => {
      if (localAnimId) {
        cancelAnimationFrame(localAnimId);
      }
    };
  }, [loadedImages, isLoading, isPlaying, settings, scrubProgress]);
  const togglePlay = () => {
    if (!isPlaying) {
      startTimeRef.current = null;
    }
    setIsPlaying(!isPlaying);
  };
  const handleScrubChange = (e) => {
    const val = parseFloat(e.target.value);
    setIsPlaying(false);
    setScrubProgress(val);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx && loadedImages.length > 0) {
      renderFrame({
        ctx,
        canvas,
        loadedImages,
        settings,
        progress: val
      });
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center justify-center p-4 bg-slate-50 border border-slate-100 rounded-2xl h-full min-h-[350px]", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3", children: [
      /* @__PURE__ */ jsxDEV(Eye, { className: "w-3.5 h-3.5 text-emerald-500" }, void 0, false, {
        fileName: "/app/applet/src/components/LivePreview.tsx",
        lineNumber: 159,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("span", { children: "Live Canvas Previewer" }, void 0, false, {
        fileName: "/app/applet/src/components/LivePreview.tsx",
        lineNumber: 160,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LivePreview.tsx",
      lineNumber: 158,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "relative w-full flex-1 flex items-center justify-center min-h-[220px]", children: isLoading ? /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center space-y-2", children: [
      /* @__PURE__ */ jsxDEV(RefreshCw, { className: "w-6 h-6 text-emerald-500 animate-spin" }, void 0, false, {
        fileName: "/app/applet/src/components/LivePreview.tsx",
        lineNumber: 167,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-500 font-medium", children: "Preloading frame assets..." }, void 0, false, {
        fileName: "/app/applet/src/components/LivePreview.tsx",
        lineNumber: 168,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LivePreview.tsx",
      lineNumber: 166,
      columnNumber: 11
    }, this) : images.length === 0 ? /* @__PURE__ */ jsxDEV("div", { className: "text-center p-6 text-slate-400", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-2 text-slate-300", children: /* @__PURE__ */ jsxDEV(Eye, { className: "w-5 h-5" }, void 0, false, {
        fileName: "/app/applet/src/components/LivePreview.tsx",
        lineNumber: 173,
        columnNumber: 15
      }, this) }, void 0, false, {
        fileName: "/app/applet/src/components/LivePreview.tsx",
        lineNumber: 172,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-xs font-medium", children: "Upload a PNG image to trigger the animation preview" }, void 0, false, {
        fileName: "/app/applet/src/components/LivePreview.tsx",
        lineNumber: 175,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LivePreview.tsx",
      lineNumber: 171,
      columnNumber: 11
    }, this) : /* @__PURE__ */ jsxDEV("div", { className: "relative p-2 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center max-w-full overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "absolute inset-2 rounded-lg opacity-40 bg-[radial-gradient(#ddd_1px,transparent_1px)]",
          style: {
            backgroundImage: "conic-gradient(#f0f0f0 25%, #ffffff 0 50%, #f0f0f0 0 75%, #ffffff 0)",
            backgroundSize: "20px 20px"
          }
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/LivePreview.tsx",
          lineNumber: 180,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "canvas",
        {
          ref: canvasRef,
          width: settings.width,
          height: settings.height,
          className: "relative max-w-full max-h-[40vh] object-contain rounded-lg border border-slate-50"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/LivePreview.tsx",
          lineNumber: 190,
          columnNumber: 13
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LivePreview.tsx",
      lineNumber: 178,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/LivePreview.tsx",
      lineNumber: 164,
      columnNumber: 7
    }, this),
    images.length > 0 && !isLoading && /* @__PURE__ */ jsxDEV("div", { className: "w-full max-w-sm mt-4 space-y-3 px-2", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400", children: "0%" }, void 0, false, {
          fileName: "/app/applet/src/components/LivePreview.tsx",
          lineNumber: 205,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "range",
            min: "0",
            max: "0.999",
            step: "0.001",
            value: scrubProgress,
            onChange: handleScrubChange,
            className: "flex-1 accent-emerald-500 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/LivePreview.tsx",
            lineNumber: 206,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono text-slate-400", children: "100%" }, void 0, false, {
          fileName: "/app/applet/src/components/LivePreview.tsx",
          lineNumber: 215,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LivePreview.tsx",
        lineNumber: 204,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: togglePlay,
            className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium shadow-sm transition-all",
            children: isPlaying ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV(Pause, { className: "w-3.5 h-3.5 fill-white" }, void 0, false, {
                fileName: "/app/applet/src/components/LivePreview.tsx",
                lineNumber: 226,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Pause Loop" }, void 0, false, {
                fileName: "/app/applet/src/components/LivePreview.tsx",
                lineNumber: 227,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LivePreview.tsx",
              lineNumber: 225,
              columnNumber: 17
            }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV(Play, { className: "w-3.5 h-3.5 fill-white" }, void 0, false, {
                fileName: "/app/applet/src/components/LivePreview.tsx",
                lineNumber: 231,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Play Animation" }, void 0, false, {
                fileName: "/app/applet/src/components/LivePreview.tsx",
                lineNumber: 232,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/LivePreview.tsx",
              lineNumber: 230,
              columnNumber: 17
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/LivePreview.tsx",
            lineNumber: 220,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 font-medium", children: [
          "Resolution: ",
          /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-slate-600 font-bold", children: [
            settings.width,
            "×",
            settings.height,
            "px"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/LivePreview.tsx",
            lineNumber: 238,
            columnNumber: 27
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/LivePreview.tsx",
          lineNumber: 237,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/LivePreview.tsx",
        lineNumber: 219,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/LivePreview.tsx",
      lineNumber: 202,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/LivePreview.tsx",
    lineNumber: 156,
    columnNumber: 5
  }, this);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIkxpdmVQcmV2aWV3LnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgUmVhY3QsIHsgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgeyBHSUZTZXR0aW5ncywgVXBsb2FkZWRJbWFnZSB9IGZyb20gXCIuLi90eXBlc1wiO1xuaW1wb3J0IHsgbG9hZEltYWdlLCByZW5kZXJGcmFtZSB9IGZyb20gXCIuLi9saWIvZ2lmVXRpbHNcIjtcbmltcG9ydCB7IFBsYXksIFBhdXNlLCBSZWZyZXNoQ3csIEV5ZSB9IGZyb20gXCJsdWNpZGUtcmVhY3RcIjtcblxuaW50ZXJmYWNlIExpdmVQcmV2aWV3UHJvcHMge1xuICBpbWFnZXM6IFVwbG9hZGVkSW1hZ2VbXTtcbiAgc2V0dGluZ3M6IEdJRlNldHRpbmdzO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBMaXZlUHJldmlldyh7IGltYWdlcywgc2V0dGluZ3MgfTogTGl2ZVByZXZpZXdQcm9wcykge1xuICBjb25zdCBjYW52YXNSZWYgPSB1c2VSZWY8SFRNTENhbnZhc0VsZW1lbnQ+KG51bGwpO1xuICBjb25zdCBbbG9hZGVkSW1hZ2VzLCBzZXRMb2FkZWRJbWFnZXNdID0gdXNlU3RhdGU8SFRNTEltYWdlRWxlbWVudFtdPihbXSk7XG4gIGNvbnN0IFtpc0xvYWRpbmcsIHNldElzTG9hZGluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtpc1BsYXlpbmcsIHNldElzUGxheWluZ10gPSB1c2VTdGF0ZSh0cnVlKTtcbiAgY29uc3QgW3NjcnViUHJvZ3Jlc3MsIHNldFNjcnViUHJvZ3Jlc3NdID0gdXNlU3RhdGUoMCk7IC8vIDAuMCB0byAxLjBcblxuICBjb25zdCBhbmltYXRpb25SZWYgPSB1c2VSZWY8bnVtYmVyIHwgbnVsbD4obnVsbCk7XG4gIGNvbnN0IHN0YXJ0VGltZVJlZiA9IHVzZVJlZjxudW1iZXIgfCBudWxsPihudWxsKTtcbiAgY29uc3QgbG9hZGVkSW1hZ2VzQ2FjaGUgPSB1c2VSZWY8TWFwPHN0cmluZywgSFRNTEltYWdlRWxlbWVudD4+KG5ldyBNYXAoKSk7XG5cbiAgLy8gMS4gQ2FjaGUgYW5kIExvYWQgSW1hZ2VzIHdoZW5ldmVyIGltYWdlcyBsaXN0IGNoYW5nZXNcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBsZXQgYWN0aXZlID0gdHJ1ZTtcblxuICAgIGFzeW5jIGZ1bmN0aW9uIGxvYWRBbGwoKSB7XG4gICAgICBpZiAoaW1hZ2VzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICBzZXRMb2FkZWRJbWFnZXMoW10pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIHNldElzTG9hZGluZyh0cnVlKTtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHByb21pc2VzID0gaW1hZ2VzLm1hcChhc3luYyAoaW1nKSA9PiB7XG4gICAgICAgICAgLy8gQ2hlY2sgY2FjaGUgZmlyc3QgdG8gYXZvaWQgcmUtbG9hZGluZyBpZGVudGljYWwgYmxvYnNcbiAgICAgICAgICBpZiAobG9hZGVkSW1hZ2VzQ2FjaGUuY3VycmVudC5oYXMoaW1nLnByZXZpZXdVcmwpKSB7XG4gICAgICAgICAgICByZXR1cm4gbG9hZGVkSW1hZ2VzQ2FjaGUuY3VycmVudC5nZXQoaW1nLnByZXZpZXdVcmwpITtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgbG9hZGVkID0gYXdhaXQgbG9hZEltYWdlKGltZy5wcmV2aWV3VXJsKTtcbiAgICAgICAgICBsb2FkZWRJbWFnZXNDYWNoZS5jdXJyZW50LnNldChpbWcucHJldmlld1VybCwgbG9hZGVkKTtcbiAgICAgICAgICByZXR1cm4gbG9hZGVkO1xuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCByZXN1bHRzID0gYXdhaXQgUHJvbWlzZS5hbGwocHJvbWlzZXMpO1xuICAgICAgICBpZiAoYWN0aXZlKSB7XG4gICAgICAgICAgc2V0TG9hZGVkSW1hZ2VzKHJlc3VsdHMpO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5lcnJvcihcIkVycm9yIHByZWxvYWRpbmcgaW1hZ2VzIGZvciBwcmV2aWV3OlwiLCBlcnIpO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgaWYgKGFjdGl2ZSkge1xuICAgICAgICAgIHNldElzTG9hZGluZyhmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBsb2FkQWxsKCk7XG5cbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgYWN0aXZlID0gZmFsc2U7XG4gICAgfTtcbiAgfSwgW2ltYWdlc10pO1xuXG4gIC8vIDIuIENsZWFyIG9sZCBjYWNoZWQgcHJldmlldyBpbWFnZXMgb24gdW5tb3VudFxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBsb2FkZWRJbWFnZXNDYWNoZS5jdXJyZW50LmNsZWFyKCk7XG4gICAgfTtcbiAgfSwgW10pO1xuXG4gIC8vIDMuIEhpZ2gtUGVyZm9ybWFuY2UgcmVxdWVzdEFuaW1hdGlvbkZyYW1lIExvb3BcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAobG9hZGVkSW1hZ2VzLmxlbmd0aCA9PT0gMCB8fCBpc0xvYWRpbmcpIHJldHVybjtcblxuICAgIGNvbnN0IGNhbnZhcyA9IGNhbnZhc1JlZi5jdXJyZW50O1xuICAgIGlmICghY2FudmFzKSByZXR1cm47XG5cbiAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dChcIjJkXCIpO1xuICAgIGlmICghY3R4KSByZXR1cm47XG5cbiAgICBsZXQgbG9jYWxBbmltSWQ6IG51bWJlcjtcblxuICAgIGNvbnN0IHRpY2sgPSAodGltZXN0YW1wOiBudW1iZXIpID0+IHtcbiAgICAgIGlmICghc3RhcnRUaW1lUmVmLmN1cnJlbnQpIHtcbiAgICAgICAgc3RhcnRUaW1lUmVmLmN1cnJlbnQgPSB0aW1lc3RhbXA7XG4gICAgICB9XG5cbiAgICAgIGlmIChpc1BsYXlpbmcpIHtcbiAgICAgICAgY29uc3QgdG90YWxEdXJhdGlvbk1zID0gc2V0dGluZ3MuZHVyYXRpb24gKiAxMDAwO1xuICAgICAgICBjb25zdCBlbGFwc2VkTXMgPSB0aW1lc3RhbXAgLSBzdGFydFRpbWVSZWYuY3VycmVudDtcbiAgICAgICAgY29uc3QgcHJvZ3Jlc3MgPSAoZWxhcHNlZE1zICUgdG90YWxEdXJhdGlvbk1zKSAvIHRvdGFsRHVyYXRpb25NcztcblxuICAgICAgICBzZXRTY3J1YlByb2dyZXNzKHByb2dyZXNzKTtcblxuICAgICAgICByZW5kZXJGcmFtZSh7XG4gICAgICAgICAgY3R4LFxuICAgICAgICAgIGNhbnZhcyxcbiAgICAgICAgICBsb2FkZWRJbWFnZXMsXG4gICAgICAgICAgc2V0dGluZ3MsXG4gICAgICAgICAgcHJvZ3Jlc3MsXG4gICAgICAgIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gRHJhdyBzdGF0aWMgZnJhbWUgYXQgc2NydWIgcHJvZ3Jlc3NcbiAgICAgICAgcmVuZGVyRnJhbWUoe1xuICAgICAgICAgIGN0eCxcbiAgICAgICAgICBjYW52YXMsXG4gICAgICAgICAgbG9hZGVkSW1hZ2VzLFxuICAgICAgICAgIHNldHRpbmdzLFxuICAgICAgICAgIHByb2dyZXNzOiBzY3J1YlByb2dyZXNzLFxuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgbG9jYWxBbmltSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG4gICAgICBhbmltYXRpb25SZWYuY3VycmVudCA9IGxvY2FsQW5pbUlkO1xuICAgIH07XG5cbiAgICBsb2NhbEFuaW1JZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKTtcbiAgICBhbmltYXRpb25SZWYuY3VycmVudCA9IGxvY2FsQW5pbUlkO1xuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGlmIChsb2NhbEFuaW1JZCkge1xuICAgICAgICBjYW5jZWxBbmltYXRpb25GcmFtZShsb2NhbEFuaW1JZCk7XG4gICAgICB9XG4gICAgfTtcbiAgfSwgW2xvYWRlZEltYWdlcywgaXNMb2FkaW5nLCBpc1BsYXlpbmcsIHNldHRpbmdzLCBzY3J1YlByb2dyZXNzXSk7XG5cbiAgLy8gSGFuZGxlIFBsYXkgLyBQYXVzZVxuICBjb25zdCB0b2dnbGVQbGF5ID0gKCkgPT4ge1xuICAgIGlmICghaXNQbGF5aW5nKSB7XG4gICAgICAvLyBSZXNldCBzdGFydCB0aW1lIHJlZmVyZW5jZSBzbyBpdCByZXN1bWVzIHNtb290aGx5XG4gICAgICBzdGFydFRpbWVSZWYuY3VycmVudCA9IG51bGw7XG4gICAgfVxuICAgIHNldElzUGxheWluZyghaXNQbGF5aW5nKTtcbiAgfTtcblxuICBjb25zdCBoYW5kbGVTY3J1YkNoYW5nZSA9IChlOiBSZWFjdC5DaGFuZ2VFdmVudDxIVE1MSW5wdXRFbGVtZW50PikgPT4ge1xuICAgIGNvbnN0IHZhbCA9IHBhcnNlRmxvYXQoZS50YXJnZXQudmFsdWUpO1xuICAgIHNldElzUGxheWluZyhmYWxzZSk7XG4gICAgc2V0U2NydWJQcm9ncmVzcyh2YWwpO1xuXG4gICAgY29uc3QgY2FudmFzID0gY2FudmFzUmVmLmN1cnJlbnQ7XG4gICAgaWYgKCFjYW52YXMpIHJldHVybjtcbiAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dChcIjJkXCIpO1xuICAgIGlmIChjdHggJiYgbG9hZGVkSW1hZ2VzLmxlbmd0aCA+IDApIHtcbiAgICAgIHJlbmRlckZyYW1lKHtcbiAgICAgICAgY3R4LFxuICAgICAgICBjYW52YXMsXG4gICAgICAgIGxvYWRlZEltYWdlcyxcbiAgICAgICAgc2V0dGluZ3MsXG4gICAgICAgIHByb2dyZXNzOiB2YWwsXG4gICAgICB9KTtcbiAgICB9XG4gIH07XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggZmxleC1jb2wgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHAtNCBiZy1zbGF0ZS01MCBib3JkZXIgYm9yZGVyLXNsYXRlLTEwMCByb3VuZGVkLTJ4bCBoLWZ1bGwgbWluLWgtWzM1MHB4XVwiPlxuICAgICAgey8qIFRpdGxlIEhlYWRlciAqL31cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTEuNSB0ZXh0LXhzIGZvbnQtc2VtaWJvbGQgdGV4dC1zbGF0ZS00MDAgdXBwZXJjYXNlIHRyYWNraW5nLXdpZGVyIG1iLTNcIj5cbiAgICAgICAgPEV5ZSBjbGFzc05hbWU9XCJ3LTMuNSBoLTMuNSB0ZXh0LWVtZXJhbGQtNTAwXCIgLz5cbiAgICAgICAgPHNwYW4+TGl2ZSBDYW52YXMgUHJldmlld2VyPC9zcGFuPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHsvKiBNYWluIENhbnZhcyBWaWV3IEJveCAqL31cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwicmVsYXRpdmUgdy1mdWxsIGZsZXgtMSBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBtaW4taC1bMjIwcHhdXCI+XG4gICAgICAgIHtpc0xvYWRpbmcgPyAoXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGZsZXgtY29sIGl0ZW1zLWNlbnRlciBzcGFjZS15LTJcIj5cbiAgICAgICAgICAgIDxSZWZyZXNoQ3cgY2xhc3NOYW1lPVwidy02IGgtNiB0ZXh0LWVtZXJhbGQtNTAwIGFuaW1hdGUtc3BpblwiIC8+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJ0ZXh0LXhzIHRleHQtc2xhdGUtNTAwIGZvbnQtbWVkaXVtXCI+UHJlbG9hZGluZyBmcmFtZSBhc3NldHMuLi48L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICkgOiBpbWFnZXMubGVuZ3RoID09PSAwID8gKFxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwidGV4dC1jZW50ZXIgcC02IHRleHQtc2xhdGUtNDAwXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInctMTIgaC0xMiByb3VuZGVkLWZ1bGwgYmctc2xhdGUtMTAwIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIG14LWF1dG8gbWItMiB0ZXh0LXNsYXRlLTMwMFwiPlxuICAgICAgICAgICAgICA8RXllIGNsYXNzTmFtZT1cInctNSBoLTVcIiAvPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJ0ZXh0LXhzIGZvbnQtbWVkaXVtXCI+VXBsb2FkIGEgUE5HIGltYWdlIHRvIHRyaWdnZXIgdGhlIGFuaW1hdGlvbiBwcmV2aWV3PC9wPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICApIDogKFxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicmVsYXRpdmUgcC0yIHJvdW5kZWQteGwgYmctd2hpdGUgYm9yZGVyIGJvcmRlci1zbGF0ZS0xMDAgc2hhZG93LXNtIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIG1heC13LWZ1bGwgb3ZlcmZsb3ctaGlkZGVuXCI+XG4gICAgICAgICAgICB7LyogQ2hlY2tlcmJvYXJkIHRyYW5zcGFyZW5jeSBiYWNrZ3JvdW5kICovfVxuICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJhYnNvbHV0ZSBpbnNldC0yIHJvdW5kZWQtbGcgb3BhY2l0eS00MCBiZy1bcmFkaWFsLWdyYWRpZW50KCNkZGRfMXB4LHRyYW5zcGFyZW50XzFweCldXCJcbiAgICAgICAgICAgICAgc3R5bGU9e3tcbiAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kSW1hZ2U6XG4gICAgICAgICAgICAgICAgICBcImNvbmljLWdyYWRpZW50KCNmMGYwZjAgMjUlLCAjZmZmZmZmIDAgNTAlLCAjZjBmMGYwIDAgNzUlLCAjZmZmZmZmIDApXCIsXG4gICAgICAgICAgICAgICAgYmFja2dyb3VuZFNpemU6IFwiMjBweCAyMHB4XCIsXG4gICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAvPlxuXG4gICAgICAgICAgICB7LyogVGhlIEFjdHVhbCBDYW52YXMgKi99XG4gICAgICAgICAgICA8Y2FudmFzXG4gICAgICAgICAgICAgIHJlZj17Y2FudmFzUmVmfVxuICAgICAgICAgICAgICB3aWR0aD17c2V0dGluZ3Mud2lkdGh9XG4gICAgICAgICAgICAgIGhlaWdodD17c2V0dGluZ3MuaGVpZ2h0fVxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJyZWxhdGl2ZSBtYXgtdy1mdWxsIG1heC1oLVs0MHZoXSBvYmplY3QtY29udGFpbiByb3VuZGVkLWxnIGJvcmRlciBib3JkZXItc2xhdGUtNTBcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKX1cbiAgICAgIDwvZGl2PlxuXG4gICAgICB7LyogQ29udHJvbCBCYXIgKE9ubHkgc2hvdyBpZiBpbWFnZXMgZXhpc3QpICovfVxuICAgICAge2ltYWdlcy5sZW5ndGggPiAwICYmICFpc0xvYWRpbmcgJiYgKFxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInctZnVsbCBtYXgtdy1zbSBtdC00IHNwYWNlLXktMyBweC0yXCI+XG4gICAgICAgICAgey8qIFRpbWVsaW5lIHNsaWRlciAqL31cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0zXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJ0ZXh0LVsxMHB4XSBmb250LW1vbm8gdGV4dC1zbGF0ZS00MDBcIj4wJTwvc3Bhbj5cbiAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICB0eXBlPVwicmFuZ2VcIlxuICAgICAgICAgICAgICBtaW49XCIwXCJcbiAgICAgICAgICAgICAgbWF4PVwiMC45OTlcIlxuICAgICAgICAgICAgICBzdGVwPVwiMC4wMDFcIlxuICAgICAgICAgICAgICB2YWx1ZT17c2NydWJQcm9ncmVzc31cbiAgICAgICAgICAgICAgb25DaGFuZ2U9e2hhbmRsZVNjcnViQ2hhbmdlfVxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmbGV4LTEgYWNjZW50LWVtZXJhbGQtNTAwIGgtMSBiZy1zbGF0ZS0yMDAgcm91bmRlZC1sZyBhcHBlYXJhbmNlLW5vbmUgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInRleHQtWzEwcHhdIGZvbnQtbW9ubyB0ZXh0LXNsYXRlLTQwMFwiPjEwMCU8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICB7LyogQnV0dG9ucyAqL31cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlblwiPlxuICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICBvbkNsaWNrPXt0b2dnbGVQbGF5fVxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMS41IHB4LTMgcHktMS41IHJvdW5kZWQtbGcgYmctc2xhdGUtODAwIGhvdmVyOmJnLXNsYXRlLTcwMCB0ZXh0LXdoaXRlIHRleHQteHMgZm9udC1tZWRpdW0gc2hhZG93LXNtIHRyYW5zaXRpb24tYWxsXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAge2lzUGxheWluZyA/IChcbiAgICAgICAgICAgICAgICA8PlxuICAgICAgICAgICAgICAgICAgPFBhdXNlIGNsYXNzTmFtZT1cInctMy41IGgtMy41IGZpbGwtd2hpdGVcIiAvPlxuICAgICAgICAgICAgICAgICAgPHNwYW4+UGF1c2UgTG9vcDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8Lz5cbiAgICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgICA8PlxuICAgICAgICAgICAgICAgICAgPFBsYXkgY2xhc3NOYW1lPVwidy0zLjUgaC0zLjUgZmlsbC13aGl0ZVwiIC8+XG4gICAgICAgICAgICAgICAgICA8c3Bhbj5QbGF5IEFuaW1hdGlvbjwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8Lz5cbiAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuXG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJ0ZXh0LVsxMHB4XSB0ZXh0LXNsYXRlLTQwMCBmb250LW1lZGl1bVwiPlxuICAgICAgICAgICAgICBSZXNvbHV0aW9uOiA8c3BhbiBjbGFzc05hbWU9XCJmb250LW1vbm8gdGV4dC1zbGF0ZS02MDAgZm9udC1ib2xkXCI+e3NldHRpbmdzLndpZHRofcOXe3NldHRpbmdzLmhlaWdodH1weDwvc3Bhbj5cbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgIDwvZGl2PlxuICApO1xufVxuIl0sIm1hcHBpbmdzIjoiQUE4SlEsU0FrRVEsVUFsRVI7QUE5SlIsU0FBZ0IsV0FBVyxRQUFRLGdCQUFnQjtBQUVuRCxTQUFTLFdBQVcsbUJBQW1CO0FBQ3ZDLFNBQVMsTUFBTSxPQUFPLFdBQVcsV0FBVztBQU81Qyx3QkFBd0IsWUFBWSxFQUFFLFFBQVEsU0FBUyxHQUFxQjtBQUMxRSxRQUFNLFlBQVksT0FBMEIsSUFBSTtBQUNoRCxRQUFNLENBQUMsY0FBYyxlQUFlLElBQUksU0FBNkIsQ0FBQyxDQUFDO0FBQ3ZFLFFBQU0sQ0FBQyxXQUFXLFlBQVksSUFBSSxTQUFTLEtBQUs7QUFDaEQsUUFBTSxDQUFDLFdBQVcsWUFBWSxJQUFJLFNBQVMsSUFBSTtBQUMvQyxRQUFNLENBQUMsZUFBZSxnQkFBZ0IsSUFBSSxTQUFTLENBQUM7QUFFcEQsUUFBTSxlQUFlLE9BQXNCLElBQUk7QUFDL0MsUUFBTSxlQUFlLE9BQXNCLElBQUk7QUFDL0MsUUFBTSxvQkFBb0IsT0FBc0Msb0JBQUksSUFBSSxDQUFDO0FBR3pFLFlBQVUsTUFBTTtBQUNkLFFBQUksU0FBUztBQUViLG1CQUFlLFVBQVU7QUFDdkIsVUFBSSxPQUFPLFdBQVcsR0FBRztBQUN2Qix3QkFBZ0IsQ0FBQyxDQUFDO0FBQ2xCO0FBQUEsTUFDRjtBQUVBLG1CQUFhLElBQUk7QUFDakIsVUFBSTtBQUNGLGNBQU0sV0FBVyxPQUFPLElBQUksT0FBTyxRQUFRO0FBRXpDLGNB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