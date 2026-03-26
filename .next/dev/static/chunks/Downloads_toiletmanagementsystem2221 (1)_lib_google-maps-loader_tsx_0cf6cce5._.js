(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/google-maps-loader.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GoogleMapsProvider",
    ()=>GoogleMapsProvider,
    "useGoogleMaps",
    ()=>useGoogleMaps
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$react$2d$google$2d$maps$2f$api$2f$dist$2f$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/@react-google-maps/api/dist/esm.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const libraries = [
    "places",
    "geometry"
];
const GoogleMapsContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    isLoaded: false,
    loadError: undefined
});
function GoogleMapsProvider({ children }) {
    _s();
    const { isLoaded, loadError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$react$2d$google$2d$maps$2f$api$2f$dist$2f$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLoadScript"])({
        googleMapsApiKey: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
        libraries
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GoogleMapsContext.Provider, {
        value: {
            isLoaded,
            loadError
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/lib/google-maps-loader.tsx",
        lineNumber: 24,
        columnNumber: 10
    }, this);
}
_s(GoogleMapsProvider, "Cye17iwlLw61yP2k5hqy29yMy+o=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$react$2d$google$2d$maps$2f$api$2f$dist$2f$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLoadScript"]
    ];
});
_c = GoogleMapsProvider;
function useGoogleMaps() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(GoogleMapsContext);
    if (context === undefined) {
        throw new Error("useGoogleMaps must be used within GoogleMapsProvider");
    }
    return context;
}
_s1(useGoogleMaps, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "GoogleMapsProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Downloads_toiletmanagementsystem2221%20%281%29_lib_google-maps-loader_tsx_0cf6cce5._.js.map