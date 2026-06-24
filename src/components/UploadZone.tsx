import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=2ab4fc64"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/node_modules/.vite/deps/react.js?v=2ab4fc64"; const useRef = __vite__cjsImport1_react["useRef"]; const useState = __vite__cjsImport1_react["useState"];
import { Upload, X, Trash2 } from "/node_modules/.vite/deps/lucide-react.js?v=2ab4fc64";
export default function UploadZone({
  images,
  onImagesChange,
  onSelectImageIndex,
  selectedImageIndex
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const processFiles = (files) => {
    const pngFiles = Array.from(files).filter(
      (file) => file.type.toLowerCase() === "image/png" || file.name.toLowerCase().endsWith(".png")
    );
    if (pngFiles.length === 0) {
      alert("Please upload PNG images only.");
      return;
    }
    pngFiles.forEach((file) => {
      const previewUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const newImg = {
          id: Math.random().toString(36).substring(2, 9),
          file,
          previewUrl,
          width: img.naturalWidth || img.width,
          height: img.naturalHeight || img.height,
          name: file.name
        };
        onImagesChange([...images, newImg]);
      };
      img.src = previewUrl;
    });
  };
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => {
    setIsDragging(false);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };
  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };
  const removeImage = (id, e) => {
    e.stopPropagation();
    const removedIdx = images.findIndex((img) => img.id === id);
    const updated = images.filter((img) => img.id !== id);
    const removed = images[removedIdx];
    if (removed) {
      URL.revokeObjectURL(removed.previewUrl);
    }
    onImagesChange(updated);
    if (selectedImageIndex >= updated.length) {
      onSelectImageIndex(Math.max(0, updated.length - 1));
    }
  };
  const clearAll = (e) => {
    e.stopPropagation();
    images.forEach((img) => URL.revokeObjectURL(img.previewUrl));
    onImagesChange([]);
    onSelectImageIndex(0);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full space-y-4", children: [
    /* @__PURE__ */ jsxDEV(
      "div",
      {
        onClick: () => fileInputRef.current?.click(),
        onDragOver: handleDragOver,
        onDragLeave: handleDragLeave,
        onDrop: handleDrop,
        className: `group relative flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${isDragging ? "border-emerald-500 bg-emerald-50/10" : "border-slate-200 hover:border-emerald-400 hover:bg-slate-50/50"}`,
        children: [
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "file",
              ref: fileInputRef,
              onChange: handleFileSelect,
              accept: ".png,image/png",
              multiple: true,
              className: "hidden"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/UploadZone.tsx",
              lineNumber: 110,
              columnNumber: 9
            },
            this
          ),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-center w-14 h-14 rounded-full bg-slate-100 group-hover:bg-emerald-50 text-slate-500 group-hover:text-emerald-500 transition-all duration-300 mb-4 shadow-sm", children: /* @__PURE__ */ jsxDEV(Upload, { className: "w-6 h-6" }, void 0, false, {
            fileName: "/app/applet/src/components/UploadZone.tsx",
            lineNumber: 120,
            columnNumber: 11
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/UploadZone.tsx",
            lineNumber: 119,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-sm font-medium text-slate-800", children: [
            "Drag & drop your PNG images here, or ",
            /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-600 font-semibold group-hover:underline", children: "browse" }, void 0, false, {
              fileName: "/app/applet/src/components/UploadZone.tsx",
              lineNumber: 124,
              columnNumber: 48
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/UploadZone.tsx",
            lineNumber: 123,
            columnNumber: 9
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-slate-400 mt-1", children: "Supports transparent or opaque PNGs" }, void 0, false, {
            fileName: "/app/applet/src/components/UploadZone.tsx",
            lineNumber: 126,
            columnNumber: 9
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "/app/applet/src/components/UploadZone.tsx",
        lineNumber: 99,
        columnNumber: 7
      },
      this
    ),
    images.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "bg-white border border-slate-100 rounded-xl p-4 shadow-sm space-y-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between border-b border-slate-50 pb-2", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-semibold text-slate-500 uppercase tracking-wider", children: [
          "Uploaded Images (",
          images.length,
          ")"
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/UploadZone.tsx",
          lineNumber: 133,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: clearAll,
            className: "flex items-center gap-1.5 text-xs text-red-500 hover:text-red-600 font-medium transition-colors",
            children: [
              /* @__PURE__ */ jsxDEV(Trash2, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/UploadZone.tsx",
                lineNumber: 140,
                columnNumber: 15
              }, this),
              "Clear all"
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/UploadZone.tsx",
            lineNumber: 136,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/UploadZone.tsx",
        lineNumber: 132,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-48 overflow-y-auto pr-1", children: images.map((img, idx) => /* @__PURE__ */ jsxDEV(
        "div",
        {
          onClick: (e) => {
            e.stopPropagation();
            onSelectImageIndex(idx);
          },
          className: `group relative flex flex-col p-1 rounded-lg border cursor-pointer transition-all ${idx === selectedImageIndex ? "border-emerald-500 bg-emerald-50/20 shadow-sm" : "border-slate-100 hover:border-slate-200"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "relative aspect-square rounded-md overflow-hidden bg-slate-100 border border-slate-50 flex items-center justify-center", children: [
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: "absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:8px_8px]",
                  style: { backgroundImage: "repeating-conic-gradient(#000 0% 25%, #fff 0% 50%)", backgroundSize: "12px 12px" }
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/UploadZone.tsx",
                  lineNumber: 162,
                  columnNumber: 19
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "img",
                {
                  src: img.previewUrl,
                  alt: img.name,
                  className: "relative max-w-full max-h-full object-contain"
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/UploadZone.tsx",
                  lineNumber: 166,
                  columnNumber: 19
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  onClick: (e) => removeImage(img.id, e),
                  className: "absolute top-1 right-1 p-1 rounded-full bg-red-500/90 hover:bg-red-600 text-white shadow-sm opacity-0 group-hover:opacity-100 transition-opacity",
                  children: /* @__PURE__ */ jsxDEV(X, { className: "w-3 h-3" }, void 0, false, {
                    fileName: "/app/applet/src/components/UploadZone.tsx",
                    lineNumber: 176,
                    columnNumber: 21
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "/app/applet/src/components/UploadZone.tsx",
                  lineNumber: 172,
                  columnNumber: 19
                },
                this
              )
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UploadZone.tsx",
              lineNumber: 160,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "mt-1 px-1 text-[10px] text-slate-500 truncate text-center", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "font-medium text-slate-700 truncate", children: img.name }, void 0, false, {
                fileName: "/app/applet/src/components/UploadZone.tsx",
                lineNumber: 182,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("div", { className: "font-mono text-[9px] text-slate-400", children: [
                img.width,
                " × ",
                img.height
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/UploadZone.tsx",
                lineNumber: 183,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/UploadZone.tsx",
              lineNumber: 181,
              columnNumber: 17
            }, this)
          ]
        },
        img.id,
        true,
        {
          fileName: "/app/applet/src/components/UploadZone.tsx",
          lineNumber: 147,
          columnNumber: 15
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/UploadZone.tsx",
        lineNumber: 145,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/UploadZone.tsx",
      lineNumber: 131,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/UploadZone.tsx",
    lineNumber: 97,
    columnNumber: 5
  }, this);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIlVwbG9hZFpvbmUudHN4Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSBcInJlYWN0XCI7XG5pbXBvcnQgeyBVcGxvYWQsIEltYWdlIGFzIEltYWdlSWNvbiwgWCwgVHJhc2gyIH0gZnJvbSBcImx1Y2lkZS1yZWFjdFwiO1xuaW1wb3J0IHsgVXBsb2FkZWRJbWFnZSB9IGZyb20gXCIuLi90eXBlc1wiO1xuXG5pbnRlcmZhY2UgVXBsb2FkWm9uZVByb3BzIHtcbiAgaW1hZ2VzOiBVcGxvYWRlZEltYWdlW107XG4gIG9uSW1hZ2VzQ2hhbmdlOiAoaW1hZ2VzOiBVcGxvYWRlZEltYWdlW10pID0+IHZvaWQ7XG4gIG9uU2VsZWN0SW1hZ2VJbmRleDogKGluZGV4OiBudW1iZXIpID0+IHZvaWQ7XG4gIHNlbGVjdGVkSW1hZ2VJbmRleDogbnVtYmVyO1xufVxuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBVcGxvYWRab25lKHtcbiAgaW1hZ2VzLFxuICBvbkltYWdlc0NoYW5nZSxcbiAgb25TZWxlY3RJbWFnZUluZGV4LFxuICBzZWxlY3RlZEltYWdlSW5kZXgsXG59OiBVcGxvYWRab25lUHJvcHMpIHtcbiAgY29uc3QgZmlsZUlucHV0UmVmID0gdXNlUmVmPEhUTUxJbnB1dEVsZW1lbnQ+KG51bGwpO1xuICBjb25zdCBbaXNEcmFnZ2luZywgc2V0SXNEcmFnZ2luZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG5cbiAgY29uc3QgcHJvY2Vzc0ZpbGVzID0gKGZpbGVzOiBGaWxlTGlzdCkgPT4ge1xuICAgIGNvbnN0IHBuZ0ZpbGVzID0gQXJyYXkuZnJvbShmaWxlcykuZmlsdGVyKChmaWxlKSA9PlxuICAgICAgZmlsZS50eXBlLnRvTG93ZXJDYXNlKCkgPT09IFwiaW1hZ2UvcG5nXCIgfHwgZmlsZS5uYW1lLnRvTG93ZXJDYXNlKCkuZW5kc1dpdGgoXCIucG5nXCIpXG4gICAgKTtcblxuICAgIGlmIChwbmdGaWxlcy5sZW5ndGggPT09IDApIHtcbiAgICAgIGFsZXJ0KFwiUGxlYXNlIHVwbG9hZCBQTkcgaW1hZ2VzIG9ubHkuXCIpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHBuZ0ZpbGVzLmZvckVhY2goKGZpbGUpID0+IHtcbiAgICAgIGNvbnN0IHByZXZpZXdVcmwgPSBVUkwuY3JlYXRlT2JqZWN0VVJMKGZpbGUpO1xuICAgICAgY29uc3QgaW1nID0gbmV3IEltYWdlKCk7XG4gICAgICBpbWcub25sb2FkID0gKCkgPT4ge1xuICAgICAgICBjb25zdCBuZXdJbWc6IFVwbG9hZGVkSW1hZ2UgPSB7XG4gICAgICAgICAgaWQ6IE1hdGgucmFuZG9tKCkudG9TdHJpbmcoMzYpLnN1YnN0cmluZygyLCA5KSxcbiAgICAgICAgICBmaWxlLFxuICAgICAgICAgIHByZXZpZXdVcmwsXG4gICAgICAgICAgd2lkdGg6IGltZy5uYXR1cmFsV2lkdGggfHwgaW1nLndpZHRoLFxuICAgICAgICAgIGhlaWdodDogaW1nLm5hdHVyYWxIZWlnaHQgfHwgaW1nLmhlaWdodCxcbiAgICAgICAgICBuYW1lOiBmaWxlLm5hbWUsXG4gICAgICAgIH07XG4gICAgICAgIG9uSW1hZ2VzQ2hhbmdlKFsuLi5pbWFnZXMsIG5ld0ltZ10pO1xuICAgICAgfTtcbiAgICAgIGltZy5zcmMgPSBwcmV2aWV3VXJsO1xuICAgIH0pO1xuICB9O1xuXG4gIGNvbnN0IGhhbmRsZURyYWdPdmVyID0gKGU6IFJlYWN0LkRyYWdFdmVudCkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBzZXRJc0RyYWdnaW5nKHRydWUpO1xuICB9O1xuXG4gIGNvbnN0IGhhbmRsZURyYWdMZWF2ZSA9ICgpID0+IHtcbiAgICBzZXRJc0RyYWdnaW5nKGZhbHNlKTtcbiAgfTtcblxuICBjb25zdCBoYW5kbGVEcm9wID0gKGU6IFJlYWN0LkRyYWdFdmVudCkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBzZXRJc0RyYWdnaW5nKGZhbHNlKTtcbiAgICBpZiAoZS5kYXRhVHJhbnNmZXIuZmlsZXMgJiYgZS5kYXRhVHJhbnNmZXIuZmlsZXMubGVuZ3RoID4gMCkge1xuICAgICAgcHJvY2Vzc0ZpbGVzKGUuZGF0YVRyYW5zZmVyLmZpbGVzKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgaGFuZGxlRmlsZVNlbGVjdCA9IChlOiBSZWFjdC5DaGFuZ2VFdmVudDxIVE1MSW5wdXRFbGVtZW50PikgPT4ge1xuICAgIGlmIChlLnRhcmdldC5maWxlcyAmJiBlLnRhcmdldC5maWxlcy5sZW5ndGggPiAwKSB7XG4gICAgICBwcm9jZXNzRmlsZXMoZS50YXJnZXQuZmlsZXMpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCByZW1vdmVJbWFnZSA9IChpZDogc3RyaW5nLCBlOiBSZWFjdC5Nb3VzZUV2ZW50KSA9PiB7XG4gICAgZS5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICBjb25zdCByZW1vdmVkSWR4ID0gaW1hZ2VzLmZpbmRJbmRleCgoaW1nKSA9PiBpbWcuaWQgPT09IGlkKTtcbiAgICBjb25zdCB1cGRhdGVkID0gaW1hZ2VzLmZpbHRlcigoaW1nKSA9PiBpbWcuaWQgIT09IGlkKTtcbiAgICBcbiAgICAvLyBSZXZva2UgVVJMIHRvIHByZXZlbnQgbWVtb3J5IGxlYWtzXG4gICAgY29uc3QgcmVtb3ZlZCA9IGltYWdlc1tyZW1vdmVkSWR4XTtcbiAgICBpZiAocmVtb3ZlZCkge1xuICAgICAgVVJMLnJldm9rZU9iamVjdFVSTChyZW1vdmVkLnByZXZpZXdVcmwpO1xuICAgIH1cblxuICAgIG9uSW1hZ2VzQ2hhbmdlKHVwZGF0ZWQpO1xuICAgIGlmIChzZWxlY3RlZEltYWdlSW5kZXggPj0gdXBkYXRlZC5sZW5ndGgpIHtcbiAgICAgIG9uU2VsZWN0SW1hZ2VJbmRleChNYXRoLm1heCgwLCB1cGRhdGVkLmxlbmd0aCAtIDEpKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgY2xlYXJBbGwgPSAoZTogUmVhY3QuTW91c2VFdmVudCkgPT4ge1xuICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgaW1hZ2VzLmZvckVhY2goKGltZykgPT4gVVJMLnJldm9rZU9iamVjdFVSTChpbWcucHJldmlld1VybCkpO1xuICAgIG9uSW1hZ2VzQ2hhbmdlKFtdKTtcbiAgICBvblNlbGVjdEltYWdlSW5kZXgoMCk7XG4gIH07XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNsYXNzTmFtZT1cInctZnVsbCBzcGFjZS15LTRcIj5cbiAgICAgIHsvKiBEcmFnICYgRHJvcCBNYWluIFpvbmUgKi99XG4gICAgICA8ZGl2XG4gICAgICAgIG9uQ2xpY2s9eygpID0+IGZpbGVJbnB1dFJlZi5jdXJyZW50Py5jbGljaygpfVxuICAgICAgICBvbkRyYWdPdmVyPXtoYW5kbGVEcmFnT3Zlcn1cbiAgICAgICAgb25EcmFnTGVhdmU9e2hhbmRsZURyYWdMZWF2ZX1cbiAgICAgICAgb25Ecm9wPXtoYW5kbGVEcm9wfVxuICAgICAgICBjbGFzc05hbWU9e2Bncm91cCByZWxhdGl2ZSBmbGV4IGZsZXgtY29sIGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBib3JkZXItMiBib3JkZXItZGFzaGVkIHJvdW5kZWQtMnhsIHAtOCB0ZXh0LWNlbnRlciBjdXJzb3ItcG9pbnRlciB0cmFuc2l0aW9uLWFsbCBkdXJhdGlvbi0zMDAgJHtcbiAgICAgICAgICBpc0RyYWdnaW5nXG4gICAgICAgICAgICA/IFwiYm9yZGVyLWVtZXJhbGQtNTAwIGJnLWVtZXJhbGQtNTAvMTBcIlxuICAgICAgICAgICAgOiBcImJvcmRlci1zbGF0ZS0yMDAgaG92ZXI6Ym9yZGVyLWVtZXJhbGQtNDAwIGhvdmVyOmJnLXNsYXRlLTUwLzUwXCJcbiAgICAgICAgfWB9XG4gICAgICA+XG4gICAgICAgIDxpbnB1dFxuICAgICAgICAgIHR5cGU9XCJmaWxlXCJcbiAgICAgICAgICByZWY9e2ZpbGVJbnB1dFJlZn1cbiAgICAgICAgICBvbkNoYW5nZT17aGFuZGxlRmlsZVNlbGVjdH1cbiAgICAgICAgICBhY2NlcHQ9XCIucG5nLGltYWdlL3BuZ1wiXG4gICAgICAgICAgbXVsdGlwbGVcbiAgICAgICAgICBjbGFzc05hbWU9XCJoaWRkZW5cIlxuICAgICAgICAvPlxuXG4gICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgdy0xNCBoLTE0IHJvdW5kZWQtZnVsbCBiZy1zbGF0ZS0xMDAgZ3JvdXAtaG92ZXI6YmctZW1lcmFsZC01MCB0ZXh0LXNsYXRlLTUwMCBncm91cC1ob3Zlcjp0ZXh0LWVtZXJhbGQtNTAwIHRyYW5zaXRpb24tYWxsIGR1cmF0aW9uLTMwMCBtYi00IHNoYWRvdy1zbVwiPlxuICAgICAgICAgIDxVcGxvYWQgY2xhc3NOYW1lPVwidy02IGgtNlwiIC8+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxoMyBjbGFzc05hbWU9XCJ0ZXh0LXNtIGZvbnQtbWVkaXVtIHRleHQtc2xhdGUtODAwXCI+XG4gICAgICAgICAgRHJhZyAmIGRyb3AgeW91ciBQTkcgaW1hZ2VzIGhlcmUsIG9yIDxzcGFuIGNsYXNzTmFtZT1cInRleHQtZW1lcmFsZC02MDAgZm9udC1zZW1pYm9sZCBncm91cC1ob3Zlcjp1bmRlcmxpbmVcIj5icm93c2U8L3NwYW4+XG4gICAgICAgIDwvaDM+XG4gICAgICAgIDxwIGNsYXNzTmFtZT1cInRleHQteHMgdGV4dC1zbGF0ZS00MDAgbXQtMVwiPlN1cHBvcnRzIHRyYW5zcGFyZW50IG9yIG9wYXF1ZSBQTkdzPC9wPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIHsvKiBJbWFnZSBHYWxsZXJ5IC8gUXVldWUgKi99XG4gICAgICB7aW1hZ2VzLmxlbmd0aCA+IDAgJiYgKFxuICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImJnLXdoaXRlIGJvcmRlciBib3JkZXItc2xhdGUtMTAwIHJvdW5kZWQteGwgcC00IHNoYWRvdy1zbSBzcGFjZS15LTNcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBib3JkZXItYiBib3JkZXItc2xhdGUtNTAgcGItMlwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3NOYW1lPVwidGV4dC14cyBmb250LXNlbWlib2xkIHRleHQtc2xhdGUtNTAwIHVwcGVyY2FzZSB0cmFja2luZy13aWRlclwiPlxuICAgICAgICAgICAgICBVcGxvYWRlZCBJbWFnZXMgKHtpbWFnZXMubGVuZ3RofSlcbiAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgb25DbGljaz17Y2xlYXJBbGx9XG4gICAgICAgICAgICAgIGNsYXNzTmFtZT1cImZsZXggaXRlbXMtY2VudGVyIGdhcC0xLjUgdGV4dC14cyB0ZXh0LXJlZC01MDAgaG92ZXI6dGV4dC1yZWQtNjAwIGZvbnQtbWVkaXVtIHRyYW5zaXRpb24tY29sb3JzXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgPFRyYXNoMiBjbGFzc05hbWU9XCJ3LTMuNSBoLTMuNVwiIC8+XG4gICAgICAgICAgICAgIENsZWFyIGFsbFxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cImdyaWQgZ3JpZC1jb2xzLTIgc206Z3JpZC1jb2xzLTQgZ2FwLTMgbWF4LWgtNDggb3ZlcmZsb3cteS1hdXRvIHByLTFcIj5cbiAgICAgICAgICAgIHtpbWFnZXMubWFwKChpbWcsIGlkeCkgPT4gKFxuICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAga2V5PXtpbWcuaWR9XG4gICAgICAgICAgICAgICAgb25DbGljaz17KGUpID0+IHtcbiAgICAgICAgICAgICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgICAgICAgICBvblNlbGVjdEltYWdlSW5kZXgoaWR4KTtcbiAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgIGNsYXNzTmFtZT17YGdyb3VwIHJlbGF0aXZlIGZsZXggZmxleC1jb2wgcC0xIHJvdW5kZWQtbGcgYm9yZGVyIGN1cnNvci1wb2ludGVyIHRyYW5zaXRpb24tYWxsICR7XG4gICAgICAgICAgICAgICAgICBpZHggPT09IHNlbGVjdGVkSW1hZ2VJbmRleFxuICAgICAgICAgICAgICAgICAgICA/IFwiYm9yZGVyLWVtZXJhbGQtNTAwIGJnLWVtZXJhbGQtNTAvMjAgc2hhZG93LXNtXCJcbiAgICAgICAgICAgICAgICAgICAgOiBcImJvcmRlci1zbGF0ZS0xMDAgaG92ZXI6Ym9yZGVyLXNsYXRlLTIwMFwiXG4gICAgICAgICAgICAgICAgfWB9XG4gICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICB7LyogVGh1bWJuYWlsICovfVxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwicmVsYXRpdmUgYXNwZWN0LXNxdWFyZSByb3VuZGVkLW1kIG92ZXJmbG93LWhpZGRlbiBiZy1zbGF0ZS0xMDAgYm9yZGVyIGJvcmRlci1zbGF0ZS01MCBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlclwiPlxuICAgICAgICAgICAgICAgICAgey8qIEdyaWQgcGF0dGVybiBiYWNrZ3JvdW5kIHRvIGhpZ2hsaWdodCB0cmFuc3BhcmVuY3kgKi99XG4gICAgICAgICAgICAgICAgICA8ZGl2XG4gICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImFic29sdXRlIGluc2V0LTAgb3BhY2l0eS0xMCBiZy1bcmFkaWFsLWdyYWRpZW50KCMwMDBfMXB4LHRyYW5zcGFyZW50XzFweCldIFtiYWNrZ3JvdW5kLXNpemU6OHB4XzhweF1cIlxuICAgICAgICAgICAgICAgICAgICBzdHlsZT17eyBiYWNrZ3JvdW5kSW1hZ2U6IFwicmVwZWF0aW5nLWNvbmljLWdyYWRpZW50KCMwMDAgMCUgMjUlLCAjZmZmIDAlIDUwJSlcIiwgYmFja2dyb3VuZFNpemU6IFwiMTJweCAxMnB4XCIgfX1cbiAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICA8aW1nXG4gICAgICAgICAgICAgICAgICAgIHNyYz17aW1nLnByZXZpZXdVcmx9XG4gICAgICAgICAgICAgICAgICAgIGFsdD17aW1nLm5hbWV9XG4gICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cInJlbGF0aXZlIG1heC13LWZ1bGwgbWF4LWgtZnVsbCBvYmplY3QtY29udGFpblwiXG4gICAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgICAgICAgey8qIE92ZXJsYXkgRGVsZXRlIEJ1dHRvbiAqL31cbiAgICAgICAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgICAgICAgb25DbGljaz17KGUpID0+IHJlbW92ZUltYWdlKGltZy5pZCwgZSl9XG4gICAgICAgICAgICAgICAgICAgIGNsYXNzTmFtZT1cImFic29sdXRlIHRvcC0xIHJpZ2h0LTEgcC0xIHJvdW5kZWQtZnVsbCBiZy1yZWQtNTAwLzkwIGhvdmVyOmJnLXJlZC02MDAgdGV4dC13aGl0ZSBzaGFkb3ctc20gb3BhY2l0eS0wIGdyb3VwLWhvdmVyOm9wYWNpdHktMTAwIHRyYW5zaXRpb24tb3BhY2l0eVwiXG4gICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgIDxYIGNsYXNzTmFtZT1cInctMyBoLTNcIiAvPlxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgICAgICAgICB7LyogRGV0YWlscyAqL31cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzTmFtZT1cIm10LTEgcHgtMSB0ZXh0LVsxMHB4XSB0ZXh0LXNsYXRlLTUwMCB0cnVuY2F0ZSB0ZXh0LWNlbnRlclwiPlxuICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzc05hbWU9XCJmb250LW1lZGl1bSB0ZXh0LXNsYXRlLTcwMCB0cnVuY2F0ZVwiPntpbWcubmFtZX08L2Rpdj5cbiAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3NOYW1lPVwiZm9udC1tb25vIHRleHQtWzlweF0gdGV4dC1zbGF0ZS00MDBcIj5cbiAgICAgICAgICAgICAgICAgICAge2ltZy53aWR0aH0gw5cge2ltZy5oZWlnaHR9XG4gICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICApKX1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICApfVxuICAgIDwvZGl2PlxuICApO1xufVxuIl0sIm1hcHBpbmdzIjoiQUE2R1E7QUE3R1IsU0FBZ0IsUUFBUSxnQkFBZ0I7QUFDeEMsU0FBUyxRQUE0QixHQUFHLGNBQWM7QUFVdEQsd0JBQXdCLFdBQVc7QUFBQSxFQUNqQztBQUFBLEVBQ0E7QUFBQSxFQUNBO0FBQUEsRUFDQTtBQUNGLEdBQW9CO0FBQ2xCLFFBQU0sZUFBZSxPQUF5QixJQUFJO0FBQ2xELFFBQU0sQ0FBQyxZQUFZLGFBQWEsSUFBSSxTQUFTLEtBQUs7QUFFbEQsUUFBTSxlQUFlLENBQUMsVUFBb0I7QUFDeEMsVUFBTSxXQUFXLE1BQU0sS0FBSyxLQUFLLEVBQUU7QUFBQSxNQUFPLENBQUMsU0FDekMsS0FBSyxLQUFLLFlBQVksTUFBTSxlQUFlLEtBQUssS0FBSyxZQUFZLEVBQUUsU0FBUyxNQUFNO0FBQUEsSUFDcEY7QUFFQSxRQUFJLFNBQVMsV0FBVyxHQUFHO0FBQ3pCLFlBQU0sZ0NBQWdDO0FBQ3RDO0FBQUEsSUFDRjtBQUVBLGFBQVMsUUFBUSxDQUFDLFNBQVM7QUFDekIsWUFBTSxhQUFhLElBQUksZ0JBQWdCLElBQUk7QUFDM0MsWUFBTSxNQUFNLElBQUksTUFBTTtBQUN0QixVQUFJLFNBQVMsTUFBTTtBQUNqQixjQUFNLFNBQXdCO0FBQUEsVUFDNUIsSUFBSSxLQUFLLE9BQU8sRUFBRSxTQUFTLEVBQUUsRUFBRSxVQUFVLEdBQUcsQ0FBQztBQUFBLFVBQzdDO0FBQUEsVUFDQTtBQUFBLFVBQ0EsT0FBTyxJQUFJLGdCQUFnQixJQUFJO0FBQUEsVUFDL0IsUUFBUSxJQUFJLGlCQUFpQixJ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