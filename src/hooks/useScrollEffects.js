import { useEffect, useState } from 'react'

function useScrollEffects() {
  const [progress, setProgress] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    let frameId = null

    function updateScrollState() {
      if (frameId !== null) return

      frameId = window.requestAnimationFrame(() => {
        frameId = null
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight
        const nextProgress =
          scrollableHeight > 0
            ? Math.min(window.scrollY / scrollableHeight, 1)
            : 0

        setProgress(nextProgress)
        setShowBackToTop(window.scrollY > 560)
      })
    }

    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    updateScrollState()

    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
      if (frameId !== null) window.cancelAnimationFrame(frameId)
    }
  }, [])

  return { progress, showBackToTop }
}

export default useScrollEffects
