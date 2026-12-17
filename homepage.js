const root = document.documentElement
const nav = document.querySelector('nav')
const menuButton = document.querySelector('.hamburger')
const languages = document.querySelectorAll('[data-lang]')
const sections = [...document.querySelectorAll('main > section')]
const here = new URL(location.href)
function setLanguage(lang) {
  const zh = lang === 'zh-CN' || lang === 'zh'
  root.lang = zh ? 'zh-CN' : 'en'
  document.title = zh ? '谢润志 · Runzhi Xie | 西安电子科技大学' : 'Runzhi Xie · 谢润志 | Xidian University'
  for (const button of languages) button.setAttribute('aria-pressed', button.dataset.lang === root.lang)
}
setLanguage(
  here.searchParams.get('lang') ||
    localStorage.getItem('language') ||
    (navigator.language.startsWith('zh') ? 'zh-CN' : 'en'),
)
for (const button of languages) {
  button.onclick = () => {
    const block = [...document.querySelectorAll('main > section, #bio, article, .degree')]
      .filter((s) => s.getBoundingClientRect().top < 115)
      .at(-1)
    const offset = block?.getBoundingClientRect().top
    setLanguage(button.dataset.lang)
    localStorage.setItem('language', root.lang)
    const url = new URL(location.href)
    url.searchParams.set('lang', root.lang)
    history.replaceState(null, '', url)
    if (block && window.scrollY > 30)
      window.scrollBy({ top: block.getBoundingClientRect().top - offset, behavior: 'instant' })
    highlight()
  }
}
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', open)
  nav.classList.toggle('open', open)
}
menuButton.onclick = () => setMenu(!nav.classList.contains('open'))
document.addEventListener('click', (e) => {
  if (!menuButton.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menuButton.focus()
  }
})
function highlight() {
  let current = sections.filter((s) => s.getBoundingClientRect().top <= 145).at(-1) || sections[0]
  // The final two sections can both fit on screen when a visitor follows an anchor.
  if (window.scrollY + innerHeight >= root.scrollHeight - 3) {
    const target = sections.find((s) => '#' + s.id === location.hash)
    current = target && target.getBoundingClientRect().top >= -2 ? target : sections.at(-1)
  }
  for (const link of nav.children) {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', highlight, { passive: true })
window.addEventListener('hashchange', highlight)
window.addEventListener('resize', highlight)
highlight()
