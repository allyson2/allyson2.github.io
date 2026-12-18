# Portfólio Studio editorial — Next.js + TypeScript

Site inicial para apresentar uma trajetória que combina literatura, educação intercultural, palestras e tecnologia/dados.

## Stack
- Next.js App Router + React + TypeScript
- Tailwind CSS v4
- next-intl para rotas e mensagens em PT, ES, EN e QU
- Lucide para ícones
- Conteúdo inicial tipado em `src/data/portfolio.ts`

## Executar localmente
Requer Node.js 20.9+.

```bash
npm install
npm run dev
```
Abra http://localhost:3000/pt.

## Estrutura
- `/[locale]`: página inicial
- `/[locale]/livros`: catálogo com filtros por idade, gênero e tema
- `/[locale]/livros/[slug]`: detalhe do livro, sinopse, ficha técnica e links de compra
- `/[locale]/palestras`: catálogo de palestras/oficinas
- Seção `Projetos de dados`: estudos de caso técnicos demonstrativos na página inicial
- `/[locale]/palestras/[slug]`: página detalhada com espaço para fotos, vídeos, depoimentos e contato
- `messages/`: textos da interface nos quatro idiomas
- `src/data/portfolio.ts`: dados das obras, palestras e competências

## Direção visual
- Identidade `STUDIO / NOME SOBRENOME`, pensada para uma marca autoral que pode crescer para um selo editorial.
- Direção editorial: fundo marfim, verde botânico, acentos terracota, serifas expressivas e navegação em sans-serif.
- Layout responsivo com áreas de respiro, hierarquia tipográfica e composição inspirada em revistas/editoras.

## Personalização prioritária
1. Troque `NOME`, `Seu nome`, e-mail e textos de exemplo.
2. Substitua as capas ilustrativas por imagens reais em `public/images/books/` e atualize os componentes.
3. Insira links reais de compra e dados editoriais (ISBN, editora, ano, páginas).
4. Para cada palestra, adicione fotografias autorizadas, vídeos incorporados e depoimentos.
5. Complete a biografia com formação, experiência, projetos e links profissionais.
6. Inclua projetos de dados com descrição do problema, arquitetura, tecnologias, resultados, repositório GitHub e dashboards.
7. Revise a versão em quéchua com falante nativo antes da publicação. O quéchua tem variedades regionais; esta versão é apenas um texto inicial genérico e deve ser adaptada à variedade desejada.

## Próximas melhorias recomendadas
- CMS (Sanity, Strapi ou Directus) para editar livros e palestras sem mexer no código.
- PostgreSQL + Prisma quando houver conteúdo dinâmico, usuários ou área administrativa.
- Busca textual e filtros combináveis; SEO por idioma, sitemap e Open Graph.
- Analytics com privacidade, formulário de contato com validação e proteção anti-spam.
- Seção de projetos de dados com estudos de caso, diagramas de arquitetura e dashboards incorporados.

## Observação
O conteúdo é demonstrativo. Não representa uma biografia, publicação, palestra, ISBN ou link de compra verificado.
