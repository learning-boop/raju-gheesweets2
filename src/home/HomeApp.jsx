import { MotionConfig } from 'framer-motion'
import { StoreProvider } from '../store/StoreContext.jsx'
import CartDrawer from '../components/layout/CartDrawer.jsx'
import SearchOverlay from '../components/layout/SearchOverlay.jsx'
import Toast from '../components/layout/Toast.jsx'
import BottomNav from '../components/layout/BottomNav.jsx'
import BulkOrder from '../components/sections/BulkOrder.jsx'
import { AnnouncementBar, LuxFooter, LuxHeader } from './layout.jsx'
import { Bestsellers, ShopAll } from './catalog.jsx'
import { BoxFilm, Categories, Gallery, Gifting, Hero, Reviews, Story, StoreVisit, Trust } from './sections.jsx'

/*
 * The white, ivory and champagne-gold homepage.
 * Cart, search, WhatsApp checkout, the bulk-order form and the phone bottom
 * bar live in src/components and src/store; home.css re-colours them.
 */
export default function HomeApp() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <div className="lx">
          <a className="skip" href="#main">
            Skip to content
          </a>
          <AnnouncementBar />
          <LuxHeader />
          <main id="main">
            <Hero />
            <Trust />
            <Categories />
            <Bestsellers />
            <ShopAll />
            <BoxFilm />
            <Gifting />
            <BulkOrder />
            <Story />
            <Reviews />
            <StoreVisit />
            <Gallery />
          </main>
          <LuxFooter />
          <BottomNav />
          <CartDrawer />
          <SearchOverlay />
          <Toast />
        </div>
      </StoreProvider>
    </MotionConfig>
  )
}
