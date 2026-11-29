import { profile } from '../data.js'
export default function Header({ t, lang, setLang }) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
        <a href="#sobre" className="font-extrabold text-neon">{profile.nick}@portfolio</a>
        <ul className="flex flex-wrap gap-4">
          {t.nav.map((id) => (
            <li key={id}><a href={`#${id}`} className="text-dim hover:text-neon">{t.navLabels[id]}</a></li>
          ))}
        </ul>
        <button onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
          className="rounded border border-line px-2 py-1 text-neon hover:border-neon" aria-label="Mudar idioma / Change language">
          {lang === 'pt' ? 'EN' : 'PT'}
        </button>
      </nav>
    </header>
  )
}
