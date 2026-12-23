# Configurar o livro de visitas online

O livro de visitas usa o Supabase para que as mensagens apareçam para todas as pessoas. Os desenhos feitos no Paint são reduzidos no navegador antes de serem salvos.

1. Crie um projeto no Supabase.
2. No **SQL Editor**, execute `supabase/guestbook.sql`.
3. Copie `.env.example` para `.env.local` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` com os dados do projeto.
4. Reinicie o servidor local ou faça um novo deploy para aplicar as variáveis.

O nome de cada pessoa pode ficar associado a um site ou a um e-mail. Sites devem começar com `https://` ou `http://`; e-mails abrem pelo aplicativo de e-mail da pessoa visitante.

A chave publicada no navegador pode ler e criar mensagens. A tabela não permite editar nem apagar entradas pelo site. Como qualquer visitante pode assinar, vale adicionar CAPTCHA ou moderação se começarem a aparecer mensagens indesejadas.
