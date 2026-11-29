import { experiences } from '../data.js'
export default function Experiencias({ t, lang }) {
  return (
    <section id="experiencias" className="pt-20">
      <h2 className="text-2xl font-extrabold text-neon">{t.expTitle}</h2>
      <div className="mt-6 space-y-4">
        {experiences.map((e) => (
          <article key={e.org} className="rounded border border-line bg-panel p-4">
            <p className="text-sm text-dim">{e.period}</p>
            <h3 className="font-semibold">{e.org}</h3>
            <p className="text-neon">{e.role[lang]}</p>
            <p className="mt-2 leading-relaxed">{e.desc[lang]}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
