import { useLayoutEffect } from 'react'

// Adapted from the Wenas landing's one-shot scroll reveal (Home.tsx).
const selector = '.App [data-scroll-reveal]'

export default function useScrollReveal() {
  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const elements = [...document.querySelectorAll(selector)]
    if (motion.matches || !elements.length || !window.IntersectionObserver) return

    // Measure before applying the hidden starting state, as in Wenas.
    const initiallyVisible = elements.filter(element => {
      const rect = element.getBoundingClientRect()
      return rect.height > 0 && rect.width > 0 && rect.top < window.innerHeight && rect.bottom > 0
    })
    const root = document.documentElement
    let initialFrame = 0
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) reveal(entry.target)
      })
    }, { threshold: 0, rootMargin: '0px' })

    function reveal(element) {
      element.classList.add('is-revealed')
      observer.unobserve(element)
    }

    function handleFocus(event) {
      const element = event.target.closest?.(selector)
      if (element) reveal(element)
    }

    root.classList.add('scroll-reveal-ready')
    // Paint the initial state before revealing content already in the viewport.
    const frame = requestAnimationFrame(() => {
      initialFrame = requestAnimationFrame(() => {
        // Enable transitions only after the hidden state has been painted.
        // Otherwise adding the ready class can itself animate the hide.
        root.classList.add('scroll-reveal-active')
        initiallyVisible.forEach(reveal)
        elements.forEach(element => {
          if (!element.classList.contains('is-revealed')) observer.observe(element)
        })
      })
    })
    document.addEventListener('focusin', handleFocus)

    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(initialFrame)
      observer.disconnect()
      document.removeEventListener('focusin', handleFocus)
      root.classList.remove('scroll-reveal-ready', 'scroll-reveal-active')
      elements.forEach(element => element.classList.remove('is-revealed'))
    }
  }, [])
}
