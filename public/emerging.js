// Each surface uses the same point order so the shapes can interpolate.
const canvas = document.querySelector('.sculpture canvas')
const ctx = canvas.getContext('2d')
const buttons = [...document.querySelectorAll('.sculpture button')]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const { sin, cos, PI } = Math
const points = []
const palette = []
const columns = 216
const rows = 40
const lensPoints = 88 * 10

// A rounded visor, curved around the face and cut away at the nose.
function visor(x, y, depth) {
  const bridge = .42 * Math.exp(-5*x*x) * Math.max(0, y)
  return [x, y + .2 - bridge, depth - .1*x*x]
}

function headset(index) {
  if (index < 64 * 32) {
    const u = (index % 64) / 31.5 - 1
    const v = Math.floor(index / 64) / 15.5 - 1
    return visor(2.32*u, 1.04*v*(1 - .37*u**8), 2.45 - .12*v*v)
  }
  index -= 64 * 32
  // Trace the casing in sixteen rounded rectangular loops.
  if (index < 128 * 16) {
    const angle = 2 * PI * (index % 128) / 128
    const back = Math.floor(index / 128) / 15
    const radius = (1 - .08*back + .045*sin(PI*back)) /
      (cos(angle)**4 + sin(angle)**4)**.25
    return visor(2.42*radius*cos(angle), 1.12*radius*sin(angle), 2.3 - 1.32*back)
  }
  index -= 128 * 16
  // Side band curves around the back of the head.
  if (index < 144 * 14) {
    const angle = -.58 + (PI + 1.16) * (index % 144) / 143
    const edge = Math.floor(index / 144) / 13 - .5
    return [2.29*cos(angle), .08 + edge*(.72 + .34*sin(angle)), -2.8*sin(angle)]
  }
  index -= 144 * 14
  // Overhead strap.
  if (index < 96 * 8) {
    const angle = PI * (index % 96) / 95
    return [(Math.floor(index / 96)/7 - .5)*.72, -.1 - 2.08*sin(angle), 2.12*cos(angle) - .67]
  }
  index -= 96 * 8
  // Two concentric eyepieces on the inside of the visor.
  const side = index < lensPoints ? -1 : 1
  const angle = 2 * PI * (index % 88) / 88
  const ring = Math.floor(index % lensPoints / 88)
  const radius = .48 + ring * .032
  return [side*1.08 + radius*cos(angle), .18 + radius*sin(angle), .43 + .03*ring]
}

for (let i = 0; i < columns; i++) {
  const u = i / columns
  const t = u * 2 * PI
  palette.push(`hsl(${244 + 76*cos(t + .7)} 100% 68%)`)
  for (let j = 0; j < rows; j++) {
    const v = j / rows
    const a = v * 2 * PI
    const lat = (v - .5) * PI
    points.push([
      headset(points.length),
      [(u-.5)*6, sin(2*t + a)*.72 + .48*cos(2*a) + 1.6*(v-.5), (v-.5)*4],
      [2.84*cos(lat)*cos(t), 2.84*sin(lat), 2.84*cos(lat)*sin(t)]
    ])
  }
}

let selected = 0
let yaw = -.58
let pitch = -.38
let frame
let start = 0
let from = null
let headsetWeight = 1, startWeight = 1
const visible = points.map(p => [...p[0]])

let dx = 0, dy = 0
const idleSpeed = 2 * PI / 100
let spinX = reduced.matches ? 0 : idleSpeed, spinY = 0
let last
let inView = false
let previousTime

function rotate(time) {
  // Accumulate pointer travel per frame so mouse polling rate doesn't affect torque.
  const dt = previousTime == null ? 1 / 60 : Math.min(.05, Math.max(.001, (time - previousTime) / 1000))
  previousTime = time
  if (reduced.matches) {
    spinX = spinY = 0
    yaw += dx * .012
    pitch -= dy * .012
  } else {
    if (dx || dy) {
      // Gradually approach the pointer speed, capped at 2.4 radians per second.
      const gain = Math.min(.005 / dt, 2.4 / Math.hypot(dx, dy))
      const response = 1 - Math.exp(-dt / .34)
      spinX += (dx * gain - spinX) * response
      spinY += (dy * gain - spinY) * response
    } else {
      const friction = Math.exp(-dt / .9)
      const target = last ? 0 : idleSpeed
      spinX = target + (spinX - target) * friction
      spinY *= friction
      if (Math.hypot(spinX - target, spinY) < .003) {
        spinX = target
        spinY = 0
      }
    }
    yaw += spinX * dt
    pitch -= spinY * dt
  }
  dx = dy = 0
}

function draw(time) {
  rotate(time)
  const progress = !from || reduced.matches ? 1 : Math.max(0, Math.min(1, (time-start)/650))
  if (progress === 1) from = null
  const mix = progress * progress * (3 - 2*progress)
  const w = canvas.width, h = canvas.height
  const scale = Math.min(w, h) / 7.8
  const cy = cos(yaw), sy = sin(yaw), cx = cos(pitch), sx = sin(pitch)
  // The glass obscures the eyepieces when the visor faces the viewer.
  headsetWeight = startWeight + mix * (Number(selected === 0) - startWeight)
  const lensOpacity = 1 - .94 * headsetWeight * Math.min(1, Math.max(0, cy*cx*1.6))
  ctx.clearRect(0, 0, w, h)
  ctx.globalCompositeOperation = 'lighter'
  for (let i = 0; i < points.length; i++) {
    const dest = points[i][selected]
    const p = progress === 1 ? dest : visible[i]
    if (progress < 1) {
      for (let n = 0; n < 3; n++) p[n] = from[i][n] + mix * (dest[n]-from[i][n])
    }
    const x = cy*p[0] + sy*p[2]
    const z = cy*p[2] - sy*p[0]
    const y = cx*p[1] - sx*z
    const depth = cx*z + sx*p[1]
    const perspective = 14 / (14 - depth)
    const size = scale * .036 * perspective
    if (i % rows === 0) ctx.fillStyle = palette[i/rows]
    const lens = i >= points.length - 2*lensPoints
    ctx.globalAlpha = (.47 + depth * .12) * (lens ? lensOpacity : 1)
    ctx.fillRect(w/2 + scale*x*perspective, h/2 + scale*y*perspective, size, size)
  }
  frame = progress < 1 || spinX || spinY ? requestAnimationFrame(draw) : null
}

function refresh() {
  if (inView && !frame) {
    previousTime = null
    frame = requestAnimationFrame(draw)
  }
}

new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting
  if (inView) refresh()
  else {
    cancelAnimationFrame(frame)
    frame = null
  }
}).observe(canvas)
reduced.addEventListener('change', refresh)

new ResizeObserver(() => {
  const ratio = Math.min(1.6, devicePixelRatio)
  canvas.width = canvas.clientWidth * ratio
  canvas.height = canvas.clientHeight * ratio
  refresh()
}).observe(canvas)

buttons.forEach((button, index) => button.addEventListener('click', () => {
  from = from ? visible.map(p => [...p]) : points.map(p => p[selected])
  startWeight = headsetWeight
  selected = index
  start = performance.now()
  buttons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)))
  refresh()
}))

canvas.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') last = event
})
canvas.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return
  canvas.setPointerCapture(event.pointerId)
  last = event
})
canvas.addEventListener('pointermove', event => {
  if (!event.isPrimary || last?.pointerId !== event.pointerId) return
  const hovering = event.pointerType === 'mouse' && !reduced.matches
  if (!hovering && !canvas.hasPointerCapture(event.pointerId)) return
  dx += event.clientX - last.clientX
  dy += event.clientY - last.clientY
  last = event
  refresh()
})
canvas.addEventListener('pointerleave', () => {
  last = null
  refresh()
})
canvas.addEventListener('keydown', event => {
  if (!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(event.key)) return
  event.preventDefault()
  if (event.key === 'ArrowRight') yaw += .2
  if (event.key === 'ArrowLeft') yaw -= .2
  if (event.key === 'ArrowDown') pitch -= .2
  if (event.key === 'ArrowUp') pitch += .2
  refresh()
})
