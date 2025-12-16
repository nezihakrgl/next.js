import { NextResponse } from "next/server";
export function middleware (){
    console.log("Middleware...");
    return NextResponse.redirect(new URL ("/iletişim" , request.url));

   // return NextResponse.next();
}
export const config ={
    matcher: "/api/profile"
   // matcher: "/api/:path*",

};