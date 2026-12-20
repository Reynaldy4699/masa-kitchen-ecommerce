import { useEffect } from 'react'
import { AdminDashboard } from './components/AdminDashboard'
import { AmbientCanvas } from './components/AmbientCanvas'
import { AuthModal } from './components/AuthModal'
import { CartDrawer } from './components/CartDrawer'
import { CraftSection } from './components/CraftSection'
import { DishModal } from './components/DishModal'
import { ExperienceSection } from './components/ExperienceSection'
import { FooterSection } from './components/FooterSection'
import { HeroSection } from './components/HeroSection'
import { InspectionGuard } from './components/InspectionGuard'
import { MarqueeStrip } from './components/MarqueeStrip'
import { MenuSection } from './components/MenuSection'
import { Navbar } from './components/Navbar'
import { ReviewsSection } from './components/ReviewsSection'
import { SignatureSpotlight } from './components/SignatureSpotlight'
import { ToastContainer } from './components/ToastContainer'
import { UserDashboard } from './components/UserDashboard'
import { StoreProvider, useStore } from './context/StoreContext'
import type { SectionId } from './types'

function PageShell() {
  const { setActiveSection, activePortal, user } = useStore()

  useEffect(() => {
    if (activePortal !== 'store') return

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-section]')
    )
    if (!sections.length) return

    const updateActiveByViewport = () => {
      const viewportAnchor = window.innerHeight * 0.42
      let closestId: SectionId = 'hero'
      let smallestDistance = Number.POSITIVE_INFINITY

      for (const el of sections) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= viewportAnchor && rect.bottom >= viewportAnchor) {
          const id = el.dataset.section as SectionId | undefined
          if (id) {
            setActiveSection(id)
            return
          }
        }
        const dist = Math.abs(rect.top - viewportAnchor)
        if (dist < smallestDistance) {
          smallestDistance = dist
          const id = el.dataset.section as SectionId | undefined
          if (id) closestId = id
        }
      }

      setActiveSection(closestId)
    }

    updateActiveByViewport()
    window.addEventListener('scroll', updateActiveByViewport, { passive: true })
    window.addEventListener('resize', updateActiveByViewport)

    return () => {
      window.removeEventListener('scroll', updateActiveByViewport)
      window.removeEventListener('resize', updateActiveByViewport)
    }
  }, [setActiveSection, activePortal])

  return (
    <div className="relative min-h-screen select-none">
      <InspectionGuard />
      {activePortal === 'admin' && user?.role === 'admin' ? (
        <AdminDashboard />
      ) : activePortal === 'user' && user ? (
        <UserDashboard />
      ) : (
        <>
          <AmbientCanvas />
          <Navbar />

          <main>
            <HeroSection />
            <MarqueeStrip />
            <SignatureSpotlight />
            <MenuSection />
            <CraftSection />
            <ExperienceSection />
            <ReviewsSection />
          </main>

          <FooterSection />
        </>
      )}

      {/* Overlays & Interactive Modals (accessible across Storefront & Member Portal) */}
      <DishModal />
      <CartDrawer />
      <AuthModal />
      <ToastContainer />
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <PageShell />
    </StoreProvider>
  )
}
