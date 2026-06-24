import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=2ab4fc64"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/node_modules/.vite/deps/react.js?v=2ab4fc64"; const useState = __vite__cjsImport1_react["useState"]; const useEffect = __vite__cjsImport1_react["useEffect"];
import __vite__cjsImport2_jszip from "/node_modules/.vite/deps/jszip.js?v=2ab4fc64"; const JSZip = __vite__cjsImport2_jszip.__esModule ? __vite__cjsImport2_jszip.default : __vite__cjsImport2_jszip;
import UploadZone from "/src/components/UploadZone.tsx";
import SettingsPanel, { PRESET_NAMES } from "/src/components/SettingsPanel.tsx";
import LivePreview from "/src/components/LivePreview.tsx";
import { generateAnimatedGIF, loadImage } from "/src/lib/gifUtils.ts";
import { downloadProjectAsZip } from "/src/lib/exportUtils.ts";
import {
  Download,
  Flame,
  CheckCircle2,
  RefreshCcw,
  Sparkles,
  Info,
  Archive,
  Layers,
  FolderDown,
  Play,
  Trash2,
  Terminal,
  Github,
  Globe,
  FileDown,
  AppWindow
} from "/node_modules/.vite/deps/lucide-react.js?v=2ab4fc64";
export default function GIFWorkspace() {
  const [images, setImages] = useState([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [settings, setSettings] = useState({
    mode: "single",
    preset: "spin",
    transition: "fade",
    fps: 12,
    duration: 3,
    width: 400,
    height: 400,
    keepAspectRatio: true,
    colorCount: 128,
    backgroundColor: "transparent",
    textTop: "",
    textBottom: "",
    fontSize: 32,
    textColor: "#ffffff",
    textBorderColor: "#000000",
    slideshowDelay: 1.5
  });
  const [progress, setProgress] = useState({
    status: "idle",
    currentFrame: 0,
    totalFrames: 0,
    percent: 0
  });
  const [generatedGifUrl, setGeneratedGifUrl] = useState(null);
  const [gifSize, setGifSize] = useState(null);
  const [selectedBulkPresets, setSelectedBulkPresets] = useState([
    "spin",
    "kenburns",
    "pulse",
    "float",
    "glitch",
    "shake",
    "bounce",
    "rainbow"
  ]);
  const [bulkItems, setBulkItems] = useState({});
  const [isBulkGenerating, setIsBulkGenerating] = useState(false);
  const bulkItemsList = Object.values(bulkItems);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState("");
  const [guideTab, setGuideTab] = useState("local");
  useEffect(() => {
    if (images.length > 1 && settings.mode === "single") {
      setSettings((prev) => ({ ...prev, mode: "slideshow" }));
    } else if (images.length === 1 && settings.mode === "slideshow") {
      setSettings((prev) => ({ ...prev, mode: "single" }));
    }
    if (images.length > 0 && images[selectedImageIndex]) {
      const activeImg = images[selectedImageIndex];
      setSettings((prev) => {
        if (prev.width === 400 && prev.height === 400) {
          const maxDim = 400;
          let targetW = activeImg.width;
          let targetH = activeImg.height;
          if (targetW > maxDim || targetH > maxDim) {
            const ratio = Math.min(maxDim / targetW, maxDim / targetH);
            targetW = Math.round(targetW * ratio);
            targetH = Math.round(targetH * ratio);
          }
          return {
            ...prev,
            width: targetW,
            height: targetH
          };
        }
        return prev;
      });
    }
  }, [images, selectedImageIndex]);
  useEffect(() => {
    return () => {
      if (generatedGifUrl) {
        URL.revokeObjectURL(generatedGifUrl);
      }
      bulkItemsList.forEach((item) => {
        if (item.blobUrl) {
          URL.revokeObjectURL(item.blobUrl);
        }
      });
    };
  }, []);
  useEffect(() => {
    setBulkItems({});
  }, [selectedImageIndex, settings.mode, images]);
  const toggleBulkPreset = (preset) => {
    setSelectedBulkPresets(
      (prev) => prev.includes(preset) ? prev.filter((p) => p !== preset) : [...prev, preset]
    );
  };
  const selectAllBulkPresets = () => {
    const allPresets = [
      "none",
      "spin",
      "kenburns",
      "pulse",
      "float",
      "glitch",
      "hueshift",
      "heartbeat",
      "slide",
      "shake",
      "bounce",
      "swing",
      "zoomslide",
      "rainbow",
      "vibrate",
      "ghost",
      "bw"
    ];
    setSelectedBulkPresets(allPresets);
  };
  const clearAllBulkPresets = () => {
    setSelectedBulkPresets([]);
  };
  const handleBulkGenerate = async () => {
    if (images.length === 0 || selectedBulkPresets.length === 0) return;
    setIsBulkGenerating(true);
    bulkItemsList.forEach((item) => {
      if (item.blobUrl) {
        URL.revokeObjectURL(item.blobUrl);
      }
    });
    const initialQueue = {};
    selectedBulkPresets.forEach((preset) => {
      initialQueue[preset] = {
        preset,
        status: "idle",
        percent: 0,
        blobUrl: null,
        blob: null,
        size: null
      };
    });
    setBulkItems(initialQueue);
    try {
      const imagesToEncode = settings.mode === "single" ? [images[selectedImageIndex]] : images;
      const loadedPromise = imagesToEncode.map((img) => loadImage(img.previewUrl));
      const loaded = await Promise.all(loadedPromise);
      for (const preset of selectedBulkPresets) {
        setBulkItems((prev) => ({
          ...prev,
          [preset]: {
            ...prev[preset],
            status: "rendering",
            percent: 5
          }
        }));
        const presetSettings = {
          ...settings,
          preset
        };
        const gifBlob = await generateAnimatedGIF({
          loadedImages: loaded,
          settings: presetSettings,
          onProgress: (percent) => {
            setBulkItems((prev) => {
              if (!prev[preset]) return prev;
              return {
                ...prev,
                [preset]: {
                  ...prev[preset],
                  status: "rendering",
                  percent: Math.round(percent * 100)
                }
              };
            });
          }
        });
        const blobUrl = URL.createObjectURL(gifBlob);
        setBulkItems((prev) => ({
          ...prev,
          [preset]: {
            ...prev[preset],
            status: "completed",
            percent: 100,
            blobUrl,
            blob: gifBlob,
            size: gifBlob.size
          }
        }));
      }
    } catch (err) {
      console.error("Bulk generation error:", err);
    } finally {
      setIsBulkGenerating(false);
    }
  };
  const handleDownloadAllZip = async () => {
    const completedItems = bulkItemsList.filter(
      (item) => item.status === "completed" && item.blob
    );
    if (completedItems.length === 0) return;
    const zip = new JSZip();
    const imageName = images[selectedImageIndex]?.name?.replace(/\.[^/.]+$/, "") || "animated";
    completedItems.forEach((item) => {
      if (item.blob) {
        const fileName = `${imageName}_${item.preset}.gif`;
        zip.file(fileName, item.blob);
      }
    });
    try {
      const content = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(content);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${imageName}_bulk_gifs.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 2e3);
    } catch (err) {
      console.error("Zip compression failed:", err);
    }
  };
  const handleDownloadAllSequentially = () => {
    const completedItems = bulkItemsList.filter(
      (item) => item.status === "completed" && item.blobUrl
    );
    if (completedItems.length === 0) return;
    const imageName = images[selectedImageIndex]?.name?.replace(/\.[^/.]+$/, "") || "animated";
    completedItems.forEach((item, idx) => {
      setTimeout(() => {
        if (item.blobUrl) {
          const a = document.createElement("a");
          a.href = item.blobUrl;
          a.download = `${imageName}_${item.preset}.gif`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }
      }, idx * 300);
    });
  };
  const handleGenerateGIF = async () => {
    if (images.length === 0) return;
    setProgress({
      status: "preparing",
      currentFrame: 0,
      totalFrames: 0,
      percent: 0
    });
    setGeneratedGifUrl(null);
    setGifSize(null);
    try {
      const imagesToEncode = settings.mode === "single" ? [images[selectedImageIndex]] : images;
      const loadedPromise = imagesToEncode.map((img) => loadImage(img.previewUrl));
      const loaded = await Promise.all(loadedPromise);
      setProgress({
        status: "rendering_frames",
        currentFrame: 0,
        totalFrames: Math.round(settings.fps * settings.duration),
        percent: 5
      });
      const gifBlob = await generateAnimatedGIF({
        loadedImages: loaded,
        settings,
        onProgress: (percent) => {
          setProgress({
            status: "encoding_gif",
            currentFrame: Math.round(percent * settings.fps * settings.duration),
            totalFrames: Math.round(settings.fps * settings.duration),
            percent: Math.round(percent * 100)
          });
        }
      });
      const url = URL.createObjectURL(gifBlob);
      setGeneratedGifUrl(url);
      setGifSize(gifBlob.size);
      setProgress({
        status: "completed",
        currentFrame: 100,
        totalFrames: 100,
        percent: 100
      });
    } catch (err) {
      console.error("GIF generation failed:", err);
      setProgress({
        status: "error",
        currentFrame: 0,
        totalFrames: 0,
        percent: 0,
        error: err.message || "Unknown error occurred during encoding."
      });
    }
  };
  const handleDownload = () => {
    if (!generatedGifUrl) return;
    const a = document.createElement("a");
    a.href = generatedGifUrl;
    a.download = `${images[selectedImageIndex]?.name?.replace(/\.[^/.]+$/, "") || "animated"}.gif`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };
  const formatBytes = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const dm = 1;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
  };
  const handleExportProject = async () => {
    setIsExporting(true);
    setExportProgress("Initializing packaging...");
    try {
      await downloadProjectAsZip((msg) => {
        setExportProgress(msg);
      });
    } catch (err) {
      console.error("Failed to export project:", err);
      setExportProgress("Export failed: " + (err.message || "Unknown error"));
    } finally {
      setTimeout(() => {
        setIsExporting(false);
        setExportProgress("");
      }, 4e3);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "text-center max-w-2xl mx-auto space-y-2", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100 shadow-sm", children: [
        /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-3.5 h-3.5" }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 422,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Pure Web-Assembly GIF Engine" }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 423,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 421,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("h1", { className: "text-3xl font-bold text-slate-800 tracking-tight", children: "PNG to GIF Converter" }, void 0, false, {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 425,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-500", children: "Turn your static PNG images into eye-catching animated GIF loops or combine them into seamless transition slideshows. Runs fully in-browser for ultimate security." }, void 0, false, {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 428,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
      lineNumber: 420,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-4xl mx-auto", children: /* @__PURE__ */ jsxDEV(
      UploadZone,
      {
        images,
        onImagesChange: setImages,
        onSelectImageIndex: setSelectedImageIndex,
        selectedImageIndex
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 435,
        columnNumber: 9
      },
      this
    ) }, void 0, false, {
      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
      lineNumber: 434,
      columnNumber: 7
    }, this),
    images.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-7 space-y-6", children: [
        /* @__PURE__ */ jsxDEV(LivePreview, { images, settings }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 449,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4", children: [
          progress.status === "idle" || progress.status === "completed" || progress.status === "error" ? /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleGenerateGIF,
              disabled: images.length === 0,
              className: "w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white font-semibold shadow-md active:scale-[0.98] transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsxDEV(Flame, { className: "w-5 h-5 text-amber-400 animate-pulse" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 459,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Generate Looping GIF" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 460,
                  columnNumber: 19
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 454,
              columnNumber: 17
            },
            this
          ) : /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center text-xs text-slate-600 font-semibold", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(RefreshCcw, { className: "w-3.5 h-3.5 text-emerald-500 animate-spin" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 466,
                  columnNumber: 23
                }, this),
                progress.status === "preparing" && "Preparing graphics assets...",
                progress.status === "rendering_frames" && "Drawing animation frames...",
                progress.status === "encoding_gif" && `Assembling frames (${progress.percent}%)`
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 465,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "font-mono", children: [
                progress.percent,
                "%"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 471,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 464,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "w-full h-3 bg-slate-100 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxDEV(
              "div",
              {
                className: "h-full bg-emerald-500 rounded-full transition-all duration-300",
                style: { width: `${progress.percent}%` }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 475,
                columnNumber: 21
              },
              this
            ) }, void 0, false, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 474,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 463,
            columnNumber: 17
          }, this),
          progress.status === "error" && /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-medium", children: [
            "Failed to generate GIF: ",
            progress.error
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 485,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 452,
          columnNumber: 13
        }, this),
        generatedGifUrl && /* @__PURE__ */ jsxDEV("div", { className: "bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6 shadow-sm space-y-6", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600", children: /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-5 h-5" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 497,
                columnNumber: 23
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 496,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-slate-800", children: "GIF Created Successfully!" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 500,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400", children: "Loop compiled in browser memory" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 501,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 499,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 495,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full", children: formatBytes(gifSize || 0) }, void 0, false, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 505,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 494,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "relative flex items-center justify-center p-4 bg-white border border-slate-100 rounded-xl max-w-md mx-auto shadow-inner", children: [
            /* @__PURE__ */ jsxDEV(
              "div",
              {
                className: "absolute inset-4 rounded-lg opacity-30",
                style: {
                  backgroundImage: "conic-gradient(#eee 25%, #fff 0 50%, #eee 0 75%, #fff 0)",
                  backgroundSize: "16px 16px"
                }
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 513,
                columnNumber: 19
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "img",
              {
                src: generatedGifUrl,
                alt: "Compiled Animated GIF",
                className: "relative max-w-full max-h-[30vh] object-contain rounded"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 521,
                columnNumber: 19
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 511,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row gap-3", children: [
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleDownload,
                className: "flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow transition-colors cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxDEV(Download, { className: "w-4.5 h-4.5" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 534,
                    columnNumber: 21
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Download GIF File" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 535,
                    columnNumber: 21
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 530,
                columnNumber: 19
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: () => {
                  setGeneratedGifUrl(null);
                  setGifSize(null);
                  setProgress({ status: "idle", currentFrame: 0, totalFrames: 0, percent: 0 });
                },
                className: "px-4 py-3 bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 rounded-xl text-xs font-medium transition-colors",
                children: "Clear Output"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 538,
                columnNumber: 19
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 529,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "flex gap-2.5 p-3.5 bg-white border border-emerald-50 rounded-xl text-xs text-slate-500", children: [
            /* @__PURE__ */ jsxDEV(Info, { className: "w-4 h-4 text-emerald-500 shrink-0 mt-0.5" }, void 0, false, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 552,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxDEV("p", { className: "font-semibold text-slate-700", children: "Optimization Tip:" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 554,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "leading-relaxed", children: [
                "If your GIF file size is too large for messaging platforms (like Discord or Slack), try lowering the",
                " ",
                /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-slate-700", children: "Palette Size" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 557,
                  columnNumber: 23
                }, this),
                " (e.g. 64 colors) or dropping the",
                " ",
                /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-slate-700", children: "FPS rate" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 558,
                  columnNumber: 23
                }, this),
                " (e.g. 10 fps) inside the configuration panel."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 555,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 553,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 551,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 493,
          columnNumber: 15
        }, this),
        settings.mode === "single" && /* @__PURE__ */ jsxDEV("div", { className: "bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6 mt-6", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-100 pb-4", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold", children: /* @__PURE__ */ jsxDEV(Layers, { className: "w-5 h-5 text-emerald-500 animate-pulse" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 571,
                columnNumber: 23
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 570,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-bold text-slate-800", children: "⚡ Bulk Creation Studio" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 574,
                  columnNumber: 23
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400", children: "Batch render multiple animation styles in one go" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 575,
                  columnNumber: 23
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 573,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 569,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: selectAllBulkPresets,
                  className: "text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 px-2 py-1 rounded transition-colors cursor-pointer",
                  children: "Select All"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 580,
                  columnNumber: 21
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-300 text-xs", children: "|" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 586,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: clearAllBulkPresets,
                  className: "text-[11px] font-semibold text-slate-500 hover:text-slate-600 hover:bg-slate-50 px-2 py-1 rounded transition-colors cursor-pointer",
                  children: "Deselect All"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 587,
                  columnNumber: 21
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 579,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 568,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[220px] overflow-y-auto pr-1", children: Object.entries(PRESET_NAMES).map(([key, label]) => {
            const isSelected = selectedBulkPresets.includes(key);
            const isActivePreview = settings.preset === key;
            return /* @__PURE__ */ jsxDEV(
              "div",
              {
                className: `flex items-center justify-between p-2.5 rounded-xl border transition-all ${isActivePreview ? "border-emerald-500/30 bg-emerald-50/10" : "border-slate-50 hover:border-slate-200"}`,
                children: [
                  /* @__PURE__ */ jsxDEV("label", { className: "flex items-center gap-2.5 cursor-pointer flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxDEV(
                      "input",
                      {
                        type: "checkbox",
                        checked: isSelected,
                        onChange: () => toggleBulkPreset(key),
                        className: "rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4 cursor-pointer shrink-0"
                      },
                      void 0,
                      false,
                      {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 611,
                        columnNumber: 27
                      },
                      this
                    ),
                    /* @__PURE__ */ jsxDEV("span", { className: `text-xs font-medium truncate ${isSelected ? "text-slate-800 font-semibold" : "text-slate-500"}`, children: label }, void 0, false, {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 617,
                      columnNumber: 27
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 610,
                    columnNumber: 25
                  }, this),
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => {
                        setSettings((prev) => ({
                          ...prev,
                          preset: key
                        }));
                      },
                      title: "Preview in main viewer",
                      className: `text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 shrink-0 cursor-pointer ${isActivePreview ? "bg-emerald-500 text-white shadow-sm" : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"}`,
                      children: [
                        /* @__PURE__ */ jsxDEV(Play, { className: "w-2.5 h-2.5" }, void 0, false, {
                          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                          lineNumber: 636,
                          columnNumber: 27
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: isActivePreview ? "Previewing" : "Preview" }, void 0, false, {
                          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                          lineNumber: 637,
                          columnNumber: 27
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 622,
                      columnNumber: 25
                    },
                    this
                  )
                ]
              },
              key,
              true,
              {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 602,
                columnNumber: 23
              },
              this
            );
          }) }, void 0, false, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 597,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-50 rounded-xl p-4 space-y-4", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between text-xs text-slate-500", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "Animations selected for batch:" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 647,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-slate-700 bg-slate-200/60 px-2 py-0.5 rounded", children: [
                selectedBulkPresets.length,
                " of ",
                Object.keys(PRESET_NAMES).length,
                " selected"
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 648,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 646,
              columnNumber: 19
            }, this),
            !isBulkGenerating && Object.keys(bulkItems).length === 0 && /* @__PURE__ */ jsxDEV(
              "button",
              {
                onClick: handleBulkGenerate,
                disabled: selectedBulkPresets.length === 0,
                className: "w-full py-3 px-4 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxDEV(Layers, { className: "w-4 h-4" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 659,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: [
                    "Generate ",
                    selectedBulkPresets.length,
                    " Animated GIFs in Bulk"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 660,
                    columnNumber: 23
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 654,
                columnNumber: 21
              },
              this
            ),
            (isBulkGenerating || Object.keys(bulkItems).length > 0) && /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center pb-2 border-b border-slate-200/50", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-700 flex items-center gap-1.5", children: isBulkGenerating ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
                  /* @__PURE__ */ jsxDEV(RefreshCcw, { className: "w-3.5 h-3.5 text-emerald-500 animate-spin" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 671,
                    columnNumber: 31
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Bulk Processing Loop Queue..." }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 672,
                    columnNumber: 31
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 670,
                  columnNumber: 29
                }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
                  /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-600" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 676,
                    columnNumber: 31
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { children: "Batch Processing Complete!" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 677,
                    columnNumber: 31
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 675,
                  columnNumber: 29
                }, this) }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 668,
                  columnNumber: 25
                }, this),
                !isBulkGenerating && /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: () => setBulkItems({}),
                    className: "text-red-500 hover:text-red-600 text-[11px] font-bold flex items-center gap-1 cursor-pointer",
                    children: [
                      /* @__PURE__ */ jsxDEV(Trash2, { className: "w-3 h-3" }, void 0, false, {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 687,
                        columnNumber: 29
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Clear Queue" }, void 0, false, {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 688,
                        columnNumber: 29
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 683,
                    columnNumber: 27
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 667,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "space-y-2 max-h-[200px] overflow-y-auto pr-1", children: bulkItemsList.map((item) => {
                const label = PRESET_NAMES[item.preset];
                return /* @__PURE__ */ jsxDEV("div", { className: "bg-white p-2.5 rounded-lg border border-slate-100 text-xs space-y-1", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center font-medium", children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "text-slate-700 font-semibold", children: label }, void 0, false, {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 699,
                      columnNumber: 33
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-[11px]", children: [
                      item.status === "idle" && /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: "Queued" }, void 0, false, {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 701,
                        columnNumber: 62
                      }, this),
                      item.status === "rendering" && /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-600 font-bold", children: [
                        "Rendering ",
                        item.percent,
                        "%"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 702,
                        columnNumber: 67
                      }, this),
                      item.status === "completed" && /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded text-[10px]", children: [
                        "Ready (",
                        formatBytes(item.size || 0),
                        ")"
                      ] }, void 0, true, {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 703,
                        columnNumber: 67
                      }, this),
                      item.status === "error" && /* @__PURE__ */ jsxDEV("span", { className: "text-red-600 font-bold", children: "Failed" }, void 0, false, {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 704,
                        columnNumber: 63
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 700,
                      columnNumber: 33
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 698,
                    columnNumber: 31
                  }, this),
                  item.status === "rendering" && /* @__PURE__ */ jsxDEV("div", { className: "w-full h-1.5 bg-slate-100 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxDEV(
                    "div",
                    {
                      className: "h-full bg-emerald-500 rounded-full transition-all duration-300",
                      style: { width: `${item.percent}%` }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 709,
                      columnNumber: 35
                    },
                    this
                  ) }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 708,
                    columnNumber: 33
                  }, this)
                ] }, item.preset, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 697,
                  columnNumber: 29
                }, this);
              }) }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 693,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 666,
              columnNumber: 21
            }, this),
            !isBulkGenerating && bulkItemsList.some((item) => item.status === "completed") && /* @__PURE__ */ jsxDEV("div", { className: "pt-3 border-t border-slate-200/50 space-y-2", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-slate-500 font-medium", children: [
                "Total Animations Built: ",
                /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-emerald-600", children: [
                  bulkItemsList.filter((i) => i.status === "completed").length,
                  " GIFs"
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 726,
                  columnNumber: 49
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 725,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row gap-2", children: [
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: handleDownloadAllZip,
                    className: "flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer",
                    children: [
                      /* @__PURE__ */ jsxDEV(Archive, { className: "w-4 h-4 text-emerald-100" }, void 0, false, {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 734,
                        columnNumber: 27
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Download All as ZIP Archive (.zip)" }, void 0, false, {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 735,
                        columnNumber: 27
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 730,
                    columnNumber: 25
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  "button",
                  {
                    onClick: handleDownloadAllSequentially,
                    className: "py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                    title: "Triggers consecutive individual downloads",
                    children: [
                      /* @__PURE__ */ jsxDEV(FolderDown, { className: "w-4 h-4 text-slate-300" }, void 0, false, {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 743,
                        columnNumber: 27
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: "Download Separately" }, void 0, false, {
                        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                        lineNumber: 744,
                        columnNumber: 27
                      }, this)
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 738,
                    columnNumber: 25
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 729,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 724,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 645,
            columnNumber: 17
          }, this),
          !isBulkGenerating && bulkItemsList.some((item) => item.status === "completed") && /* @__PURE__ */ jsxDEV("div", { className: "space-y-3 pt-2", children: [
            /* @__PURE__ */ jsxDEV("h4", { className: "text-xs font-bold text-slate-700", children: "Preview & Save Individual Outputs:" }, void 0, false, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 754,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: bulkItemsList.filter((item) => item.status === "completed" && item.blobUrl).map((item) => {
              const label = PRESET_NAMES[item.preset];
              return /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-50 border border-slate-100 p-2.5 rounded-xl flex flex-col items-center text-center space-y-2 relative", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "relative w-full h-24 bg-white border border-slate-100 rounded-lg flex items-center justify-center overflow-hidden", children: [
                  /* @__PURE__ */ jsxDEV(
                    "div",
                    {
                      className: "absolute inset-0 opacity-20",
                      style: {
                        backgroundImage: "conic-gradient(#eee 25%, #fff 0 50%, #eee 0 75%, #fff 0)",
                        backgroundSize: "12px 12px"
                      }
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 764,
                      columnNumber: 33
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "img",
                    {
                      src: item.blobUrl,
                      alt: label,
                      className: "relative max-w-full max-h-full object-contain p-1"
                    },
                    void 0,
                    false,
                    {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 772,
                      columnNumber: 33
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 763,
                  columnNumber: 31
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "w-full", children: [
                  /* @__PURE__ */ jsxDEV("div", { className: "text-[10px] font-bold text-slate-800 truncate", title: label, children: label }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 780,
                    columnNumber: 33
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { className: "text-[9px] text-slate-400 font-mono", children: formatBytes(item.size || 0) }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 783,
                    columnNumber: 33
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 779,
                  columnNumber: 31
                }, this),
                /* @__PURE__ */ jsxDEV("div", { className: "flex gap-1.5 w-full", children: [
                  /* @__PURE__ */ jsxDEV(
                    "button",
                    {
                      onClick: () => {
                        setSettings((prev) => ({
                          ...prev,
                          preset: item.preset
                        }));
                      },
                      title: "Load into main player",
                      className: "flex-1 py-1.5 px-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-[9px] rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer",
                      children: [
                        /* @__PURE__ */ jsxDEV(Play, { className: "w-2.5 h-2.5 text-slate-500" }, void 0, false, {
                          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                          lineNumber: 799,
                          columnNumber: 35
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "View" }, void 0, false, {
                          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                          lineNumber: 800,
                          columnNumber: 35
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 789,
                      columnNumber: 33
                    },
                    this
                  ),
                  /* @__PURE__ */ jsxDEV(
                    "a",
                    {
                      href: item.blobUrl,
                      download: `${images[selectedImageIndex]?.name?.replace(/\.[^/.]+$/, "") || "animated"}_${item.preset}.gif`,
                      className: "py-1.5 px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 font-bold text-[9px] rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer",
                      children: [
                        /* @__PURE__ */ jsxDEV(Download, { className: "w-2.5 h-2.5" }, void 0, false, {
                          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                          lineNumber: 808,
                          columnNumber: 35
                        }, this),
                        /* @__PURE__ */ jsxDEV("span", { children: "Save" }, void 0, false, {
                          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                          lineNumber: 809,
                          columnNumber: 35
                        }, this)
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 803,
                      columnNumber: 33
                    },
                    this
                  )
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 788,
                  columnNumber: 31
                }, this)
              ] }, item.preset, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 761,
                columnNumber: 29
              }, this);
            }) }, void 0, false, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 755,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 753,
            columnNumber: 19
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 567,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 447,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-5", children: /* @__PURE__ */ jsxDEV(
        SettingsPanel,
        {
          settings,
          onSettingsChange: setSettings,
          hasMultipleImages: images.length > 1
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 824,
          columnNumber: 13
        },
        this
      ) }, void 0, false, {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 823,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
      lineNumber: 445,
      columnNumber: 9
    }, this),
    images.length === 0 && /* @__PURE__ */ jsxDEV("div", { className: "max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-100", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-50/50 p-5 rounded-xl border border-slate-100 space-y-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-2 font-bold text-xs", children: "01" }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 837,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-semibold text-slate-800", children: "Dynamic Loops" }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 840,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-500 leading-relaxed", children: "Apply rich animation paths like Ken Burns zooms, RGB Split glitches, 360° spin rotations, or hover bounces to a single static PNG image." }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 841,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 836,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-50/50 p-5 rounded-xl border border-slate-100 space-y-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-2 font-bold text-xs", children: "02" }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 847,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-semibold text-slate-800", children: "Interactive Slideshows" }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 850,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-500 leading-relaxed", children: "Upload multiple PNG images to assemble frame-by-frame loops or custom slide presentation GIFs with crossfades or slide push transitions." }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 851,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 846,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-50/50 p-5 rounded-xl border border-slate-100 space-y-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-2 font-bold text-xs", children: "03" }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 857,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-semibold text-slate-800", children: "Meme Capable" }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 860,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-500 leading-relaxed", children: "Instantly overlay bold caption text on top or bottom of your GIF. Customize colors, outlines, and font-sizing dynamically." }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 861,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 856,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
      lineNumber: 835,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-4xl mx-auto bg-white border border-slate-100 rounded-2xl p-6 md:p-8 shadow-sm space-y-6 mt-12", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" }, void 0, false, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 873,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-base font-bold text-slate-800 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(AppWindow, { className: "w-5 h-5 text-emerald-500" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 875,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Publish, Host & Export Studio" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 876,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 874,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 872,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400", children: "Download the entire fully functional, high-performance web app to run locally or publish to public hosting" }, void 0, false, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 879,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 871,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "shrink-0", children: isExporting ? /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-2.5 rounded-xl text-xs font-semibold", children: [
          /* @__PURE__ */ jsxDEV(RefreshCcw, { className: "w-3.5 h-3.5 animate-spin" }, void 0, false, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 887,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: exportProgress }, void 0, false, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 888,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 886,
          columnNumber: 15
        }, this) : /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleExportProject,
            className: "w-full md:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 px-5 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer",
            children: [
              /* @__PURE__ */ jsxDEV(FileDown, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 895,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "📥 Download Standalone App Code (.zip)" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 896,
                columnNumber: 17
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 891,
            columnNumber: 15
          },
          this
        ) }, void 0, false, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 884,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 870,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-6 items-start", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-4 flex flex-row md:flex-col gap-1.5 overflow-x-auto pb-2 md:pb-0 border-b md:border-b-0 md:border-r border-slate-100 pr-0 md:pr-4", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setGuideTab("local"),
              className: `flex-1 md:flex-initial text-left px-3.5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${guideTab === "local" ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 913,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "1. Run Locally (Node.js)" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 914,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 905,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setGuideTab("github"),
              className: `flex-1 md:flex-initial text-left px-3.5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${guideTab === "github" ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Github, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 924,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "2. Push to GitHub" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 925,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 916,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setGuideTab("hosting"),
              className: `flex-1 md:flex-initial text-left px-3.5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${guideTab === "hosting" ? "bg-slate-800 text-white shadow-sm" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`,
              children: [
                /* @__PURE__ */ jsxDEV(Globe, { className: "w-4 h-4" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 935,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "3. Free Live Hosting" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 936,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 927,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 904,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-8 space-y-4", children: [
          guideTab === "local" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-3.5 text-xs text-slate-600 leading-relaxed", children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "font-bold text-slate-800 text-sm flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Terminal, { className: "w-4 h-4 text-emerald-500" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 945,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Running Standalone App Locally" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 946,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 944,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { children: "You can run this PNG to GIF generator on any laptop or desktop environment offline. Follow these simple commands:" }, void 0, false, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 948,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 text-slate-200 font-mono p-3.5 rounded-xl text-[11px] overflow-x-auto space-y-1 shadow-inner", children: [
              /* @__PURE__ */ jsxDEV("div", { children: /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "# 1. Extract the downloaded zip file" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 952,
                columnNumber: 24
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 952,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: "cd png-to-gif-converter-standalone" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 953,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2", children: /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "# 2. Install package dependencies" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 954,
                columnNumber: 41
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 954,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: "npm install" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 955,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "pt-2", children: /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "# 3. Boot local Vite development server" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 956,
                columnNumber: 41
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 956,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { children: "npm run dev" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 957,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 951,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-slate-400 italic", children: [
              "Once started, open ",
              /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-slate-600", children: "http://localhost:5173" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 960,
                columnNumber: 38
              }, this),
              " in your web browser to enjoy lightning-fast offline GIF loop processing!"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 959,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 943,
            columnNumber: 15
          }, this),
          guideTab === "github" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-3.5 text-xs text-slate-600 leading-relaxed", children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "font-bold text-slate-800 text-sm flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxDEV(Github, { className: "w-4 h-4 text-emerald-500" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 968,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Pushing Source to GitHub" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 969,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 967,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { children: "Store your standalone codebase securely on GitHub to track revisions or configure automatic live deployment:" }, void 0, false, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 971,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("ol", { className: "list-decimal pl-4 space-y-2 text-slate-500 font-normal", children: [
              /* @__PURE__ */ jsxDEV("li", { children: [
                "Log into ",
                /* @__PURE__ */ jsxDEV("strong", { className: "text-slate-700 font-semibold", children: "GitHub" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 976,
                  columnNumber: 30
                }, this),
                " and create a new repository (do NOT check any templates like README, gitignore, or License)."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 975,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("li", { children: [
                "In your terminal (inside the extracted project directory), run the command stack:",
                /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900 text-slate-200 font-mono p-3 rounded-xl text-[11px] mt-1.5 overflow-x-auto shadow-inner", children: [
                  /* @__PURE__ */ jsxDEV("div", { children: "git init" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 981,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: "git add ." }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 982,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: 'git commit -m "Initial animated GIF engine"' }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 983,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: "git branch -M main" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 984,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: [
                    "git remote add origin ",
                    /* @__PURE__ */ jsxDEV("span", { className: "text-teal-400", children: "https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git" }, void 0, false, {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 985,
                      columnNumber: 50
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 985,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("div", { children: "git push -u origin main" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 986,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 980,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 978,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 974,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 966,
            columnNumber: 15
          }, this),
          guideTab === "hosting" && /* @__PURE__ */ jsxDEV("div", { className: "space-y-4 text-xs text-slate-600 leading-relaxed", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxDEV("h3", { className: "font-bold text-slate-800 text-sm flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxDEV(Globe, { className: "w-4 h-4 text-emerald-500" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 997,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Free Global Deployment & Hosting" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 998,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 996,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("p", { children: "Because this app runs 100% on the client's browser, you can host it completely free forever on top-tier global CDNs. Here are the simplest methods:" }, void 0, false, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 1e3,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 995,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "border border-slate-100 bg-slate-50/50 p-4 rounded-xl space-y-2", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-slate-800 text-xs flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxDEV("span", { children: "⚡ Deploy to Vercel" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 1008,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-full font-semibold", children: "Recommended" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 1009,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 1007,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-500", children: "The fastest zero-config pipeline directly connected to your Git commits." }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 1011,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("ol", { className: "list-decimal pl-4 text-[10px] text-slate-400 space-y-1", children: [
                  /* @__PURE__ */ jsxDEV("li", { children: [
                    "Log into ",
                    /* @__PURE__ */ jsxDEV("strong", { className: "text-slate-500", children: "vercel.com" }, void 0, false, {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 1015,
                      columnNumber: 36
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 1015,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("li", { children: 'Click "Add New" → "Project"' }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 1016,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("li", { children: "Import your GitHub repository" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 1017,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("li", { children: 'Click "Deploy" (Vite is detected automatically)' }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 1018,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 1014,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 1006,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "border border-slate-100 bg-slate-50/50 p-4 rounded-xl space-y-2", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-slate-800 text-xs", children: "🌐 Deploy to Netlify" }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 1023,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-500", children: "Simple drag-and-drop or seamless Git hooks for automated deployment." }, void 0, false, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 1026,
                  columnNumber: 21
                }, this),
                /* @__PURE__ */ jsxDEV("ol", { className: "list-decimal pl-4 text-[10px] text-slate-400 space-y-1", children: [
                  /* @__PURE__ */ jsxDEV("li", { children: [
                    "Log into ",
                    /* @__PURE__ */ jsxDEV("strong", { className: "text-slate-500", children: "netlify.com" }, void 0, false, {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 1030,
                      columnNumber: 36
                    }, this)
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 1030,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("li", { children: [
                    "Import from GitHub or drag the built ",
                    /* @__PURE__ */ jsxDEV("code", { className: "bg-slate-100 px-1 rounded text-[9px]", children: "dist" }, void 0, false, {
                      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                      lineNumber: 1031,
                      columnNumber: 64
                    }, this),
                    " folder"
                  ] }, void 0, true, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 1031,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("li", { children: "Keep build settings default" }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 1032,
                    columnNumber: 23
                  }, this),
                  /* @__PURE__ */ jsxDEV("li", { children: 'Click "Deploy Site"' }, void 0, false, {
                    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                    lineNumber: 1033,
                    columnNumber: 23
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                  lineNumber: 1029,
                  columnNumber: 21
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/GIFWorkspace.tsx",
                lineNumber: 1022,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/GIFWorkspace.tsx",
              lineNumber: 1005,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/GIFWorkspace.tsx",
            lineNumber: 994,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/GIFWorkspace.tsx",
          lineNumber: 941,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/GIFWorkspace.tsx",
        lineNumber: 902,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/GIFWorkspace.tsx",
      lineNumber: 869,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/GIFWorkspace.tsx",
    lineNumber: 418,
    columnNumber: 5
  }, this);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIkdJRldvcmtzcGFjZS50c3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0LCB7IHVzZVN0YXRlLCB1c2VFZmZlY3QgfSBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCBKU1ppcCBmcm9tIFwianN6aXBcIjtcbmltcG9ydCB7IFVwbG9hZGVkSW1hZ2UsIEdJRlNldHRpbmdzLCBHZW5lcmF0aW9uUHJvZ3Jlc3MsIEFuaW1hdGlvblByZXNldCwgQnVsa0l0ZW1TdGF0ZSB9IGZyb20gXCIuLi90eXBlc1wiO1xuaW1wb3J0IFVwbG9hZFpvbmUgZnJvbSBcIi4vVXBsb2FkWm9uZVwiO1xuaW1wb3J0IFNldHRpbmdzUGFuZWwsIHsgUFJFU0VUX05BTUVTIH0gZnJvbSBcIi4vU2V0dGluZ3NQYW5lbFwiO1xuaW1wb3J0IExpdmVQcmV2aWV3IGZyb20gXCIuL0xpdmVQcmV2aWV3XCI7XG5pbXBvcnQgeyBnZW5lcmF0ZUFuaW1hdGVkR0lGLCBsb2FkSW1hZ2UgfSBmcm9tIFwiLi4vbGliL2dpZlV0aWxzXCI7XG5pbXBvcnQgeyBkb3dubG9hZFByb2plY3RBc1ppcCB9IGZyb20gXCIuLi9saWIvZXhwb3J0VXRpbHNcIjtcbmltcG9ydCB7XG4gIERvd25sb2FkLFxuICBGbGFtZSxcbiAgRmlsZUNoZWNrLFxuICBDaGVja0NpcmNsZTIsXG4gIFJlZnJlc2hDY3csXG4gIFNwYXJrbGVzLFxuICBJbmZvLFxuICBTY2FsZSxcbiAgQXJjaGl2ZSxcbiAgU3F1YXJlLFxuICBDaGVja1NxdWFyZSxcbiAgTGF5ZXJzLFxuICBGb2xkZXJEb3duLFxuICBQbGF5LFxuICBUcmFzaDIsXG4gIFRlcm1pbmFsLFxuICBHaXRodWIsXG4gIEV4dGVybmFsTGluayxcbiAgR2xvYmUsXG4gIEZpbGVEb3duLFxuICBBcHBXaW5kb3csXG59IGZyb20gXCJsdWNpZGUtcmVhY3RcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gR0lGV29ya3NwYWNlKCkge1xuICAvLyAxLiBDb3JlIFN0YXRlXG4gIGNvbnN0IFtpbWFnZXMsIHNldEltYWdlc10gPSB1c2VTdGF0ZTxVcGxvYWRlZEltYWdlW10+KFtdKTtcbiAgY29uc3QgW3NlbGVjdGVkSW1hZ2VJbmRleCwgc2V0U2VsZWN0ZWRJbWFnZUluZGV4XSA9IHVzZVN0YXRlKDApO1xuICBjb25zdCBbc2V0dGluZ3MsIHNldFNldHRpbmdzXSA9IHVzZVN0YXRlPEdJRlNldHRpbmdzPih7XG4gICAgbW9kZTogXCJzaW5nbGVcIixcbiAgICBwcmVzZXQ6IFwic3BpblwiLFxuICAgIHRyYW5zaXRpb246IFwiZmFkZVwiLFxuICAgIGZwczogMTIsXG4gICAgZHVyYXRpb246IDMsXG4gICAgd2lkdGg6IDQwMCxcbiAgICBoZWlnaHQ6IDQwMCxcbiAgICBrZWVwQXNwZWN0UmF0aW86IHRydWUsXG4gICAgY29sb3JDb3VudDogMTI4LFxuICAgIGJhY2tncm91bmRDb2xvcjogXCJ0cmFuc3BhcmVudFwiLFxuICAgIHRleHRUb3A6IFwiXCIsXG4gICAgdGV4dEJvdHRvbTogXCJcIixcbiAgICBmb250U2l6ZTogMzIsXG4gICAgdGV4dENvbG9yOiBcIiNmZmZmZmZcIixcbiAgICB0ZXh0Qm9yZGVyQ29sb3I6IFwiIzAwMDAwMFwiLFxuICAgIHNsaWRlc2hvd0RlbGF5OiAxLjUsXG4gIH0pO1xuXG4gIGNvbnN0IFtwcm9ncmVzcywgc2V0UHJvZ3Jlc3NdID0gdXNlU3RhdGU8R2VuZXJhdGlvblByb2dyZXNzPih7XG4gICAgc3RhdHVzOiBcImlkbGVcIixcbiAgICBjdXJyZW50RnJhbWU6IDAsXG4gICAgdG90YWxGcmFtZXM6IDAsXG4gICAgcGVyY2VudDogMCxcbiAgfSk7XG5cbiAgY29uc3QgW2dlbmVyYXRlZEdpZlVybCwgc2V0R2VuZXJhdGVkR2lmVXJsXSA9IHVzZVN0YXRlPHN0cmluZyB8IG51bGw+KG51bGwpO1xuICBjb25zdCBbZ2lmU2l6ZSwgc2V0R2lmU2l6ZV0gPSB1c2VTdGF0ZTxudW1iZXIgfCBudWxsPihudWxsKTsgLy8gaW4gYnl0ZXNcblxuICAvLyAxYi4gQnVsayBHZW5lcmF0aW9uIFN0YXRlXG4gIGNvbnN0IFtzZWxlY3RlZEJ1bGtQcmVzZXRzLCBzZXRTZWxlY3RlZEJ1bGtQcmVzZXRzXSA9IHVzZVN0YXRlPEFuaW1hdGlvblByZXNldFtdPihbXG4gICAgXCJzcGluXCIsXG4gICAgXCJrZW5idXJuc1wiLFxuICAgIFwicHVsc2VcIixcbiAgICBcImZsb2F0XCIsXG4gICAgXCJnbGl0Y2hcIixcbiAgICBcInNoYWtlXCIsXG4gICAgXCJib3VuY2VcIixcbiAgICBcInJhaW5ib3dcIixcbiAgXSk7XG4gIGNvbnN0IFtidWxrSXRlbXMsIHNldEJ1bGtJdGVtc10gPSB1c2VTdGF0ZTxSZWNvcmQ8c3RyaW5nLCBCdWxrSXRlbVN0YXRlPj4oe30pO1xuICBjb25zdCBbaXNCdWxrR2VuZXJhdGluZywgc2V0SXNCdWxrR2VuZXJhdGluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IGJ1bGtJdGVtc0xpc3QgPSBPYmplY3QudmFsdWVzKGJ1bGtJdGVtcykgYXMgQnVsa0l0ZW1TdGF0ZVtdO1xuXG4gIC8vIDFjLiBTdGFuZGFsb25lIENvZGUgRXhwb3J0ICYgR3VpZGUgU3RhdGVcbiAgY29uc3QgW2lzRXhwb3J0aW5nLCBzZXRJc0V4cG9ydGluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IFtleHBvcnRQcm9ncmVzcywgc2V0RXhwb3J0UHJvZ3Jlc3NdID0gdXNlU3RhdGUoXCJcIik7XG4gIGNvbnN0IFtndWlkZVRhYiwgc2V0R3VpZGVUYWJdID0gdXNlU3RhdGU8XCJsb2NhbFwiIHwgXCJnaXRodWJcIiB8IFwiaG9zdGluZ1wiPihcImxvY2FsXCIpO1xuXG4gIC8vIDIuIFNpZGUgZWZmZWN0c1xuICAvLyBBdXRvbWF0aWNhbGx5IHNlbGVjdCBzbGlkZXNob3cgb3Igc2luZ2xlIG1vZGUgYmFzZWQgb24gdGhlIG51bWJlciBvZiB1cGxvYWRlZCBpbWFnZXNcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBpZiAoaW1hZ2VzLmxlbmd0aCA+IDEgJiYgc2V0dGluZ3MubW9kZSA9PT0gXCJzaW5nbGVcIikge1xuICAgICAgc2V0U2V0dGluZ3MoKHByZXYpID0+ICh7IC4uLnByZXYsIG1vZGU6IFwic2xpZGVzaG93XCIgfSkpO1xuICAgIH0gZWxzZSBpZiAoaW1hZ2VzLmxlbmd0aCA9PT0gMSAmJiBzZXR0aW5ncy5tb2RlID09PSBcInNsaWRlc2hvd1wiKSB7XG4gICAgICBzZXRTZXR0aW5ncygocHJldikgPT4gKHsgLi4ucHJldiwgbW9kZTogXCJzaW5nbGVcIiB9KSk7XG4gICAgfVxuXG4gICAgLy8gQXV0by11cGRhdGUgZGVmYXVsdCB3aWR0aC9oZWlnaHQgYmFzZWQgb24gZmlyc3QgaW1hZ2UgdG8gbWFpbnRhaW4gcmVzb2x1dGlvblxuICAgIGlmIChpbWFnZXMubGVuZ3RoID4gMCAmJiBpbWFnZXNbc2VsZWN0ZWRJbWFnZUluZGV4XSkge1xuICAgICAgY29uc3QgYWN0aXZlSW1nID0gaW1hZ2VzW3NlbGVjdGVkSW1hZ2VJbmRleF07XG4gICAgICBzZXRTZXR0aW5ncygocHJldikgPT4ge1xuICAgICAgICAvLyBPbmx5IHVwZGF0ZSBpZiBpdCB3YXMgZGVmYXVsdCBvciByZXNldFxuICAgICAgICBpZiAocHJldi53aWR0aCA9PT0gNDAwICYmIHByZXYuaGVpZ2h0ID09PSA0MDApIHtcbiAgICAgICAgICAvLyBOb3JtYWxpemUgdG8gcmVhc29uYWJsZSBwcmV2aWV3IHNpemVzOiBtYXggNTAwcHggdG8gbWFpbnRhaW4gcGVyZm9ybWFuY2VcbiAgICAgICAgICBjb25zdCBtYXhEaW0gPSA0MDA7XG4gICAgICAgICAgbGV0IHRhcmdldFcgPSBhY3RpdmVJbWcud2lkdGg7XG4gICAgICAgICAgbGV0IHRhcmdldEggPSBhY3RpdmVJbWcuaGVpZ2h0O1xuXG4gICAgICAgICAgaWYgKHRhcmdldFcgPiBtYXhEaW0gfHwgdGFyZ2V0SCA+IG1heERpbSkge1xuICAgICAgICAgICAgY29uc3QgcmF0aW8gPSBNYXRoLm1pbihtYXhEaW0gLyB0YXJnZXRXLCBtYXhEaW0gLyB0YXJnZXRIKTtcbiAgICAgICAgICAgIHRhcmdldFcgPSBNYXRoLnJvdW5kKHRhcmdldFcgKiByYXRpbyk7XG4gICAgICAgICAgICB0YXJnZXRIID0gTWF0aC5yb3VuZCh0YXJnZXRIICogcmF0aW8pO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAuLi5wcmV2LFxuICAgICAgICAgICAgd2lkdGg6IHRhcmdldFcsXG4gICAgICAgICAgICBoZWlnaHQ6IHRhcmdldEgsXG4gICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcHJldjtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSwgW2ltYWdlcywgc2VsZWN0ZWRJbWFnZUluZGV4XSk7XG5cbiAgLy8gQ2xlYW4gdXAgYmxvYiBVUkxzIHdoZW4gY29tcG9uZW50IHVubW91bnRzXG4gIHVzZUVmZmVjdCgoKSA9PiB7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIGlmIChnZW5lcmF0ZWRHaWZVcmwpIHtcbiAgICAgICAgVVJMLnJldm9rZU9iamVjdFVSTChnZW5lcmF0ZWRHaWZVcmwpO1xuICAgICAgfVxuICAgICAgLy8gQ2xlYW4gdXAgYnVsayBpdGVtcyB0b29cbiAgICAgIGJ1bGtJdGVtc0xpc3QuZm9yRWFjaCgoaXRlbSkgPT4ge1xuICAgICAgICBpZiAoaXRlbS5ibG9iVXJsKSB7XG4gICAgICAgICAgVVJMLnJldm9rZU9iamVjdFVSTChpdGVtLmJsb2JVcmwpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9O1xuICB9LCBbXSk7XG5cbiAgLy8gQ2xlYXIgYnVsayBvdXRwdXRzIHdoZW4gaW1hZ2UgaW5kZXggb3IgaW1hZ2VzIGxpc3Qgb3Igc2luZ2xlL3NsaWRlc2hvdyBtb2RlIGNoYW5nZXNcbiAgdXNlRWZmZWN0KCgpID0+IHtcbiAgICBzZXRCdWxrSXRlbXMoe30pO1xuICB9LCBbc2VsZWN0ZWRJbWFnZUluZGV4LCBzZXR0aW5ncy5tb2RlLCBpbWFnZXNdKTtcblxuICBjb25zdCB0b2dnbGVCdWxrUHJlc2V0ID0gKHByZXNldDogQW5pbWF0aW9uUHJlc2V0KSA9PiB7XG4gICAgc2V0U2VsZWN0ZWRCdWxrUHJlc2V0cygocHJldikgPT5cbiAgICAgIHByZXYuaW5jbHVkZXMocHJlc2V0KSA/IHByZXYuZmlsdGVyKChwKSA9PiBwICE9PSBwcmVzZXQpIDogWy4uLnByZXYsIHByZXNldF1cbiAgICApO1xuICB9O1xuXG4gIGNvbnN0IHNlbGVjdEFsbEJ1bGtQcmVzZXRzID0gKCkgPT4ge1xuICAgIGNvbnN0IGFsbFByZXNldHM6IEFuaW1hdGlvblByZXNldFtdID0gW1xuICAgICAgXCJub25lXCIsXG4gICAgICBcInNwaW5cIixcbiAgICAgIFwia2VuYnVybnNcIixcbiAgICAgIFwicHVsc2VcIixcbiAgICAgIFwiZmxvYXRcIixcbiAgICAgIFwiZ2xpdGNoXCIsXG4gICAgICBcImh1ZXNoaWZ0XCIsXG4gICAgICBcImhlYXJ0YmVhdFwiLFxuICAgICAgXCJzbGlkZVwiLFxuICAgICAgXCJzaGFrZVwiLFxuICAgICAgXCJib3VuY2VcIixcbiAgICAgIFwic3dpbmdcIixcbiAgICAgIFwiem9vbXNsaWRlXCIsXG4gICAgICBcInJhaW5ib3dcIixcbiAgICAgIFwidmlicmF0ZVwiLFxuICAgICAgXCJnaG9zdFwiLFxuICAgICAgXCJid1wiLFxuICAgIF07XG4gICAgc2V0U2VsZWN0ZWRCdWxrUHJlc2V0cyhhbGxQcmVzZXRzKTtcbiAgfTtcblxuICBjb25zdCBjbGVhckFsbEJ1bGtQcmVzZXRzID0gKCkgPT4ge1xuICAgIHNldFNlbGVjdGVkQnVsa1ByZXNldHMoW10pO1xuICB9O1xuXG4gIGNvbnN0IGhhbmRsZUJ1bGtHZW5lcmF0ZSA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoaW1hZ2VzLmxlbmd0aCA9PT0gMCB8fCBzZWxlY3RlZEJ1bGtQcmVzZXRzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIHNldElzQnVsa0dlbmVyYXRpbmcodHJ1ZSk7XG5cbiAgICAvLyBDbGVhbiB1cCBwcmV2aW91cyBibG9iIFVSTHMgaWYgYW55XG4gICAgYnVsa0l0ZW1zTGlzdC5mb3JFYWNoKChpdGVtKSA9PiB7XG4gICAgICBpZiAoaXRlbS5ibG9iVXJsKSB7XG4gICAgICAgIFVSTC5yZXZva2VPYmplY3RVUkwoaXRlbS5ibG9iVXJsKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIEluaXRpYWxpemUgYnVsayBxdWV1ZSBzdGF0ZVxuICAgIGNvbnN0IGluaXRpYWxRdWV1ZTogUmVjb3JkPHN0cmluZywgdHlwZW9mIGJ1bGtJdGVtc1tzdHJpbmddPiA9IHt9O1xuICAgIHNlbGVjdGVkQnVsa1ByZXNldHMuZm9yRWFjaCgocHJlc2V0KSA9PiB7XG4gICAgICBpbml0aWFsUXVldWVbcHJlc2V0XSA9IHtcbiAgICAgICAgcHJlc2V0LFxuICAgICAgICBzdGF0dXM6IFwiaWRsZVwiLFxuICAgICAgICBwZXJjZW50OiAwLFxuICAgICAgICBibG9iVXJsOiBudWxsLFxuICAgICAgICBibG9iOiBudWxsLFxuICAgICAgICBzaXplOiBudWxsLFxuICAgICAgfTtcbiAgICB9KTtcbiAgICBzZXRCdWxrSXRlbXMoaW5pdGlhbFF1ZXVlKTtcblxuICAgIHRyeSB7XG4gICAgICAvLyBQcmVsb2FkIGFjdGl2ZSBpbWFnZShzKSBvbmNlIHRvIHNoYXJlIGFtb25nc3QgYWxsIGVuY29kZXJzXG4gICAgICBjb25zdCBpbWFnZXNUb0VuY29kZSA9IHNldHRpbmdzLm1vZGUgPT09IFwic2luZ2xlXCIgPyBbaW1hZ2VzW3NlbGVjdGVkSW1hZ2VJbmRleF1dIDogaW1hZ2VzO1xuICAgICAgY29uc3QgbG9hZGVkUHJvbWlzZSA9IGltYWdlc1RvRW5jb2RlLm1hcCgoaW1nKSA9PiBsb2FkSW1hZ2UoaW1nLnByZXZpZXdVcmwpKTtcbiAgICAgIGNvbnN0IGxvYWRlZCA9IGF3YWl0IFByb21pc2UuYWxsKGxvYWRlZFByb21pc2UpO1xuXG4gICAgICAvLyBSZW5kZXIgZWFjaCBwcmVzZXQgc2VxdWVudGlhbGx5IHRvIHByZXZlbnQgbG9ja2luZyB1cCBicm93c2VyIGNhbnZhcyB0aHJlYWRcbiAgICAgIGZvciAoY29uc3QgcHJlc2V0IG9mIHNlbGVjdGVkQnVsa1ByZXNldHMpIHtcbiAgICAgICAgc2V0QnVsa0l0ZW1zKChwcmV2KSA9PiAoe1xuICAgICAgICAgIC4uLnByZXYsXG4gICAgICAgICAgW3ByZXNldF06IHtcbiAgICAgICAgICAgIC4uLnByZXZbcHJlc2V0XSxcbiAgICAgICAgICAgIHN0YXR1czogXCJyZW5kZXJpbmdcIixcbiAgICAgICAgICAgIHBlcmNlbnQ6IDUsXG4gICAgICAgICAgfSxcbiAgICAgICAgfSkpO1xuXG4gICAgICAgIGNvbnN0IHByZXNldFNldHRpbmdzOiBHSUZTZXR0aW5ncyA9IHtcbiAgICAgICAgICAuLi5zZXR0aW5ncyxcbiAgICAgICAgICBwcmVzZXQsXG4gICAgICAgIH07XG5cbiAgICAgICAgY29uc3QgZ2lmQmxvYiA9IGF3YWl0IGdlbmVyYXRlQW5pbWF0ZWRHSUYoe1xuICAgICAgICAgIGxvYWRlZEltYWdlczogbG9hZGVkLFxuICAgICAgICAgIHNldHRpbmdzOiBwcmVzZXRTZXR0aW5ncyxcbiAgICAgICAgICBvblByb2dyZXNzOiAocGVyY2VudCkgPT4ge1xuICAgICAgICAgICAgc2V0QnVsa0l0ZW1zKChwcmV2KSA9PiB7XG4gICAgICAgICAgICAgIGlmICghcHJldltwcmVzZXRdKSByZXR1cm4gcHJldjtcbiAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAuLi5wcmV2LFxuICAgICAgICAgICAgICAgIFtwcmVzZXRdOiB7XG4gICAgICAgICAgICAgICAgICAuLi5wcmV2W3ByZXNldF0sXG4gICAgICAgICAgICAgICAgICBzdGF0dXM6IFwicmVuZGVyaW5nXCIsXG4gICAgICAgICAgICAgICAgICBwZXJjZW50OiBNYXRoLnJvdW5kKHBlcmNlbnQgKiAxMDApLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9LFxuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBibG9iVXJsID0gVVJMLmNyZWF0ZU9iamVjdFVSTChnaWZCbG9iKTtcbiAgICAgICAgc2V0QnVsa0l0ZW1zKChwcmV2KSA9PiAoe1xuICAgICAgICAgIC4uLnByZXYsXG4gICAgICAgICAgW3ByZXNldF06IHtcbiAgICAgICAgICAgIC4uLnByZXZbcHJlc2V0XSxcbiAgICAgICAgICAgIHN0YXR1czogXCJjb21wbGV0ZWRcIixcbiAgICAgICAgICAgIHBlcmNlbnQ6IDEwMCxcbiAgICAgICAgICAgIGJsb2JVcmwsXG4gICAgICAgICAgICBibG9iOiBnaWZCbG9iLFxuICAgICAgICAgICAgc2l6ZTogZ2lmQmxvYi5zaXplLFxuICAgICAgICAgIH0sXG4gICAgICAgIH0pKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIChlcnI6IGFueSkge1xuICAgICAgY29uc29sZS5lcnJvcihcIkJ1bGsgZ2VuZXJhdGlvbiBlcnJvcjpcIiwgZXJyKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0SXNCdWxrR2VuZXJhdGluZyhmYWxzZSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGhhbmRsZURvd25sb2FkQWxsWmlwID0gYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IGNvbXBsZXRlZEl0ZW1zID0gYnVsa0l0ZW1zTGlzdC5maWx0ZXIoXG4gICAgICAoaXRlbSkgPT4gaXRlbS5zdGF0dXMgPT09IFwiY29tcGxldGVkXCIgJiYgaXRlbS5ibG9iXG4gICAgKTtcbiAgICBpZiAoY29tcGxldGVkSXRlbXMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cbiAgICBjb25zdCB6aXAgPSBuZXcgSlNaaXAoKTtcbiAgICBjb25zdCBpbWFnZU5hbWUgPSBpbWFnZXNbc2VsZWN0ZWRJbWFnZUluZGV4XT8ubmFtZT8ucmVwbGFjZSgvXFwuW14vLl0rJC8sIFwiXCIpIHx8IFwiYW5pbWF0ZWRcIjtcblxuICAgIGNvbXBsZXRlZEl0ZW1zLmZvckVhY2goKGl0ZW0pID0+IHtcbiAgICAgIGlmIChpdGVtLmJsb2IpIHtcbiAgICAgICAgY29uc3QgZmlsZU5hbWUgPSBgJHtpbWFnZU5hbWV9XyR7aXRlbS5wcmVzZXR9LmdpZmA7XG4gICAgICAgIHppcC5maWxlKGZpbGVOYW1lLCBpdGVtLmJsb2IpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGNvbnRlbnQgPSBhd2FpdCB6aXAuZ2VuZXJhdGVBc3luYyh7IHR5cGU6IFwiYmxvYlwiIH0pO1xuICAgICAgY29uc3QgdXJsID0gVVJMLmNyZWF0ZU9iamVjdFVSTChjb250ZW50KTtcblxuICAgICAgY29uc3QgYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJhXCIpO1xuICAgICAgYS5ocmVmID0gdXJsO1xuICAgICAgYS5kb3dubG9hZCA9IGAke2ltYWdlTmFtZX1fYnVsa19naWZzLnppcGA7XG4gICAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGEpO1xuICAgICAgYS5jbGljaygpO1xuICAgICAgZG9jdW1lbnQuYm9keS5yZW1vdmVDaGlsZChhKTtcbiAgICAgIC8vIEdpdmUgYnJvd3NlciBzb21lIGJyZWF0aGluZyByb29tIGJlZm9yZSByZXZva2luZyBVUkxcbiAgICAgIHNldFRpbWVvdXQoKCkgPT4gVVJMLnJldm9rZU9iamVjdFVSTCh1cmwpLCAyMDAwKTtcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoXCJaaXAgY29tcHJlc3Npb24gZmFpbGVkOlwiLCBlcnIpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBoYW5kbGVEb3dubG9hZEFsbFNlcXVlbnRpYWxseSA9ICgpID0+IHtcbiAgICBjb25zdCBjb21wbGV0ZWRJdGVtcyA9IGJ1bGtJdGVtc0xpc3QuZmlsdGVyKFxuICAgICAgKGl0ZW0pID0+IGl0ZW0uc3RhdHVzID09PSBcImNvbXBsZXRlZFwiICYmIGl0ZW0uYmxvYlVybFxuICAgICk7XG4gICAgaWYgKGNvbXBsZXRlZEl0ZW1zLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgY29uc3QgaW1hZ2VOYW1lID0gaW1hZ2VzW3NlbGVjdGVkSW1hZ2VJbmRleF0/Lm5hbWU/LnJlcGxhY2UoL1xcLlteLy5dKyQvLCBcIlwiKSB8fCBcImFuaW1hdGVkXCI7XG5cbiAgICBjb21wbGV0ZWRJdGVtcy5mb3JFYWNoKChpdGVtLCBpZHgpID0+IHtcbiAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICBpZiAoaXRlbS5ibG9iVXJsKSB7XG4gICAgICAgICAgY29uc3QgYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJhXCIpO1xuICAgICAgICAgIGEuaHJlZiA9IGl0ZW0uYmxvYlVybDtcbiAgICAgICAgICBhLmRvd25sb2FkID0gYCR7aW1hZ2VOYW1lfV8ke2l0ZW0ucHJlc2V0fS5naWZgO1xuICAgICAgICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kQ2hpbGQoYSk7XG4gICAgICAgICAgYS5jbGljaygpO1xuICAgICAgICAgIGRvY3VtZW50LmJvZHkucmVtb3ZlQ2hpbGQoYSk7XG4gICAgICAgIH1cbiAgICAgIH0sIGlkeCAqIDMwMCk7IC8vIDMwMG1zIHN0YWdnZXJlZCBkb3dubG9hZCBpbnRlcnZhbHNcbiAgICB9KTtcbiAgfTtcblxuICAvLyAzLiBHSUYgR2VuZXJhdGlvbiBoYW5kbGVyXG4gIGNvbnN0IGhhbmRsZUdlbmVyYXRlR0lGID0gYXN5bmMgKCkgPT4ge1xuICAgIGlmIChpbWFnZXMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cbiAgICBzZXRQcm9ncmVzcyh7XG4gICAgICBzdGF0dXM6IFwicHJlcGFyaW5nXCIsXG4gICAgICBjdXJyZW50RnJhbWU6IDAsXG4gICAgICB0b3RhbEZyYW1lczogMCxcbiAgICAgIHBlcmNlbnQ6IDAsXG4gICAgfSk7XG4gICAgc2V0R2VuZXJhdGVkR2lmVXJsKG51bGwpO1xuICAgIHNldEdpZlNpemUobnVsbCk7XG5cbiAgICB0cnkge1xuICAgICAgLy8gUHJlbG9hZCBhY3RpdmUgaW1hZ2VzIGFzIEhUTUxJbWFnZUVsZW1lbnQgb2JqZWN0c1xuICAgICAgY29uc3QgaW1hZ2VzVG9FbmNvZGUgPSBzZXR0aW5ncy5tb2RlID09PSBcInNpbmdsZVwiID8gW2ltYWdlc1tzZWxlY3RlZEltYWdlSW5kZXhdXSA6IGltYWdlcztcblxuICAgICAgY29uc3QgbG9hZGVkUHJvbWlzZSA9IGltYWdlc1RvRW5jb2RlLm1hcCgoaW1nKSA9PiBsb2FkSW1hZ2UoaW1nLnByZXZpZXdVcmwpKTtcbiAgICAgIGNvbnN0IGxvYWRlZCA9IGF3YWl0IFByb21pc2UuYWxsKGxvYWRlZFByb21pc2UpO1xuXG4gICAgICBzZXRQcm9ncmVzcyh7XG4gICAgICAgIHN0YXR1czogXCJyZW5kZXJpbmdfZnJhbWVzXCIsXG4gICAgICAgIGN1cnJlbnRGcmFtZTogMCxcbiAgICAgICAgdG90YWxGcmFtZXM6IE1hdGgucm91bmQoc2V0dGluZ3MuZnBzICogc2V0dGluZ3MuZHVyYXRpb24pLFxuICAgICAgICBwZXJjZW50OiA1LFxuICAgICAgfSk7XG5cbiAgICAgIC8vIEludm9rZSBlbmNvZGVyXG4gICAgICBjb25zdCBnaWZCbG9iID0gYXdhaXQgZ2VuZXJhdGVBbmltYXRlZEdJRih7XG4gICAgICAgIGxvYWRlZEltYWdlczogbG9hZGVkLFxuICAgICAgICBzZXR0aW5ncyxcbiAgICAgICAgb25Qcm9ncmVzczogKHBlcmNlbnQpID0+IHtcbiAgICAgICAgICBzZXRQcm9ncmVzcyh7XG4gICAgICAgICAgICBzdGF0dXM6IFwiZW5jb2RpbmdfZ2lmXCIsXG4gICAgICAgICAgICBjdXJyZW50RnJhbWU6IE1hdGgucm91bmQocGVyY2VudCAqIHNldHRpbmdzLmZwcyAqIHNldHRpbmdzLmR1cmF0aW9uKSxcbiAgICAgICAgICAgIHRvdGFsRnJhbWVzOiBNYXRoLnJvdW5kKHNldHRpbmdzLmZwcyAqIHNldHRpbmdzLmR1cmF0aW9uKSxcbiAgICAgICAgICAgIHBlcmNlbnQ6IE1hdGgucm91bmQocGVyY2VudCAqIDEwMCksXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0sXG4gICAgICB9KTtcblxuICAgICAgY29uc3QgdXJsID0gVVJMLmNyZWF0ZU9iamVjdFVSTChnaWZCbG9iKTtcbiAgICAgIHNldEdlbmVyYXRlZEdpZlVybCh1cmwpO1xuICAgICAgc2V0R2lmU2l6ZShnaWZCbG9iLnNpemUpO1xuICAgICAgc2V0UHJvZ3Jlc3Moe1xuICAgICAgICBzdGF0dXM6IFwiY29tcGxldGVkXCIsXG4gICAgICAgIGN1cnJlbnRGcmFtZTogMTAwLFxuICAgICAgICB0b3RhbEZyYW1lczogMTAwLFxuICAgICAgICBwZXJjZW50OiAxMDAsXG4gICAgICB9KTtcbiAgICB9IGNhdGNoIChlcnI6IGFueSkge1xuICAgICAgY29uc29sZS5lcnJvcihcIkdJRiBnZW5lcmF0aW9uIGZhaWxlZDpcIiwgZXJyKTtcbiAgICAgIHNldFByb2dyZXNzKHtcbiAgICAgICAgc3RhdHVzOiBcImVycm9yXCIsXG4gICAgICAgIGN1cnJlbnRGcmFtZTogMCxcbiAgICAgICAgdG90YWxGcmFtZXM6IDAsXG4gICAgICAgIHBlcmNlbnQ6IDAsXG4gICAgICAgIGVycm9yOiBlcnIubWVzc2FnZSB8fCBcIlVua25vd24gZXJyb3Igb2NjdXJyZWQgZHVyaW5nIGVuY29kaW5nLlwiLFxuICAgICAgfSk7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGhhbmRsZURvd25sb2FkID0gKCkgPT4ge1xuICAgIGlmICghZ2VuZXJhdGVkR2lmVXJsKSByZXR1cm47XG4gICAgY29uc3QgYSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJhXCIpO1xuICAgIGEuaHJlZiA9IGdlbmVyYXRlZEdpZlVybDtcbiAgICBhLmRvd25sb2FkID0gYCR7XG4gICAgICBpbWFnZXNbc2VsZWN0ZWRJbWFnZUluZGV4XT8ubmFtZT8ucmVwbGFjZSgvXFwuW14vLl0rJC8sIFwiXCIpIHx8IFwiYW5pbWF0ZWRcIlxuICAgIH0uZ2lmYDtcbiAgICBkb2N1bWVudC5ib2R5LmFwcGVuZENoaWxkKGEpO1xuICAgIGEuY2xpY2soKTtcbiAgICBkb2N1bWVudC5ib2R5LnJlbW92ZUNoaWxkKGEpO1xuICB9O1xuXG4gIGNvbnN0IGZvcm1hdEJ5dGVzID0gKGJ5dGVzOiBudW1iZXIpID0+IHtcbiAgICBpZiAoYnl0ZXMgPT09IDApIHJldHVybiBcIjAgQnl0ZXNcIjtcbiAgICBjb25zdCBrID0gMTAyNDtcbiAgICBjb25zdCBkbSA9IDE7XG4gICAgY29uc3Qgc2l6ZXMgPSBbXCJCeXRlc1wiLCBcIktCXCIsIFwiTUJcIl07XG4gICAgY29uc3QgaSA9IE1hdGguZmxvb3IoTWF0aC5sb2coYnl0ZXMpIC8gTWF0aC5sb2coaykpO1xuICAgIHJldHVybiBwYXJzZUZsb2F0KChieXRlcyAvIE1hdGgucG93KGssIGkpKS50b0ZpeGVkKGRtKSkgKyBcIiBcIiArIHNpemVzW2ldO1xuICB9O1xuXG4gIGNvbnN0IGhhbmRsZUV4cG9ydFByb2plY3QgPSBhc3luYyAoKSA9PiB7XG4gICAgc2V0SXNFeHBvcnRpbmcodHJ1ZSk7XG4gICAgc2V0RXhwb3J0UHJvZ3Jlc3MoXCJJbml0aWFsaXppbmcgcGFja2FnaW5nLi4uXCIpO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb3dubG9hZFByb2plY3RBc1ppcCgobXNnKSA9PiB7XG4gICAgICAgIHNldEV4cG9ydFByb2dyZXNzKG1zZyk7XG4gICAgICB9KTtcbiAgICB9IGNhdGNoIChlcnI6IGFueSkge1xuICAgICAgY29uc29sZS5lcnJvcihcIkZhaWxlZCB0byBleHBvcnQgcHJvamVjdDpcIiwgZXJyKTtcbiAgICAgIHNldEV4cG9ydFByb2dyZXNzKFwiRXhwb3J0IGZhaWxlZDogXCIgKyAoZXJyLm1lc3NhZ2UgfHwgXCJVbmtub3duIGVycm9yXCIpKTtcbiAgICB9IGZpbmFsbHkge1xuICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIHNldElzRXhwb3J0aW5nKGZhbHNlKTtcbiAgICAgICAgc2V0RXhwb3J0UHJvZ3Jlc3MoXCJcIik7XG4gICAgICB9LCA0MDAwKTtcbiAgICB9XG4gIH07XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNsYXNzTmFtZT1cInNwYWNlLXktOFwiPlxuICAgICAgey8qIDEuIEhlYWRlciAmIFdlbGNvbWUgQXJlYSAqL31cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwidGV4dC1jZW50ZXIgbWF4LXctMnhsIG14LWF1dG8gc3BhY2UteS0yXCI+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiaW5saW5lLWZsZXggaXRlbXMtY2VudGVyIGdhcC0xLjUgcHgtMyBweS0xIHJvdW5kZWQtZnVsbCBiZy1lbWVyYWxkLTUwIHRleHQtZW1lcmFsZC03MDAgdGV4dC14cyBmb250LXNlbWlib2xkIGJvcmRlciBib3JkZXItZW1lcmFsZC0xMDAgc2hhZG93LXNtXCI+XG4gICAgICAgICAgPFNwYXJrbGVzIGNsYXNzTmFtZT1cInctMy41IGgtMy41XCIgLz5cbiAgICAgICAgICA8c3Bhbj5QdXJlIFdlYi1Bc3NlbWJseSBHSUYgRW5naW5lPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGgxIGNsYXNzTmFtZT1cInRleHQtM3hsIGZvbnQtYm9sZCB0ZXh0LXNsYXRlLTgwMCB0cmFja2luZy10aWdodFwiPlxuICAgICAgICAgIFBORyB0byBHSUYgQ29udmVydGVyXG4gICAgICAgIDwvaDE+XG4gICAgICAgIDxwIGNsYXNzTmFtZT1cInRleHQtc20gdGV4dC1zbGF0ZS01MDBcIj5cbiAgICAgICAgICBUdXJuIHlvdXIgc3RhdGljIFBORyBpbWFnZXMgaW50byBleWUtY2F0Y2hpbmcgYW5pbWF0ZWQgR0lGIGxvb3BzIG9yIGNvbWJpbmUgdGhlbSBpbnRvIHNlYW1sZXNzIHRyYW5zaXRpb24gc2xpZGVzaG93cy4gUnVucyBmdWxseSBpbi1icm93c2VyIGZvciB1bHRpbWF0ZSBzZWN1cml0eS5cbiAgICAgICAgPC9wPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHsvKiAyLiBVcGxvYWQgWm9uZSAoQWx3YXlzIFZpc2libGUgYXQgdGhlIFRvcCkgKi99XG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cIm1heC13LTR4bCBteC1hdXRvXCI+XG4gICAgICAgIDxVcGxvYWRab25lXG4gICAgICAgICAgaW1hZ2VzPXtpbWFnZXN9XG4gICAgICAgICAgb25JbWFnZXNDaGFuZ2U9e3NldEltYWdlc31cbiAgICAgICAgICBvblNlbGVjdEltYWdlSW5kZXg9e3NldFNlbGVjdGVkSW1hZ2VJbmRleH1cbiAgICAgICAgICBzZWxlY3RlZEltYWdlSW5kZXg9e3NlbGVjdGVkSW1hZ2VJbmRleH1cbiAgICAgICAgLz5cbiAgICAgIDwvZGl2PlxuXG4gICAgICB7LyogMy4gSW50ZXJhY3RpdmUgRWRpdG9yIFBhbmVsIChPbmx5IHZpc2libGUgb25jZSBpbWFnZXMgYXJlIGxvYWRlZCkgKi99XG4gICAgICB7aW1hZ2VzLmxlbmd0aCA+IDAgJiYgKFxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm1heC13LTV4bCBteC1hdXRvIGdyaWQgZ3JpZC1jb2xzLTEgbWQ6Z3JpZC1jb2xzLTEyIGdhcC04IGl0ZW1zLXN0YXJ0XCI+XG4gICAgICAgICAgey8qIExlZnQgSGFuZDogTGl2ZSBQcmV2aWV3ICsgQ29udmVyc2lvbiBDb250cm9scyAoNyBDb2x1bW5zKSAqL31cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm1kOmNvbC1zcGFuLTcgc3BhY2UteS02XCI+XG4gICAgICAgICAgICB7LyogTGl2ZSBQcmV2aWV3IENvbnRhaW5lciAqL31cbiAgICAgICAgICAgIDxMaXZlUHJldmlldyBpbWFnZXM9e2ltYWdlc30gc2V0dGluZ3M9e3NldHRpbmdzfSAvPlxuXG4gICAgICAgICAgICB7LyogTWFpbiBhY3Rpb24gLyBQcm9ncmVzcyBCYXIgKi99XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImJnLXdoaXRlIGJvcmRlciBib3JkZXItc2xhdGUtMTAwIHJvdW5kZWQtMnhsIHAtNSBzaGFkb3ctc20gc3BhY2UteS00XCI+XG4gICAgICAgICAgICAgIHtwcm9ncmVzcy5zdGF0dXMgPT09IFwiaWRsZVwiIHx8IHByb2dyZXNzLnN0YXR1cyA9PT0gXCJjb21wbGV0ZWRcIiB8fCBwcm9ncmVzcy5zdGF0dXMgPT09IFwiZXJyb3JcIiA/IChcbiAgICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgICBvbkNsaWNrPXtoYW5kbGVHZW5lcmF0ZUdJRn1cbiAgICAgICAgICAgICAgICAgIGRpc2FibGVkPXtpbWFnZXMubGVuZ3RoID09PSAwfVxuICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwidy1mdWxsIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIGdhcC0yIHB5LTQgcHgtNiByb3VuZGVkLXhsIGJnLXNsYXRlLTgwMCBob3ZlcjpiZy1zbGF0ZS03MDAgZGlzYWJsZWQ6b3BhY2l0eS01MCB0ZXh0LXdoaXRlIGZvbnQtc2VtaWJvbGQgc2hhZG93LW1kIGFjdGl2ZTpzY2FsZS1bMC45OF0gdHJhbnNpdGlvbi1hbGwgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgIDxGbGFtZSBjbGFzc05hbWU9XCJ3LTUgaC01IHRleHQtYW1iZXItNDAwIGFuaW1hdGUtcHVsc2VcIiAvPlxuICAgICAgICAgICAgICAgICAgPHNwYW4+R2VuZXJhdGUgTG9vcGluZyBHSUY8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICkgOiAoXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJzcGFjZS15LTJcIj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZmxleCBqdXN0aWZ5LWJldHdlZW4gaXRlbXMtY2VudGVyIHRleHQteHMgdGV4dC1zbGF0ZS02MDAgZm9udC1zZW1pYm9sZFwiPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMS41XCI+XG4gICAgICAgICAgICAgICAgICAgICAgPFJlZnJlc2hDY3cgY2xhc3NOYW1lPVwidy0zLjUgaC0zLjUgdGV4dC1lbWVyYWxkLTUwMCBhbmltYXRlLXNwaW5cIiAvPlxuICAgICAgICAgICAgICAgICAgICAgIHtwcm9ncmVzcy5zdGF0dXMgPT09IFwicHJlcGFyaW5nXCIgJiYgXCJQcmVwYXJpbmcgZ3JhcGhpY3MgYXNzZXRzLi4uXCJ9XG4gICAgICAgICAgICAgICAgICAgICAge3Byb2dyZXNzLnN0YXR1cyA9PT0gXCJyZW5kZXJpbmdfZnJhbWVzXCIgJiYgXCJEcmF3aW5nIGFuaW1hdGlvbiBmcmFtZXMuLi5cIn1cbiAgICAgICAgICAgICAgICAgICAgICB7cHJvZ3Jlc3Muc3RhdHVzID09PSBcImVuY29kaW5nX2dpZlwiICYmIGBBc3NlbWJsaW5nIGZyYW1lcyAoJHtwcm9ncmVzcy5wZXJjZW50fSUpYH1cbiAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJmb250LW1vbm9cIj57cHJvZ3Jlc3MucGVyY2VudH0lPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICB7LyogUHJvZ3Jlc3MgdHJhY2sgKi99XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInctZnVsbCBoLTMgYmctc2xhdGUtMTAwIHJvdW5kZWQtZnVsbCBvdmVyZmxvdy1oaWRkZW5cIj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImgtZnVsbCBiZy1lbWVyYWxkLTUwMCByb3VuZGVkLWZ1bGwgdHJhbnNpdGlvbi1hbGwgZHVyYXRpb24tMzAwXCJcbiAgICAgICAgICAgICAgICAgICAgICBzdHlsZT17eyB3aWR0aDogYCR7cHJvZ3Jlc3MucGVyY2VudH0lYCB9fVxuICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICl9XG5cbiAgICAgICAgICAgICAgey8qIEVycm9yIERpc3BsYXkgKi99XG4gICAgICAgICAgICAgIHtwcm9ncmVzcy5zdGF0dXMgPT09IFwiZXJyb3JcIiAmJiAoXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJwLTMuNSBiZy1yZWQtNTAgYm9yZGVyIGJvcmRlci1yZWQtMTAwIHJvdW5kZWQteGwgdGV4dC14cyB0ZXh0LXJlZC02MDAgZm9udC1tZWRpdW1cIj5cbiAgICAgICAgICAgICAgICAgIEZhaWxlZCB0byBnZW5lcmF0ZSBHSUY6IHtwcm9ncmVzcy5lcnJvcn1cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICB7LyogR2VuZXJhdGVkIEdJRiBPdXRwdXQgU2hvd2Nhc2UgKi99XG4gICAgICAgICAgICB7Z2VuZXJhdGVkR2lmVXJsICYmIChcbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJiZy1lbWVyYWxkLTUwMC81IGJvcmRlciBib3JkZXItZW1lcmFsZC01MDAvMjAgcm91bmRlZC0yeGwgcC02IHNoYWRvdy1zbSBzcGFjZS15LTZcIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlblwiPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMlwiPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInctOCBoLTggcm91bmRlZC1mdWxsIGJnLWVtZXJhbGQtNTAgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgdGV4dC1lbWVyYWxkLTYwMFwiPlxuICAgICAgICAgICAgICAgICAgICAgIDxDaGVja0NpcmNsZTIgY2xhc3NOYW1lPVwidy01IGgtNVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICAgICAgICAgIDxoMyBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtYm9sZCB0ZXh0LXNsYXRlLTgwMFwiPkdJRiBDcmVhdGVkIFN1Y2Nlc3NmdWxseSE8L2gzPlxuICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cInRleHQteHMgdGV4dC1zbGF0ZS00MDBcIj5Mb29wIGNvbXBpbGVkIGluIGJyb3dzZXIgbWVtb3J5PC9wPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJ0ZXh0LXhzIGZvbnQtbW9ubyBmb250LWJvbGQgYmctZW1lcmFsZC0xMDAgdGV4dC1lbWVyYWxkLTgwMCBweC0yLjUgcHktMSByb3VuZGVkLWZ1bGxcIj5cbiAgICAgICAgICAgICAgICAgICAge2Zvcm1hdEJ5dGVzKGdpZlNpemUgfHwgMCl9XG4gICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICB7LyogRGlzcGxheWluZyBnZW5lcmF0ZWQgR0lGICovfVxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicmVsYXRpdmUgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgcC00IGJnLXdoaXRlIGJvcmRlciBib3JkZXItc2xhdGUtMTAwIHJvdW5kZWQteGwgbWF4LXctbWQgbXgtYXV0byBzaGFkb3ctaW5uZXJcIj5cbiAgICAgICAgICAgICAgICAgIHsvKiBHcmlkIGJhY2tncm91bmQgZm9yIHRyYW5zcGFyZW5jeSAqL31cbiAgICAgICAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiYWJzb2x1dGUgaW5zZXQtNCByb3VuZGVkLWxnIG9wYWNpdHktMzBcIlxuICAgICAgICAgICAgICAgICAgICBzdHlsZT17e1xuICAgICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmRJbWFnZTpcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiY29uaWMtZ3JhZGllbnQoI2VlZSAyNSUsICNmZmYgMCA1MCUsICNlZWUgMCA3NSUsICNmZmYgMClcIixcbiAgICAgICAgICAgICAgICAgICAgICBiYWNrZ3JvdW5kU2l6ZTogXCIxNnB4IDE2cHhcIixcbiAgICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICA8aW1nXG4gICAgICAgICAgICAgICAgICAgIHNyYz17Z2VuZXJhdGVkR2lmVXJsfVxuICAgICAgICAgICAgICAgICAgICBhbHQ9XCJDb21waWxlZCBBbmltYXRlZCBHSUZcIlxuICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJyZWxhdGl2ZSBtYXgtdy1mdWxsIG1heC1oLVszMHZoXSBvYmplY3QtY29udGFpbiByb3VuZGVkXCJcbiAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICB7LyogQWN0aW9uIGRvd25sb2FkICovfVxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZmxleCBmbGV4LWNvbCBzbTpmbGV4LXJvdyBnYXAtM1wiPlxuICAgICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgICBvbkNsaWNrPXtoYW5kbGVEb3dubG9hZH1cbiAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmxleC0xIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIGdhcC0yIHB5LTMgcHgtNSByb3VuZGVkLXhsIGJnLWVtZXJhbGQtNjAwIGhvdmVyOmJnLWVtZXJhbGQtNTAwIHRleHQtd2hpdGUgZm9udC1ib2xkIHNoYWRvdyB0cmFuc2l0aW9uLWNvbG9ycyBjdXJzb3ItcG9pbnRlclwiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIDxEb3dubG9hZCBjbGFzc05hbWU9XCJ3LTQuNSBoLTQuNVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuPkRvd25sb2FkIEdJRiBGaWxlPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG5cbiAgICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgIHNldEdlbmVyYXRlZEdpZlVybChudWxsKTtcbiAgICAgICAgICAgICAgICAgICAgICBzZXRHaWZTaXplKG51bGwpO1xuICAgICAgICAgICAgICAgICAgICAgIHNldFByb2dyZXNzKHsgc3RhdHVzOiBcImlkbGVcIiwgY3VycmVudEZyYW1lOiAwLCB0b3RhbEZyYW1lczogMCwgcGVyY2VudDogMCB9KTtcbiAgICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwicHgtNCBweS0zIGJnLXdoaXRlIGhvdmVyOmJnLXNsYXRlLTUwIGJvcmRlciBib3JkZXItc2xhdGUtMjAwIHRleHQtc2xhdGUtNjAwIHJvdW5kZWQteGwgdGV4dC14cyBmb250LW1lZGl1bSB0cmFuc2l0aW9uLWNvbG9yc1wiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIENsZWFyIE91dHB1dFxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICB7LyogUXVpY2sgUXVhbGl0eSBJbmZvIGJveCAqL31cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggZ2FwLTIuNSBwLTMuNSBiZy13aGl0ZSBib3JkZXIgYm9yZGVyLWVtZXJhbGQtNTAgcm91bmRlZC14bCB0ZXh0LXhzIHRleHQtc2xhdGUtNTAwXCI+XG4gICAgICAgICAgICAgICAgICA8SW5mbyBjbGFzc05hbWU9XCJ3LTQgaC00IHRleHQtZW1lcmFsZC01MDAgc2hyaW5rLTAgbXQtMC41XCIgLz5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0xXCI+XG4gICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cImZvbnQtc2VtaWJvbGQgdGV4dC1zbGF0ZS03MDBcIj5PcHRpbWl6YXRpb24gVGlwOjwvcD5cbiAgICAgICAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwibGVhZGluZy1yZWxheGVkXCI+XG4gICAgICAgICAgICAgICAgICAgICAgSWYgeW91ciBHSUYgZmlsZSBzaXplIGlzIHRvbyBsYXJnZSBmb3IgbWVzc2FnaW5nIHBsYXRmb3JtcyAobGlrZSBEaXNjb3JkIG9yIFNsYWNrKSwgdHJ5IGxvd2VyaW5nIHRoZXtcIiBcIn1cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJmb250LWJvbGQgdGV4dC1zbGF0ZS03MDBcIj5QYWxldHRlIFNpemU8L3NwYW4+IChlLmcuIDY0IGNvbG9ycykgb3IgZHJvcHBpbmcgdGhle1wiIFwifVxuICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImZvbnQtYm9sZCB0ZXh0LXNsYXRlLTcwMFwiPkZQUyByYXRlPC9zcGFuPiAoZS5nLiAxMCBmcHMpIGluc2lkZSB0aGUgY29uZmlndXJhdGlvbiBwYW5lbC5cbiAgICAgICAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgKX1cblxuICAgICAgICAgICAgey8qIOKaoSBCdWxrIENyZWF0aW9uICYgRG93bmxvYWQgU3R1ZGlvIChPbmx5IGluIFNpbmdsZSBJbWFnZSBNb2RlKSAqL31cbiAgICAgICAgICAgIHtzZXR0aW5ncy5tb2RlID09PSBcInNpbmdsZVwiICYmIChcbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJiZy13aGl0ZSBib3JkZXIgYm9yZGVyLXNsYXRlLTEwMCByb3VuZGVkLTJ4bCBwLTYgc2hhZG93LXNtIHNwYWNlLXktNiBtdC02XCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gYm9yZGVyLWIgYm9yZGVyLXNsYXRlLTEwMCBwYi00XCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0yXCI+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwidy05IGgtOSByb3VuZGVkLXhsIGJnLWVtZXJhbGQtNTAgdGV4dC1lbWVyYWxkLTYwMCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBmb250LWJvbGRcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8TGF5ZXJzIGNsYXNzTmFtZT1cInctNSBoLTUgdGV4dC1lbWVyYWxkLTUwMCBhbmltYXRlLXB1bHNlXCIgLz5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgICAgICAgICAgPGgzIGNsYXNzTmFtZT1cInRleHQtc20gZm9udC1ib2xkIHRleHQtc2xhdGUtODAwXCI+4pqhIEJ1bGsgQ3JlYXRpb24gU3R1ZGlvPC9oMz5cbiAgICAgICAgICAgICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJ0ZXh0LXhzIHRleHQtc2xhdGUtNDAwXCI+QmF0Y2ggcmVuZGVyIG11bHRpcGxlIGFuaW1hdGlvbiBzdHlsZXMgaW4gb25lIGdvPC9wPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0yXCI+XG4gICAgICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgICAgICBvbkNsaWNrPXtzZWxlY3RBbGxCdWxrUHJlc2V0c31cbiAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJ0ZXh0LVsxMXB4XSBmb250LXNlbWlib2xkIHRleHQtZW1lcmFsZC02MDAgaG92ZXI6dGV4dC1lbWVyYWxkLTcwMCBob3ZlcjpiZy1lbWVyYWxkLTUwIHB4LTIgcHktMSByb3VuZGVkIHRyYW5zaXRpb24tY29sb3JzIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgIFNlbGVjdCBBbGxcbiAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInRleHQtc2xhdGUtMzAwIHRleHQteHNcIj58PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgICAgICAgb25DbGljaz17Y2xlYXJBbGxCdWxrUHJlc2V0c31cbiAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJ0ZXh0LVsxMXB4XSBmb250LXNlbWlib2xkIHRleHQtc2xhdGUtNTAwIGhvdmVyOnRleHQtc2xhdGUtNjAwIGhvdmVyOmJnLXNsYXRlLTUwIHB4LTIgcHktMSByb3VuZGVkIHRyYW5zaXRpb24tY29sb3JzIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgIERlc2VsZWN0IEFsbFxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgey8qIFByZXNldCBDaGVja2JveCBHcmlkICovfVxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZ3JpZCBncmlkLWNvbHMtMSBzbTpncmlkLWNvbHMtMiBnYXAtMi41IG1heC1oLVsyMjBweF0gb3ZlcmZsb3cteS1hdXRvIHByLTFcIj5cbiAgICAgICAgICAgICAgICAgIHtPYmplY3QuZW50cmllcyhQUkVTRVRfTkFNRVMpLm1hcCgoW2tleSwgbGFiZWxdKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBzZWxlY3RlZEJ1bGtQcmVzZXRzLmluY2x1ZGVzKGtleSBhcyBBbmltYXRpb25QcmVzZXQpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBpc0FjdGl2ZVByZXZpZXcgPSBzZXR0aW5ncy5wcmVzZXQgPT09IGtleTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICAgICAgICBrZXk9e2tleX1cbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBwLTIuNSByb3VuZGVkLXhsIGJvcmRlciB0cmFuc2l0aW9uLWFsbCAke1xuICAgICAgICAgICAgICAgICAgICAgICAgICBpc0FjdGl2ZVByZXZpZXdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IFwiYm9yZGVyLWVtZXJhbGQtNTAwLzMwIGJnLWVtZXJhbGQtNTAvMTBcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogXCJib3JkZXItc2xhdGUtNTAgaG92ZXI6Ym9yZGVyLXNsYXRlLTIwMFwiXG4gICAgICAgICAgICAgICAgICAgICAgICB9YH1cbiAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPVwiZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTIuNSBjdXJzb3ItcG9pbnRlciBmbGV4LTEgbWluLXctMFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNoZWNrZWQ9e2lzU2VsZWN0ZWR9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DaGFuZ2U9eygpID0+IHRvZ2dsZUJ1bGtQcmVzZXQoa2V5IGFzIEFuaW1hdGlvblByZXNldCl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwicm91bmRlZCBib3JkZXItc2xhdGUtMzAwIHRleHQtZW1lcmFsZC02MDAgZm9jdXM6cmluZy1lbWVyYWxkLTUwMCB3LTQgaC00IGN1cnNvci1wb2ludGVyIHNocmluay0wXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPXtgdGV4dC14cyBmb250LW1lZGl1bSB0cnVuY2F0ZSAke2lzU2VsZWN0ZWQgPyBcInRleHQtc2xhdGUtODAwIGZvbnQtc2VtaWJvbGRcIiA6IFwidGV4dC1zbGF0ZS01MDBcIn1gfT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7bGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvbGFiZWw+XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNldFNldHRpbmdzKChwcmV2KSA9PiAoe1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4ucHJldixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByZXNldDoga2V5IGFzIEFuaW1hdGlvblByZXNldCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHRpdGxlPVwiUHJldmlldyBpbiBtYWluIHZpZXdlclwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YHRleHQtWzEwcHhdIGZvbnQtYm9sZCBweC0yIHB5LTEgcm91bmRlZC1sZyBmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMSBzaHJpbmstMCBjdXJzb3ItcG9pbnRlciAke1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzQWN0aXZlUHJldmlld1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBcImJnLWVtZXJhbGQtNTAwIHRleHQtd2hpdGUgc2hhZG93LXNtXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogXCJ0ZXh0LXNsYXRlLTQwMCBob3Zlcjp0ZXh0LXNsYXRlLTYwMCBob3ZlcjpiZy1zbGF0ZS01MFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgIH1gfVxuICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8UGxheSBjbGFzc05hbWU9XCJ3LTIuNSBoLTIuNVwiIC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuPntpc0FjdGl2ZVByZXZpZXcgPyBcIlByZXZpZXdpbmdcIiA6IFwiUHJldmlld1wifTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgfSl9XG4gICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICB7LyogQnVsayBTdGF0dXMgJiBHZW5lcmF0aW9uIEFjdGlvbiAqL31cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImJnLXNsYXRlLTUwIHJvdW5kZWQteGwgcC00IHNwYWNlLXktNFwiPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW4gdGV4dC14cyB0ZXh0LXNsYXRlLTUwMFwiPlxuICAgICAgICAgICAgICAgICAgICA8c3Bhbj5BbmltYXRpb25zIHNlbGVjdGVkIGZvciBiYXRjaDo8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImZvbnQtYm9sZCB0ZXh0LXNsYXRlLTcwMCBiZy1zbGF0ZS0yMDAvNjAgcHgtMiBweS0wLjUgcm91bmRlZFwiPlxuICAgICAgICAgICAgICAgICAgICAgIHtzZWxlY3RlZEJ1bGtQcmVzZXRzLmxlbmd0aH0gb2Yge09iamVjdC5rZXlzKFBSRVNFVF9OQU1FUykubGVuZ3RofSBzZWxlY3RlZFxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgeyFpc0J1bGtHZW5lcmF0aW5nICYmIE9iamVjdC5rZXlzKGJ1bGtJdGVtcykubGVuZ3RoID09PSAwICYmIChcbiAgICAgICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9e2hhbmRsZUJ1bGtHZW5lcmF0ZX1cbiAgICAgICAgICAgICAgICAgICAgICBkaXNhYmxlZD17c2VsZWN0ZWRCdWxrUHJlc2V0cy5sZW5ndGggPT09IDB9XG4gICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwidy1mdWxsIHB5LTMgcHgtNCByb3VuZGVkLXhsIGZvbnQtYm9sZCB0ZXh0LXhzIGJnLWVtZXJhbGQtNjAwIGhvdmVyOmJnLWVtZXJhbGQtNTAwIGRpc2FibGVkOm9wYWNpdHktNTAgdGV4dC13aGl0ZSBzaGFkb3ctc20gdHJhbnNpdGlvbi1hbGwgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgZ2FwLTIgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgPExheWVycyBjbGFzc05hbWU9XCJ3LTQgaC00XCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICA8c3Bhbj5HZW5lcmF0ZSB7c2VsZWN0ZWRCdWxrUHJlc2V0cy5sZW5ndGh9IEFuaW1hdGVkIEdJRnMgaW4gQnVsazwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICApfVxuXG4gICAgICAgICAgICAgICAgICB7LyogQnVsayBQcm9jZXNzaW5nIFF1ZXVlIERpc3BsYXkgKi99XG4gICAgICAgICAgICAgICAgICB7KGlzQnVsa0dlbmVyYXRpbmcgfHwgT2JqZWN0LmtleXMoYnVsa0l0ZW1zKS5sZW5ndGggPiAwKSAmJiAoXG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0zXCI+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGp1c3RpZnktYmV0d2VlbiBpdGVtcy1jZW50ZXIgcGItMiBib3JkZXItYiBib3JkZXItc2xhdGUtMjAwLzUwXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJ0ZXh0LXhzIGZvbnQtYm9sZCB0ZXh0LXNsYXRlLTcwMCBmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMS41XCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIHtpc0J1bGtHZW5lcmF0aW5nID8gKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDw+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8UmVmcmVzaENjdyBjbGFzc05hbWU9XCJ3LTMuNSBoLTMuNSB0ZXh0LWVtZXJhbGQtNTAwIGFuaW1hdGUtc3BpblwiIC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3Bhbj5CdWxrIFByb2Nlc3NpbmcgTG9vcCBRdWV1ZS4uLjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8Lz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgKSA6IChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPENoZWNrQ2lyY2xlMiBjbGFzc05hbWU9XCJ3LTMuNSBoLTMuNSB0ZXh0LWVtZXJhbGQtNjAwXCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuPkJhdGNoIFByb2Nlc3NpbmcgQ29tcGxldGUhPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuXG4gICAgICAgICAgICAgICAgICAgICAgICB7IWlzQnVsa0dlbmVyYXRpbmcgJiYgKFxuICAgICAgICAgICAgICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gc2V0QnVsa0l0ZW1zKHt9KX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJ0ZXh0LXJlZC01MDAgaG92ZXI6dGV4dC1yZWQtNjAwIHRleHQtWzExcHhdIGZvbnQtYm9sZCBmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMSBjdXJzb3ItcG9pbnRlclwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8VHJhc2gyIGNsYXNzTmFtZT1cInctMyBoLTNcIiAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuPkNsZWFyIFF1ZXVlPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICl9XG4gICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInNwYWNlLXktMiBtYXgtaC1bMjAwcHhdIG92ZXJmbG93LXktYXV0byBwci0xXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICB7YnVsa0l0ZW1zTGlzdC5tYXAoKGl0ZW0pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgbGFiZWwgPSBQUkVTRVRfTkFNRVNbaXRlbS5wcmVzZXRdO1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PXtpdGVtLnByZXNldH0gY2xhc3NOYW1lPVwiYmctd2hpdGUgcC0yLjUgcm91bmRlZC1sZyBib3JkZXIgYm9yZGVyLXNsYXRlLTEwMCB0ZXh0LXhzIHNwYWNlLXktMVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGp1c3RpZnktYmV0d2VlbiBpdGVtcy1jZW50ZXIgZm9udC1tZWRpdW1cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwidGV4dC1zbGF0ZS03MDAgZm9udC1zZW1pYm9sZFwiPntsYWJlbH08L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImZvbnQtbW9ubyB0ZXh0LVsxMXB4XVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtpdGVtLnN0YXR1cyA9PT0gXCJpZGxlXCIgJiYgPHNwYW4gY2xhc3NOYW1lPVwidGV4dC1zbGF0ZS00MDBcIj5RdWV1ZWQ8L3NwYW4+fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtpdGVtLnN0YXR1cyA9PT0gXCJyZW5kZXJpbmdcIiAmJiA8c3BhbiBjbGFzc05hbWU9XCJ0ZXh0LWVtZXJhbGQtNjAwIGZvbnQtYm9sZFwiPlJlbmRlcmluZyB7aXRlbS5wZXJjZW50fSU8L3NwYW4+fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtpdGVtLnN0YXR1cyA9PT0gXCJjb21wbGV0ZWRcIiAmJiA8c3BhbiBjbGFzc05hbWU9XCJ0ZXh0LWVtZXJhbGQtNzAwIGJnLWVtZXJhbGQtNTAgcHgtMS41IHB5LTAuNSByb3VuZGVkIHRleHQtWzEwcHhdXCI+UmVhZHkgKHtmb3JtYXRCeXRlcyhpdGVtLnNpemUgfHwgMCl9KTwvc3Bhbj59XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge2l0ZW0uc3RhdHVzID09PSBcImVycm9yXCIgJiYgPHNwYW4gY2xhc3NOYW1lPVwidGV4dC1yZWQtNjAwIGZvbnQtYm9sZFwiPkZhaWxlZDwvc3Bhbj59XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge2l0ZW0uc3RhdHVzID09PSBcInJlbmRlcmluZ1wiICYmIChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3LWZ1bGwgaC0xLjUgYmctc2xhdGUtMTAwIHJvdW5kZWQtZnVsbCBvdmVyZmxvdy1oaWRkZW5cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJoLWZ1bGwgYmctZW1lcmFsZC01MDAgcm91bmRlZC1mdWxsIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHlsZT17eyB3aWR0aDogYCR7aXRlbS5wZXJjZW50fSVgIH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSl9XG4gICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgKX1cblxuICAgICAgICAgICAgICAgICAgey8qIEJ1bGsgRG93bmxvYWRzIFN0cmlwICovfVxuICAgICAgICAgICAgICAgICAgeyFpc0J1bGtHZW5lcmF0aW5nICYmIGJ1bGtJdGVtc0xpc3Quc29tZSgoaXRlbSkgPT4gaXRlbS5zdGF0dXMgPT09IFwiY29tcGxldGVkXCIpICYmIChcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJwdC0zIGJvcmRlci10IGJvcmRlci1zbGF0ZS0yMDAvNTAgc3BhY2UteS0yXCI+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ0ZXh0LXhzIHRleHQtc2xhdGUtNTAwIGZvbnQtbWVkaXVtXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICBUb3RhbCBBbmltYXRpb25zIEJ1aWx0OiA8c3BhbiBjbGFzc05hbWU9XCJmb250LWJvbGQgdGV4dC1lbWVyYWxkLTYwMFwiPntidWxrSXRlbXNMaXN0LmZpbHRlcigoaSkgPT4gaS5zdGF0dXMgPT09IFwiY29tcGxldGVkXCIpLmxlbmd0aH0gR0lGczwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZmxleCBmbGV4LWNvbCBzbTpmbGV4LXJvdyBnYXAtMlwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvblxuICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNsaWNrPXtoYW5kbGVEb3dubG9hZEFsbFppcH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwiZmxleC0xIHB5LTMgcHgtNCByb3VuZGVkLXhsIGJnLWVtZXJhbGQtNjAwIGhvdmVyOmJnLWVtZXJhbGQtNTAwIHRleHQtd2hpdGUgZm9udC1ib2xkIHRleHQteHMgc2hhZG93LW1kIHRyYW5zaXRpb24tYWxsIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIGdhcC0yIGN1cnNvci1wb2ludGVyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPEFyY2hpdmUgY2xhc3NOYW1lPVwidy00IGgtNCB0ZXh0LWVtZXJhbGQtMTAwXCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4+RG93bmxvYWQgQWxsIGFzIFpJUCBBcmNoaXZlICguemlwKTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuXG4gICAgICAgICAgICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgICAgICAgICAgIG9uQ2xpY2s9e2hhbmRsZURvd25sb2FkQWxsU2VxdWVudGlhbGx5fVxuICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJweS0zIHB4LTQgcm91bmRlZC14bCBiZy1zbGF0ZS04MDAgaG92ZXI6Ymctc2xhdGUtNzAwIHRleHQtd2hpdGUgZm9udC1zZW1pYm9sZCB0ZXh0LXhzIHRyYW5zaXRpb24tYWxsIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIGdhcC0xLjUgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICB0aXRsZT1cIlRyaWdnZXJzIGNvbnNlY3V0aXZlIGluZGl2aWR1YWwgZG93bmxvYWRzXCJcbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgPEZvbGRlckRvd24gY2xhc3NOYW1lPVwidy00IGgtNCB0ZXh0LXNsYXRlLTMwMFwiIC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuPkRvd25sb2FkIFNlcGFyYXRlbHk8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICApfVxuICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgey8qIEZpbmlzaGVkIEJ1bGsgT3V0cHV0IEdyaWQgLyBDYXJvdXNlbCAqL31cbiAgICAgICAgICAgICAgICB7IWlzQnVsa0dlbmVyYXRpbmcgJiYgYnVsa0l0ZW1zTGlzdC5zb21lKChpdGVtKSA9PiBpdGVtLnN0YXR1cyA9PT0gXCJjb21wbGV0ZWRcIikgJiYgKFxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJzcGFjZS15LTMgcHQtMlwiPlxuICAgICAgICAgICAgICAgICAgICA8aDQgY2xhc3NOYW1lPVwidGV4dC14cyBmb250LWJvbGQgdGV4dC1zbGF0ZS03MDBcIj5QcmV2aWV3ICYgU2F2ZSBJbmRpdmlkdWFsIE91dHB1dHM6PC9oND5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0yIHNtOmdyaWQtY29scy0zIGdhcC0zXCI+XG4gICAgICAgICAgICAgICAgICAgICAge2J1bGtJdGVtc0xpc3RcbiAgICAgICAgICAgICAgICAgICAgICAgIC5maWx0ZXIoKGl0ZW0pID0+IGl0ZW0uc3RhdHVzID09PSBcImNvbXBsZXRlZFwiICYmIGl0ZW0uYmxvYlVybClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5tYXAoKGl0ZW0pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgbGFiZWwgPSBQUkVTRVRfTkFNRVNbaXRlbS5wcmVzZXRdO1xuICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYga2V5PXtpdGVtLnByZXNldH0gY2xhc3NOYW1lPVwiYmctc2xhdGUtNTAgYm9yZGVyIGJvcmRlci1zbGF0ZS0xMDAgcC0yLjUgcm91bmRlZC14bCBmbGV4IGZsZXgtY29sIGl0ZW1zLWNlbnRlciB0ZXh0LWNlbnRlciBzcGFjZS15LTIgcmVsYXRpdmVcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHsvKiBUaHVtYm5haWwgd2l0aCB0cmFuc3BhcmVuY3kgZ3JpZCAqL31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicmVsYXRpdmUgdy1mdWxsIGgtMjQgYmctd2hpdGUgYm9yZGVyIGJvcmRlci1zbGF0ZS0xMDAgcm91bmRlZC1sZyBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBvdmVyZmxvdy1oaWRkZW5cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImFic29sdXRlIGluc2V0LTAgb3BhY2l0eS0yMFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3R5bGU9e3tcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJhY2tncm91bmRJbWFnZTpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJjb25pYy1ncmFkaWVudCgjZWVlIDI1JSwgI2ZmZiAwIDUwJSwgI2VlZSAwIDc1JSwgI2ZmZiAwKVwiLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYmFja2dyb3VuZFNpemU6IFwiMTJweCAxMnB4XCIsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGltZ1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNyYz17aXRlbS5ibG9iVXJsIX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbHQ9e2xhYmVsfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cInJlbGF0aXZlIG1heC13LWZ1bGwgbWF4LWgtZnVsbCBvYmplY3QtY29udGFpbiBwLTFcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwidy1mdWxsXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwidGV4dC1bMTBweF0gZm9udC1ib2xkIHRleHQtc2xhdGUtODAwIHRydW5jYXRlXCIgdGl0bGU9e2xhYmVsfT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7bGFiZWx9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInRleHQtWzlweF0gdGV4dC1zbGF0ZS00MDAgZm9udC1tb25vXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge2Zvcm1hdEJ5dGVzKGl0ZW0uc2l6ZSB8fCAwKX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGdhcC0xLjUgdy1mdWxsXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXRTZXR0aW5ncygocHJldikgPT4gKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4ucHJldixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJlc2V0OiBpdGVtLnByZXNldCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRpdGxlPVwiTG9hZCBpbnRvIG1haW4gcGxheWVyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJmbGV4LTEgcHktMS41IHB4LTIgYmctd2hpdGUgaG92ZXI6Ymctc2xhdGUtMTAwIGJvcmRlciBib3JkZXItc2xhdGUtMjAwIHRleHQtc2xhdGUtNzAwIGZvbnQtYm9sZCB0ZXh0LVs5cHhdIHJvdW5kZWQtbGcgdHJhbnNpdGlvbi1jb2xvcnMgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgZ2FwLTEgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPFBsYXkgY2xhc3NOYW1lPVwidy0yLjUgaC0yLjUgdGV4dC1zbGF0ZS01MDBcIiAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuPlZpZXc8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxhXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaHJlZj17aXRlbS5ibG9iVXJsIX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkb3dubG9hZD17YCR7aW1hZ2VzW3NlbGVjdGVkSW1hZ2VJbmRleF0/Lm5hbWU/LnJlcGxhY2UoL1xcLlteLy5dKyQvLCBcIlwiKSB8fCBcImFuaW1hdGVkXCJ9XyR7aXRlbS5wcmVzZXR9LmdpZmB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwicHktMS41IHB4LTIgYmctZW1lcmFsZC01MCBob3ZlcjpiZy1lbWVyYWxkLTEwMCB0ZXh0LWVtZXJhbGQtNzAwIGJvcmRlciBib3JkZXItZW1lcmFsZC0xMDAgZm9udC1ib2xkIHRleHQtWzlweF0gcm91bmRlZC1sZyB0cmFuc2l0aW9uLWNvbG9ycyBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBnYXAtMSBjdXJzb3ItcG9pbnRlclwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8RG93bmxvYWQgY2xhc3NOYW1lPVwidy0yLjUgaC0yLjVcIiAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuPlNhdmU8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvYT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSl9XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgey8qIFJpZ2h0IEhhbmQ6IFNldHRpbmdzICYgQ29udHJvbHMgKDUgQ29sdW1ucykgKi99XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJtZDpjb2wtc3Bhbi01XCI+XG4gICAgICAgICAgICA8U2V0dGluZ3NQYW5lbFxuICAgICAgICAgICAgICBzZXR0aW5ncz17c2V0dGluZ3N9XG4gICAgICAgICAgICAgIG9uU2V0dGluZ3NDaGFuZ2U9e3NldFNldHRpbmdzfVxuICAgICAgICAgICAgICBoYXNNdWx0aXBsZUltYWdlcz17aW1hZ2VzLmxlbmd0aCA+IDF9XG4gICAgICAgICAgICAvPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICl9XG5cbiAgICAgIHsvKiA0LiBFbXB0eSBTdGF0ZSBJbnN0cnVjdGlvbnMgJiBGZWF0dXJlIEhpZ2hsaWdodHMgKE9ubHkgd2hlbiBubyBpbWFnZXMgYXJlIHVwbG9hZGVkKSAqL31cbiAgICAgIHtpbWFnZXMubGVuZ3RoID09PSAwICYmIChcbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJtYXgtdy00eGwgbXgtYXV0byBncmlkIGdyaWQtY29scy0xIG1kOmdyaWQtY29scy0zIGdhcC02IHB0LTYgYm9yZGVyLXQgYm9yZGVyLXNsYXRlLTEwMFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiYmctc2xhdGUtNTAvNTAgcC01IHJvdW5kZWQteGwgYm9yZGVyIGJvcmRlci1zbGF0ZS0xMDAgc3BhY2UteS0yXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInctOCBoLTggcm91bmRlZC1mdWxsIGJnLWVtZXJhbGQtNTAgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgdGV4dC1lbWVyYWxkLTYwMCBtYi0yIGZvbnQtYm9sZCB0ZXh0LXhzXCI+XG4gICAgICAgICAgICAgIDAxXG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxoMyBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtc2VtaWJvbGQgdGV4dC1zbGF0ZS04MDBcIj5EeW5hbWljIExvb3BzPC9oMz5cbiAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cInRleHQteHMgdGV4dC1zbGF0ZS01MDAgbGVhZGluZy1yZWxheGVkXCI+XG4gICAgICAgICAgICAgIEFwcGx5IHJpY2ggYW5pbWF0aW9uIHBhdGhzIGxpa2UgS2VuIEJ1cm5zIHpvb21zLCBSR0IgU3BsaXQgZ2xpdGNoZXMsIDM2MMKwIHNwaW4gcm90YXRpb25zLCBvciBob3ZlciBib3VuY2VzIHRvIGEgc2luZ2xlIHN0YXRpYyBQTkcgaW1hZ2UuXG4gICAgICAgICAgICA8L3A+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImJnLXNsYXRlLTUwLzUwIHAtNSByb3VuZGVkLXhsIGJvcmRlciBib3JkZXItc2xhdGUtMTAwIHNwYWNlLXktMlwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3LTggaC04IHJvdW5kZWQtZnVsbCBiZy1lbWVyYWxkLTUwIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHRleHQtZW1lcmFsZC02MDAgbWItMiBmb250LWJvbGQgdGV4dC14c1wiPlxuICAgICAgICAgICAgICAwMlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8aDMgY2xhc3NOYW1lPVwidGV4dC1zbSBmb250LXNlbWlib2xkIHRleHQtc2xhdGUtODAwXCI+SW50ZXJhY3RpdmUgU2xpZGVzaG93czwvaDM+XG4gICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJ0ZXh0LXhzIHRleHQtc2xhdGUtNTAwIGxlYWRpbmctcmVsYXhlZFwiPlxuICAgICAgICAgICAgICBVcGxvYWQgbXVsdGlwbGUgUE5HIGltYWdlcyB0byBhc3NlbWJsZSBmcmFtZS1ieS1mcmFtZSBsb29wcyBvciBjdXN0b20gc2xpZGUgcHJlc2VudGF0aW9uIEdJRnMgd2l0aCBjcm9zc2ZhZGVzIG9yIHNsaWRlIHB1c2ggdHJhbnNpdGlvbnMuXG4gICAgICAgICAgICA8L3A+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImJnLXNsYXRlLTUwLzUwIHAtNSByb3VuZGVkLXhsIGJvcmRlciBib3JkZXItc2xhdGUtMTAwIHNwYWNlLXktMlwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3LTggaC04IHJvdW5kZWQtZnVsbCBiZy1lbWVyYWxkLTUwIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHRleHQtZW1lcmFsZC02MDAgbWItMiBmb250LWJvbGQgdGV4dC14c1wiPlxuICAgICAgICAgICAgICAwM1xuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8aDMgY2xhc3NOYW1lPVwidGV4dC1zbSBmb250LXNlbWlib2xkIHRleHQtc2xhdGUtODAwXCI+TWVtZSBDYXBhYmxlPC9oMz5cbiAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cInRleHQteHMgdGV4dC1zbGF0ZS01MDAgbGVhZGluZy1yZWxheGVkXCI+XG4gICAgICAgICAgICAgIEluc3RhbnRseSBvdmVybGF5IGJvbGQgY2FwdGlvbiB0ZXh0IG9uIHRvcCBvciBib3R0b20gb2YgeW91ciBHSUYuIEN1c3RvbWl6ZSBjb2xvcnMsIG91dGxpbmVzLCBhbmQgZm9udC1zaXppbmcgZHluYW1pY2FsbHkuXG4gICAgICAgICAgICA8L3A+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgKX1cblxuICAgICAgey8qIDUuIPCfmoAgU3RhbmRhbG9uZSBFeHBvcnQgJiBEZXBsb3ltZW50IEh1YiAqL31cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwibWF4LXctNHhsIG14LWF1dG8gYmctd2hpdGUgYm9yZGVyIGJvcmRlci1zbGF0ZS0xMDAgcm91bmRlZC0yeGwgcC02IG1kOnAtOCBzaGFkb3ctc20gc3BhY2UteS02IG10LTEyXCI+XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZmxleCBmbGV4LWNvbCBtZDpmbGV4LXJvdyBtZDppdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIGdhcC00IGJvcmRlci1iIGJvcmRlci1zbGF0ZS0xMDAgcGItNVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0xXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0yXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInctMi41IGgtMi41IHJvdW5kZWQtZnVsbCBiZy1lbWVyYWxkLTUwMCBhbmltYXRlLXBpbmcgc2hyaW5rLTBcIiAvPlxuICAgICAgICAgICAgICA8aDIgY2xhc3NOYW1lPVwidGV4dC1iYXNlIGZvbnQtYm9sZCB0ZXh0LXNsYXRlLTgwMCBmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMS41XCI+XG4gICAgICAgICAgICAgICAgPEFwcFdpbmRvdyBjbGFzc05hbWU9XCJ3LTUgaC01IHRleHQtZW1lcmFsZC01MDBcIiAvPlxuICAgICAgICAgICAgICAgIDxzcGFuPlB1Ymxpc2gsIEhvc3QgJiBFeHBvcnQgU3R1ZGlvPC9zcGFuPlxuICAgICAgICAgICAgICA8L2gyPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzc05hbWU9XCJ0ZXh0LXhzIHRleHQtc2xhdGUtNDAwXCI+XG4gICAgICAgICAgICAgIERvd25sb2FkIHRoZSBlbnRpcmUgZnVsbHkgZnVuY3Rpb25hbCwgaGlnaC1wZXJmb3JtYW5jZSB3ZWIgYXBwIHRvIHJ1biBsb2NhbGx5IG9yIHB1Ymxpc2ggdG8gcHVibGljIGhvc3RpbmdcbiAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic2hyaW5rLTBcIj5cbiAgICAgICAgICAgIHtpc0V4cG9ydGluZyA/IChcbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMiBiZy1lbWVyYWxkLTUwIGJvcmRlciBib3JkZXItZW1lcmFsZC0xMDAgdGV4dC1lbWVyYWxkLTcwMCBweC00IHB5LTIuNSByb3VuZGVkLXhsIHRleHQteHMgZm9udC1zZW1pYm9sZFwiPlxuICAgICAgICAgICAgICAgIDxSZWZyZXNoQ2N3IGNsYXNzTmFtZT1cInctMy41IGgtMy41IGFuaW1hdGUtc3BpblwiIC8+XG4gICAgICAgICAgICAgICAgPHNwYW4+e2V4cG9ydFByb2dyZXNzfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAgb25DbGljaz17aGFuZGxlRXhwb3J0UHJvamVjdH1cbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJ3LWZ1bGwgbWQ6dy1hdXRvIGlubGluZS1mbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBnYXAtMiBiZy1lbWVyYWxkLTYwMCBob3ZlcjpiZy1lbWVyYWxkLTUwMCB0ZXh0LXdoaXRlIGZvbnQtYm9sZCB0ZXh0LXhzIHB5LTMgcHgtNSByb3VuZGVkLXhsIHNoYWRvdy1tZCB0cmFuc2l0aW9uLWFsbCBhY3RpdmU6c2NhbGUtOTUgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgPEZpbGVEb3duIGNsYXNzTmFtZT1cInctNCBoLTRcIiAvPlxuICAgICAgICAgICAgICAgIDxzcGFuPvCfk6UgRG93bmxvYWQgU3RhbmRhbG9uZSBBcHAgQ29kZSAoLnppcCk8L3NwYW4+XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0xIG1kOmdyaWQtY29scy0xMiBnYXAtNiBpdGVtcy1zdGFydFwiPlxuICAgICAgICAgIHsvKiBHdWlkZSBNZW51IExlZnQgQ29sdW1uICovfVxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwibWQ6Y29sLXNwYW4tNCBmbGV4IGZsZXgtcm93IG1kOmZsZXgtY29sIGdhcC0xLjUgb3ZlcmZsb3cteC1hdXRvIHBiLTIgbWQ6cGItMCBib3JkZXItYiBtZDpib3JkZXItYi0wIG1kOmJvcmRlci1yIGJvcmRlci1zbGF0ZS0xMDAgcHItMCBtZDpwci00XCI+XG4gICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldEd1aWRlVGFiKFwibG9jYWxcIil9XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT17YGZsZXgtMSBtZDpmbGV4LWluaXRpYWwgdGV4dC1sZWZ0IHB4LTMuNSBweS0yLjUgcm91bmRlZC14bCBmb250LWJvbGQgdGV4dC14cyBmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMiB0cmFuc2l0aW9uLWFsbCBjdXJzb3ItcG9pbnRlciB3aGl0ZXNwYWNlLW5vd3JhcCAke1xuICAgICAgICAgICAgICAgIGd1aWRlVGFiID09PSBcImxvY2FsXCJcbiAgICAgICAgICAgICAgICAgID8gXCJiZy1zbGF0ZS04MDAgdGV4dC13aGl0ZSBzaGFkb3ctc21cIlxuICAgICAgICAgICAgICAgICAgOiBcInRleHQtc2xhdGUtNTAwIGhvdmVyOnRleHQtc2xhdGUtODAwIGhvdmVyOmJnLXNsYXRlLTUwXCJcbiAgICAgICAgICAgICAgfWB9XG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxUZXJtaW5hbCBjbGFzc05hbWU9XCJ3LTQgaC00XCIgLz5cbiAgICAgICAgICAgICAgPHNwYW4+MS4gUnVuIExvY2FsbHkgKE5vZGUuanMpPC9zcGFuPlxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHNldEd1aWRlVGFiKFwiZ2l0aHViXCIpfVxuICAgICAgICAgICAgICBjbGFzc05hbWU9e2BmbGV4LTEgbWQ6ZmxleC1pbml0aWFsIHRleHQtbGVmdCBweC0zLjUgcHktMi41IHJvdW5kZWQteGwgZm9udC1ib2xkIHRleHQteHMgZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTIgdHJhbnNpdGlvbi1hbGwgY3Vyc29yLXBvaW50ZXIgd2hpdGVzcGFjZS1ub3dyYXAgJHtcbiAgICAgICAgICAgICAgICBndWlkZVRhYiA9PT0gXCJnaXRodWJcIlxuICAgICAgICAgICAgICAgICAgPyBcImJnLXNsYXRlLTgwMCB0ZXh0LXdoaXRlIHNoYWRvdy1zbVwiXG4gICAgICAgICAgICAgICAgICA6IFwidGV4dC1zbGF0ZS01MDAgaG92ZXI6dGV4dC1zbGF0ZS04MDAgaG92ZXI6Ymctc2xhdGUtNTBcIlxuICAgICAgICAgICAgICB9YH1cbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPEdpdGh1YiBjbGFzc05hbWU9XCJ3LTQgaC00XCIgLz5cbiAgICAgICAgICAgICAgPHNwYW4+Mi4gUHVzaCB0byBHaXRIdWI8L3NwYW4+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gc2V0R3VpZGVUYWIoXCJob3N0aW5nXCIpfVxuICAgICAgICAgICAgICBjbGFzc05hbWU9e2BmbGV4LTEgbWQ6ZmxleC1pbml0aWFsIHRleHQtbGVmdCBweC0zLjUgcHktMi41IHJvdW5kZWQteGwgZm9udC1ib2xkIHRleHQteHMgZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTIgdHJhbnNpdGlvbi1hbGwgY3Vyc29yLXBvaW50ZXIgd2hpdGVzcGFjZS1ub3dyYXAgJHtcbiAgICAgICAgICAgICAgICBndWlkZVRhYiA9PT0gXCJob3N0aW5nXCJcbiAgICAgICAgICAgICAgICAgID8gXCJiZy1zbGF0ZS04MDAgdGV4dC13aGl0ZSBzaGFkb3ctc21cIlxuICAgICAgICAgICAgICAgICAgOiBcInRleHQtc2xhdGUtNTAwIGhvdmVyOnRleHQtc2xhdGUtODAwIGhvdmVyOmJnLXNsYXRlLTUwXCJcbiAgICAgICAgICAgICAgfWB9XG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIDxHbG9iZSBjbGFzc05hbWU9XCJ3LTQgaC00XCIgLz5cbiAgICAgICAgICAgICAgPHNwYW4+My4gRnJlZSBMaXZlIEhvc3Rpbmc8L3NwYW4+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIHsvKiBHdWlkZSBDb250ZW50IFJpZ2h0IENvbHVtbiAqL31cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm1kOmNvbC1zcGFuLTggc3BhY2UteS00XCI+XG4gICAgICAgICAgICB7Z3VpZGVUYWIgPT09IFwibG9jYWxcIiAmJiAoXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0zLjUgdGV4dC14cyB0ZXh0LXNsYXRlLTYwMCBsZWFkaW5nLXJlbGF4ZWRcIj5cbiAgICAgICAgICAgICAgICA8aDMgY2xhc3NOYW1lPVwiZm9udC1ib2xkIHRleHQtc2xhdGUtODAwIHRleHQtc20gZmxleCBpdGVtcy1jZW50ZXIgZ2FwLTEuNVwiPlxuICAgICAgICAgICAgICAgICAgPFRlcm1pbmFsIGNsYXNzTmFtZT1cInctNCBoLTQgdGV4dC1lbWVyYWxkLTUwMFwiIC8+XG4gICAgICAgICAgICAgICAgICA8c3Bhbj5SdW5uaW5nIFN0YW5kYWxvbmUgQXBwIExvY2FsbHk8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9oMz5cbiAgICAgICAgICAgICAgICA8cD5cbiAgICAgICAgICAgICAgICAgIFlvdSBjYW4gcnVuIHRoaXMgUE5HIHRvIEdJRiBnZW5lcmF0b3Igb24gYW55IGxhcHRvcCBvciBkZXNrdG9wIGVudmlyb25tZW50IG9mZmxpbmUuIEZvbGxvdyB0aGVzZSBzaW1wbGUgY29tbWFuZHM6XG4gICAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiYmctc2xhdGUtOTAwIHRleHQtc2xhdGUtMjAwIGZvbnQtbW9ubyBwLTMuNSByb3VuZGVkLXhsIHRleHQtWzExcHhdIG92ZXJmbG93LXgtYXV0byBzcGFjZS15LTEgc2hhZG93LWlubmVyXCI+XG4gICAgICAgICAgICAgICAgICA8ZGl2PjxzcGFuIGNsYXNzTmFtZT1cInRleHQtZW1lcmFsZC00MDBcIj4jIDEuIEV4dHJhY3QgdGhlIGRvd25sb2FkZWQgemlwIGZpbGU8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2PmNkIHBuZy10by1naWYtY29udmVydGVyLXN0YW5kYWxvbmU8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicHQtMlwiPjxzcGFuIGNsYXNzTmFtZT1cInRleHQtZW1lcmFsZC00MDBcIj4jIDIuIEluc3RhbGwgcGFja2FnZSBkZXBlbmRlbmNpZXM8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2Pm5wbSBpbnN0YWxsPC9kaXY+XG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInB0LTJcIj48c3BhbiBjbGFzc05hbWU9XCJ0ZXh0LWVtZXJhbGQtNDAwXCI+IyAzLiBCb290IGxvY2FsIFZpdGUgZGV2ZWxvcG1lbnQgc2VydmVyPC9zcGFuPjwvZGl2PlxuICAgICAgICAgICAgICAgICAgPGRpdj5ucG0gcnVuIGRldjwvZGl2PlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cInRleHQtc2xhdGUtNDAwIGl0YWxpY1wiPlxuICAgICAgICAgICAgICAgICAgT25jZSBzdGFydGVkLCBvcGVuIDxzcGFuIGNsYXNzTmFtZT1cImZvbnQtc2VtaWJvbGQgdGV4dC1zbGF0ZS02MDBcIj5odHRwOi8vbG9jYWxob3N0OjUxNzM8L3NwYW4+IGluIHlvdXIgd2ViIGJyb3dzZXIgdG8gZW5qb3kgbGlnaHRuaW5nLWZhc3Qgb2ZmbGluZSBHSUYgbG9vcCBwcm9jZXNzaW5nIVxuICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuXG4gICAgICAgICAgICB7Z3VpZGVUYWIgPT09IFwiZ2l0aHViXCIgJiYgKFxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInNwYWNlLXktMy41IHRleHQteHMgdGV4dC1zbGF0ZS02MDAgbGVhZGluZy1yZWxheGVkXCI+XG4gICAgICAgICAgICAgICAgPGgzIGNsYXNzTmFtZT1cImZvbnQtYm9sZCB0ZXh0LXNsYXRlLTgwMCB0ZXh0LXNtIGZsZXggaXRlbXMtY2VudGVyIGdhcC0xLjVcIj5cbiAgICAgICAgICAgICAgICAgIDxHaXRodWIgY2xhc3NOYW1lPVwidy00IGgtNCB0ZXh0LWVtZXJhbGQtNTAwXCIgLz5cbiAgICAgICAgICAgICAgICAgIDxzcGFuPlB1c2hpbmcgU291cmNlIHRvIEdpdEh1Yjwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8L2gzPlxuICAgICAgICAgICAgICAgIDxwPlxuICAgICAgICAgICAgICAgICAgU3RvcmUgeW91ciBzdGFuZGFsb25lIGNvZGViYXNlIHNlY3VyZWx5IG9uIEdpdEh1YiB0byB0cmFjayByZXZpc2lvbnMgb3IgY29uZmlndXJlIGF1dG9tYXRpYyBsaXZlIGRlcGxveW1lbnQ6XG4gICAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICAgIDxvbCBjbGFzc05hbWU9XCJsaXN0LWRlY2ltYWwgcGwtNCBzcGFjZS15LTIgdGV4dC1zbGF0ZS01MDAgZm9udC1ub3JtYWxcIj5cbiAgICAgICAgICAgICAgICAgIDxsaT5cbiAgICAgICAgICAgICAgICAgICAgTG9nIGludG8gPHN0cm9uZyBjbGFzc05hbWU9XCJ0ZXh0LXNsYXRlLTcwMCBmb250LXNlbWlib2xkXCI+R2l0SHViPC9zdHJvbmc+IGFuZCBjcmVhdGUgYSBuZXcgcmVwb3NpdG9yeSAoZG8gTk9UIGNoZWNrIGFueSB0ZW1wbGF0ZXMgbGlrZSBSRUFETUUsIGdpdGlnbm9yZSwgb3IgTGljZW5zZSkuXG4gICAgICAgICAgICAgICAgICA8L2xpPlxuICAgICAgICAgICAgICAgICAgPGxpPlxuICAgICAgICAgICAgICAgICAgICBJbiB5b3VyIHRlcm1pbmFsIChpbnNpZGUgdGhlIGV4dHJhY3RlZCBwcm9qZWN0IGRpcmVjdG9yeSksIHJ1biB0aGUgY29tbWFuZCBzdGFjazpcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJiZy1zbGF0ZS05MDAgdGV4dC1zbGF0ZS0yMDAgZm9udC1tb25vIHAtMyByb3VuZGVkLXhsIHRleHQtWzExcHhdIG10LTEuNSBvdmVyZmxvdy14LWF1dG8gc2hhZG93LWlubmVyXCI+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdj5naXQgaW5pdDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgIDxkaXY+Z2l0IGFkZCAuPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdj5naXQgY29tbWl0IC1tIFwiSW5pdGlhbCBhbmltYXRlZCBHSUYgZW5naW5lXCI8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICA8ZGl2PmdpdCBicmFuY2ggLU0gbWFpbjwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgIDxkaXY+Z2l0IHJlbW90ZSBhZGQgb3JpZ2luIDxzcGFuIGNsYXNzTmFtZT1cInRleHQtdGVhbC00MDBcIj5odHRwczovL2dpdGh1Yi5jb20vWU9VUl9VU0VSTkFNRS9ZT1VSX1JFUE9fTkFNRS5naXQ8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgPGRpdj5naXQgcHVzaCAtdSBvcmlnaW4gbWFpbjwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDwvbGk+XG4gICAgICAgICAgICAgICAgPC9vbD5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuXG4gICAgICAgICAgICB7Z3VpZGVUYWIgPT09IFwiaG9zdGluZ1wiICYmIChcbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJzcGFjZS15LTQgdGV4dC14cyB0ZXh0LXNsYXRlLTYwMCBsZWFkaW5nLXJlbGF4ZWRcIj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInNwYWNlLXktMlwiPlxuICAgICAgICAgICAgICAgICAgPGgzIGNsYXNzTmFtZT1cImZvbnQtYm9sZCB0ZXh0LXNsYXRlLTgwMCB0ZXh0LXNtIGZsZXggaXRlbXMtY2VudGVyIGdhcC0xLjVcIj5cbiAgICAgICAgICAgICAgICAgICAgPEdsb2JlIGNsYXNzTmFtZT1cInctNCBoLTQgdGV4dC1lbWVyYWxkLTUwMFwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuPkZyZWUgR2xvYmFsIERlcGxveW1lbnQgJiBIb3N0aW5nPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgPC9oMz5cbiAgICAgICAgICAgICAgICAgIDxwPlxuICAgICAgICAgICAgICAgICAgICBCZWNhdXNlIHRoaXMgYXBwIHJ1bnMgMTAwJSBvbiB0aGUgY2xpZW50J3MgYnJvd3NlciwgeW91IGNhbiBob3N0IGl0IGNvbXBsZXRlbHkgZnJlZSBmb3JldmVyIG9uIHRvcC10aWVyIGdsb2JhbCBDRE5zLiBIZXJlIGFyZSB0aGUgc2ltcGxlc3QgbWV0aG9kczpcbiAgICAgICAgICAgICAgICAgIDwvcD5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZ3JpZCBncmlkLWNvbHMtMSBzbTpncmlkLWNvbHMtMiBnYXAtNFwiPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJib3JkZXIgYm9yZGVyLXNsYXRlLTEwMCBiZy1zbGF0ZS01MC81MCBwLTQgcm91bmRlZC14bCBzcGFjZS15LTJcIj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmb250LWJvbGQgdGV4dC1zbGF0ZS04MDAgdGV4dC14cyBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWJldHdlZW5cIj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3Bhbj7imqEgRGVwbG95IHRvIFZlcmNlbDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJ0ZXh0LVsxMHB4XSBiZy1lbWVyYWxkLTUwIHRleHQtZW1lcmFsZC03MDAgcHgtMS41IHB5LTAuNSByb3VuZGVkLWZ1bGwgZm9udC1zZW1pYm9sZFwiPlJlY29tbWVuZGVkPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwidGV4dC1bMTFweF0gdGV4dC1zbGF0ZS01MDBcIj5cbiAgICAgICAgICAgICAgICAgICAgICBUaGUgZmFzdGVzdCB6ZXJvLWNvbmZpZyBwaXBlbGluZSBkaXJlY3RseSBjb25uZWN0ZWQgdG8geW91ciBHaXQgY29tbWl0cy5cbiAgICAgICAgICAgICAgICAgICAgPC9wPlxuICAgICAgICAgICAgICAgICAgICA8b2wgY2xhc3NOYW1lPVwibGlzdC1kZWNpbWFsIHBsLTQgdGV4dC1bMTBweF0gdGV4dC1zbGF0ZS00MDAgc3BhY2UteS0xXCI+XG4gICAgICAgICAgICAgICAgICAgICAgPGxpPkxvZyBpbnRvIDxzdHJvbmcgY2xhc3NOYW1lPVwidGV4dC1zbGF0ZS01MDBcIj52ZXJjZWwuY29tPC9zdHJvbmc+PC9saT5cbiAgICAgICAgICAgICAgICAgICAgICA8bGk+Q2xpY2sgXCJBZGQgTmV3XCIgJnJhcnI7IFwiUHJvamVjdFwiPC9saT5cbiAgICAgICAgICAgICAgICAgICAgICA8bGk+SW1wb3J0IHlvdXIgR2l0SHViIHJlcG9zaXRvcnk8L2xpPlxuICAgICAgICAgICAgICAgICAgICAgIDxsaT5DbGljayBcIkRlcGxveVwiIChWaXRlIGlzIGRldGVjdGVkIGF1dG9tYXRpY2FsbHkpPC9saT5cbiAgICAgICAgICAgICAgICAgICAgPC9vbD5cbiAgICAgICAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImJvcmRlciBib3JkZXItc2xhdGUtMTAwIGJnLXNsYXRlLTUwLzUwIHAtNCByb3VuZGVkLXhsIHNwYWNlLXktMlwiPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZvbnQtYm9sZCB0ZXh0LXNsYXRlLTgwMCB0ZXh0LXhzXCI+XG4gICAgICAgICAgICAgICAgICAgICAg8J+MkCBEZXBsb3kgdG8gTmV0bGlmeVxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwidGV4dC1bMTFweF0gdGV4dC1zbGF0ZS01MDBcIj5cbiAgICAgICAgICAgICAgICAgICAgICBTaW1wbGUgZHJhZy1hbmQtZHJvcCBvciBzZWFtbGVzcyBHaXQgaG9va3MgZm9yIGF1dG9tYXRlZCBkZXBsb3ltZW50LlxuICAgICAgICAgICAgICAgICAgICA8L3A+XG4gICAgICAgICAgICAgICAgICAgIDxvbCBjbGFzc05hbWU9XCJsaXN0LWRlY2ltYWwgcGwtNCB0ZXh0LVsxMHB4XSB0ZXh0LXNsYXRlLTQwMCBzcGFjZS15LTFcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8bGk+TG9nIGludG8gPHN0cm9uZyBjbGFzc05hbWU9XCJ0ZXh0LXNsYXRlLTUwMFwiPm5ldGxpZnkuY29tPC9zdHJvbmc+PC9saT5cbiAgICAgICAgICAgICAgICAgICAgICA8bGk+SW1wb3J0IGZyb20gR2l0SHViIG9yIGRyYWcgdGhlIGJ1aWx0IDxjb2RlIGNsYXNzTmFtZT1cImJnLXNsYXRlLTEwMCBweC0xIHJvdW5kZWQgdGV4dC1bOXB4XVwiPmRpc3Q8L2NvZGU+IGZvbGRlcjwvbGk+XG4gICAgICAgICAgICAgICAgICAgICAgPGxpPktlZXAgYnVpbGQgc2V0dGluZ3MgZGVmYXVsdDwvbGk+XG4gICAgICAgICAgICAgICAgICAgICAgPGxpPkNsaWNrIFwiRGVwbG95IFNpdGVcIjwvbGk+XG4gICAgICAgICAgICAgICAgICAgIDwvb2w+XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuICApO1xufVxuIl0sIm1hcHBpbmdzIjoiQUFxYVUsU0F3UGtCLFVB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