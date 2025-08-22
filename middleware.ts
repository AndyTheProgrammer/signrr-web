import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isPublicRoute = createRouteMatcher(['/login(.*)', '/signup(.*)', '/verify-otp(.*)']);


export default clerkMiddleware(async (auth, req) => {
  const { isAuthenticated } = await auth();
  const url = new URL(req.url);
  
  // If user is on a public route and is authenticated, redirect to dashboard
  if (isPublicRoute(req)) {
    if (isAuthenticated) {
      return Response.redirect(new URL('/dashboard', req.url));
    }
    return; // Allow access to public routes
  }

  // For protected routes, require authentication
  if (!isAuthenticated) {
    // Store the current URL for after sign-in
    const signInUrl = new URL('/login', req.url);
    signInUrl.searchParams.set('redirect_url', url.pathname);
    return Response.redirect(signInUrl);
  }

  // If user is authenticated and not on a public route, allow access
  return;
});


export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};