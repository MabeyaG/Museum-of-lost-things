import '@fontsource/fraunces/400.css'
import '@fontsource/fraunces/400-italic.css'
import '@fontsource/inter-tight/400.css'
import '@fontsource/inter-tight/600.css'
import '@fontsource/jetbrains-mono/400.css'
import './styles/tokens.css'
import './styles/typography.css'
import './styles/global.css'
import './styles/grain.css'

import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './app/router'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { BookmarksProvider } from './context/BookmarksProvider'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BookmarksProvider>
        <RouterProvider router={router} future={{ v7_startTransition: true }} />
      </BookmarksProvider>
    </ErrorBoundary>
  </React.StrictMode>,
)
