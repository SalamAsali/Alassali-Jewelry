import { ClerkProvider } from '@clerk/nextjs'

/**
 * The ready-made chain catalog is paused (its URLs redirect, see
 * lib/featureFlags.ts), but its inquiry modal reads the signed-in user with
 * Clerk's useUser(). Since the provider no longer wraps the whole site, it is
 * mounted here so the catalog works unchanged when the flag is flipped back.
 */
export default function ChainCatalogLayout({ children }: { children: React.ReactNode }) {
  return <ClerkProvider>{children}</ClerkProvider>
}
