// Dados fictícios enquanto não existe banco de dados.
// `hoursAgo` é relativo ao momento da renderização.
const POSTS = [
  { slug: "como-estruturar-um-projeto-nextjs", title: "Como estruturar um projeto Next.js do zero", author: "ana_dev", tabcoins: 42, comments: 12, hoursAgo: 3 },
  { slug: "postgres-vs-mysql-em-2026", title: "Postgres vs MySQL em 2026: qual escolher para um projeto novo?", author: "carlos", tabcoins: 37, comments: 25, hoursAgo: 7 },
  { slug: "pitch-meu-app-de-financas", title: "Pitch: criei um app de finanças pessoais open source", author: "julia_m", tabcoins: 28, comments: 9, hoursAgo: 11 },
  { slug: "migrations-sem-medo", title: "Migrations sem medo: guia prático com node-pg-migrate", author: "rafa", tabcoins: 25, comments: 6, hoursAgo: 20 },
  { slug: "testes-de-integracao-com-jest", title: "Testes de integração com Jest: o que aprendi quebrando produção", author: "beatriz", tabcoins: 19, comments: 14, hoursAgo: 26 },
  { slug: "por-que-uso-docker-no-dev", title: "Por que passei a usar Docker no ambiente de desenvolvimento", author: "lucas_s", tabcoins: 15, comments: 4, hoursAgo: 30 },
  { slug: "duvida-primeiro-emprego", title: "Dúvida: como conseguir o primeiro emprego como dev em 2026?", author: "pedro", tabcoins: 12, comments: 31, hoursAgo: 2 },
  { slug: "variaveis-de-ambiente-na-vercel", title: "Variáveis de ambiente na Vercel: erros comuns", author: "marina", tabcoins: 8, comments: 3, hoursAgo: 1 },
  { slug: "conventional-commits-na-pratica", title: "Conventional Commits na prática", author: "thiago", tabcoins: 6, comments: 2, hoursAgo: 0.5 },
];

export function getPosts(strategy = "relevant") {
  const posts = [...POSTS];
  if (strategy === "new") return posts.sort((a, b) => a.hoursAgo - b.hoursAgo);
  return posts.sort((a, b) => b.tabcoins - a.tabcoins);
}

export function timeAgo(hours) {
  if (hours < 1) return `${Math.round(hours * 60)} minutos atrás`;
  if (hours < 24) {
    const h = Math.round(hours);
    return `${h} ${h === 1 ? "hora" : "horas"} atrás`;
  }
  const d = Math.round(hours / 24);
  return `${d} ${d === 1 ? "dia" : "dias"} atrás`;
}
