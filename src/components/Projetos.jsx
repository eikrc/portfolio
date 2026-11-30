import { projects } from '../data.js'
import { FaGithub } from 'react-icons/fa'
export default function Projetos({ t, lang }) {
  return (
    <section id="projetos" className="pt-20">
      <h2 className="text-2xl font-extrabold text-neon">{t.projectsTitle}</h2>
      <ol className="mt-8 border-l border-line">
        {projects.map((p) => (
          <li key={p.name} className="relative mb-10 pl-6">
            <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-neon" aria-hidden="true" />
            <p className="text-sm text-dim">{p.period}</p>
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="mt-2 leading-relaxed">{p.desc[lang]}</p>
            <ul className="mt-3 flex flex-wrap gap-2 text-xs">
              {p.tech.map((x) => <li key={x} className="rounded border border-line px-2 py-1 text-neon">{x}</li>)}
            </ul>
            <div className="mt-4">
              {p.img ? <img src={p.img} alt={p.name} loading="lazy" className="w-full rounded border border-line" />
                : <div className="rounded border border-dashed border-line p-6 text-center text-sm text-dim">{t.noImg}</div>}
            </div>
            <a href={p.repo} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-neon underline underline-offset-4">
              <FaGithub aria-hidden="true" /> {t.repo}
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
