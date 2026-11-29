import { profile } from '../data.js'
export default function Sobre({ t }) {
  return (
    <section id="sobre" className="pt-16">
      <p className="text-dim">{profile.nick}@portfolio:~$ <span className="type text-neon">cat sobre.md</span></p>
      <h1 className="mt-6 text-3xl font-extrabold sm:text-5xl">{profile.name}</h1>
      <p className="mt-2 text-neon">{t.role}</p>
      <div className="mt-6 space-y-3 border-l-2 border-neon pl-4 leading-relaxed">
        {t.about.map((p) => <p key={p}>{p}</p>)}
      </div>
    </section>
  )
}
