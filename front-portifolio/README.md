# Portfólio Next.js

Projeto simples de portfólio desenvolvido com Next.js, Tailwind CSS e shadcn/ui.

A página principal foi criada em `app/page.tsx` e contém:
- seção inicial com apresentação, contato e links
- seção de projetos com cards responsivos
- lista de projetos vinda de um array simples para fácil edição

## Tecnologias

- Next.js
- Tailwind CSS
- shadcn/ui
- TypeScript

## Como rodar

```bash
npm install
npm run dev
```

## Como editar os projetos

Os projetos estão no array `projects` dentro de `app/page.tsx`.
Basta adicionar ou alterar os itens com `title`, `description`, `image`, `link` e `tag`.
