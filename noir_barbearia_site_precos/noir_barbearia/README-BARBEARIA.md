# NOIR BARBER — projeto de barbearia

## Como executar
1. Instale o Node.js.
2. Abra o terminal nesta pasta.
3. Execute `npm install`.
4. Execute `npm start`.
5. Acesse http://localhost:3000.

O servidor original foi mantido; a interface pública foi adaptada para a barbearia.

## Agendamento
O formulário valida os campos e abre o WhatsApp com a mensagem pronta. Ele usa `wa.me/?text=...`, sem inventar um telefone. Para direcionar diretamente à barbearia, edite o `window.open` em `public/script.js` para `https://wa.me/55DDDNUMERO?text=...`.

## Personalização
Edite o nome e os textos em `public/index.html`; catálogo e filtros em `public/script.js`; cores e layout em `public/style.css`.


## Agendamentos

O formulário da página salva os horários diretamente no banco SQLite (`banco.db`), na tabela `agendamentos`. Não abre o WhatsApp. A confirmação aparece na própria página depois que o servidor registra o agendamento.

A API `POST /api/agendamentos` recebe nome, serviço, data, hora e observações. Para consultar os registros, use `GET /api/agendamentos` enquanto o servidor estiver ligado.
