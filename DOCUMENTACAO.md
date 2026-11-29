# Documentação: como tudo funciona

## 1. Visão geral
O site é uma página única (SPA) feita em React. O menu leva às seções por âncoras (`#sobre`, `#projetos`...). O botão PT/EN troca o idioma. Não existe back-end: o envio de e-mail é feito direto do navegador pelo EmailJS.

## 2. Arquivos
- `src/data.js`: **o único arquivo que você precisa editar para mudar conteúdo.** Textos PT/EN, projetos, experiências e contatos.
- `src/App.jsx`: guarda o idioma (`useState`) e repassa para os componentes.
- `components/Header.jsx`: menu fixo e botão de idioma.
- `components/Sobre.jsx`: apresentação com a animação de digitação (CSS em `index.css`).
- `components/Projetos.jsx`: lista `projects` de `data.js` como timeline vertical, na ordem do array (antigo → recente).
- `components/Experiencias.jsx`: cartões a partir de `experiences`.
- `components/Contato.jsx`: ícones + formulário. React Hook Form valida (nome obrigatório, e-mail válido, mensagem com 10+ caracteres) e o EmailJS envia.
- `tailwind.config.js`: cores do tema. Para trocar o neon, altere `neon: '#39ff88'`.

## 3. Como editar
- **Novo projeto:** adicione um objeto em `projects` (nome, período, tecnologias, repo, desc em pt/en).
- **Print ou GIF:** salve em `public/projetos/meu-projeto.png` e coloque `img: '/projetos/meu-projeto.png'`.
- **Datas e links:** hoje os projetos usam o link geral do seu GitHub. Troque pelo link de cada repositório.
- **WhatsApp:** troque `whatsapp` em `data.js` (formato `5531999999999`).

## 4. Configurar o formulário (EmailJS)
1. Crie uma conta grátis em emailjs.com.
2. **Email Services** → Add New Service (Gmail) → anote o **Service ID**.
3. **Email Templates** → Create New Template. Use as variáveis `{{name}}`, `{{email}}` e `{{message}}` no corpo. Em "To Email" coloque o seu e-mail. Anote o **Template ID**.
4. **Account** → copie a **Public Key**.
5. Local: copie `.env.example` para `.env` e preencha os três valores. Na Vercel, cadastre as mesmas variáveis (passo 6).

A chave pública do EmailJS fica visível no navegador, o que é normal. Nas configurações do EmailJS, limite o domínio permitido ao seu site para evitar abuso.

## 5. Rodar localmente
Instale o Node.js (versão LTS), abra o terminal na pasta e rode `npm install` e depois `npm run dev`.

## 6. Publicar na Vercel (grátis)
1. **GitHub:** crie um repositório novo (ex.: `portfolio`) em github.com/new.
2. No terminal, dentro da pasta do projeto:
   ```bash
   git init
   git add .
   git commit -m "Portfólio inicial"
   git branch -M main
   git remote add origin https://github.com/eikrc/portfolio.git
   git push -u origin main
   ```
3. Entre em vercel.com com **Continue with GitHub**.
4. **Add New → Project** → escolha o repositório `portfolio` → **Import**.
5. A Vercel detecta o Vite sozinha (Build: `npm run build`, Output: `dist`). Não mude nada.
6. Abra **Environment Variables** e adicione `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` e `VITE_EMAILJS_PUBLIC_KEY`.
7. Clique em **Deploy**. Em cerca de 1 minuto você recebe um link `https://portfolio-xxxx.vercel.app`.
8. Coloque o link no `README.md` (campo "Site publicado").

**Atualizações:** toda vez que você faz `git push`, a Vercel publica a nova versão sozinha.

Alternativa: GitHub Pages também serve, mas exige configurar `base` no `vite.config.js` e publicar a pasta `dist`. A Vercel é mais simples.

## 7. Checklist da entrega
- [ ] Wireframes no Figma (média fidelidade): Sobre, Projetos, Experiências, Contato.
- [ ] Prints ou GIFs de cada projeto.
- [ ] Links reais dos repositórios.
- [ ] Formulário testado com envio real.
- [ ] README conferido com o template da disciplina.
- [ ] Link publicado no README.
- [ ] Teste no celular.

## 8. Roteiro para a apresentação
- **Design:** terminal escuro + verde neon, fonte monoespaçada. Combina com o interesse em cibersegurança.
- **Arquitetura:** SPA em React/Vite, conteúdo separado em `data.js`, componentes por seção.
- **Idiomas:** um objeto `ui` com `pt` e `en`; o estado `lang` escolhe qual usar.
- **Formulário:** validação no cliente (React Hook Form) + EmailJS, sem servidor próprio.
- **Hospedagem:** Vercel ligada ao GitHub, com deploy automático e chaves em variáveis de ambiente.
