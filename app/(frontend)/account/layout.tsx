import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

/**
 * Clerk's client SDK is only needed by the account area (sign-in, profile,
 * sign-out), so the provider is mounted here rather than in the root layout.
 * Public pages stay free of clerk-js; middleware and server-side auth() calls
 * are unaffected because they do not depend on the provider.
 */
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <ClerkProvider>{children}</ClerkProvider>
}
