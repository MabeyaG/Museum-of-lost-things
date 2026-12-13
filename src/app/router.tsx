import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { App } from './App'

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })))
const CollectionPage = lazy(() => import('./pages/CollectionPage').then((module) => ({ default: module.CollectionPage })))
const ArtifactPage = lazy(() => import('./pages/ArtifactPage').then((module) => ({ default: module.ArtifactPage })))
const LeavePage = lazy(() => import('./pages/LeavePage').then((module) => ({ default: module.LeavePage })))
const MyCollectionPage = lazy(() => import('./pages/MyCollectionPage').then((module) => ({ default: module.MyCollectionPage })))
const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'collection', element: <CollectionPage /> },
      { path: 'collection/:slug', element: <ArtifactPage /> },
      { path: 'leave-something-behind', element: <LeavePage /> },
      { path: 'my-collection', element: <MyCollectionPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
], {
  future: {
    v7_relativeSplatPath: true,
  },
})
