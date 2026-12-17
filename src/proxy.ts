import {decrypt} from "@/features/auth/session";
import {NextRequest, NextResponse} from "next/server";

const protectedRoutes = ["/posts", "/topics", "/profile"]

export default async function proxy(req: NextRequest){
    const path = req.nextUrl.pathname
    const isProtectedRoute = protectedRoutes.includes(path)
    const session = await decrypt(req.cookies.get("session")?.value)
    const isLoggedIn = !!session?.userId

    if (path === "/"){
        return NextResponse.redirect(new URL(isLoggedIn ? "/posts" : "/auth", req.nextUrl))
    }
    if (path.startsWith("/auth") && isLoggedIn){
        return NextResponse.redirect(new URL("/posts", req.nextUrl))
    }
    if (isProtectedRoute && !isLoggedIn){
        return NextResponse.redirect(new URL("/auth", req.nextUrl))
    }
    return NextResponse.next()

}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}