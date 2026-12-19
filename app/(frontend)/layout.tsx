import { Header } from '@/Header/Component'
import { Footer } from '@/Footer/Component'
import RevealObserver from '@/components/kit/RevealObserver'
import './globals.css'

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Header />
      <main id="main" className="flex-grow">{children}</main>
      <Footer />
      <RevealObserver />
    </div>
  )
}
