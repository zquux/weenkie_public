(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["chunks/[root-of-the-server]__b6d07aba._.js",
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[project]/src/services/auth-token.service.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$js$2d$cookie$40$3$2e$0$2e$5$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/js-cookie@3.0.5/node_modules/js-cookie/dist/js.cookie.mjs [middleware-edge] (ecmascript)");
;
var EnumTokens = /*#__PURE__*/ function(EnumTokens) {
    EnumTokens["ACCESS_TOKEN"] = "accessToken";
    EnumTokens["REFRESH_TOKEN"] = "refreshToken";
    return EnumTokens;
}({});
const getAccessToken = ()=>{
    const accessToken = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$js$2d$cookie$40$3$2e$0$2e$5$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"].get("accessToken");
    return accessToken ?? null;
};
const saveTokenStorage = (accessToken)=>{
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$js$2d$cookie$40$3$2e$0$2e$5$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"].set("accessToken", accessToken, {
        domain: 'localhost',
        sameSite: 'strict',
        expires: 1
    });
};
const removeFromStorage = ()=>{
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$js$2d$cookie$40$3$2e$0$2e$5$2f$node_modules$2f$js$2d$cookie$2f$dist$2f$js$2e$cookie$2e$mjs__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"].remove("accessToken", {
        path: '/'
    });
};
}),
"[project]/src/config/pages-url.config.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DASHBOARD_PAGES",
    ()=>DASHBOARD_PAGES
]);
class DASHBOARD {
    root = '/i';
    HOME = this.root;
    TASKS = `${this.root}/tasks`;
    HABITS = `${this.root}/habits`;
    TIMER = `${this.root}/timer`;
    TIME_BLOCKING = `${this.root}/time-blocking`;
    INTERVIEWS = `${this.root}/interviews`;
    SETTINGS = `${this.root}/settings`;
    PRICING = `/pricing`;
}
const DASHBOARD_PAGES = new DASHBOARD();
}),
"[project]/src/api/error.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "errorCatch",
    ()=>errorCatch
]);
const errorCatch = (error)=>{
    const message = error?.response?.data?.message;
    return message ? typeof error.response.data.message === 'object' ? message[0] : message : error.message;
};
}),
"[project]/src/services/auth.service.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authService",
    ()=>authService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/interceptors.ts [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/auth-token.service.ts [middleware-edge] (ecmascript)");
;
;
class AuthService {
    async main(type, data) {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["axiosClassic"].post(`/auth/${type}`, data);
        if (response.data.accessToken) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["saveTokenStorage"])(response.data.accessToken);
        return response;
    }
    async getNewTokens() {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["axiosClassic"].post('/auth/login/access-token');
        if (response.data.accessToken) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["saveTokenStorage"])(response.data.accessToken);
        return response;
    }
    async logout() {
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["axiosClassic"].post('/auth/logout');
        if (response.data) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["removeFromStorage"])();
    }
}
const authService = new AuthService();
}),
"[project]/src/api/interceptors.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "axiosClassic",
    ()=>axiosClassic,
    "axiosWithAuth",
    ()=>axiosWithAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/auth-token.service.ts [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$12$2e$2$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/axios@1.12.2/node_modules/axios/lib/axios.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$error$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/error.ts [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/auth.service.ts [middleware-edge] (ecmascript)");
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
const axiosClassic = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$12$2e$2$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"].create(options);
const axiosWithAuth = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$axios$40$1$2e$12$2e$2$2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["default"].create(options);
axiosWithAuth.interceptors.request.use((config)=>{
    const accessToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["getAccessToken"])();
    if (config?.headers && accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});
axiosWithAuth.interceptors.response.use((config)=>config, async (error)=>{
    const originalRequest = error.config;
    if ((error?.response?.status === 401 || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$error$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["errorCatch"])(error) === 'jwt expired' || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$error$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["errorCatch"])(error) === 'jwt must be provided') && error.config && !error.config._isRetry) {
        originalRequest._isRetry = true;
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["authService"].getNewTokens();
            return axiosWithAuth.request(originalRequest);
        } catch (error) {
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$error$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["errorCatch"])(error) === 'jwt expired') (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["removeFromStorage"])();
        }
    }
    throw error;
});
;
}),
"[project]/src/middleware.ts [middleware-edge] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "config",
    ()=>config,
    "middleware",
    ()=>middleware
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$3_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0_sass$40$1$2e$92$2e$1$2f$node_modules$2f$next$2f$dist$2f$esm$2f$api$2f$server$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.3_react-dom@19.1.0_react@19.1.0__react@19.1.0_sass@1.92.1/node_modules/next/dist/esm/api/server.js [middleware-edge] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$3_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0_sass$40$1$2e$92$2e$1$2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@15.5.3_react-dom@19.1.0_react@19.1.0__react@19.1.0_sass@1.92.1/node_modules/next/dist/esm/server/web/exports/index.js [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/auth-token.service.ts [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$pages$2d$url$2e$config$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/config/pages-url.config.ts [middleware-edge] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/api/interceptors.ts [middleware-edge] (ecmascript)");
;
;
;
;
async function fetchRole() {
    const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$api$2f$interceptors$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["axiosWithAuth"].get("http://localhost:4200/api/user/profile");
    console.log(res.data);
    return res.data;
}
async function middleware(request) {
    const refreshToken = request.cookies.get(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$auth$2d$token$2e$service$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["EnumTokens"].REFRESH_TOKEN)?.value;
    const isInterviewPage = request.url.includes("/i/interviews");
    const isDashboardPage = request.url.includes('/i');
    const isAuthPage = request.url.includes('/auth');
    if (isAuthPage && refreshToken) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$3_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0_sass$40$1$2e$92$2e$1$2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$config$2f$pages$2d$url$2e$config$2e$ts__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["DASHBOARD_PAGES"].HOME, request.url));
    }
    if (isAuthPage) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$3_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0_sass$40$1$2e$92$2e$1$2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
    }
    if (!refreshToken) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$3_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0_sass$40$1$2e$92$2e$1$2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL('/auth', request.url));
    }
    if (isInterviewPage) {
        const user = fetchRole();
        console.log(user);
    // if (role !== "pro" && role !== "admin") {
    //   return NextResponse.redirect(new URL("/pricing", request.url));
    // }
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$15$2e$5$2e$3_react$2d$dom$40$19$2e$1$2e$0_react$40$19$2e$1$2e$0_$5f$react$40$19$2e$1$2e$0_sass$40$1$2e$92$2e$1$2f$node_modules$2f$next$2f$dist$2f$esm$2f$server$2f$web$2f$exports$2f$index$2e$js__$5b$middleware$2d$edge$5d$__$28$ecmascript$29$__["NextResponse"].next();
}
const config = {
    matcher: [
        '/i/:path*',
        '/auth/:path*',
        '/pricing/:path*'
    ]
};
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__b6d07aba._.js.map