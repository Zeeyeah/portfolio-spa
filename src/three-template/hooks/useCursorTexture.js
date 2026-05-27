import { useEffect, useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'

const CANVAS_SIZE = 512
const FADE_SPEED  = 0.04   // how fast trail fades (0 = never, 1 = instant)
const BLOB_RADIUS = 100    // cursor blob radius in canvas pixels
const BLOB_STRENGTH = 0.1  // peak brightness
const CLICK_WAVE_MAX_RADIUS = 200
const CLICK_WAVE_THICKNESS = 6
const CLICK_WAVE_SPEED = 1.8

function drawWaveRing(ctx, cx, cy, radius, aspect, thickness = 50) {
  ctx.save()
  ctx.filter = 'blur(10px)'
  ctx.globalCompositeOperation = 'screen'
  ctx.beginPath()
  ctx.strokeStyle = 'rgba(255,255,255, 0.3)'
  ctx.lineWidth = thickness
  ctx.ellipse(cx, cy, radius / aspect, radius, 0, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
}

export function useCursorTexture() {
  const { gl, size } = useThree()

  const aspect = size.width / size.height

  // Off-screen canvas
  const canvas  = useMemo(() => {
    const c = document.createElement('canvas')
    c.width  = CANVAS_SIZE
    c.height = CANVAS_SIZE
    return c
  }, [])

  const ctx     = useMemo(() => canvas.getContext('2d'), [canvas])
  const texture = useMemo(() => new THREE.CanvasTexture(canvas), [canvas])

  // Track mouse in normalized 0…1 space
  const mouse = useRef({ x: -999, y: -999, active: false })
  const introProgress = useRef(0)
  const clickWaves = useRef([])

  useEffect(() => {
    const rectFromEvent = (e) => gl.domElement.getBoundingClientRect()

    const onMove = (e) => {
      const rect = rectFromEvent(e)
      mouse.current = {
        x: (e.clientX - rect.left) / rect.width,
        y:  (e.clientY - rect.top) / rect.height, // flip Y for UV space
        active: true,
      }
    }
    const onLeave = () => { mouse.current.active = false }

    const onDown = (e) => {
      const rect = rectFromEvent(e)
      clickWaves.current.push({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
        progress: 0,
      })
    }

    gl.domElement.addEventListener('mousemove', onMove)
    gl.domElement.addEventListener('mouseleave', onLeave)
    gl.domElement.addEventListener('mousedown', onDown)
    return () => {
      gl.domElement.removeEventListener('mousemove', onMove)
      gl.domElement.removeEventListener('mouseleave', onLeave)
      gl.domElement.removeEventListener('mousedown', onDown)
    }
  }, [gl.domElement])

 useFrame((state, delta) => {

  // ---------------------------------------------------
  // Intro progress
  // ---------------------------------------------------

  introProgress.current = Math.min(
    introProgress.current + delta * 0.45,
    1
  )

  // ---------------------------------------------------
  // Fade previous frame
  // ---------------------------------------------------

  ctx.globalCompositeOperation = 'source-over'

  ctx.fillStyle = `rgba(0,0,0,${FADE_SPEED})`

  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)

const progress = introProgress.current

if (progress < 1) {
  const cx = CANVAS_SIZE * 0.5
  const cy = CANVAS_SIZE * 0.5
  const radius = progress * CANVAS_SIZE
  drawWaveRing(ctx, cx, cy, radius, aspect, 50)
}

  // ---------------------------------------------------
  // Click ripples
  // ---------------------------------------------------

  clickWaves.current = clickWaves.current.filter((wave) => {
    wave.progress = Math.min(wave.progress + delta * CLICK_WAVE_SPEED, 1)
    if (wave.progress >= 1) return false

    const cx = wave.x * CANVAS_SIZE
    const cy = wave.y * CANVAS_SIZE
    const radius = wave.progress * CLICK_WAVE_MAX_RADIUS

    drawWaveRing(ctx, cx, cy, radius, aspect, CLICK_WAVE_THICKNESS)
    return true
  })

  // ---------------------------------------------------
// Cursor paint
// ---------------------------------------------------

if (mouse.current.active) {

  const cx = mouse.current.x * CANVAS_SIZE
  const cy = mouse.current.y * CANVAS_SIZE

  const aspect = size.width / size.height

  // compensate for shader aspect stretch
  const radiusX = BLOB_RADIUS / aspect
  const radiusY = BLOB_RADIUS

  ctx.save()

  // softer falloff
  ctx.filter = 'blur(8px)'

  // -------------------------------------------------
  // Create radial gradient
  // -------------------------------------------------

  const grad = ctx.createRadialGradient(
    cx, cy, 0,
    cx, cy, radiusY
  )

  grad.addColorStop(
    0.0,
    'rgba(20,20,20,1.0)'
  )

  grad.addColorStop(
    0.35,
    'rgba(10,10,10, 0.5)'
  )

  grad.addColorStop(
    1.0,
    'rgba(10,10,10,0.0)'
  )

  ctx.globalCompositeOperation = 'screen'

  ctx.fillStyle = grad

  // -------------------------------------------------
  // Draw ellipse
  // -------------------------------------------------

  ctx.beginPath()

  ctx.ellipse(
    cx,
    cy,
    radiusX,
    radiusY,
    0,
    0,
    Math.PI * 2
  )

  ctx.fill()

  ctx.restore()
}

  texture.needsUpdate = true
})

  return texture
}
