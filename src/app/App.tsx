import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { Grain } from '../components/layout/Grain'

export function App() {
  return (
    <div data-grain>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Suspense fallback={<div className="route-loading" role="status">Opening the catalogue…</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Grain />
    </div>
  )
}
