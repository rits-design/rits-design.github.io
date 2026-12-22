const gallery = document.querySelector('dialog')
const photos = [...document.querySelectorAll('.photo')]
const preview = gallery.querySelector('img')
let current = 0

function showPhoto(index) {
  current = (index + photos.length) % photos.length
  const photo = photos[current]
  const room = photo.closest('article')
  const image = photo.querySelector('img')
  preview.src = image.src
  preview.alt = image.alt
  gallery.querySelector('strong').textContent = room.querySelector('h2').textContent
  gallery.querySelector('.counter').textContent =
    room.querySelector('.location').textContent + ' · ' + (current + 1) + ' of ' + photos.length
  if (!gallery.open) gallery.showModal()
}

document.querySelector('#browse').addEventListener('click', () => showPhoto(0))
photos.forEach((button, index) => button.addEventListener('click', () => showPhoto(index)))
gallery.querySelector('.close').addEventListener('click', () => gallery.close())
gallery.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => showPhoto(current + Number(button.dataset.step)))
})
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1)
  if (event.key === 'ArrowRight') showPhoto(current + 1)
})
gallery.addEventListener('click', event => {
  if (event.target === gallery) gallery.close()
})
