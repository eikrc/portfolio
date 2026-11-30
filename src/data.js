// EDITE AQUI: todo o conteúdo do site fica neste arquivo.
export const profile = {
  name: 'Erick Calixto David Silva',
  nick: 'eikrc',
  github: 'https://github.com/eikrc',
  linkedin: 'https://www.linkedin.com/in/erick-calixto-david-silva-18592140a',
  email: 'erick.calixtods@gmail.com',
  whatsapp: '5531900000000', // número fictício: troque se quiser
}

export const ui = {
  pt: {
    nav: ['sobre', 'projetos', 'experiencias', 'contato'],
    navLabels: { sobre: 'Sobre mim', projetos: 'Projetos', experiencias: 'Experiências', contato: 'Contato' },
    role: 'Estudante de Engenharia de Software',
    about: [
      'Sou estudante do 2º período de Engenharia de Software e tenho interesse em cibersegurança.',
      'Gosto de entender como as coisas funcionam por trás: do protocolo da API ao banco de dados.',
      'Meu objetivo é construir sistemas seguros e, no futuro, atuar com segurança da informação.',
    ],
    projectsTitle: 'Projetos, do mais antigo ao mais recente',
    expTitle: 'Experiências',
    contactTitle: 'Contato',
    form: { name: 'Nome', email: 'E-mail', message: 'Mensagem', send: 'Enviar mensagem', sending: 'Enviando...',
      ok: 'Mensagem enviada. Respondo em breve.', fail: 'Não foi possível enviar. Tente novamente ou use o e-mail acima.',
      required: 'Campo obrigatório', invalid: 'E-mail inválido', short: 'Escreva pelo menos 10 caracteres' },
    repo: 'Ver no GitHub',
    noImg: 'Adicione um print ou GIF em public/projetos/',
  },
  en: {
    nav: ['sobre', 'projetos', 'experiencias', 'contato'],
    navLabels: { sobre: 'About', projetos: 'Projects', experiencias: 'Experience', contato: 'Contact' },
    role: 'Software Engineering student',
    about: [
      "I'm a 2nd-semester Software Engineering student interested in cybersecurity.",
      'I like understanding how things work under the hood: from the API protocol to the database.',
      'My goal is to build secure systems and, in the future, work in information security.',
    ],
    projectsTitle: 'Projects, oldest to newest',
    expTitle: 'Experience',
    contactTitle: 'Contact',
    form: { name: 'Name', email: 'Email', message: 'Message', send: 'Send message', sending: 'Sending...',
      ok: "Message sent. I'll reply soon.", fail: 'Could not send. Try again or use the email above.',
      required: 'Required field', invalid: 'Invalid email', short: 'Write at least 10 characters' },
    repo: 'View on GitHub',
    noImg: 'Add a screenshot or GIF in public/projetos/',
  },
}

// Ordem: do mais antigo ao mais recente. Confira datas e links dos repositórios.
export const projects = [
  { name: 'Clínica Veterinária (Java)', period: '2026',
    tech: ['Java', 'POO'], repo: 'https://github.com/eikrc', img: null,
    desc: { pt: 'Sistema de hospital veterinário com atendimento de pacientes, executável pelo terminal.',
            en: 'Veterinary hospital system with patient care, run from the terminal.' } },
  { name: 'Spring Boot FPI', period: '2026',
    tech: ['Java', 'Spring Boot'], repo: 'https://github.com/eikrc', img: null,
    desc: { pt: 'Projeto com Spring Boot que despertou meu interesse pelo back-end nas aulas do Rommel.',
            en: 'Spring Boot project that sparked my interest in back-end development.' } },
  { name: 'API Render (React)', period: '2026',
    tech: ['React', 'API REST', 'Render'], repo: 'https://github.com/eikrc', img: null,
    desc: { pt: 'Projeto em React para aprender mais, consumindo uma API hospedada no Render.',
            en: 'React project to learn more, consuming an API hosted on Render.' } },
]

export const experiences = [
  { org: 'Curso de Engenharia de Software', role: { pt: 'Estudante, 2º período', en: 'Student, 2nd semester' },
    period: '2026', desc: { pt: 'Projetos acadêmicos em Java, Spring Boot e React.', en: 'Academic projects in Java, Spring Boot and React.' } },
  { org: 'GitHub (eikrc)', role: { pt: 'Projetos pessoais', en: 'Personal projects' },
    period: '2026', desc: { pt: 'Estudos práticos de desenvolvimento web e bacrk-end.', en: 'Hands-on web and back-end studies.' } },
]
