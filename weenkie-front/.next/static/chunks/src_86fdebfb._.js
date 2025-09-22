(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/services/auth-token.service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EnumTokens",
    ()=>EnumTokens,
    "getAccessToken",
    ()=>getAccessToken,
    "removeFromStorage",
    ()=>removeFromStorage,
    "saveTokenStorage",
    ()=>saveTokenStorage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$js$2d$cookie$40$3$2e$0$2e$5$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/js-cookie@3.0.5/node_modules/js-cookie/dist/js.cookie.mjs [app-client] (ecmascript)");
;
var EnumTokens = /*#__PURE__*/ function(EnumTokens) {
    EnumTokens["ACCESS_TOKEN"] = "accessToken";
    EnumTokens["REFRESH_TOKEN"] = "refreshToken";
    return EnumTokens;
}({});
const getAccessToken = ()=>{
    const accessToken = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$js$2d$cookie$40$3$2e$0$2e$5$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get("accessToken");
    return accessToken !== null && accessToken !== void 0 ? accessToken : null;
};
const saveTokenStorage = (accessToken)=>{
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$js$2d$cookie$40$3$2e$0$2e$5$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].set("accessToken", accessToken, {
        domain: 'localhost',
        sameSite: 'strict',
        expires: 1
    });
};
const removeFromStorage = ()=>{
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$js$2d$cookie$40$3$2e$0$2e$5$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].remove("accessToken", {
        path: '/'
    });
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/api/error.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "errorCatch",
    ()=>errorCatch
]);
const errorCatch = (error)=>{
    var _error_response_data, _error_response;
    const message = error === null || error === void 0 ? void 0 : (_error_response = error.response) === null || _error_response === void 0 ? void 0 : (_error_response_data = _error_response.data) === null || _error_response_data === void 0 ? void 0 : _error_response_data.message;
    return message ? typeof error.response.data.message === 'object' ? message[0] : message : error.message;
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/auth.service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authService",
    ()=>authService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/interceptors.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/auth-token.service.ts [app-client] (ecmascript)");
;
;
class AuthService {
    async main(type, data) {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosClassic"].post("/auth/".concat(type), data);
        if (response.data.accessToken) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveTokenStorage"])(response.data.accessToken);
        return response;
    }
    async getNewTokens() {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosClassic"].post('/auth/login/access-token');
        if (response.data.accessToken) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["saveTokenStorage"])(response.data.accessToken);
        return response;
    }
    async logout() {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosClassic"].post('/auth/logout');
        if (response.data) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeFromStorage"])();
    }
}
const authService = new AuthService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/api/interceptors.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "axiosClassic",
    ()=>axiosClassic,
    "axiosWithAuth",
    ()=>axiosWithAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/auth-token.service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$12$2e$2$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/axios@1.12.2/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$error$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/error.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/auth.service.ts [app-client] (ecmascript)");
;
;
;
;
const options = {
    baseURL: 'http://localhost:4200/api',
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true
};
const axiosClassic = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$12$2e$2$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].create(options);
const axiosWithAuth = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$12$2e$2$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].create(options);
axiosWithAuth.interceptors.request.use((config)=>{
    const accessToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAccessToken"])();
    if ((config === null || config === void 0 ? void 0 : config.headers) && accessToken) {
        config.headers.Authorization = "Bearer ".concat(accessToken);
    }
    return config;
});
axiosWithAuth.interceptors.response.use((config)=>config, async (error)=>{
    var _error_response;
    const originalRequest = error.config;
    if (((error === null || error === void 0 ? void 0 : (_error_response = error.response) === null || _error_response === void 0 ? void 0 : _error_response.status) === 401 || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$error$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["errorCatch"])(error) === 'jwt expired' || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$error$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["errorCatch"])(error) === 'jwt must be provided') && error.config && !error.config._isRetry) {
        originalRequest._isRetry = true;
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authService"].getNewTokens();
            return axiosWithAuth.request(originalRequest);
        } catch (error) {
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$error$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["errorCatch"])(error) === 'jwt expired') (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeFromStorage"])();
        }
    }
    throw error;
});
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/stripe/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$3_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0_sass$40$1$2e$92$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.3_react-dom@19.1.0_react@19.1.0__react@19.1.0_sass@1.92.1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/interceptors.ts [app-client] (ecmascript)");
'use client';
;
;
function Page() {
    const onClick = async ()=>{
        try {
            // axiosWithAuth should already attach cookies/Authorization if configured
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosWithAuth"].post('/billing/checkout');
            console.log(res.data);
            console.log(res);
            // axios already parses JSON, so just access res.data
            window.location.href = res.data;
        } catch (err) {
            alert(err.message || 'Failed to start subscription');
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$3_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0_sass$40$1$2e$92$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        style: {
            maxWidth: 560,
            margin: '80px auto',
            padding: 16
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$3_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0_sass$40$1$2e$92$2e$1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: onClick,
            style: {
                padding: '10px 16px',
                cursor: 'pointer'
            },
            children: "Get subscription"
        }, void 0, false, {
            fileName: "[project]/src/app/stripe/page.tsx",
            lineNumber: 21,
            columnNumber: 4
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/stripe/page.tsx",
        lineNumber: 20,
        columnNumber: 3
    }, this);
}
_c = Page;
var _c;
__turbopack_context__.k.register(_c, "Page");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_86fdebfb._.js.map