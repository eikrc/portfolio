import { useState } from 'react'
import { useForm } from 'react-hook-form'
import emailjs from '@emailjs/browser'
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa'
import { profile } from '../data.js'

const links = [
  { label: 'E-mail', href: `mailto:${profile.email}`, Icon: FaEnvelope },
  { label: 'WhatsApp', href: `https://wa.me/${profile.whatsapp}`, Icon: FaWhatsapp },
  { label: 'LinkedIn', href: profile.linkedin, Icon: FaLinkedin },
  { label: 'GitHub', href: profile.github, Icon: FaGithub },
]
const field = 'mt-1 w-full rounded border border-line bg-panel p-2 focus:border-neon'

export default function Contato({ t }) {
  const f = t.form
  const [status, setStatus] = useState(null)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    try {
      await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        data, { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY })
      setStatus('ok'); reset()
    } catch { setStatus('fail') }
  }

  return (
    <section id="contato" className="pt-20">
      <h2 className="text-2xl font-extrabold text-neon">{t.contactTitle}</h2>
      <ul className="mt-6 flex gap-5 text-3xl">
        {links.map(({ label, href, Icon }) => (
          <li key={label}><a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className="text-dim hover:text-neon"><Icon /></a></li>
        ))}
      </ul>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-4">
        <label className="block">{f.name}
          <input className={field} {...register('name', { required: f.required })} />
          {errors.name && <span className="text-sm text-warn">{errors.name.message}</span>}
        </label>
        <label className="block">{f.email}
          <input type="email" className={field} {...register('email', { required: f.required, pattern: { value: /^\S+@\S+\.\S+$/, message: f.invalid } })} />
          {errors.email && <span className="text-sm text-warn">{errors.email.message}</span>}
        </label>
        <label className="block">{f.message}
          <textarea rows="5" className={field} {...register('message', { required: f.required, minLength: { value: 10, message: f.short } })} />
          {errors.message && <span className="text-sm text-warn">{errors.message.message}</span>}
        </label>
        <button disabled={isSubmitting} className="rounded bg-neon px-5 py-2 font-semibold text-bg hover:opacity-90 disabled:opacity-50">
          {isSubmitting ? f.sending : f.send}
        </button>
        {status && <p role="status" className={status === 'ok' ? 'text-neon' : 'text-warn'}>{status === 'ok' ? f.ok : f.fail}</p>}
      </form>
    </section>
  )
}
