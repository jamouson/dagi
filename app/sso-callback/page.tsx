// =============================================================================
// File: app/sso-callback/page.tsx
// Description: OAuth redirect handler. Google (or any other OAuth provider)
//   bounces the user back here after they authorize. Clerk's
//   <AuthenticateWithRedirectCallback /> performs the token exchange,
//   activates the session, and routes the user onward.
//
//   Buttons in /sign-in and /sign-up call authenticateWithRedirect with
//   redirectUrl="/sso-callback" — this page is the missing other half.
// =============================================================================

"use client"

import { AuthenticateWithRedirectCallback } from "@clerk/nextjs"
import { RiLoader2Fill } from "@remixicon/react"

export default function SSOCallbackPage() {
  return (
    <>
      {/*
        Clerk handles everything: exchanges the OAuth code, creates or
        resumes the session, and redirects.
        - signInForceRedirectUrl / signUpForceRedirectUrl: where to land on success
        - *FallbackRedirectUrl: where to land if the flow can't complete
          (e.g. the user closed the popup, denied access, or the verification
          requires more steps like collecting an email).
      */}
      <AuthenticateWithRedirectCallback
        signInForceRedirectUrl="/dashboard"
        signUpForceRedirectUrl="/dashboard"
        signInFallbackRedirectUrl="/sign-in"
        signUpFallbackRedirectUrl="/sign-up"
      />

      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center space-y-4">
          <RiLoader2Fill className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">
            Finishing sign-in&hellip;
          </p>
        </div>
      </div>
    </>
  )
}