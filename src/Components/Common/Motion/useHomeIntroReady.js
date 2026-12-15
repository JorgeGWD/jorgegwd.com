import { useEffect, useState } from 'react'

// A full page load and a visible tab are both required. Once started, the
// entrance never restarts when the user changes tabs.
export default function useHomeIntroReady() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let frame = 0
    let paintFrame = 0
    let started = false
    const canStart = () => document.readyState === 'complete' && document.visibilityState === 'visible'

    function cancelFrames() {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(paintFrame)
    }

    function detach() {
      window.removeEventListener('load', check)
      document.removeEventListener('visibilitychange', check)
    }

    function check() {
      cancelFrames()
      if (started || !canStart()) return
      frame = requestAnimationFrame(() => {
        paintFrame = requestAnimationFrame(() => {
          if (started || !canStart()) return
          started = true
          setReady(true)
          detach()
        })
      })
    }

    window.addEventListener('load', check)
    document.addEventListener('visibilitychange', check)
    check()

    return () => {
      cancelFrames()
      detach()
    }
  }, [])

  return ready
}
