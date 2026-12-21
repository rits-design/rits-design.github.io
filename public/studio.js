const studio = document.querySelector('.studio')
const stage = studio.querySelector('.set')
const props = [...stage.querySelectorAll('.prop')]
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)')

// Move the artwork independently so the links hold still under the pointer.
function point(x, y) {
  studio.style.setProperty('--light-x', (50 + 85 * x) + '%')
  studio.style.setProperty('--light-y', (50 + 85 * y) + '%')
  stage.style.setProperty('--rx', -10 * y + 'deg')
  stage.style.setProperty('--ry', 14 * x + 'deg')
  props.forEach((prop, i) => {
    const depth = 14 + i * 5
    prop.style.setProperty('--dx', x * depth + 'px')
    prop.style.setProperty('--dy', y * depth + 'px')
  })
}

studio.addEventListener('pointermove', event => {
  if (!motion.matches || event.pointerType === 'touch') return
  const rect = studio.getBoundingClientRect()
  point((event.clientX - rect.left) / rect.width - .5, (event.clientY - rect.top) / rect.height - .5)
})
studio.addEventListener('pointerleave', () => point(0, 0))
motion.addEventListener('change', () => point(0, 0))

const scenes = [...document.querySelectorAll('.scene')]
const chapters = document.querySelectorAll('.timeline button')
let current = 0

function showScene(index) {
  current = (index + scenes.length) % scenes.length
  scenes.forEach((scene, i) => {
    scene.hidden = current !== i
    chapters[i].setAttribute('aria-pressed', String(current === i))
  })
}

chapters.forEach((button, i) => button.addEventListener('click', () => showScene(i)))
document.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => showScene(current + Number(button.dataset.step)))
})
showScene(0)

const reel = document.querySelector('.scenes')
let startX
reel.addEventListener('pointerdown', event => {
  if (event.isPrimary && event.pointerType === 'touch' && !event.target.closest('a')) {
    startX = event.clientX
  }
})
reel.addEventListener('pointercancel', () => { startX = undefined })
reel.addEventListener('pointerup', event => {
  if (!event.isPrimary || startX === undefined) return
  const delta = startX - event.clientX
  if (Math.abs(delta) > 50) showScene(current + Math.sign(delta))
  startX = undefined
})
