# clone-tabnews-ia

Reimplementação do [TabNews](https://www.tabnews.com.br), um site brasileiro de conteúdos para quem trabalha com programação e tecnologia, construída com o apoio de agentes de IA.

## Estado atual

O site tem uma única página, em `/`, que avisa que o TabNews está sendo reconstruído. Ela mostra:

- uma animação de confete ao abrir;
- o total de conteúdos já publicados no TabNews oficial, buscado na API pública (`https://www.tabnews.com.br/api/v1/contents`) a cada visita. Se a API não responder, a página mostra um aviso no lugar do número;
- um link para o TabNews oficial.

A página segue o tema claro ou escuro do sistema do visitante.

## Stack

- [Next.js](https://nextjs.org) 16.2.12 (App Router)
- React 19
- [react-confetti](https://www.npmjs.com/package/react-confetti)
- JavaScript puro (sem TypeScript)

## Como rodar

É preciso ter o Node.js 20.9 ou mais recente.

```bash
npm install
npm run dev
```

O site abre em http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run start` | Sobe o build de produção |

## Estrutura

```
app/
  layout.js             Layout raiz: idioma pt-BR, título e descrição do site
  page.js               Página "Em Construção" e busca do total de conteúdos
  globals.css           Estilos globais, com tema claro e escuro
  components/
    Confetti.js         Animação de confete (componente de cliente)
AGENTS.md               Instruções para os agentes de IA que trabalham no projeto
CLAUDE.md               Importa o AGENTS.md para o Claude Code
```

## Convenções

A interface, os textos e as mensagens de commit são escritos em português (pt-BR).
