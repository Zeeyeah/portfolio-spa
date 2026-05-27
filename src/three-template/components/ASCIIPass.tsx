'use client'

import { useRef, useEffect, useCallback } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// ─── Charsets ────────────────────────────────────────────────────────────────

const CHARSETS = {
  ascii:   " .`'^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",
  name: 'arfa',
  dense:   ' .,:;i1tfLCG08@',
  blocks:  ' ░▒▓█',
  braille: ' ⠁⠂⠃⠄⠅⠆⠇⠈⠉⠊⠋⠌⠍⠎⠏⠐⠑⠒⠓⠔⠕⠖⠗⠘⠙⠚⠛⠜⠝⠞⠟⠠⠡⠢⠣⠤⠥⠦⠧⠨⠩⠪⠫⠬⠭⠮⠯⠰⠱⠲⠳⠴⠵⠶⠷⠸⠹⠺⠻⠼⠽⠾⠿',
  minimal: ' .:+*#@',
  matrix:  ' 012345678ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ',
} as const

export type CharsetKey = keyof typeof CHARSETS

// ─── Color modes ─────────────────────────────────────────────────────────────

export type ColorMode =
  | 'color'        // true RGB sampled from scene
  | 'monochrome'   // single tint color
  | 'green'        // classic terminal green
  | 'amber'        // classic terminal amber
  | 'inverted'    // inverted brightness, true RGB
  | 'purple'       // custom purple color

// ─── Props ───────────────────────────────────────────────────────────────────

export interface ASCIIPassProps {
  /** Character cell size in px. Smaller = more detail. Default: 10 */
  cellSize?: number
  /** Which character set to use. Default: 'ascii' */
  charset?: CharsetKey | string
  /** Color mode. Default: 'color' */
  colorMode?: ColorMode
  /** Tint color used in 'monochrome' mode. Default: '#ffffff' */
  tintColor?: string
  /** Font family for characters. Default: 'monospace' */
  font?: string
  /** Aspect ratio correction (height multiplier). Default: 1.8 */
  lineHeight?: number
  /** Skip rendering every N frames (1 = every frame). Default: 1 */
  frameSkip?: number
  /** Whether to render the underlying 3D canvas. Default: false */
  show3D?: boolean
}

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * ASCIIPass — drop this anywhere inside an R3F <Canvas>.
 * It renders the scene to a WebGLRenderTarget, reads pixels,
 * and redraws them as ASCII characters on a 2D overlay canvas.
 *
 * @example
 * <Canvas>
 *   <MyScene />
 *   <ASCIIPass cellSize={10} charset="ascii" colorMode="color" />
 * </Canvas>
 */
export function ASCIIPass({
  cellSize   = 10,
  charset    = 'ascii',
  colorMode  = 'color',
  tintColor  = '#ffffff',
  font       = 'monospace',
  lineHeight = 1.8,
  frameSkip  = 1,
  show3D     = false,
}: ASCIIPassProps) {
  const { gl, scene, camera, size } = useThree()

  const overlayRef  = useRef<HTMLCanvasElement | null>(null)
  const ctxRef      = useRef<CanvasRenderingContext2D | null>(null)
  const rtRef       = useRef<THREE.WebGLRenderTarget | null>(null)
  const bufRef      = useRef<Uint8Array | null>(null)
  const frameRef    = useRef(0)

  // Resolve charset string → char array
  const chars = useRef<string[]>([])
  useEffect(() => {
    const src = charset in CHARSETS
      ? CHARSETS[charset as CharsetKey]
      : charset
    chars.current = Array.from(src)
  }, [charset])

  // Create/update RenderTarget when size changes
  useEffect(() => {
    if (rtRef.current) rtRef.current.dispose()
    rtRef.current = new THREE.WebGLRenderTarget(size.width, size.height, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
    })
    bufRef.current = new Uint8Array(size.width * size.height * 4)
    return () => { rtRef.current?.dispose() }
  }, [size.width, size.height])

  // Create overlay canvas, append next to the WebGL canvas
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width  = size.width
    canvas.height = size.height
    canvas.style.cssText = [
      'position:absolute',
      'top:0',
      'left:0',
      'width:100%',
      'height:100%',
      'pointer-events:none',
    ].join(';')

    gl.domElement.parentElement?.appendChild(canvas)
    overlayRef.current = canvas
    ctxRef.current     = canvas.getContext('2d')

    // Optionally hide the underlying WebGL canvas
    if (!show3D) gl.domElement.style.opacity = '0'

    return () => {
      canvas.remove()
      gl.domElement.style.opacity = ''
    }
  }, [gl, show3D]) // eslint-disable-line react-hooks/exhaustive-deps

  // Resize overlay canvas when size changes
  useEffect(() => {
    if (!overlayRef.current) return
    overlayRef.current.width  = size.width
    overlayRef.current.height = size.height
  }, [size.width, size.height])

  // Per-frame pixel reader + ASCII renderer
  const renderASCII = useCallback(() => {
    const rt  = rtRef.current
    const ctx = ctxRef.current
    const buf = bufRef.current
    if (!rt || !ctx || !buf) return

    const { width: w, height: h } = size
    const charArr = chars.current
    if (!charArr.length) return

    // Render scene → texture
    gl.setRenderTarget(rt)
    gl.render(scene, camera)
    gl.setRenderTarget(null)

    // Read pixels (CPU — the only real cost)
    gl.readRenderTargetPixels(rt, 0, 0, w, h, buf)

    const cols = Math.floor(w / cellSize)
    const rows = Math.floor(h / (cellSize * lineHeight))
    const pw   = w / cols
    const ph   = h / rows

    ctx.clearRect(0, 0, w, h)
    ctx.font        = `${cellSize}px ${font}`
    ctx.textAlign   = 'center'
    ctx.textBaseline = 'middle'

    // Parse tint once
    let tintR = 255, tintG = 255, tintB = 255
    if (colorMode === 'monochrome') {
      const tmp = document.createElement('canvas').getContext('2d')!
      tmp.fillStyle = tintColor
      tmp.fillRect(0, 0, 1, 1)
      const d = tmp.getImageData(0, 0, 1, 1).data
      tintR = d[0]; tintG = d[1]; tintB = d[2]
    }

    for (let row = 0; row < rows; row++) {
      // WebGL y-axis is bottom-up, canvas is top-down
      const sy = Math.floor((rows - 1 - row + 0.5) * ph)
      for (let col = 0; col < cols; col++) {
        const sx = Math.floor((col + 0.5) * pw)
        const i  = (sy * w + sx) * 4
        let r = buf[i], g = buf[i + 1], b = buf[i + 2]

        const bright = (0.299 * r + 0.587 * g + 0.114 * b) / 255
        const invBright = 1 - bright

        // Character selection
        const intensity = colorMode === 'inverted' ? invBright : bright
        const charIdx   = Math.floor(intensity * (charArr.length - 1))
        const ch        = charArr[charIdx]

        // Color selection
        switch (colorMode) {
          case 'color':
            ctx.fillStyle = `rgb(${r},${g},${b})`
            break
          case 'inverted':
            ctx.fillStyle = `rgb(${r},${g},${b})`
            break
          case 'monochrome': {
            const v = Math.floor(bright * 255)
            ctx.fillStyle = `rgb(${Math.floor(tintR * bright)},${Math.floor(tintG * bright)},${Math.floor(tintB * bright)})`
            break
          }
          case 'green': {
            const v = Math.floor(bright * 255)
            ctx.fillStyle = `rgb(0,${v},${Math.floor(v * 0.3)})`
            break
          }
          case 'purple': {
  const v = Math.floor(bright * 255)

  const r = Math.floor(v * (191 / 255))
  const g = Math.floor(v * (64 / 255))
  const b = Math.floor(v * (191 / 255))

  ctx.fillStyle = `rgb(${r},${g},${b})`
  break
}
          case 'amber': {
            const v = Math.floor(bright * 255)
            ctx.fillStyle = `rgb(${v},${Math.floor(v * 0.6)},0)`
            break
          }
        }

        ctx.fillText(ch, col * pw + pw / 2, row * ph + ph / 2)
      }
    }
  }, [gl, scene, camera, size, cellSize, font, lineHeight, colorMode, tintColor])

  useFrame(() => {
    frameRef.current = (frameRef.current + 1) % frameSkip
    if (frameRef.current === 0) renderASCII()
  })

  // This component renders nothing into the R3F scene graph itself
  return null
}

export default ASCIIPass
