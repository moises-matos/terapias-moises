# Portal Terapias Integrativas - Moisés

## Fase 1: Schema, Backend e Banco de Dados
- [x] Criar schema do banco: tabelas `therapies`, `blog_posts`, `blog_categories`, `contact_messages`
- [x] Aplicar migrações SQL
- [x] Criar helpers de query em `server/db.ts`
- [x] Criar routers tRPC: therapies, blog, contact, admin

## Fase 2: Layout Global e Tema
- [x] Configurar paleta de cores (azul petróleo, azul marinho, grafite, dourado) em `index.css`
- [x] Adicionar fontes Google (Cormorant Garamond + Inter)
- [x] Criar componente `PublicLayout` com header e footer
- [x] Criar Header responsivo com menu mobile (hamburger)
- [x] Criar Footer com links e redes sociais
- [x] Registrar todas as rotas em `App.tsx`

## Fase 3: Home, Conheça o Moisés e Terapias
- [x] Implementar Home estilo portal (hero, terapias em destaque, artigos recentes, CTA)
- [x] Implementar página "Conheça o Moisés" (biografia, formação, experiência, missão)
- [x] Implementar página de listagem de Terapias
- [x] Implementar página dinâmica de detalhe de Terapia (descrição, funcionamento, benefícios, indicações, FAQ, CTA)
- [x] Popular banco com dados das 3 terapias: Hipnose, Cromoterapia, Reiki

## Fase 4: Blog e Contato
- [x] Implementar página de listagem do Blog com filtro por categoria
- [x] Implementar página de detalhe de post do blog
- [x] Implementar página de Contato (formulário com nome, e-mail, mensagem, terapia de interesse, WhatsApp, redes sociais)
- [x] Salvar mensagens de contato no banco

## Fase 5: Painel Administrativo
- [x] Criar layout do painel admin (protegido por autenticação)
- [x] Página admin: listagem e CRUD de posts do blog
- [x] Página admin: criação/edição de post com campos completos
- [x] Página admin: listagem e CRUD de terapias
- [x] Página admin: visualização de mensagens de contato recebidas

## Fase 6: SEO, Responsividade e Testes
- [x] Meta tags no index.html (title, description, keywords, og:*)
- [x] URLs amigáveis (slugs SEO-friendly) para terapias e posts
- [x] Verificar responsividade em mobile
- [x] Escrever testes vitest para routers principais (10 testes passando)
- [x] Checkpoint final

## Fase 7: Correção de bugs reportados pelo usuário
- [ ] Diagnosticar página em branco reportada pelo usuário
- [ ] Corrigir o erro de build/runtime que causa a página em branco (schema.ts exports duplicados no esbuild)
- [ ] Verificar build de produção completo (pnpm build)
- [ ] Verificar todas as páginas após correção
- [ ] Salvar checkpoint corrigido
