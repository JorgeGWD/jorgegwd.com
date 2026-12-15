import React, { useEffect, useState } from 'react'
import './Typing.css'

const words = ['create', 'design', 'develop']
const period = 2000
const motionQuery = '(prefers-reduced-motion: reduce)'

const Typing = ({ ready }) => {
    const [text, setText] = useState(() => window.matchMedia(motionQuery).matches ? words[0] : '')

    useEffect(() => {
        if (!ready) return
        const motion = window.matchMedia(motionQuery)
        let timer
        let index = 0
        let word = ''
        let deleting = false
        let delay = 0

        function tick() {
            if (document.visibilityState !== 'visible' || motion.matches) return
            const full = words[index % words.length]
            word = deleting ? full.substring(0, word.length - 1) : full.substring(0, word.length + 1)
            setText(word)

            // Preserve the original typewriter's timings and word order.
            delay = 300 - Math.random() * 100
            if (deleting) delay /= 2
            if (!deleting && word === full) {
                delay = period
                deleting = true
            } else if (deleting && word === '') {
                deleting = false
                index++
                delay = 500
            }
            timer = window.setTimeout(tick, delay)
        }

        function resume() {
            window.clearTimeout(timer)
            if (motion.matches) {
                setText(words[0])
                return
            }
            if (document.visibilityState === 'visible') {
                setText(word)
                timer = window.setTimeout(tick, delay)
            }
        }

        motion.addEventListener('change', resume)
        document.addEventListener('visibilitychange', resume)
        resume()

        return () => {
            window.clearTimeout(timer)
            motion.removeEventListener('change', resume)
            document.removeEventListener('visibilitychange', resume)
        }
    }, [ready])

    return (
        <div className="typing">
            <h1>We can <span className="txt-rotate">{text}</span>
            <br/>
            great things together.</h1>
        </div>
    )
}

export default Typing
