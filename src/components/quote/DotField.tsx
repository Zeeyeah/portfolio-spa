'use client'

import { useEffect, useRef } from 'react'

type DotFieldProps = {
  className?: string
  /** Distance between dot centres, in CSS pixels. */
  spacing?: number
  /** RGB triplet, e.g. "255,255,255". */
  color?: string
  /** Radius of the cursor's influence, in CSS pixels. */
  reach?: number
}

/**
 * A living halftone grid: dots breathe on a slow wave and swell around the
 * cursor. Drawn on a 2D canvas in a single path per frame, and paused while
 * off-screen.
 */
export default function DotField({
  className,
  spacing = 16,
  color = '255,255,255',
  reach = 160,
}: DotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let raf = 0
    let visible = true

    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.tx = e.clientX - rect.left
      mouse.ty = e.clientY - rect.top
      if (mouse.x === -9999) {
        mouse.x = mouse.tx
        mouse.y = mouse.ty
      }
    }

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw)
      if (!visible) return

      mouse.x += (mouse.tx - mouse.x) * 0.08
      mouse.y += (mouse.ty - mouse.y) * 0.08

      const time = reduceMotion ? 0 : t * 0.0004
      const maxR = spacing * 0.46

      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = `rgb(${color})`
      ctx.beginPath()

      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          const wave =
            Math.sin(x * 0.011 + time * 2.2) * Math.cos(y * 0.014 - time * 1.6) +
            Math.sin((x + y) * 0.006 - time)
          const base = (wave * 0.25 + 0.5) * 0.32

          const dx = x - mouse.x
          const dy = y - mouse.y
          const pull = Math.exp(-Math.sqrt(dx * dx + dy * dy) / reach)

          const r = Math.min(base + pull * 0.85, 1) * maxR
          if (r < 0.35) continue

          ctx.moveTo(x + r, y)
          ctx.arc(x, y, r, 0, Math.PI * 2)
        }
      }

      ctx.fill()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    intersectionObserver.observe(canvas)

    resize()
    window.addEventListener('pointermove', onPointerMove)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [spacing, color, reach])

  return <canvas ref={canvasRef} className={className} style={{ width: '100%', height: '100%' }} aria-hidden />
}
