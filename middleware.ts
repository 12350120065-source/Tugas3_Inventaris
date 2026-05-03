import { auth } from './auth';
 
export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
 
  // Redirect to login if accessing protected routes without auth
  if (!isLoggedIn && nextUrl.pathname.startsWith('/dashboard')) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('callbackUrl', nextUrl.pathname);
    return Response.redirect(loginUrl);
  }
 
  // Redirect to dashboard if already logged in and accessing login/register
  if (isLoggedIn && nextUrl.pathname.includes('/login')) {
    return Response.redirect(new URL('/dashboard', req.url));
  }
});
 
export const config = {
  matcher: ['/dashboard/:path*', '/login']
};

