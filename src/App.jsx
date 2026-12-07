import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

import ScrollToTop from './components/ui/ScrollToTop'
import MainLayout from './layouts/MainLayout'
import NotFound from './pages/NotFound'

const PreviewHomeV4 = lazy(() => import('./pages/previewV4/PreviewHomeV4'))
const PreviewServicesV4 = lazy(() =>
  import('./pages/previewV4/PreviewServicesV4'),
)
const PreviewAboutV4 = lazy(() => import('./pages/previewV4/PreviewAboutV4'))
const PreviewPortfolioV4 = lazy(() =>
  import('./pages/previewV4/PreviewPortfolioV4'),
)
const PreviewContactV4 = lazy(() =>
  import('./pages/previewV4/PreviewContactV4'),
)

const Preview3D = lazy(() => import('./pages/Preview3D'))
const PreviewConvergence = lazy(() => import('./pages/PreviewConvergence'))
const PreviewNexusCore = lazy(() => import('./pages/PreviewNexusCore'))
const PreviewHorizonNexus = lazy(() => import('./pages/PreviewHorizonNexus'))
const HeroLab = lazy(() => import('./pages/HeroLab'))
const PreviewV4Layout = lazy(() => import('./layouts/PreviewV4Layout'))

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {import.meta.env.DEV && (
          <Route
            path="/hero-lab"
            element={
              <Suspense fallback={null}>
                <HeroLab />
              </Suspense>
            }
          />
        )}
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <Suspense fallback={null}>
                <PreviewHomeV4 />
              </Suspense>
            }
          />
          <Route
            path="services"
            element={
              <Suspense fallback={null}>
                <PreviewServicesV4 />
              </Suspense>
            }
          />
          <Route
            path="about"
            element={
              <Suspense fallback={null}>
                <PreviewAboutV4 />
              </Suspense>
            }
          />
          <Route
            path="portfolio"
            element={
              <Suspense fallback={null}>
                <PreviewPortfolioV4 />
              </Suspense>
            }
          />
          <Route
            path="contact"
            element={
              <Suspense fallback={null}>
                <PreviewContactV4 />
              </Suspense>
            }
          />
          {import.meta.env.DEV && (
            <>
              <Route
                path="preview-3d"
                element={
                  <Suspense fallback={null}>
                    <Preview3D />
                  </Suspense>
                }
              />
              <Route
                path="preview-convergence"
                element={
                  <Suspense fallback={null}>
                    <PreviewConvergence />
                  </Suspense>
                }
              />
              <Route
                path="preview-nexus-core"
                element={
                  <Suspense fallback={null}>
                    <PreviewNexusCore />
                  </Suspense>
                }
              />
              <Route
                path="preview-horizon"
                element={
                  <Suspense fallback={null}>
                    <PreviewHorizonNexus />
                  </Suspense>
                }
              />
              <Route
                path="preview-v4"
                element={
                  <Suspense fallback={null}>
                    <PreviewV4Layout />
                  </Suspense>
                }
              >
                <Route path="home" element={<PreviewHomeV4 />} />
                <Route path="services" element={<PreviewServicesV4 />} />
                <Route path="about" element={<PreviewAboutV4 />} />
                <Route path="portfolio" element={<PreviewPortfolioV4 />} />
                <Route path="contact" element={<PreviewContactV4 />} />
              </Route>
            </>
          )}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
