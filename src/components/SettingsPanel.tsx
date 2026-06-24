import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=2ab4fc64"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import { Sliders, Palette, Type, Maximize } from "/node_modules/.vite/deps/lucide-react.js?v=2ab4fc64";
export const PRESET_NAMES = {
  none: "No Animation (Static)",
  spin: "Spin Rotation (360°)",
  kenburns: "Ken Burns Pan & Zoom",
  pulse: "Clean Looping Pulse",
  float: "Floating Hover Bounce",
  glitch: "Cyberpunk RGB Glitch",
  hueshift: "Color Hue Cycle Shift",
  heartbeat: "Double Pulse Beat",
  slide: "Seamless Slide Pan",
  shake: "Energetic Shake Jitter",
  bounce: "High Bounce & Squash",
  swing: "Pendulum Style Swing",
  zoomslide: "Zoom & Slide Glide",
  rainbow: "Chromatic Rainbow Shift",
  vibrate: "High-Freq Vibration",
  ghost: "Ghost Motion Echo Trails",
  bw: "Vintage Black & White Strobe"
};
const TRANSITION_NAMES = {
  cut: "Instant Cut",
  fade: "Crossfade Blend",
  slide: "Slide Push Left"
};
export default function SettingsPanel({
  settings,
  onSettingsChange,
  hasMultipleImages
}) {
  const updateSetting = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: value
    });
  };
  const colorPresets = [
    { name: "Transparent", value: "transparent" },
    { name: "White", value: "#ffffff" },
    { name: "Black", value: "#000000" },
    { name: "Slate", value: "#334155" },
    { name: "Emerald", value: "#059669" },
    { name: "Sky", value: "#0284c7" },
    { name: "Rose", value: "#e11d48" }
  ];
  return /* @__PURE__ */ jsxDEV("div", { className: "bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6 max-h-[80vh] overflow-y-auto pr-2", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-semibold text-slate-400 uppercase tracking-wider block", children: "GIF Type Mode" }, void 0, false, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 63,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => updateSetting("mode", "single"),
            className: `flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${settings.mode === "single" ? "border-emerald-500 bg-emerald-50/10 text-emerald-700 shadow-sm" : "border-slate-100 text-slate-600 hover:border-slate-200"}`,
            children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold", children: "Animate Single PNG" }, void 0, false, {
                fileName: "/app/applet/src/components/SettingsPanel.tsx",
                lineNumber: 75,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 mt-0.5", children: "Apply effects to 1 image" }, void 0, false, {
                fileName: "/app/applet/src/components/SettingsPanel.tsx",
                lineNumber: 76,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 67,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => {
              if (!hasMultipleImages) {
                alert("Please upload multiple PNGs to use Slideshow mode!");
                return;
              }
              updateSetting("mode", "slideshow");
            },
            className: `flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all ${!hasMultipleImages ? "opacity-50 cursor-not-allowed" : ""} ${settings.mode === "slideshow" ? "border-emerald-500 bg-emerald-50/10 text-emerald-700 shadow-sm" : "border-slate-100 text-slate-600 hover:border-slate-200"}`,
            children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold", children: "Slideshow Transition" }, void 0, false, {
                fileName: "/app/applet/src/components/SettingsPanel.tsx",
                lineNumber: 94,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] text-slate-400 mt-0.5", children: "Combine multiple PNG frames" }, void 0, false, {
                fileName: "/app/applet/src/components/SettingsPanel.tsx",
                lineNumber: 95,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 78,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 66,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SettingsPanel.tsx",
      lineNumber: 62,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-4 pt-4 border-t border-slate-50", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-slate-800 font-semibold text-sm mb-2", children: [
        /* @__PURE__ */ jsxDEV(Sliders, { className: "w-4 h-4 text-emerald-500" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 103,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: settings.mode === "single" ? "Animation Options" : "Transition Options" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 104,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 102,
        columnNumber: 9
      }, this),
      settings.mode === "single" ? /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-medium text-slate-600 block", children: "Animation Loop Preset" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 109,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "select",
          {
            value: settings.preset,
            onChange: (e) => updateSetting("preset", e.target.value),
            className: "w-full text-sm bg-slate-50 border border-slate-100 rounded-lg p-2.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500",
            children: Object.entries(PRESET_NAMES).map(([key, name]) => /* @__PURE__ */ jsxDEV("option", { value: key, children: name }, key, false, {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 118,
              columnNumber: 17
            }, this))
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 112,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 108,
        columnNumber: 11
      }, this) : /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-medium text-slate-600 block", children: "Slide Transition Type" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 126,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "select",
          {
            value: settings.transition,
            onChange: (e) => updateSetting("transition", e.target.value),
            className: "w-full text-sm bg-slate-50 border border-slate-100 rounded-lg p-2.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500",
            children: Object.entries(TRANSITION_NAMES).map(([key, name]) => /* @__PURE__ */ jsxDEV("option", { value: key, children: name }, key, false, {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 135,
              columnNumber: 17
            }, this))
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 129,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 125,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center text-xs text-slate-600", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-medium", children: "FPS (Frame Rate)" }, void 0, false, {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 147,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-emerald-600 font-bold", children: [
              settings.fps,
              " fps"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 148,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 146,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "range",
              min: "2",
              max: "25",
              step: "1",
              value: settings.fps,
              onChange: (e) => updateSetting("fps", parseInt(e.target.value)),
              className: "w-full accent-emerald-500 h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 150,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[9px] text-slate-400", children: "Higher FPS = smoother but larger file" }, void 0, false, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 159,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 145,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center text-xs text-slate-600", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-medium", children: "Loop Duration" }, void 0, false, {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 164,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-emerald-600 font-bold", children: [
              settings.duration,
              "s"
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 165,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 163,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "range",
              min: "1",
              max: "8",
              step: "1",
              value: settings.duration,
              onChange: (e) => updateSetting("duration", parseInt(e.target.value)),
              className: "w-full accent-emerald-500 h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 167,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[9px] text-slate-400", children: "Length of the looping GIF" }, void 0, false, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 176,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 162,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 144,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SettingsPanel.tsx",
      lineNumber: 101,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-4 pt-4 border-t border-slate-50", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-slate-800 font-semibold text-sm", children: [
        /* @__PURE__ */ jsxDEV(Maximize, { className: "w-4 h-4 text-emerald-500" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 184,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Dimensions & Sizing" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 185,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 183,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-medium text-slate-600 block", children: "Width (px)" }, void 0, false, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 190,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "number",
              min: "50",
              max: "1024",
              value: settings.width,
              onChange: (e) => updateSetting("width", Math.max(50, parseInt(e.target.value) || 0)),
              className: "w-full text-sm bg-slate-50 border border-slate-100 rounded-lg p-2 font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 191,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 189,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-medium text-slate-600 block", children: "Height (px)" }, void 0, false, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 202,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "number",
              min: "50",
              max: "1024",
              value: settings.height,
              onChange: (e) => updateSetting("height", Math.max(50, parseInt(e.target.value) || 0)),
              className: "w-full text-sm bg-slate-50 border border-slate-100 rounded-lg p-2 font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 203,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 201,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 188,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-slate-600 font-medium", children: "Keep image aspect ratio" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 216,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("label", { className: "relative inline-flex items-center cursor-pointer", children: [
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "checkbox",
              checked: settings.keepAspectRatio,
              onChange: (e) => updateSetting("keepAspectRatio", e.target.checked),
              className: "sr-only peer"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 218,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500" }, void 0, false, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 224,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 217,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 215,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap gap-1.5 pt-1", children: [200, 300, 400, 500].map((size) => /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          onClick: () => {
            updateSetting("width", size);
            updateSetting("height", size);
          },
          className: "px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded text-[10px] font-mono font-medium transition-colors",
          children: [
            size,
            "×",
            size
          ]
        },
        size,
        true,
        {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 231,
          columnNumber: 13
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 229,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SettingsPanel.tsx",
      lineNumber: 182,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-4 pt-4 border-t border-slate-50", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-slate-800 font-semibold text-sm", children: [
        /* @__PURE__ */ jsxDEV(Palette, { className: "w-4 h-4 text-emerald-500" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 249,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Canvas Colors & Palette Quality" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 250,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 248,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-medium text-slate-600 block", children: "Canvas Background Fill" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 255,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap gap-1.5", children: colorPresets.map((p) => /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            onClick: () => updateSetting("backgroundColor", p.value),
            className: `flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-all ${settings.backgroundColor === p.value ? "border-emerald-500 bg-emerald-50/15 text-emerald-700 font-semibold shadow-sm" : "border-slate-100 text-slate-600 hover:border-slate-200 bg-white"}`,
            children: [
              p.value === "transparent" ? /* @__PURE__ */ jsxDEV("div", { className: "w-3.5 h-3.5 border border-slate-200 rounded bg-grid opacity-80", style: { backgroundImage: "conic-gradient(#aaa 25%, #eee 0 50%, #aaa 0 75%, #eee 0)", backgroundSize: "4px 4px" } }, void 0, false, {
                fileName: "/app/applet/src/components/SettingsPanel.tsx",
                lineNumber: 269,
                columnNumber: 19
              }, this) : /* @__PURE__ */ jsxDEV("div", { className: "w-3.5 h-3.5 border border-slate-200 rounded", style: { backgroundColor: p.value } }, void 0, false, {
                fileName: "/app/applet/src/components/SettingsPanel.tsx",
                lineNumber: 271,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: p.name }, void 0, false, {
                fileName: "/app/applet/src/components/SettingsPanel.tsx",
                lineNumber: 273,
                columnNumber: 17
              }, this)
            ]
          },
          p.name,
          true,
          {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 258,
            columnNumber: 15
          },
          this
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 256,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 254,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center text-xs text-slate-600", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "font-medium", children: "Color Palette Size" }, void 0, false, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 282,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-emerald-600 font-bold", children: [
            settings.colorCount,
            " colors"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 283,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 281,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-5 gap-1 bg-slate-50 p-1 rounded-lg border border-slate-100", children: [16, 32, 64, 128, 256].map((num) => /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            onClick: () => updateSetting("colorCount", num),
            className: `py-1 text-center font-mono rounded text-xs transition-all ${settings.colorCount === num ? "bg-white text-emerald-600 font-bold shadow-sm" : "text-slate-500 hover:text-slate-700"}`,
            children: num
          },
          num,
          false,
          {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 287,
            columnNumber: 15
          },
          this
        )) }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 285,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-[9px] text-slate-400", children: "Fewer colors dramatically reduce the GIF file size but may decrease image precision." }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 301,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 280,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SettingsPanel.tsx",
      lineNumber: 247,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-4 pt-4 border-t border-slate-50", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-slate-800 font-semibold text-sm", children: [
        /* @__PURE__ */ jsxDEV(Type, { className: "w-4 h-4 text-emerald-500" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 310,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Meme Caption Overlay" }, void 0, false, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 311,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 309,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-[11px] font-medium text-slate-500 block", children: "Top text" }, void 0, false, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 316,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              placeholder: "e.g. WHEN THE PNG ANIMATES",
              value: settings.textTop,
              onChange: (e) => updateSetting("textTop", e.target.value),
              className: "w-full text-xs bg-slate-50 border border-slate-100 rounded-lg p-2 uppercase focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-slate-300 font-bold"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 317,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 315,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "text-[11px] font-medium text-slate-500 block", children: "Bottom text" }, void 0, false, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 327,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "text",
              placeholder: "e.g. MIND BLOWN",
              value: settings.textBottom,
              onChange: (e) => updateSetting("textBottom", e.target.value),
              className: "w-full text-xs bg-slate-50 border border-slate-100 rounded-lg p-2 uppercase focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-slate-300 font-bold"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 328,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 326,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 gap-3 pt-1", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxDEV("label", { className: "text-[10px] font-medium text-slate-500", children: "Text Size (px)" }, void 0, false, {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 339,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                type: "number",
                min: "8",
                max: "120",
                value: settings.fontSize,
                onChange: (e) => updateSetting("fontSize", Math.max(8, parseInt(e.target.value) || 24)),
                className: "w-full text-xs bg-slate-50 border border-slate-100 rounded-lg p-2 font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500"
              },
              void 0,
              false,
              {
                fileName: "/app/applet/src/components/SettingsPanel.tsx",
                lineNumber: 340,
                columnNumber: 15
              },
              this
            )
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 338,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxDEV("label", { className: "text-[10px] font-medium text-slate-500", children: "Font Color" }, void 0, false, {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 351,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-1 border border-slate-100 bg-slate-50 rounded-lg p-1", children: [
              /* @__PURE__ */ jsxDEV(
                "input",
                {
                  type: "color",
                  value: settings.textColor,
                  onChange: (e) => updateSetting("textColor", e.target.value),
                  className: "w-8 h-6 border-0 p-0 cursor-pointer accent-emerald-500 bg-transparent rounded"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/SettingsPanel.tsx",
                  lineNumber: 353,
                  columnNumber: 17
                },
                this
              ),
              /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-mono font-medium truncate uppercase", children: settings.textColor }, void 0, false, {
                fileName: "/app/applet/src/components/SettingsPanel.tsx",
                lineNumber: 359,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/SettingsPanel.tsx",
              lineNumber: 352,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/SettingsPanel.tsx",
            lineNumber: 350,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/SettingsPanel.tsx",
          lineNumber: 337,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/SettingsPanel.tsx",
        lineNumber: 314,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/SettingsPanel.tsx",
      lineNumber: 308,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/SettingsPanel.tsx",
    lineNumber: 60,
    columnNumber: 5
  }, this);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIlNldHRpbmdzUGFuZWwudHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcbmltcG9ydCB7IEdJRlNldHRpbmdzLCBBbmltYXRpb25QcmVzZXQsIFRyYW5zaXRpb25UeXBlIH0gZnJvbSBcIi4uL3R5cGVzXCI7XG5pbXBvcnQgeyBTZXR0aW5ncywgU2xpZGVycywgUGFsZXR0ZSwgVHlwZSwgTWF4aW1pemUgfSBmcm9tIFwibHVjaWRlLXJlYWN0XCI7XG5cbmludGVyZmFjZSBTZXR0aW5nc1BhbmVsUHJvcHMge1xuICBzZXR0aW5nczogR0lGU2V0dGluZ3M7XG4gIG9uU2V0dGluZ3NDaGFuZ2U6IChzZXR0aW5nczogR0lGU2V0dGluZ3MpID0+IHZvaWQ7XG4gIGhhc011bHRpcGxlSW1hZ2VzOiBib29sZWFuO1xufVxuXG5leHBvcnQgY29uc3QgUFJFU0VUX05BTUVTOiBSZWNvcmQ8QW5pbWF0aW9uUHJlc2V0LCBzdHJpbmc+ID0ge1xuICBub25lOiBcIk5vIEFuaW1hdGlvbiAoU3RhdGljKVwiLFxuICBzcGluOiBcIlNwaW4gUm90YXRpb24gKDM2MMKwKVwiLFxuICBrZW5idXJuczogXCJLZW4gQnVybnMgUGFuICYgWm9vbVwiLFxuICBwdWxzZTogXCJDbGVhbiBMb29waW5nIFB1bHNlXCIsXG4gIGZsb2F0OiBcIkZsb2F0aW5nIEhvdmVyIEJvdW5jZVwiLFxuICBnbGl0Y2g6IFwiQ3liZXJwdW5rIFJHQiBHbGl0Y2hcIixcbiAgaHVlc2hpZnQ6IFwiQ29sb3IgSHVlIEN5Y2xlIFNoaWZ0XCIsXG4gIGhlYXJ0YmVhdDogXCJEb3VibGUgUHVsc2UgQmVhdFwiLFxuICBzbGlkZTogXCJTZWFtbGVzcyBTbGlkZSBQYW5cIixcbiAgc2hha2U6IFwiRW5lcmdldGljIFNoYWtlIEppdHRlclwiLFxuICBib3VuY2U6IFwiSGlnaCBCb3VuY2UgJiBTcXVhc2hcIixcbiAgc3dpbmc6IFwiUGVuZHVsdW0gU3R5bGUgU3dpbmdcIixcbiAgem9vbXNsaWRlOiBcIlpvb20gJiBTbGlkZSBHbGlkZVwiLFxuICByYWluYm93OiBcIkNocm9tYXRpYyBSYWluYm93IFNoaWZ0XCIsXG4gIHZpYnJhdGU6IFwiSGlnaC1GcmVxIFZpYnJhdGlvblwiLFxuICBnaG9zdDogXCJHaG9zdCBNb3Rpb24gRWNobyBUcmFpbHNcIixcbiAgYnc6IFwiVmludGFnZSBCbGFjayAmIFdoaXRlIFN0cm9iZVwiLFxufTtcblxuY29uc3QgVFJBTlNJVElPTl9OQU1FUzogUmVjb3JkPFRyYW5zaXRpb25UeXBlLCBzdHJpbmc+ID0ge1xuICBjdXQ6IFwiSW5zdGFudCBDdXRcIixcbiAgZmFkZTogXCJDcm9zc2ZhZGUgQmxlbmRcIixcbiAgc2xpZGU6IFwiU2xpZGUgUHVzaCBMZWZ0XCIsXG59O1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBTZXR0aW5nc1BhbmVsKHtcbiAgc2V0dGluZ3MsXG4gIG9uU2V0dGluZ3NDaGFuZ2UsXG4gIGhhc011bHRpcGxlSW1hZ2VzLFxufTogU2V0dGluZ3NQYW5lbFByb3BzKSB7XG4gIGNvbnN0IHVwZGF0ZVNldHRpbmcgPSA8SyBleHRlbmRzIGtleW9mIEdJRlNldHRpbmdzPihrZXk6IEssIHZhbHVlOiBHSUZTZXR0aW5nc1tLXSkgPT4ge1xuICAgIG9uU2V0dGluZ3NDaGFuZ2Uoe1xuICAgICAgLi4uc2V0dGluZ3MsXG4gICAgICBba2V5XTogdmFsdWUsXG4gICAgfSk7XG4gIH07XG5cbiAgY29uc3QgY29sb3JQcmVzZXRzID0gW1xuICAgIHsgbmFtZTogXCJUcmFuc3BhcmVudFwiLCB2YWx1ZTogXCJ0cmFuc3BhcmVudFwiIH0sXG4gICAgeyBuYW1lOiBcIldoaXRlXCIsIHZhbHVlOiBcIiNmZmZmZmZcIiB9LFxuICAgIHsgbmFtZTogXCJCbGFja1wiLCB2YWx1ZTogXCIjMDAwMDAwXCIgfSxcbiAgICB7IG5hbWU6IFwiU2xhdGVcIiwgdmFsdWU6IFwiIzMzNDE1NVwiIH0sXG4gICAgeyBuYW1lOiBcIkVtZXJhbGRcIiwgdmFsdWU6IFwiIzA1OTY2OVwiIH0sXG4gICAgeyBuYW1lOiBcIlNreVwiLCB2YWx1ZTogXCIjMDI4NGM3XCIgfSxcbiAgICB7IG5hbWU6IFwiUm9zZVwiLCB2YWx1ZTogXCIjZTExZDQ4XCIgfSxcbiAgXTtcblxuICByZXR1cm4gKFxuICAgIDxkaXYgY2xhc3NOYW1lPVwiYmctd2hpdGUgYm9yZGVyIGJvcmRlci1zbGF0ZS0xMDAgcm91bmRlZC0yeGwgcC02IHNoYWRvdy1zbSBzcGFjZS15LTYgbWF4LWgtWzgwdmhdIG92ZXJmbG93LXktYXV0byBwci0yXCI+XG4gICAgICB7LyogMS4gQ29yZSBNb2RlIFNlbGVjdGlvbiAqL31cbiAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0zXCI+XG4gICAgICAgIDxsYWJlbCBjbGFzc05hbWU9XCJ0ZXh0LXhzIGZvbnQtc2VtaWJvbGQgdGV4dC1zbGF0ZS00MDAgdXBwZXJjYXNlIHRyYWNraW5nLXdpZGVyIGJsb2NrXCI+XG4gICAgICAgICAgR0lGIFR5cGUgTW9kZVxuICAgICAgICA8L2xhYmVsPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImdyaWQgZ3JpZC1jb2xzLTIgZ2FwLTJcIj5cbiAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiB1cGRhdGVTZXR0aW5nKFwibW9kZVwiLCBcInNpbmdsZVwiKX1cbiAgICAgICAgICAgIGNsYXNzTmFtZT17YGZsZXggZmxleC1jb2wgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHAtMyByb3VuZGVkLXhsIGJvcmRlciB0ZXh0LWNlbnRlciB0cmFuc2l0aW9uLWFsbCAke1xuICAgICAgICAgICAgICBzZXR0aW5ncy5tb2RlID09PSBcInNpbmdsZVwiXG4gICAgICAgICAgICAgICAgPyBcImJvcmRlci1lbWVyYWxkLTUwMCBiZy1lbWVyYWxkLTUwLzEwIHRleHQtZW1lcmFsZC03MDAgc2hhZG93LXNtXCJcbiAgICAgICAgICAgICAgICA6IFwiYm9yZGVyLXNsYXRlLTEwMCB0ZXh0LXNsYXRlLTYwMCBob3Zlcjpib3JkZXItc2xhdGUtMjAwXCJcbiAgICAgICAgICAgIH1gfVxuICAgICAgICAgID5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInRleHQteHMgZm9udC1ib2xkXCI+QW5pbWF0ZSBTaW5nbGUgUE5HPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwidGV4dC1bMTBweF0gdGV4dC1zbGF0ZS00MDAgbXQtMC41XCI+QXBwbHkgZWZmZWN0cyB0byAxIGltYWdlPC9zcGFuPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHtcbiAgICAgICAgICAgICAgaWYgKCFoYXNNdWx0aXBsZUltYWdlcykge1xuICAgICAgICAgICAgICAgIGFsZXJ0KFwiUGxlYXNlIHVwbG9hZCBtdWx0aXBsZSBQTkdzIHRvIHVzZSBTbGlkZXNob3cgbW9kZSFcIik7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgIHVwZGF0ZVNldHRpbmcoXCJtb2RlXCIsIFwic2xpZGVzaG93XCIpO1xuICAgICAgICAgICAgfX1cbiAgICAgICAgICAgIGNsYXNzTmFtZT17YGZsZXggZmxleC1jb2wgaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHAtMyByb3VuZGVkLXhsIGJvcmRlciB0ZXh0LWNlbnRlciB0cmFuc2l0aW9uLWFsbCAke1xuICAgICAgICAgICAgICAhaGFzTXVsdGlwbGVJbWFnZXMgPyBcIm9wYWNpdHktNTAgY3Vyc29yLW5vdC1hbGxvd2VkXCIgOiBcIlwiXG4gICAgICAgICAgICB9ICR7XG4gICAgICAgICAgICAgIHNldHRpbmdzLm1vZGUgPT09IFwic2xpZGVzaG93XCJcbiAgICAgICAgICAgICAgICA/IFwiYm9yZGVyLWVtZXJhbGQtNTAwIGJnLWVtZXJhbGQtNTAvMTAgdGV4dC1lbWVyYWxkLTcwMCBzaGFkb3ctc21cIlxuICAgICAgICAgICAgICAgIDogXCJib3JkZXItc2xhdGUtMTAwIHRleHQtc2xhdGUtNjAwIGhvdmVyOmJvcmRlci1zbGF0ZS0yMDBcIlxuICAgICAgICAgICAgfWB9XG4gICAgICAgICAgPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwidGV4dC14cyBmb250LWJvbGRcIj5TbGlkZXNob3cgVHJhbnNpdGlvbjwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInRleHQtWzEwcHhdIHRleHQtc2xhdGUtNDAwIG10LTAuNVwiPkNvbWJpbmUgbXVsdGlwbGUgUE5HIGZyYW1lczwvc3Bhbj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgey8qIDIuIE1vZGUgU3BlY2lmaWMgUGFyYW1ldGVycyAoQW5pbWF0aW9uIG9yIFRyYW5zaXRpb24pICovfVxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJzcGFjZS15LTQgcHQtNCBib3JkZXItdCBib3JkZXItc2xhdGUtNTBcIj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMiB0ZXh0LXNsYXRlLTgwMCBmb250LXNlbWlib2xkIHRleHQtc20gbWItMlwiPlxuICAgICAgICAgIDxTbGlkZXJzIGNsYXNzTmFtZT1cInctNCBoLTQgdGV4dC1lbWVyYWxkLTUwMFwiIC8+XG4gICAgICAgICAgPHNwYW4+e3NldHRpbmdzLm1vZGUgPT09IFwic2luZ2xlXCIgPyBcIkFuaW1hdGlvbiBPcHRpb25zXCIgOiBcIlRyYW5zaXRpb24gT3B0aW9uc1wifTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAge3NldHRpbmdzLm1vZGUgPT09IFwic2luZ2xlXCIgPyAoXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJzcGFjZS15LTNcIj5cbiAgICAgICAgICAgIDxsYWJlbCBjbGFzc05hbWU9XCJ0ZXh0LXhzIGZvbnQtbWVkaXVtIHRleHQtc2xhdGUtNjAwIGJsb2NrXCI+XG4gICAgICAgICAgICAgIEFuaW1hdGlvbiBMb29wIFByZXNldFxuICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgdmFsdWU9e3NldHRpbmdzLnByZXNldH1cbiAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVTZXR0aW5nKFwicHJlc2V0XCIsIGUudGFyZ2V0LnZhbHVlIGFzIEFuaW1hdGlvblByZXNldCl9XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cInctZnVsbCB0ZXh0LXNtIGJnLXNsYXRlLTUwIGJvcmRlciBib3JkZXItc2xhdGUtMTAwIHJvdW5kZWQtbGcgcC0yLjUgdGV4dC1zbGF0ZS03MDAgZm9jdXM6b3V0bGluZS1ub25lIGZvY3VzOnJpbmctMSBmb2N1czpyaW5nLWVtZXJhbGQtNTAwXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAge09iamVjdC5lbnRyaWVzKFBSRVNFVF9OQU1FUykubWFwKChba2V5LCBuYW1lXSkgPT4gKFxuICAgICAgICAgICAgICAgIDxvcHRpb24ga2V5PXtrZXl9IHZhbHVlPXtrZXl9PlxuICAgICAgICAgICAgICAgICAge25hbWV9XG4gICAgICAgICAgICAgICAgPC9vcHRpb24+XG4gICAgICAgICAgICAgICkpfVxuICAgICAgICAgICAgPC9zZWxlY3Q+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICkgOiAoXG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJzcGFjZS15LTNcIj5cbiAgICAgICAgICAgIDxsYWJlbCBjbGFzc05hbWU9XCJ0ZXh0LXhzIGZvbnQtbWVkaXVtIHRleHQtc2xhdGUtNjAwIGJsb2NrXCI+XG4gICAgICAgICAgICAgIFNsaWRlIFRyYW5zaXRpb24gVHlwZVxuICAgICAgICAgICAgPC9sYWJlbD5cbiAgICAgICAgICAgIDxzZWxlY3RcbiAgICAgICAgICAgICAgdmFsdWU9e3NldHRpbmdzLnRyYW5zaXRpb259XG4gICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlU2V0dGluZyhcInRyYW5zaXRpb25cIiwgZS50YXJnZXQudmFsdWUgYXMgVHJhbnNpdGlvblR5cGUpfVxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJ3LWZ1bGwgdGV4dC1zbSBiZy1zbGF0ZS01MCBib3JkZXIgYm9yZGVyLXNsYXRlLTEwMCByb3VuZGVkLWxnIHAtMi41IHRleHQtc2xhdGUtNzAwIGZvY3VzOm91dGxpbmUtbm9uZSBmb2N1czpyaW5nLTEgZm9jdXM6cmluZy1lbWVyYWxkLTUwMFwiXG4gICAgICAgICAgICA+XG4gICAgICAgICAgICAgIHtPYmplY3QuZW50cmllcyhUUkFOU0lUSU9OX05BTUVTKS5tYXAoKFtrZXksIG5hbWVdKSA9PiAoXG4gICAgICAgICAgICAgICAgPG9wdGlvbiBrZXk9e2tleX0gdmFsdWU9e2tleX0+XG4gICAgICAgICAgICAgICAgICB7bmFtZX1cbiAgICAgICAgICAgICAgICA8L29wdGlvbj5cbiAgICAgICAgICAgICAgKSl9XG4gICAgICAgICAgICA8L3NlbGVjdD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgKX1cblxuICAgICAgICB7LyogU3BlZWQgLyBGUFMgLyBEdXJhdGlvbiBDb250cm9scyAqL31cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy0yIGdhcC00XCI+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJzcGFjZS15LTEuNVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGp1c3RpZnktYmV0d2VlbiBpdGVtcy1jZW50ZXIgdGV4dC14cyB0ZXh0LXNsYXRlLTYwMFwiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJmb250LW1lZGl1bVwiPkZQUyAoRnJhbWUgUmF0ZSk8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImZvbnQtbW9ubyB0ZXh0LWVtZXJhbGQtNjAwIGZvbnQtYm9sZFwiPntzZXR0aW5ncy5mcHN9IGZwczwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgIHR5cGU9XCJyYW5nZVwiXG4gICAgICAgICAgICAgIG1pbj1cIjJcIlxuICAgICAgICAgICAgICBtYXg9XCIyNVwiXG4gICAgICAgICAgICAgIHN0ZXA9XCIxXCJcbiAgICAgICAgICAgICAgdmFsdWU9e3NldHRpbmdzLmZwc31cbiAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVTZXR0aW5nKFwiZnBzXCIsIHBhcnNlSW50KGUudGFyZ2V0LnZhbHVlKSl9XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cInctZnVsbCBhY2NlbnQtZW1lcmFsZC01MDAgaC0xIGJnLXNsYXRlLTEwMCByb3VuZGVkLWxnIGFwcGVhcmFuY2Utbm9uZSBjdXJzb3ItcG9pbnRlclwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPHAgY2xhc3NOYW1lPVwidGV4dC1bOXB4XSB0ZXh0LXNsYXRlLTQwMFwiPkhpZ2hlciBGUFMgPSBzbW9vdGhlciBidXQgbGFyZ2VyIGZpbGU8L3A+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInNwYWNlLXktMS41XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXgganVzdGlmeS1iZXR3ZWVuIGl0ZW1zLWNlbnRlciB0ZXh0LXhzIHRleHQtc2xhdGUtNjAwXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImZvbnQtbWVkaXVtXCI+TG9vcCBEdXJhdGlvbjwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwiZm9udC1tb25vIHRleHQtZW1lcmFsZC02MDAgZm9udC1ib2xkXCI+e3NldHRpbmdzLmR1cmF0aW9ufXM8L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICB0eXBlPVwicmFuZ2VcIlxuICAgICAgICAgICAgICBtaW49XCIxXCJcbiAgICAgICAgICAgICAgbWF4PVwiOFwiXG4gICAgICAgICAgICAgIHN0ZXA9XCIxXCJcbiAgICAgICAgICAgICAgdmFsdWU9e3NldHRpbmdzLmR1cmF0aW9ufVxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZVNldHRpbmcoXCJkdXJhdGlvblwiLCBwYXJzZUludChlLnRhcmdldC52YWx1ZSkpfVxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJ3LWZ1bGwgYWNjZW50LWVtZXJhbGQtNTAwIGgtMSBiZy1zbGF0ZS0xMDAgcm91bmRlZC1sZyBhcHBlYXJhbmNlLW5vbmUgY3Vyc29yLXBvaW50ZXJcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDxwIGNsYXNzTmFtZT1cInRleHQtWzlweF0gdGV4dC1zbGF0ZS00MDBcIj5MZW5ndGggb2YgdGhlIGxvb3BpbmcgR0lGPC9wPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICB7LyogMy4gU2l6aW5nICYgQ2FudmFzIERpbWVuc2lvbnMgKi99XG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cInNwYWNlLXktNCBwdC00IGJvcmRlci10IGJvcmRlci1zbGF0ZS01MFwiPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0yIHRleHQtc2xhdGUtODAwIGZvbnQtc2VtaWJvbGQgdGV4dC1zbVwiPlxuICAgICAgICAgIDxNYXhpbWl6ZSBjbGFzc05hbWU9XCJ3LTQgaC00IHRleHQtZW1lcmFsZC01MDBcIiAvPlxuICAgICAgICAgIDxzcGFuPkRpbWVuc2lvbnMgJiBTaXppbmc8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZ3JpZCBncmlkLWNvbHMtMiBnYXAtM1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0xLjVcIj5cbiAgICAgICAgICAgIDxsYWJlbCBjbGFzc05hbWU9XCJ0ZXh0LXhzIGZvbnQtbWVkaXVtIHRleHQtc2xhdGUtNjAwIGJsb2NrXCI+V2lkdGggKHB4KTwvbGFiZWw+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgdHlwZT1cIm51bWJlclwiXG4gICAgICAgICAgICAgIG1pbj1cIjUwXCJcbiAgICAgICAgICAgICAgbWF4PVwiMTAyNFwiXG4gICAgICAgICAgICAgIHZhbHVlPXtzZXR0aW5ncy53aWR0aH1cbiAgICAgICAgICAgICAgb25DaGFuZ2U9eyhlKSA9PiB1cGRhdGVTZXR0aW5nKFwid2lkdGhcIiwgTWF0aC5tYXgoNTAsIHBhcnNlSW50KGUudGFyZ2V0LnZhbHVlKSB8fCAwKSl9XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cInctZnVsbCB0ZXh0LXNtIGJnLXNsYXRlLTUwIGJvcmRlciBib3JkZXItc2xhdGUtMTAwIHJvdW5kZWQtbGcgcC0yIGZvbnQtbW9ubyBmb2N1czpvdXRsaW5lLW5vbmUgZm9jdXM6cmluZy0xIGZvY3VzOnJpbmctZW1lcmFsZC01MDBcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0xLjVcIj5cbiAgICAgICAgICAgIDxsYWJlbCBjbGFzc05hbWU9XCJ0ZXh0LXhzIGZvbnQtbWVkaXVtIHRleHQtc2xhdGUtNjAwIGJsb2NrXCI+SGVpZ2h0IChweCk8L2xhYmVsPlxuICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgIHR5cGU9XCJudW1iZXJcIlxuICAgICAgICAgICAgICBtaW49XCI1MFwiXG4gICAgICAgICAgICAgIG1heD1cIjEwMjRcIlxuICAgICAgICAgICAgICB2YWx1ZT17c2V0dGluZ3MuaGVpZ2h0fVxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZVNldHRpbmcoXCJoZWlnaHRcIiwgTWF0aC5tYXgoNTAsIHBhcnNlSW50KGUudGFyZ2V0LnZhbHVlKSB8fCAwKSl9XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cInctZnVsbCB0ZXh0LXNtIGJnLXNsYXRlLTUwIGJvcmRlciBib3JkZXItc2xhdGUtMTAwIHJvdW5kZWQtbGcgcC0yIGZvbnQtbW9ubyBmb2N1czpvdXRsaW5lLW5vbmUgZm9jdXM6cmluZy0xIGZvY3VzOnJpbmctZW1lcmFsZC01MDBcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgey8qIEFzcGVjdCBSYXRpbyBDb25zdHJhaW50ICovfVxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlblwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cInRleHQteHMgdGV4dC1zbGF0ZS02MDAgZm9udC1tZWRpdW1cIj5LZWVwIGltYWdlIGFzcGVjdCByYXRpbzwvc3Bhbj5cbiAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPVwicmVsYXRpdmUgaW5saW5lLWZsZXggaXRlbXMtY2VudGVyIGN1cnNvci1wb2ludGVyXCI+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgdHlwZT1cImNoZWNrYm94XCJcbiAgICAgICAgICAgICAgY2hlY2tlZD17c2V0dGluZ3Mua2VlcEFzcGVjdFJhdGlvfVxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZVNldHRpbmcoXCJrZWVwQXNwZWN0UmF0aW9cIiwgZS50YXJnZXQuY2hlY2tlZCl9XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cInNyLW9ubHkgcGVlclwiXG4gICAgICAgICAgICAvPlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3LTkgaC01IGJnLXNsYXRlLTIwMCBwZWVyLWZvY3VzOm91dGxpbmUtbm9uZSByb3VuZGVkLWZ1bGwgcGVlciBwZWVyLWNoZWNrZWQ6YWZ0ZXI6dHJhbnNsYXRlLXgtZnVsbCBwZWVyLWNoZWNrZWQ6YWZ0ZXI6Ym9yZGVyLXdoaXRlIGFmdGVyOmNvbnRlbnQtWycnXSBhZnRlcjphYnNvbHV0ZSBhZnRlcjp0b3AtWzJweF0gYWZ0ZXI6bGVmdC1bMnB4XSBhZnRlcjpiZy13aGl0ZSBhZnRlcjpib3JkZXItc2xhdGUtMzAwIGFmdGVyOmJvcmRlciBhZnRlcjpyb3VuZGVkLWZ1bGwgYWZ0ZXI6aC00IGFmdGVyOnctNCBhZnRlcjp0cmFuc2l0aW9uLWFsbCBwZWVyLWNoZWNrZWQ6YmctZW1lcmFsZC01MDBcIj48L2Rpdj5cbiAgICAgICAgICA8L2xhYmVsPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICB7LyogUXVpY2sgcHJlc2V0cyBzaXplcyAqL31cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGZsZXgtd3JhcCBnYXAtMS41IHB0LTFcIj5cbiAgICAgICAgICB7WzIwMCwgMzAwLCA0MDAsIDUwMF0ubWFwKChzaXplKSA9PiAoXG4gICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgIGtleT17c2l6ZX1cbiAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgIG9uQ2xpY2s9eygpID0+IHtcbiAgICAgICAgICAgICAgICB1cGRhdGVTZXR0aW5nKFwid2lkdGhcIiwgc2l6ZSk7XG4gICAgICAgICAgICAgICAgdXBkYXRlU2V0dGluZyhcImhlaWdodFwiLCBzaXplKTtcbiAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgY2xhc3NOYW1lPVwicHgtMiBweS0xIGJnLXNsYXRlLTEwMCBob3ZlcjpiZy1zbGF0ZS0yMDAgdGV4dC1zbGF0ZS02MDAgcm91bmRlZCB0ZXh0LVsxMHB4XSBmb250LW1vbm8gZm9udC1tZWRpdW0gdHJhbnNpdGlvbi1jb2xvcnNcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICB7c2l6ZX3Dl3tzaXplfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgKSl9XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHsvKiA0LiBDYW52YXMgQ29sb3JzICYgUXVhbGl0eSBPcHRpbWl6YXRpb24gKi99XG4gICAgICA8ZGl2IGNsYXNzTmFtZT1cInNwYWNlLXktNCBwdC00IGJvcmRlci10IGJvcmRlci1zbGF0ZS01MFwiPlxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0yIHRleHQtc2xhdGUtODAwIGZvbnQtc2VtaWJvbGQgdGV4dC1zbVwiPlxuICAgICAgICAgIDxQYWxldHRlIGNsYXNzTmFtZT1cInctNCBoLTQgdGV4dC1lbWVyYWxkLTUwMFwiIC8+XG4gICAgICAgICAgPHNwYW4+Q2FudmFzIENvbG9ycyAmIFBhbGV0dGUgUXVhbGl0eTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgey8qIEJhY2tncm91bmQgU2VsZWN0b3IgKi99XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0yXCI+XG4gICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT1cInRleHQteHMgZm9udC1tZWRpdW0gdGV4dC1zbGF0ZS02MDAgYmxvY2tcIj5DYW52YXMgQmFja2dyb3VuZCBGaWxsPC9sYWJlbD5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggZmxleC13cmFwIGdhcC0xLjVcIj5cbiAgICAgICAgICAgIHtjb2xvclByZXNldHMubWFwKChwKSA9PiAoXG4gICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICBrZXk9e3AubmFtZX1cbiAgICAgICAgICAgICAgICB0eXBlPVwiYnV0dG9uXCJcbiAgICAgICAgICAgICAgICBvbkNsaWNrPXsoKSA9PiB1cGRhdGVTZXR0aW5nKFwiYmFja2dyb3VuZENvbG9yXCIsIHAudmFsdWUpfVxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGZsZXggaXRlbXMtY2VudGVyIGdhcC0xIHB4LTIuNSBweS0xLjUgcm91bmRlZC1sZyBib3JkZXIgdGV4dC14cyBmb250LW1lZGl1bSB0cmFuc2l0aW9uLWFsbCAke1xuICAgICAgICAgICAgICAgICAgc2V0dGluZ3MuYmFja2dyb3VuZENvbG9yID09PSBwLnZhbHVlXG4gICAgICAgICAgICAgICAgICAgID8gXCJib3JkZXItZW1lcmFsZC01MDAgYmctZW1lcmFsZC01MC8xNSB0ZXh0LWVtZXJhbGQtNzAwIGZvbnQtc2VtaWJvbGQgc2hhZG93LXNtXCJcbiAgICAgICAgICAgICAgICAgICAgOiBcImJvcmRlci1zbGF0ZS0xMDAgdGV4dC1zbGF0ZS02MDAgaG92ZXI6Ym9yZGVyLXNsYXRlLTIwMCBiZy13aGl0ZVwiXG4gICAgICAgICAgICAgICAgfWB9XG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICB7cC52YWx1ZSA9PT0gXCJ0cmFuc3BhcmVudFwiID8gKFxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3LTMuNSBoLTMuNSBib3JkZXIgYm9yZGVyLXNsYXRlLTIwMCByb3VuZGVkIGJnLWdyaWQgb3BhY2l0eS04MFwiIHN0eWxlPXt7IGJhY2tncm91bmRJbWFnZTogXCJjb25pYy1ncmFkaWVudCgjYWFhIDI1JSwgI2VlZSAwIDUwJSwgI2FhYSAwIDc1JSwgI2VlZSAwKVwiLCBiYWNrZ3JvdW5kU2l6ZTogXCI0cHggNHB4XCIgfX0gLz5cbiAgICAgICAgICAgICAgICApIDogKFxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJ3LTMuNSBoLTMuNSBib3JkZXIgYm9yZGVyLXNsYXRlLTIwMCByb3VuZGVkXCIgc3R5bGU9e3sgYmFja2dyb3VuZENvbG9yOiBwLnZhbHVlIH19IC8+XG4gICAgICAgICAgICAgICAgKX1cbiAgICAgICAgICAgICAgICA8c3Bhbj57cC5uYW1lfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICApKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgey8qIENvbG9yIFF1YW50aXphdGlvbiBvcHRpbWl6YXRpb24gKDE2LCAzMiwgNjQsIDEyOCwgMjU2IGNvbG9ycykgKi99XG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0xLjVcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXgganVzdGlmeS1iZXR3ZWVuIGl0ZW1zLWNlbnRlciB0ZXh0LXhzIHRleHQtc2xhdGUtNjAwXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzc05hbWU9XCJmb250LW1lZGl1bVwiPkNvbG9yIFBhbGV0dGUgU2l6ZTwvc3Bhbj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzTmFtZT1cImZvbnQtbW9ubyB0ZXh0LWVtZXJhbGQtNjAwIGZvbnQtYm9sZFwiPntzZXR0aW5ncy5jb2xvckNvdW50fSBjb2xvcnM8L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJncmlkIGdyaWQtY29scy01IGdhcC0xIGJnLXNsYXRlLTUwIHAtMSByb3VuZGVkLWxnIGJvcmRlciBib3JkZXItc2xhdGUtMTAwXCI+XG4gICAgICAgICAgICB7WzE2LCAzMiwgNjQsIDEyOCwgMjU2XS5tYXAoKG51bSkgPT4gKFxuICAgICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgICAga2V5PXtudW19XG4gICAgICAgICAgICAgICAgdHlwZT1cImJ1dHRvblwiXG4gICAgICAgICAgICAgICAgb25DbGljaz17KCkgPT4gdXBkYXRlU2V0dGluZyhcImNvbG9yQ291bnRcIiwgbnVtKX1cbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9e2BweS0xIHRleHQtY2VudGVyIGZvbnQtbW9ubyByb3VuZGVkIHRleHQteHMgdHJhbnNpdGlvbi1hbGwgJHtcbiAgICAgICAgICAgICAgICAgIHNldHRpbmdzLmNvbG9yQ291bnQgPT09IG51bVxuICAgICAgICAgICAgICAgICAgICA/IFwiYmctd2hpdGUgdGV4dC1lbWVyYWxkLTYwMCBmb250LWJvbGQgc2hhZG93LXNtXCJcbiAgICAgICAgICAgICAgICAgICAgOiBcInRleHQtc2xhdGUtNTAwIGhvdmVyOnRleHQtc2xhdGUtNzAwXCJcbiAgICAgICAgICAgICAgICB9YH1cbiAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIHtudW19XG4gICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgKSl9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3NOYW1lPVwidGV4dC1bOXB4XSB0ZXh0LXNsYXRlLTQwMFwiPlxuICAgICAgICAgICAgRmV3ZXIgY29sb3JzIGRyYW1hdGljYWxseSByZWR1Y2UgdGhlIEdJRiBmaWxlIHNpemUgYnV0IG1heSBkZWNyZWFzZSBpbWFnZSBwcmVjaXNpb24uXG4gICAgICAgICAgPC9wPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICB7LyogNS4gTWVtZSB0ZXh0IG92ZXJsYXlzICovfVxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJzcGFjZS15LTQgcHQtNCBib3JkZXItdCBib3JkZXItc2xhdGUtNTBcIj5cbiAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMiB0ZXh0LXNsYXRlLTgwMCBmb250LXNlbWlib2xkIHRleHQtc21cIj5cbiAgICAgICAgICA8VHlwZSBjbGFzc05hbWU9XCJ3LTQgaC00IHRleHQtZW1lcmFsZC01MDBcIiAvPlxuICAgICAgICAgIDxzcGFuPk1lbWUgQ2FwdGlvbiBPdmVybGF5PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInNwYWNlLXktM1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0xXCI+XG4gICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPVwidGV4dC1bMTFweF0gZm9udC1tZWRpdW0gdGV4dC1zbGF0ZS01MDAgYmxvY2tcIj5Ub3AgdGV4dDwvbGFiZWw+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgdHlwZT1cInRleHRcIlxuICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cImUuZy4gV0hFTiBUSEUgUE5HIEFOSU1BVEVTXCJcbiAgICAgICAgICAgICAgdmFsdWU9e3NldHRpbmdzLnRleHRUb3B9XG4gICAgICAgICAgICAgIG9uQ2hhbmdlPXsoZSkgPT4gdXBkYXRlU2V0dGluZyhcInRleHRUb3BcIiwgZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICBjbGFzc05hbWU9XCJ3LWZ1bGwgdGV4dC14cyBiZy1zbGF0ZS01MCBib3JkZXIgYm9yZGVyLXNsYXRlLTEwMCByb3VuZGVkLWxnIHAtMiB1cHBlcmNhc2UgZm9jdXM6b3V0bGluZS1ub25lIGZvY3VzOnJpbmctMSBmb2N1czpyaW5nLWVtZXJhbGQtNTAwIHBsYWNlaG9sZGVyLXNsYXRlLTMwMCBmb250LWJvbGRcIlxuICAgICAgICAgICAgLz5cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwic3BhY2UteS0xXCI+XG4gICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPVwidGV4dC1bMTFweF0gZm9udC1tZWRpdW0gdGV4dC1zbGF0ZS01MDAgYmxvY2tcIj5Cb3R0b20gdGV4dDwvbGFiZWw+XG4gICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgdHlwZT1cInRleHRcIlxuICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cImUuZy4gTUlORCBCTE9XTlwiXG4gICAgICAgICAgICAgIHZhbHVlPXtzZXR0aW5ncy50ZXh0Qm90dG9tfVxuICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZVNldHRpbmcoXCJ0ZXh0Qm90dG9tXCIsIGUudGFyZ2V0LnZhbHVlKX1cbiAgICAgICAgICAgICAgY2xhc3NOYW1lPVwidy1mdWxsIHRleHQteHMgYmctc2xhdGUtNTAgYm9yZGVyIGJvcmRlci1zbGF0ZS0xMDAgcm91bmRlZC1sZyBwLTIgdXBwZXJjYXNlIGZvY3VzOm91dGxpbmUtbm9uZSBmb2N1czpyaW5nLTEgZm9jdXM6cmluZy1lbWVyYWxkLTUwMCBwbGFjZWhvbGRlci1zbGF0ZS0zMDAgZm9udC1ib2xkXCJcbiAgICAgICAgICAgIC8+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImdyaWQgZ3JpZC1jb2xzLTIgZ2FwLTMgcHQtMVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJzcGFjZS15LTFcIj5cbiAgICAgICAgICAgICAgPGxhYmVsIGNsYXNzTmFtZT1cInRleHQtWzEwcHhdIGZvbnQtbWVkaXVtIHRleHQtc2xhdGUtNTAwXCI+VGV4dCBTaXplIChweCk8L2xhYmVsPlxuICAgICAgICAgICAgICA8aW5wdXRcbiAgICAgICAgICAgICAgICB0eXBlPVwibnVtYmVyXCJcbiAgICAgICAgICAgICAgICBtaW49XCI4XCJcbiAgICAgICAgICAgICAgICBtYXg9XCIxMjBcIlxuICAgICAgICAgICAgICAgIHZhbHVlPXtzZXR0aW5ncy5mb250U2l6ZX1cbiAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZVNldHRpbmcoXCJmb250U2l6ZVwiLCBNYXRoLm1heCg4LCBwYXJzZUludChlLnRhcmdldC52YWx1ZSkgfHwgMjQpKX1cbiAgICAgICAgICAgICAgICBjbGFzc05hbWU9XCJ3LWZ1bGwgdGV4dC14cyBiZy1zbGF0ZS01MCBib3JkZXIgYm9yZGVyLXNsYXRlLTEwMCByb3VuZGVkLWxnIHAtMiBmb250LW1vbm8gZm9jdXM6b3V0bGluZS1ub25lIGZvY3VzOnJpbmctMSBmb2N1czpyaW5nLWVtZXJhbGQtNTAwXCJcbiAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cInNwYWNlLXktMVwiPlxuICAgICAgICAgICAgICA8bGFiZWwgY2xhc3NOYW1lPVwidGV4dC1bMTBweF0gZm9udC1tZWRpdW0gdGV4dC1zbGF0ZS01MDBcIj5Gb250IENvbG9yPC9sYWJlbD5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmbGV4IGl0ZW1zLWNlbnRlciBnYXAtMSBib3JkZXIgYm9yZGVyLXNsYXRlLTEwMCBiZy1zbGF0ZS01MCByb3VuZGVkLWxnIHAtMVwiPlxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgdHlwZT1cImNvbG9yXCJcbiAgICAgICAgICAgICAgICAgIHZhbHVlPXtzZXR0aW5ncy50ZXh0Q29sb3J9XG4gICAgICAgICAgICAgICAgICBvbkNoYW5nZT17KGUpID0+IHVwZGF0ZVNldHRpbmcoXCJ0ZXh0Q29sb3JcIiwgZS50YXJnZXQudmFsdWUpfVxuICAgICAgICAgICAgICAgICAgY2xhc3NOYW1lPVwidy04IGgtNiBib3JkZXItMCBwLTAgY3Vyc29yLXBvaW50ZXIgYWNjZW50LWVtZXJhbGQtNTAwIGJnLXRyYW5zcGFyZW50IHJvdW5kZWRcIlxuICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwidGV4dC1bOXB4XSBmb250LW1vbm8gZm9udC1tZWRpdW0gdHJ1bmNhdGUgdXBwZXJjYXNlXCI+e3NldHRpbmdzLnRleHRDb2xvcn08L3NwYW4+XG4gICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgPC9kaXY+XG4gICk7XG59XG4iXSwibWFwcGluZ3MiOiJBQThEUTtBQTVEUixTQUFtQixTQUFTLFNBQVMsTUFBTSxnQkFBZ0I7QUFRcEQsYUFBTSxlQUFnRDtBQUFBLEVBQzNELE1BQU07QUFBQSxFQUNOLE1BQU07QUFBQSxFQUNOLFVBQVU7QUFBQSxFQUNWLE9BQU87QUFBQSxFQUNQLE9BQU87QUFBQSxFQUNQLFFBQVE7QUFBQSxFQUNSLFVBQVU7QUFBQSxFQUNWLFdBQVc7QUFBQSxFQUNYLE9BQU87QUFBQSxFQUNQLE9BQU87QUFBQSxFQUNQLFFBQVE7QUFBQSxFQUNSLE9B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