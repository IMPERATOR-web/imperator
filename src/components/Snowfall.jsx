import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

/* Falling snow drawn on a fixed, click-through canvas over the whole page */
export default function Snowfall() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    // White flakes on dark backgrounds; soft blue-grey ones so they stay visible on white
    const color = theme === 'dark' ? '255, 255, 255' : '160, 182, 214'
    let width = 0
    let height = 0
    let flakes = []
    let frame = 0

    // Slightly bigger flakes on phones so they are easy to see on a small screen
    const isPhone = () => width < 640
    const makeFlake = (anywhere) => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -10,
      r: Math.random() * 2.6 + (isPhone() ? 1.6 : 1),
      speed: Math.random() * 0.8 + 0.4,
      drift: Math.random() * 0.6 - 0.3,
      swing: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.5 + 0.45,
    })

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const widthChanged = window.innerWidth !== width
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // On phones the address bar hiding fires resize; keep the flakes unless the width changed
      if (!widthChanged) return
      // Fewer flakes on small screens to keep phones smooth
      const count = isPhone() ? 60 : 110
      flakes = Array.from({ length: count }, () => makeFlake(true))
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const f of flakes) {
        f.swing += 0.01
        f.y += f.speed
        f.x += f.drift + Math.sin(f.swing) * 0.4
        if (f.y > height + 10) Object.assign(f, makeFlake(false))
        if (f.x > width + 10) f.x = -10
        if (f.x < -10) f.x = width + 10

        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color}, ${f.alpha})`
        ctx.fill()
      }
      frame = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [theme])

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />
}
