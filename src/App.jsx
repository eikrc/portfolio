import { useState } from 'react'
import { ui, profile } from './data.js'
import Header from './components/Header.jsx'
import Sobre from './components/Sobre.jsx'
import Projetos from './components/Projetos.jsx'
import Experiencias from './components/Experiencias.jsx'
import Contato from './components/Contato.jsx'

export default function App() {
  const [lang, setLang] = useState('pt')
  const t = ui[lang]
  return (
    <>
      <Header t={t} lang={lang} setLang={setLang} />
      <main className="mx-auto max-w-3xl px-5 pb-20">
        <Sobre t={t} />
        <Projetos t={t} lang={lang} />
        <Experiencias t={t} lang={lang} />
        <Contato t={t} />
      </main>
      <footer className="border-t border-line py-6 text-center text-sm text-dim">
        © {new Date().getFullYear()} {profile.nick}
      </footer>
    </>
  )
}
