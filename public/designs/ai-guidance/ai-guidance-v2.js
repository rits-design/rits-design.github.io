const menu = document.querySelector('#primaryNav')
const toggle = document.querySelector('#navToggle')
function setMenu(open) {
  menu.classList.toggle('is-open', open)
  toggle.setAttribute('aria-expanded', String(open))
}
toggle.onclick = () => setMenu(!menu.classList.contains('is-open'))
menu.onclick = () => setMenu(false)
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    setMenu(false)
    toggle.focus()
  }
})
