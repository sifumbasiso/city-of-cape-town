(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "app",
    ()=>app,
    "auth",
    ()=>auth,
    "db",
    ()=>db,
    "default",
    ()=>__TURBOPACK__default__export__,
    "isFirebaseInitialized",
    ()=>isFirebaseInitialized,
    "storage",
    ()=>storage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/app/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/@firebase/app/dist/esm/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/auth/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/node_modules/@firebase/auth/dist/esm/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/@firebase/firestore/dist/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$storage$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/storage/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/@firebase/storage/dist/index.esm.js [app-client] (ecmascript)");
;
;
;
;
// Check for required environment variables
const requiredEnvVars = [
    "NEXT_PUBLIC_FIREBASE_API_KEY",
    "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
    "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
    "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
    "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
    "NEXT_PUBLIC_FIREBASE_APP_ID"
];
const missingEnvVars = requiredEnvVars.filter((envVar)=>{
    const value = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env[envVar];
    return !value || value === "undefined";
});
if (missingEnvVars.length > 0) {
    console.warn("[Firebase] Missing or undefined environment variables:", missingEnvVars.join(", "));
}
const firebaseConfig = {
    apiKey: ("TURBOPACK compile-time value", "AIzaSyBjnOkPr7gnSzAE6ne1eGWkQN4PHJJZ8aY"),
    authDomain: ("TURBOPACK compile-time value", "city-20b3b.firebaseapp.com"),
    projectId: ("TURBOPACK compile-time value", "city-20b3b"),
    storageBucket: ("TURBOPACK compile-time value", "city-20b3b.firebasestorage.app"),
    messagingSenderId: ("TURBOPACK compile-time value", "570041046527"),
    appId: ("TURBOPACK compile-time value", "1:570041046527:web:b68814a04285fb322b03ca")
};
let app = null;
let auth = null;
let db = null;
let storage = null;
let isFirebaseInitialized = false;
try {
    // Only initialize if all required config values are present
    const hasAllConfig = Object.values(firebaseConfig).every((value)=>value && value !== "undefined" && value !== "");
    if (hasAllConfig) {
        app = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initializeApp"])(firebaseConfig);
        auth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAuth"])(app);
        db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFirestore"])(app);
        storage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStorage"])(app);
        isFirebaseInitialized = true;
        console.log("[Firebase] Successfully initialized with project:", firebaseConfig.projectId);
    } else {
        console.warn("[Firebase] Firebase configuration incomplete. Please add all required environment variables to the Vars section.");
    }
} catch (error) {
    console.error("[Firebase] Initialization error:", error);
}
;
const __TURBOPACK__default__export__ = app;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/audit-logger.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "auditLogger",
    ()=>auditLogger
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/@firebase/firestore/dist/index.esm.js [app-client] (ecmascript)");
;
;
class AuditLogger {
    logs = [];
    currentUser = null;
    setCurrentUser(user) {
        this.currentUser = user;
    }
    async log(action, entityType, details, entityId) {
        if (!this.currentUser) return;
        let category = "general";
        if (action.includes("assign") || action.includes("schedule")) {
            category = "assignment";
        } else if (action.includes("login") || action.includes("logout") || action.includes("sign")) {
            category = "login";
        } else if (action.includes("register") || action.includes("approve") || action.includes("reject")) {
            category = "registration";
        } else if (action.includes("delete") || action.includes("remove")) {
            category = "delete";
        } else if (action.includes("add") || action.includes("create")) {
            category = "add";
        } else if (action.includes("edit") || action.includes("update") || action.includes("modify")) {
            category = "edit";
        } else if (action.includes("report") || action.includes("export") || action.includes("download")) {
            category = "report";
        }
        const auditLog = {
            id: `audit_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date().toISOString(),
            userId: this.currentUser.id,
            userFullName: this.currentUser.fullName,
            userType: this.currentUser.type,
            action,
            category,
            entityType,
            entityId,
            details,
            ipAddress: "127.0.0.1",
            sessionId: `session_${Date.now()}`
        };
        this.logs.unshift(auditLog);
        console.log("[v0] Audit Log:", auditLog);
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "audit_logs"), {
                ...auditLog,
                timestamp: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"].now()
            });
        } catch (error) {
            console.error("[v0] Error saving audit log to Firebase:", error);
        }
    }
    getLogs() {
        return [
            ...this.logs
        ];
    }
    getLogsByCategory(category) {
        return this.logs.filter((log)=>log.category === category);
    }
    getLogsByUser(userId) {
        return this.logs.filter((log)=>log.userId === userId);
    }
    getLogsByEntity(entityType, entityId) {
        return this.logs.filter((log)=>log.entityType === entityType && (!entityId || log.entityId === entityId));
    }
    async getLogsFromFirebase(limit = 100) {
        try {
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "audit_logs"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderBy"])("timestamp", "desc"));
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
            return querySnapshot.docs.map((doc)=>({
                    ...doc.data(),
                    timestamp: doc.data().timestamp.toDate().toISOString()
                }));
        } catch (error) {
            console.error("[v0] Error fetching audit logs from Firebase:", error);
            return [];
        }
    }
    async getLogsFromFirebaseByUser(userId) {
        try {
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "audit_logs"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("userId", "==", userId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderBy"])("timestamp", "desc"));
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
            return querySnapshot.docs.map((doc)=>({
                    ...doc.data(),
                    timestamp: doc.data().timestamp.toDate().toISOString()
                }));
        } catch (error) {
            console.error("[v0] Error fetching user audit logs from Firebase:", error);
            return [];
        }
    }
    async getLogsFromFirebaseByCategory(category) {
        try {
            const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "audit_logs"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("category", "==", category), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderBy"])("timestamp", "desc"));
            const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
            return querySnapshot.docs.map((doc)=>({
                    ...doc.data(),
                    timestamp: doc.data().timestamp.toDate().toISOString()
                }));
        } catch (error) {
            console.error("[v0] Error fetching category audit logs from Firebase:", error);
            return [];
        }
    }
}
const auditLogger = new AuditLogger();
// Initialize with system start log
auditLogger.log("system_start", "system", "Toilet Management System initialized");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase-toilet-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addToilet",
    ()=>addToilet,
    "deleteToilet",
    ()=>deleteToilet,
    "getAllToilets",
    ()=>getAllToilets,
    "getToiletsByOwner",
    ()=>getToiletsByOwner,
    "updateToilet",
    ()=>updateToilet
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/@firebase/firestore/dist/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/audit-logger.ts [app-client] (ecmascript)");
;
;
;
async function addToilet(toiletData) {
    try {
        const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "toilets"), {
            ...toiletData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("toilet_added", "toilet", `Toilet added: ${toiletData.id} at ${toiletData.location} - Owner: ${toiletData.owner}`, docRef.id);
        return docRef.id;
    } catch (error) {
        console.error("[v0] Error adding toilet:", error);
        throw error;
    }
}
async function updateToilet(toiletId, updates) {
    try {
        const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "toilets"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("id", "==", toiletId));
        const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
        if (!querySnapshot.empty) {
            const docRef = querySnapshot.docs[0].ref;
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(docRef, {
                ...updates,
                updatedAt: new Date().toISOString()
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("toilet_updated", "toilet", `Toilet updated: ${toiletId} - Changes: ${Object.keys(updates).join(", ")}`, toiletId);
        } else {
            throw new Error(`Toilet with id ${toiletId} not found`);
        }
    } catch (error) {
        console.error("[v0] Error updating toilet:", error);
        throw error;
    }
}
async function deleteToilet(toiletId) {
    try {
        const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "toilets"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("id", "==", toiletId));
        const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
        if (!querySnapshot.empty) {
            const toiletData = querySnapshot.docs[0].data();
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])(querySnapshot.docs[0].ref);
            __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("toilet_deleted", "toilet", `Toilet deleted: ${toiletId} from ${toiletData.location || "Unknown location"}`, toiletId);
        } else {
            throw new Error(`Toilet with id ${toiletId} not found`);
        }
    } catch (error) {
        console.error("[v0] Error deleting toilet:", error);
        throw error;
    }
}
async function getAllToilets() {
    try {
        const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "toilets"));
        return querySnapshot.docs.map((doc)=>({
                ...doc.data(),
                firestoreId: doc.id
            }));
    } catch (error) {
        console.error("[v0] Error fetching toilets:", error);
        return [];
    }
}
async function getToiletsByOwner(owner) {
    try {
        const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "toilets"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("owner", "==", owner));
        const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
        return querySnapshot.docs.map((doc)=>({
                ...doc.data(),
                firestoreId: doc.id
            }));
    } catch (error) {
        console.error("[v0] Error fetching toilets by owner:", error);
        return [];
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/geocoding-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "geocodeAddress",
    ()=>geocodeAddress,
    "reverseGeocode",
    ()=>reverseGeocode
]);
async function geocodeAddress(address) {
    if (!window.google) {
        console.error("[v0] Google Maps not loaded");
        return null;
    }
    const geocoder = new window.google.maps.Geocoder();
    return new Promise((resolve)=>{
        geocoder.geocode({
            address: `${address}, Cape Town, South Africa`,
            componentRestrictions: {
                country: "ZA"
            }
        }, (results, status)=>{
            if (status === "OK" && results && results[0]) {
                const location = results[0].geometry.location;
                resolve({
                    address,
                    lat: location.lat(),
                    lng: location.lng(),
                    formattedAddress: results[0].formatted_address
                });
            } else {
                console.error("[v0] Geocoding failed:", status);
                resolve(null);
            }
        });
    });
}
async function reverseGeocode(lat, lng) {
    if (!window.google) {
        console.error("[v0] Google Maps not loaded");
        return null;
    }
    const geocoder = new window.google.maps.Geocoder();
    return new Promise((resolve)=>{
        geocoder.geocode({
            location: {
                lat,
                lng
            }
        }, (results, status)=>{
            if (status === "OK" && results && results[0]) {
                resolve(results[0].formatted_address);
            } else {
                console.error("[v0] Reverse geocoding failed:", status);
                resolve(null);
            }
        });
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase-provider-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "approveProviderRegistration",
    ()=>approveProviderRegistration,
    "createProvider",
    ()=>createProvider,
    "deleteProviderFromFirebase",
    ()=>deleteProviderFromFirebase,
    "getApprovedProviders",
    ()=>getApprovedProviders,
    "getPendingProviderRegistrations",
    ()=>getPendingProviderRegistrations,
    "getProviderAssignmentCounts",
    ()=>getProviderAssignmentCounts,
    "rejectProviderRegistration",
    ()=>rejectProviderRegistration,
    "submitProviderRegistration",
    ()=>submitProviderRegistration,
    "updateProviderDetails",
    ()=>updateProviderDetails,
    "updateProviderPersonalDetails",
    ()=>updateProviderPersonalDetails
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/@firebase/firestore/dist/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/auth/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/node_modules/@firebase/auth/dist/esm/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/audit-logger.ts [app-client] (ecmascript)");
;
;
;
;
;
async function submitProviderRegistration(providerData) {
    try {
        // Create Firebase Authentication account
        const userCredential = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createUserWithEmailAndPassword"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], providerData.email, providerData.password);
        const user = userCredential.user;
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateProfile"])(user, {
            displayName: providerData.contactPerson
        });
        // Create user document in users collection
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users", user.uid), {
            uid: user.uid,
            email: providerData.email,
            displayName: providerData.contactPerson,
            userType: "provider",
            fullName: providerData.contactPerson,
            phone: providerData.phone,
            companyName: providerData.companyName,
            contactPerson: providerData.contactPerson,
            contractType: providerData.contractType,
            status: "pending",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        // Create provider registration document
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations", user.uid), {
            ...providerData,
            uid: user.uid,
            status: "pending",
            submittedAt: new Date().toISOString()
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
        console.log("[v0] Provider registered with Firebase Auth and signed out - awaiting approval:", user.uid);
        return user.uid;
    } catch (error) {
        console.error("[v0] Error submitting provider registration:", error);
        throw error;
    }
}
async function approveProviderRegistration(registrationId) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations", registrationId), {
            status: "approved",
            approvedAt: new Date().toISOString()
        });
        // Also update the users collection so login check works
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users", registrationId), {
            status: "approved",
            updatedAt: new Date().toISOString()
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("provider_registration_approved", "provider", `Provider registration approved`, registrationId);
    } catch (error) {
        console.error("[v0] Error approving provider:", error);
        throw error;
    }
}
async function rejectProviderRegistration(registrationId) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations", registrationId), {
            status: "rejected",
            rejectedAt: new Date().toISOString()
        });
        // Also update the users collection
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users", registrationId), {
            status: "rejected",
            updatedAt: new Date().toISOString()
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("provider_registration_rejected", "provider", `Provider registration rejected`, registrationId);
    } catch (error) {
        console.error("[v0] Error rejecting provider:", error);
        throw error;
    }
}
async function getPendingProviderRegistrations() {
    try {
        const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("status", "==", "pending"));
        const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
        return querySnapshot.docs.map((doc)=>({
                id: doc.id,
                ...doc.data()
            }));
    } catch (error) {
        console.error("[v0] Error fetching pending providers:", error);
        return [];
    }
}
async function getApprovedProviders() {
    try {
        const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("status", "==", "approved"));
        const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
        return querySnapshot.docs.map((doc)=>({
                id: doc.id,
                ...doc.data()
            }));
    } catch (error) {
        console.error("[v0] Error fetching approved providers:", error);
        return [];
    }
}
async function updateProviderDetails(providerId, updates) {
    try {
        console.log("[v0] Updating provider in Firebase:", providerId, updates);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations", providerId), {
            ...updates,
            updatedAt: new Date().toISOString()
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("provider_updated", "provider", `Provider updated: ${providerId} - Changes: ${Object.keys(updates).join(", ")}`, providerId);
    } catch (error) {
        console.error("[v0] Error updating provider:", error);
        throw error;
    }
}
async function deleteProviderFromFirebase(providerId) {
    try {
        console.log("[v0] Deleting provider from Firebase:", providerId);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations", providerId));
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("provider_deleted", "provider", `Provider deleted: ${providerId}`, providerId);
    } catch (error) {
        console.error("[v0] Error deleting provider:", error);
        throw error;
    }
}
async function getProviderAssignmentCounts() {
    try {
        console.log("[v0] Fetching assignment counts from Firebase...");
        const assignmentsSnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "assignments"));
        const counts = {};
        assignmentsSnapshot.docs.forEach((doc)=>{
            const data = doc.data();
            const providerId = data.providerId;
            const toiletIds = data.toiletIds || [];
            if (providerId) {
                counts[providerId] = (counts[providerId] || 0) + toiletIds.length;
            }
        });
        console.log("[v0] Assignment counts:", counts);
        return counts;
    } catch (error) {
        console.error("[v0] Error fetching assignment counts:", error);
        return {};
    }
}
async function createProvider(providerData) {
    try {
        console.log("[v0] Creating new provider in Firebase:", providerData);
        const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations"), {
            ...providerData,
            status: "approved",
            createdAt: new Date().toISOString(),
            submittedAt: new Date().toISOString(),
            approvedAt: new Date().toISOString()
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("provider_created", "provider", `Provider created: ${providerData.companyName || providerData.name}`, docRef.id);
        return docRef.id;
    } catch (error) {
        console.error("[v0] Error creating provider:", error);
        throw error;
    }
}
async function updateProviderPersonalDetails(providerId, details) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users", providerId), {
            fullName: details.fullName,
            companyName: details.company,
            currentLocation: details.currentLocation,
            phone: details.phoneNumber,
            personalDetailsCompleted: true,
            updatedAt: new Date().toISOString()
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations", providerId), {
            fullName: details.fullName,
            companyName: details.company,
            currentLocation: details.currentLocation,
            phoneNumber: details.phoneNumber,
            personalDetailsCompleted: true,
            updatedAt: new Date().toISOString()
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("provider_personal_details_updated", "provider", `Provider personal details completed: ${details.fullName} - Company: ${details.company}`, providerId);
    } catch (error) {
        console.error("[v0] Error updating provider personal details:", error);
        throw error;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase-assignment-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createAssignment",
    ()=>createAssignment,
    "deleteAssignment",
    ()=>deleteAssignment,
    "getAssignmentsByProvider",
    ()=>getAssignmentsByProvider,
    "getAssignmentsByToilet",
    ()=>getAssignmentsByToilet,
    "updateAssignment",
    ()=>updateAssignment
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/@firebase/firestore/dist/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/audit-logger.ts [app-client] (ecmascript)");
;
;
;
async function createAssignment(assignmentData) {
    try {
        const toiletDoc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "toilets", assignmentData.toiletId));
        const providerDoc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "providers", assignmentData.providerId));
        const toiletData = toiletDoc.exists() ? toiletDoc.data() : null;
        const providerData = providerDoc.exists() ? providerDoc.data() : null;
        const docRef = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "assignments"), {
            ...assignmentData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        const auditDetails = [
            `Toilet ID: ${assignmentData.toiletId}`,
            toiletData ? `Location: ${toiletData.location}` : "",
            toiletData ? `Owner: ${toiletData.owner}` : "",
            providerData ? `Provider: ${providerData.companyName || providerData.name}` : `Provider ID: ${assignmentData.providerId}`,
            providerData?.contactPerson ? `Contact: ${providerData.contactPerson}` : "",
            providerData?.phone ? `Phone: ${providerData.phone}` : ""
        ].filter(Boolean).join(" | ");
        await __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("assign_toilet", "toilet", `Toilet assigned to provider - ${auditDetails}`, docRef.id);
        return docRef.id;
    } catch (error) {
        console.error("[v0] Error creating assignment:", error);
        throw error;
    }
}
async function updateAssignment(assignmentId, updates) {
    try {
        const assignmentDoc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "assignments", assignmentId));
        const assignmentData = assignmentDoc.exists() ? assignmentDoc.data() : null;
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "assignments", assignmentId), {
            ...updates,
            updatedAt: new Date().toISOString()
        });
        const changeDetails = Object.keys(updates).map((key)=>`${key}: ${updates[key]}`).join(", ");
        await __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("reassign_toilet", "toilet", `Assignment updated - Changes: ${changeDetails}${assignmentData ? ` | Toilet: ${assignmentData.toiletId}` : ""}`, assignmentId);
    } catch (error) {
        console.error("[v0] Error updating assignment:", error);
        throw error;
    }
}
async function deleteAssignment(assignmentId) {
    try {
        const assignmentDoc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "assignments", assignmentId));
        const assignmentData = assignmentDoc.exists() ? assignmentDoc.data() : null;
        if (assignmentData) {
            const toiletDoc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "toilets", assignmentData.toiletId));
            const providerDoc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "providers", assignmentData.providerId));
            const toiletInfo = toiletDoc.exists() ? toiletDoc.data() : null;
            const providerInfo = providerDoc.exists() ? providerDoc.data() : null;
            const auditDetails = [
                `Toilet ID: ${assignmentData.toiletId}`,
                toiletInfo ? `Location: ${toiletInfo.location}` : "",
                toiletInfo ? `Owner: ${toiletInfo.owner}` : "",
                providerInfo ? `Provider: ${providerInfo.companyName || providerInfo.name}` : `Provider ID: ${assignmentData.providerId}`
            ].filter(Boolean).join(" | ");
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "assignments", assignmentId));
            await __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("unassign_toilet", "toilet", `Assignment removed - ${auditDetails}`, assignmentId);
        } else {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "assignments", assignmentId));
            await __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("unassign_toilet", "toilet", `Assignment deleted: ${assignmentId}`, assignmentId);
        }
    } catch (error) {
        console.error("[v0] Error deleting assignment:", error);
        throw error;
    }
}
async function getAssignmentsByProvider(providerId) {
    try {
        const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "assignments"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("providerId", "==", providerId));
        const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
        return querySnapshot.docs.map((doc)=>({
                id: doc.id,
                ...doc.data()
            }));
    } catch (error) {
        console.error("[v0] Error fetching provider assignments:", error);
        return [];
    }
}
async function getAssignmentsByToilet(toiletId) {
    try {
        const q = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "assignments"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("toiletId", "==", toiletId));
        const querySnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(q);
        return querySnapshot.docs.map((doc)=>({
                id: doc.id,
                ...doc.data()
            }));
    } catch (error) {
        console.error("[v0] Error fetching toilet assignments:", error);
        return [];
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/cleaning-record-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cleaningRecordService",
    ()=>cleaningRecordService
]);
class CleaningRecordService {
    records = [];
    addRecord(record) {
        const cleaningRecord = {
            ...record,
            id: `cleaning_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            timestamp: new Date().toISOString()
        };
        this.records.unshift(cleaningRecord);
        console.log("[v0] Cleaning record added:", cleaningRecord);
        return cleaningRecord;
    }
    getRecords() {
        return [
            ...this.records
        ];
    }
    getRecordsByToilet(toiletId) {
        return this.records.filter((r)=>r.toiletId === toiletId);
    }
    getRecordsByProvider(providerId) {
        return this.records.filter((r)=>r.providerId === providerId);
    }
    getRecordsByDate(date) {
        const dateStr = date.toISOString().split("T")[0];
        return this.records.filter((r)=>r.timestamp.startsWith(dateStr));
    }
    getLatestRecordForToilet(toiletId) {
        return this.records.find((r)=>r.toiletId === toiletId);
    }
}
const cleaningRecordService = new CleaningRecordService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase-auth.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "approveAdmin",
    ()=>approveAdmin,
    "approveProvider",
    ()=>approveProvider,
    "ensureUserDocument",
    ()=>ensureUserDocument,
    "getCurrentUserData",
    ()=>getCurrentUserData,
    "getPendingAdmins",
    ()=>getPendingAdmins,
    "getPendingProviders",
    ()=>getPendingProviders,
    "loginUser",
    ()=>loginUser,
    "logoutUser",
    ()=>logoutUser,
    "registerAdmin",
    ()=>registerAdmin,
    "registerProvider",
    ()=>registerProvider,
    "resetPassword",
    ()=>resetPassword
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/auth/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/node_modules/@firebase/auth/dist/esm/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/@firebase/firestore/dist/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/audit-logger.ts [app-client] (ecmascript)");
;
;
;
;
async function ensureUserDocument(uid, email, userType) {
    try {
        const userDocRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users", uid);
        const userDoc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])(userDocRef);
        if (!userDoc.exists()) {
            // Create user document if it doesn't exist
            const userData = {
                uid,
                email,
                displayName: email.split("@")[0],
                userType,
                fullName: email.split("@")[0],
                status: userType === "root" ? "approved" : "approved",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])(userDocRef, userData);
            console.log("[v0] Created user document for:", email);
            return userData;
        }
        return userDoc.data();
    } catch (error) {
        console.error("[v0] Error ensuring user document:", error);
        throw error;
    }
}
async function registerAdmin(adminData) {
    try {
        const userCredential = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createUserWithEmailAndPassword"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], adminData.email, adminData.password);
        const user = userCredential.user;
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateProfile"])(user, {
            displayName: adminData.fullName
        });
        const userData = {
            uid: user.uid,
            email: adminData.email,
            displayName: adminData.fullName,
            userType: "admin",
            fullName: adminData.fullName,
            phone: adminData.phoneNumber,
            employeeId: adminData.employeeId,
            department: adminData.department,
            position: adminData.position,
            status: "pending",
            contractType: adminData.contractType,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users", user.uid), userData);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "admin_registrations", user.uid), {
            ...adminData,
            uid: user.uid,
            status: "pending",
            submittedAt: new Date().toISOString()
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("admin_registration_submitted", "admin", `Admin registration submitted: ${adminData.fullName} (${adminData.email}) - Department: ${adminData.department}, Position: ${adminData.position}, Contract: ${adminData.contractType}`, user.uid);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
        console.log("[v0] Admin registered and signed out - awaiting approval");
        return {
            user,
            userData
        };
    } catch (error) {
        console.error("[v0] Admin registration error:", error);
        throw error;
    }
}
async function registerProvider(providerData) {
    try {
        const userCredential = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createUserWithEmailAndPassword"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], providerData.email, providerData.password);
        const user = userCredential.user;
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateProfile"])(user, {
            displayName: providerData.contactPerson
        });
        const userData = {
            uid: user.uid,
            email: providerData.email,
            displayName: providerData.contactPerson,
            userType: "provider",
            fullName: providerData.contactPerson,
            phone: providerData.phoneNumber,
            companyName: providerData.companyName,
            contactPerson: providerData.contactPerson,
            status: "pending",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users", user.uid), userData);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations", user.uid), {
            ...providerData,
            uid: user.uid,
            status: "pending",
            submittedAt: new Date().toISOString()
        });
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("provider_registration_submitted", "provider", `Provider registration submitted: ${providerData.companyName} - Contact: ${providerData.contactPerson} (${providerData.email})`, user.uid);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
        console.log("[v0] Provider registered and signed out - awaiting approval");
        return {
            user,
            userData
        };
    } catch (error) {
        console.error("[v0] Provider registration error:", error);
        throw error;
    }
}
async function loginUser(email, password) {
    try {
        const userCredential = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signInWithEmailAndPassword"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], email, password);
        const userData = await getCurrentUserData(userCredential.user.uid);
        if (userData) {
            __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].setCurrentUser({
                id: userData.uid,
                fullName: userData.fullName,
                type: userData.userType
            });
            // Now log the login event with proper user context
            await __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("user_login", "system", `User logged in: ${userData.fullName} (${email}) - Type: ${userData.userType}`, userCredential.user.uid);
        }
        return userCredential.user;
    } catch (error) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("login_failed", "system", `Failed login attempt for email: ${email}`);
        console.error("[v0] Login error:", error);
        throw error;
    }
}
async function logoutUser() {
    try {
        if (__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) {
            const userData = await getCurrentUserData(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser.uid);
            if (userData) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("user_logout", "system", `User logged out: ${userData.fullName} (${userData.email})`, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser.uid);
            }
        }
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
    } catch (error) {
        console.error("[v0] Logout error:", error);
        throw error;
    }
}
async function resetPassword(email) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sendPasswordResetEmail"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], email);
    } catch (error) {
        console.error("[v0] Password reset error:", error);
        throw error;
    }
}
async function getCurrentUserData(uid) {
    try {
        const userDoc = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users", uid));
        if (userDoc.exists()) {
            return userDoc.data();
        }
        return null;
    } catch (error) {
        console.error("[v0] Error fetching user data:", error);
        return null;
    }
}
async function approveAdmin(uid) {
    try {
        const userData = await getCurrentUserData(uid);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users", uid), {
            status: "approved",
            updatedAt: new Date().toISOString()
        }, {
            merge: true
        });
        // Update admin_registrations collection
        const adminRegQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "admin_registrations"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("uid", "==", uid));
        const adminRegSnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(adminRegQuery);
        if (!adminRegSnapshot.empty) {
            const adminRegDoc = adminRegSnapshot.docs[0];
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "admin_registrations", adminRegDoc.id), {
                status: "approved",
                approvedAt: new Date().toISOString()
            }, {
                merge: true
            });
        }
        if (userData) {
            __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("admin_approved", "admin", `Admin approved: ${userData.fullName} (${userData.email}) - Department: ${userData.department || "N/A"}`, uid);
        }
        console.log("[v0] Admin approved:", uid);
    } catch (error) {
        console.error("[v0] Error approving admin:", error);
        throw error;
    }
}
async function approveProvider(uid) {
    try {
        const userData = await getCurrentUserData(uid);
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users", uid), {
            status: "approved",
            updatedAt: new Date().toISOString()
        }, {
            merge: true
        });
        // Update provider_registrations collection
        const providerRegQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("uid", "==", uid));
        const providerRegSnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(providerRegQuery);
        if (!providerRegSnapshot.empty) {
            const providerRegDoc = providerRegSnapshot.docs[0];
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations", providerRegDoc.id), {
                status: "approved",
                approvedAt: new Date().toISOString()
            }, {
                merge: true
            });
        }
        if (userData) {
            __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("provider_approved", "provider", `Provider approved: ${userData.companyName || userData.fullName} - Contact: ${userData.fullName} (${userData.email})`, uid);
        }
        console.log("[v0] Provider approved:", uid);
    } catch (error) {
        console.error("[v0] Error approving provider:", error);
        throw error;
    }
}
async function getPendingAdmins() {
    try {
        const usersQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("userType", "==", "admin"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("status", "==", "pending"));
        const usersSnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(usersQuery);
        const pendingAdmins = [];
        for (const userDoc of usersSnapshot.docs){
            const userData = userDoc.data();
            // Get additional details from admin_registrations
            const adminRegQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "admin_registrations"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("uid", "==", userDoc.id));
            const adminRegSnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(adminRegQuery);
            if (!adminRegSnapshot.empty) {
                const adminRegData = adminRegSnapshot.docs[0].data();
                pendingAdmins.push({
                    id: userDoc.id,
                    uid: userDoc.id,
                    ...userData,
                    ...adminRegData
                });
            } else {
                pendingAdmins.push({
                    id: userDoc.id,
                    uid: userDoc.id,
                    ...userData
                });
            }
        }
        return pendingAdmins;
    } catch (error) {
        console.error("[v0] Error fetching pending admins:", error);
        return [];
    }
}
async function getPendingProviders() {
    try {
        const usersQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "users"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("userType", "==", "provider"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("status", "==", "pending"));
        const usersSnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(usersQuery);
        const pendingProviders = [];
        for (const userDoc of usersSnapshot.docs){
            const userData = userDoc.data();
            // Get additional details from provider_registrations
            const providerRegQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], "provider_registrations"), (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])("uid", "==", userDoc.id));
            const providerRegSnapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])(providerRegQuery);
            if (!providerRegSnapshot.empty) {
                const providerRegData = providerRegSnapshot.docs[0].data();
                pendingProviders.push({
                    id: userDoc.id,
                    uid: userDoc.id,
                    ...userData,
                    ...providerRegData
                });
            } else {
                pendingProviders.push({
                    id: userDoc.id,
                    uid: userDoc.id,
                    ...userData
                });
            }
        }
        return pendingProviders;
    } catch (error) {
        console.error("[v0] Error fetching pending providers:", error);
        return [];
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/lib/pdf-export.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "exportAuditLogsToPDF",
    ()=>exportAuditLogsToPDF,
    "filterLogsByTimeRange",
    ()=>filterLogsByTimeRange
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$jspdf$2f$dist$2f$jspdf$2e$es$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/jspdf/dist/jspdf.es.min.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$jspdf$2d$autotable$2f$dist$2f$jspdf$2e$plugin$2e$autotable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/jspdf-autotable/dist/jspdf.plugin.autotable.mjs [app-client] (ecmascript)");
;
;
function filterLogsByTimeRange(logs, timeRange) {
    const now = new Date();
    const startDate = new Date();
    switch(timeRange){
        case "daily":
            startDate.setHours(0, 0, 0, 0);
            break;
        case "weekly":
            startDate.setDate(now.getDate() - 7);
            break;
        case "monthly":
            startDate.setDate(now.getDate() - 30);
            break;
    }
    return logs.filter((log)=>{
        const logDate = new Date(log.timestamp);
        return logDate >= startDate && logDate <= now;
    });
}
async function loadLogoAsBase64() {
    return new Promise((resolve, reject)=>{
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = ()=>{
            const canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext("2d");
            if (ctx) {
                ctx.drawImage(img, 0, 0);
                resolve(canvas.toDataURL("image/png"));
            } else {
                reject(new Error("Failed to get canvas context"));
            }
        };
        img.onerror = ()=>reject(new Error("Failed to load logo"));
        img.src = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/city-of-cape-town-logo-r00soQ6jpwKRggOItYEzCPnsj9uBgL.png";
    });
}
async function exportAuditLogsToPDF(logs, category, timeRange) {
    const doc = new __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$jspdf$2f$dist$2f$jspdf$2e$es$2e$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
    const pageWidth = doc.internal.pageSize.getWidth();
    try {
        const logoBase64 = await loadLogoAsBase64();
        const logoSize = 30 // Logo size in mm
        ;
        doc.addImage(logoBase64, "PNG", (pageWidth - logoSize) / 2, 10, logoSize, logoSize);
    } catch (error) {
        console.error("Failed to load logo:", error);
    }
    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text("City of Cape Town", pageWidth / 2, 48, {
        align: "center"
    });
    doc.setFontSize(14);
    doc.text("Toilet Management System", pageWidth / 2, 56, {
        align: "center"
    });
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    doc.text(`Audit Log Report - ${category}`, pageWidth / 2, 64, {
        align: "center"
    });
    // Add time range info
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    const timeRangeText = timeRange === "daily" ? "Today" : timeRange === "weekly" ? "Last 7 Days" : "Last 30 Days";
    doc.text(`Time Range: ${timeRangeText}`, pageWidth / 2, 70, {
        align: "center"
    });
    // Prepare table data
    const tableData = logs.map((log)=>[
            new Date(log.timestamp).toLocaleString(),
            log.action,
            log.userFullName || log.adminName || "System",
            log.details || "-"
        ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$jspdf$2d$autotable$2f$dist$2f$jspdf$2e$plugin$2e$autotable$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(doc, {
        startY: 76,
        head: [
            [
                "Timestamp",
                "Action",
                "User",
                "Details"
            ]
        ],
        body: tableData,
        theme: "grid",
        headStyles: {
            fillColor: [
                139,
                195,
                74
            ],
            textColor: [
                255,
                255,
                255
            ],
            fontStyle: "bold"
        },
        styles: {
            fontSize: 9,
            cellPadding: 3
        },
        columnStyles: {
            0: {
                cellWidth: 40
            },
            1: {
                cellWidth: 45
            },
            2: {
                cellWidth: 40
            },
            3: {
                cellWidth: 65
            }
        },
        margin: {
            left: 10,
            right: 10
        }
    });
    // Add footer
    const finalY = doc.lastAutoTable.finalY || 50;
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`Generated on ${new Date().toLocaleString()} | Total Records: ${logs.length}`, pageWidth / 2, finalY + 10, {
        align: "center"
    });
    // Add page numbers
    const pageCount = doc.getNumberOfPages();
    for(let i = 1; i <= pageCount; i++){
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(`Page ${i} of ${pageCount}`, pageWidth - 20, doc.internal.pageSize.getHeight() - 10);
    }
    // Save the PDF
    const fileName = `audit-log-${category.toLowerCase()}-${timeRange}-${new Date().toISOString().split("T")[0]}.pdf`;
    doc.save(fileName);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/hooks/use-firebase-auth.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useFirebaseAuth",
    ()=>useFirebaseAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/auth/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/node_modules/@firebase/auth/dist/esm/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function useFirebaseAuth() {
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useFirebaseAuth.useEffect": ()=>{
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]) {
                setError("Firebase is not initialized. Please check your environment variables.");
                setLoading(false);
                return;
            }
            const unsubscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onAuthStateChanged"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], {
                "useFirebaseAuth.useEffect.unsubscribe": (currentUser)=>{
                    setUser(currentUser);
                    setLoading(false);
                }
            }["useFirebaseAuth.useEffect.unsubscribe"], {
                "useFirebaseAuth.useEffect.unsubscribe": (err)=>{
                    setError(err.message);
                    setLoading(false);
                }
            }["useFirebaseAuth.useEffect.unsubscribe"]);
            return ({
                "useFirebaseAuth.useEffect": ()=>unsubscribe()
            })["useFirebaseAuth.useEffect"];
        }
    }["useFirebaseAuth.useEffect"], []);
    return {
        user,
        loading,
        error
    };
}
_s(useFirebaseAuth, "PA9FxEY9xSNRrsSqaLtbYei52Hs=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/hooks/use-toast.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reducer",
    ()=>reducer,
    "toast",
    ()=>toast,
    "useToast",
    ()=>useToast
]);
// Inspired by react-hot-toast library
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;
const actionTypes = {
    ADD_TOAST: "ADD_TOAST",
    UPDATE_TOAST: "UPDATE_TOAST",
    DISMISS_TOAST: "DISMISS_TOAST",
    REMOVE_TOAST: "REMOVE_TOAST"
};
let count = 0;
function genId() {
    count = (count + 1) % Number.MAX_SAFE_INTEGER;
    return count.toString();
}
const toastTimeouts = new Map();
const addToRemoveQueue = (toastId)=>{
    if (toastTimeouts.has(toastId)) {
        return;
    }
    const timeout = setTimeout(()=>{
        toastTimeouts.delete(toastId);
        dispatch({
            type: "REMOVE_TOAST",
            toastId: toastId
        });
    }, TOAST_REMOVE_DELAY);
    toastTimeouts.set(toastId, timeout);
};
const reducer = (state, action)=>{
    switch(action.type){
        case "ADD_TOAST":
            return {
                ...state,
                toasts: [
                    action.toast,
                    ...state.toasts
                ].slice(0, TOAST_LIMIT)
            };
        case "UPDATE_TOAST":
            return {
                ...state,
                toasts: state.toasts.map((t)=>t.id === action.toast.id ? {
                        ...t,
                        ...action.toast
                    } : t)
            };
        case "DISMISS_TOAST":
            {
                const { toastId } = action;
                // ! Side effects ! - This could be extracted into a dismissToast() action,
                // but I'll keep it here for simplicity
                if (toastId) {
                    addToRemoveQueue(toastId);
                } else {
                    state.toasts.forEach((toast)=>{
                        addToRemoveQueue(toast.id);
                    });
                }
                return {
                    ...state,
                    toasts: state.toasts.map((t)=>t.id === toastId || toastId === undefined ? {
                            ...t,
                            open: false
                        } : t)
                };
            }
        case "REMOVE_TOAST":
            if (action.toastId === undefined) {
                return {
                    ...state,
                    toasts: []
                };
            }
            return {
                ...state,
                toasts: state.toasts.filter((t)=>t.id !== action.toastId)
            };
    }
};
const listeners = [];
let memoryState = {
    toasts: []
};
function dispatch(action) {
    memoryState = reducer(memoryState, action);
    listeners.forEach((listener)=>{
        listener(memoryState);
    });
}
function toast({ ...props }) {
    const id = genId();
    const update = (props)=>dispatch({
            type: "UPDATE_TOAST",
            toast: {
                ...props,
                id
            }
        });
    const dismiss = ()=>dispatch({
            type: "DISMISS_TOAST",
            toastId: id
        });
    dispatch({
        type: "ADD_TOAST",
        toast: {
            ...props,
            id,
            open: true,
            onOpenChange: (open)=>{
                if (!open) dismiss();
            }
        }
    });
    return {
        id: id,
        dismiss,
        update
    };
}
function useToast() {
    _s();
    const [state, setState] = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](memoryState);
    __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useToast.useEffect": ()=>{
            listeners.push(setState);
            return ({
                "useToast.useEffect": ()=>{
                    const index = listeners.indexOf(setState);
                    if (index > -1) {
                        listeners.splice(index, 1);
                    }
                }
            })["useToast.useEffect"];
        }
    }["useToast.useEffect"], [
        state
    ]);
    return {
        ...state,
        toast,
        dismiss: (toastId)=>dispatch({
                type: "DISMISS_TOAST",
                toastId
            })
    };
}
_s(useToast, "SPWE98mLGnlsnNfIwu/IAKTSZtk=");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$logo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/logo.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$hooks$2f$use$2d$firebase$2d$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/hooks/use-firebase-auth.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/auth/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/node_modules/firebase/node_modules/@firebase/auth/dist/esm/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/ui/label.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/ui/select.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$admin$2d$dashboard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/admin-dashboard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$provider$2d$mobile$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/provider-mobile.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$provider$2d$registration$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/provider-registration.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$admin$2d$registration$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/admin-registration.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$root$2d$dashboard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/components/root-dashboard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/audit-logger.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2d$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase-auth.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function Home() {
    _s();
    const [userType, setUserType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("admin");
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [providerData, setProviderData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        providerName: "",
        cleanerName: ""
    });
    const [showRegistration, setShowRegistration] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [pendingRegistrations, setPendingRegistrations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [showAdminRegistration, setShowAdminRegistration] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [pendingAdminRegistrations, setPendingAdminRegistrations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [approvedAdmins, setApprovedAdmins] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [adminFullName, setAdminFullName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [currentUser, setCurrentUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [auditLogs, setAuditLogs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const { user: firebaseUser, loading: authLoading, error: authError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$hooks$2f$use$2d$firebase$2d$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFirebaseAuth"])();
    const handleLogin = async (e)=>{
        e.preventDefault();
        setError("");
        setIsLoading(true);
        try {
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] || !__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isFirebaseInitialized"]) {
                setError("Firebase is not properly configured. Please add your Firebase credentials to the Vars section:\n" + "- NEXT_PUBLIC_FIREBASE_API_KEY\n" + "- NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN\n" + "- NEXT_PUBLIC_FIREBASE_PROJECT_ID\n" + "- NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET\n" + "- NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID\n" + "- NEXT_PUBLIC_FIREBASE_APP_ID");
                setIsLoading(false);
                return;
            }
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2d$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loginUser"])(email, password);
            console.log("[v0] User signed in:", email);
            const userData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2d$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCurrentUserData"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser?.uid || "");
            if (!userData) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
                setError("User account not found. Please contact support.");
                setIsLoading(false);
                return;
            }
            if (userData.userType !== userType) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
                const roleNames = {
                    root: "Root Administrator",
                    admin: "City Admin",
                    provider: "Provider/Cleaner"
                };
                setError(`Your credentials are for a ${roleNames[userData.userType]}. Please select "${roleNames[userData.userType]}" from the dropdown and try again.`);
                setIsLoading(false);
                return;
            }
            if (userData.status === "pending") {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
                setError("Your account is pending approval. Please wait for administrator approval before logging in.");
                setIsLoading(false);
                return;
            }
            if (userData.status === "rejected") {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
                setError("Your account registration was rejected. Please contact support for more information.");
                setIsLoading(false);
                return;
            }
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2d$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ensureUserDocument"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser?.uid || "", __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser?.email || email, userData.userType);
            console.log("[v0] User document verified/created in Firestore");
        } catch (err) {
            console.error("[v0] Login error:", err);
            let errorMessage = "Invalid credentials. Please try again.";
            if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
                errorMessage = "Invalid email or password. Please check your credentials and try again.";
            } else if (err.code === "auth/too-many-requests") {
                errorMessage = "Too many failed login attempts. Please try again later.";
            } else if (err.message) {
                errorMessage = err.message;
            }
            setError(errorMessage);
        } finally{
            setIsLoading(false);
        }
    };
    const handleLogout = async ()=>{
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2d$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logoutUser"])();
            setIsAuthenticated(false);
            setCurrentUser(null);
            setEmail("");
            setPassword("");
        } catch (err) {
            console.error("Logout error:", err);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            const fetchUserData = {
                "Home.useEffect.fetchUserData": async ()=>{
                    if (firebaseUser) {
                        try {
                            const userData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2d$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCurrentUserData"])(firebaseUser.uid);
                            if (userData) {
                                if (userData.status === "pending") {
                                    console.log("[v0] User account is pending approval - signing out");
                                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
                                    setIsAuthenticated(false);
                                    setCurrentUser(null);
                                    setError("Your account is pending approval. Please wait for administrator approval before logging in.");
                                    return;
                                }
                                if (userData.status === "rejected") {
                                    console.log("[v0] User account was rejected - signing out");
                                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$firebase$2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
                                    setIsAuthenticated(false);
                                    setCurrentUser(null);
                                    setError("Your account registration was rejected. Please contact support for more information.");
                                    return;
                                }
                                // Only set authenticated if status is "approved"
                                if (userData.status === "approved") {
                                    setIsAuthenticated(true);
                                    const userContext = {
                                        id: firebaseUser.uid,
                                        fullName: userData.fullName || firebaseUser.displayName || "User",
                                        type: userData.userType
                                    };
                                    setCurrentUser(userContext);
                                    setAdminFullName(userData.fullName || firebaseUser.displayName || "User");
                                    if (!__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"]["currentUser"]) {
                                        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].setCurrentUser(userContext);
                                    }
                                    console.log("[v0] User data loaded and approved:", userData);
                                }
                            } else {
                                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$firebase$2d$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ensureUserDocument"])(firebaseUser.uid, firebaseUser.email || "", userType);
                                setIsAuthenticated(true);
                                const userContext = {
                                    id: firebaseUser.uid,
                                    fullName: firebaseUser.displayName || "User",
                                    type: userType
                                };
                                setCurrentUser(userContext);
                                if (!__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"]["currentUser"]) {
                                    __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].setCurrentUser(userContext);
                                }
                            }
                        } catch (error) {
                            console.error("[v0] Error fetching user data:", error);
                        }
                    } else if (!authLoading) {
                        setIsAuthenticated(false);
                        setCurrentUser(null);
                    }
                }
            }["Home.useEffect.fetchUserData"];
            fetchUserData();
        }
    }["Home.useEffect"], [
        firebaseUser,
        authLoading,
        userType
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            const loadAuditLogs = {
                "Home.useEffect.loadAuditLogs": async ()=>{
                    if (isAuthenticated && currentUser?.type === "root") {
                        try {
                            console.log("[v0] Loading audit logs from Firebase...");
                            const logs = await __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].getLogsFromFirebase();
                            console.log("[v0] Loaded audit logs from Firebase:", logs.length);
                            setAuditLogs(logs);
                        } catch (error) {
                            console.error("[v0] Error loading audit logs:", error);
                        }
                    }
                }
            }["Home.useEffect.loadAuditLogs"];
            loadAuditLogs();
        }
    }["Home.useEffect"], [
        isAuthenticated,
        currentUser
    ]);
    const handleAdminRegistrationSubmit = (registrationData)=>{
        console.log("New admin registration:", registrationData);
        setPendingAdminRegistrations((prev)=>[
                ...prev,
                registrationData
            ]);
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("admin_registration", "admin", `New admin registration submitted: ${registrationData.fullName}`, registrationData.id);
    };
    const handleApproveAdmin = async (adminId)=>{
        try {
            const { approveAdmin } = await __turbopack_context__.A("[project]/Downloads/toiletmanagementsystem2221 (1)/lib/firebase-auth.ts [app-client] (ecmascript, async loader)");
            await approveAdmin(adminId);
            const admin = pendingAdminRegistrations.find((a)=>a.id === adminId);
            if (admin) {
                setApprovedAdmins((prev)=>[
                        ...prev,
                        {
                            ...admin,
                            status: "approved",
                            approvedAt: new Date().toISOString()
                        }
                    ]);
                setPendingAdminRegistrations((prev)=>prev.filter((a)=>a.id !== adminId));
                __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("admin_approved", "admin", `Admin approved: ${admin.fullName}`, adminId);
                alert(`Admin ${admin.fullName} has been approved and can now login.`);
            }
        } catch (error) {
            console.error("[v0] Error approving admin:", error);
            alert("Failed to approve admin. Please try again.");
        }
    };
    const handleRejectAdmin = (adminId)=>{
        const admin = pendingAdminRegistrations.find((a)=>a.id === adminId);
        if (admin) {
            setPendingAdminRegistrations((prev)=>prev.filter((a)=>a.id !== adminId));
            __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("admin_rejected", "admin", `Admin rejected: ${admin.fullName}`, adminId);
        }
    };
    const handleBackToLogin = ()=>{
        setShowRegistration(false);
        setShowAdminRegistration(false);
        setEmail("");
        setPassword("");
        setError("");
    };
    const handleProviderRegistrationSubmit = (registrationData)=>{
        console.log("[v0] New provider registration received:", registrationData);
        setPendingRegistrations((prev)=>[
                ...prev,
                registrationData
            ]);
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$lib$2f$audit$2d$logger$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auditLogger"].log("provider_registration", "provider", `New provider registration submitted: ${registrationData.companyName}`, registrationData.id);
    };
    if (showRegistration) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$provider$2d$registration$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProviderRegistration"], {
            onBack: handleBackToLogin,
            onRegistrationSubmit: handleProviderRegistrationSubmit
        }, void 0, false, {
            fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
            lineNumber: 280,
            columnNumber: 12
        }, this);
    }
    if (showAdminRegistration) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$admin$2d$registration$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdminRegistration"], {
            onBack: handleBackToLogin,
            onRegistrationSubmit: handleAdminRegistrationSubmit
        }, void 0, false, {
            fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
            lineNumber: 284,
            columnNumber: 12
        }, this);
    }
    if (isAuthenticated) {
        if (currentUser?.type === "root") {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$root$2d$dashboard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RootDashboard"], {
                onLogout: handleLogout,
                pendingAdminRegistrations: pendingAdminRegistrations,
                onApproveAdmin: handleApproveAdmin,
                onRejectAdmin: handleRejectAdmin,
                auditLogs: auditLogs
            }, void 0, false, {
                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                lineNumber: 290,
                columnNumber: 9
            }, this);
        } else if (currentUser?.type === "admin") {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$admin$2d$dashboard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdminDashboard"], {
                onLogout: handleLogout,
                pendingRegistrations: pendingRegistrations,
                adminFullName: adminFullName,
                currentUser: currentUser
            }, void 0, false, {
                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                lineNumber: 300,
                columnNumber: 9
            }, this);
        } else {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$provider$2d$mobile$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProviderMobile"], {
                onLogout: handleLogout,
                providerName: providerData.providerName,
                cleanerName: providerData.cleanerName,
                currentUser: currentUser
            }, void 0, false, {
                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                lineNumber: 309,
                columnNumber: 9
            }, this);
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex items-center justify-center p-4 relative",
        style: {
            backgroundImage: "url(/images/sud-africa-cape-town.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-black/40"
            }, void 0, false, {
                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                lineNumber: 330,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                className: "w-full max-w-md relative z-10 shadow-2xl",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                        className: "text-center space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$logo$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Logo"], {
                                className: "mx-auto mb-4"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                lineNumber: 335,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                className: "text-2xl font-bold text-slate-900",
                                children: "City of Cape Town"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                lineNumber: 336,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                                className: "text-slate-600",
                                children: "Toilet Management System"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                lineNumber: 337,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                        lineNumber: 334,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleLogin,
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                                htmlFor: "userType",
                                                children: "User Type"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                lineNumber: 342,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Select"], {
                                                value: userType,
                                                onValueChange: (value)=>setUserType(value),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectValue"], {}, void 0, false, {
                                                            fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                            lineNumber: 345,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                        lineNumber: 344,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                value: "root",
                                                                children: "Root Administrator"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                                lineNumber: 348,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                value: "admin",
                                                                children: "City Admin"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                                lineNumber: 349,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                value: "provider",
                                                                children: "Provider/Cleaner"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                                lineNumber: 350,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                        lineNumber: 347,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                lineNumber: 343,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                        lineNumber: 341,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                                htmlFor: "email",
                                                children: "Email Address"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                lineNumber: 355,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                id: "email",
                                                type: "email",
                                                placeholder: userType === "admin" ? "admin@capetown.gov.za" : userType === "root" ? "root@capetown.gov.za" : "your-registered-email@company.co.za",
                                                value: email,
                                                onChange: (e)=>setEmail(e.target.value),
                                                required: true
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                lineNumber: 356,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                        lineNumber: 354,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                                htmlFor: "password",
                                                children: "Password"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                lineNumber: 372,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                id: "password",
                                                type: "password",
                                                placeholder: "Enter your password",
                                                value: password,
                                                onChange: (e)=>setPassword(e.target.value),
                                                required: true
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                                lineNumber: 373,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                        lineNumber: 371,
                                        columnNumber: 13
                                    }, this),
                                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-sm text-red-600 bg-red-50 p-3 rounded-md",
                                        children: error
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                        lineNumber: 382,
                                        columnNumber: 23
                                    }, this),
                                    authError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-sm text-red-600 bg-red-50 p-3 rounded-md",
                                        children: [
                                            "Auth Error: ",
                                            authError
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                        lineNumber: 383,
                                        columnNumber: 27
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                        type: "submit",
                                        className: "w-full bg-blue-900 hover:bg-blue-800",
                                        disabled: isLoading,
                                        children: isLoading ? "Signing in..." : "Sign In"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                        lineNumber: 384,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                lineNumber: 340,
                                columnNumber: 11
                            }, this),
                            userType === "provider" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-6 pt-6 border-t border-slate-200",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center space-y-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-slate-600",
                                            children: "New provider? Register your company"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                            lineNumber: 392,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            className: "w-full border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent",
                                            onClick: ()=>setShowRegistration(true),
                                            children: "Register as Provider"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                            lineNumber: 393,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                    lineNumber: 391,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                lineNumber: 390,
                                columnNumber: 13
                            }, this),
                            userType === "admin" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-6 pt-6 border-t border-slate-200",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center space-y-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-slate-600",
                                            children: "Need administrative access?"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                            lineNumber: 407,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            className: "w-full border-blue-200 text-blue-700 hover:bg-blue-50 bg-transparent",
                                            onClick: ()=>setShowAdminRegistration(true),
                                            children: "Register as Admin"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                            lineNumber: 408,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                    lineNumber: 406,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                                lineNumber: 405,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                        lineNumber: 339,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
                lineNumber: 333,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/toiletmanagementsystem2221 (1)/app/page.tsx",
        lineNumber: 320,
        columnNumber: 5
    }, this);
}
_s(Home, "/Y3LfJCOmytsY7LgDN6msReqWio=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$toiletmanagementsystem2221__$28$1$292f$hooks$2f$use$2d$firebase$2d$auth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFirebaseAuth"]
    ];
});
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Downloads_toiletmanagementsystem2221%20%281%29_eb16c316._.js.map