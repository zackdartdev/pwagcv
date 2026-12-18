# Grupo Com Você · portal em React

O portal separa as páginas públicas de saúde, imóveis, carros, educação e turismo do painel do usuário. O roteamento fica em [App.tsx](src/App.tsx).

Antes de executar, crie `.env.local` com `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` do projeto de desenvolvimento. [O cliente](src/lib/supabase.ts) lê essas duas variáveis ao iniciar.

## No terminal

Na raiz do repositório, execute os comandos abaixo.

```sh
npm ci
# Compilar antes de iniciar o servidor de desenvolvimento
npm run build
npm run dev
```

## Notas de desenvolvimento

Abra o endereço que o Vite imprimir no terminal. Use Node.js e npm.

Abra `/saude` sem sessão e depois acesse `/dashboard` diretamente. A segunda rota passa por `ProtectedRoute`. Para verificar a autorização dos dados, confira também as políticas no banco em [supabase/migrations](supabase/migrations/).

Se o console indicar uma variável ausente, confira os nomes e reinicie o Vite. Rode `npm run lint` antes de enviar alterações.
