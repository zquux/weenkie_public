import { NextRequest, NextResponse } from "next/server";
import { EnumTokens } from "./services/auth-token.service";
import { DASHBOARD_PAGES } from "./config/pages-url.config";


export async function middleware(request: NextRequest) {

    const refreshToken = request.cookies.get(EnumTokens.REFRESH_TOKEN)?.value
    const isInterviewPage = request.url.includes("/i/interviews");
    const isDashboardPage = request.url.includes('/i')
    const isAuthPage = request.url.includes('/auth')

    if (isAuthPage && refreshToken) {
        return NextResponse.redirect(new URL(DASHBOARD_PAGES.HOME, request.url))
    }

    if (isAuthPage) {
        return NextResponse.next()
    }

    if (!refreshToken) {
        return NextResponse.redirect(new URL('/auth', request.url))
    }
  
    
  return NextResponse.next();
}

export const config = {
  matcher: ['/i/:path*', '/auth/:path*', '/pricing/:path*'], 
};
