# Real time chat

Chat em tempo real usando WebSocket (`ws`) com Node.js e Express.

## Como rodar

Precisa ter o [Node.js](https://nodejs.org) instalado (versão 18 ou mais nova).

1. Instalar as dependências:

```
npm install
```

2. Iniciar o servidor:

```
npm start
```

3. Abrir no navegador: http://localhost:3000

Pra testar com mais de um usuário é só abrir em outra aba (ou em outro PC da mesma rede usando o IP da máquina).

## Estrutura

- `server/server.js` – sobe o Express e o servidor HTTP
- `src/connectionManager.js` – conexões WebSocket, broadcast e avisos de entrada/saída
- `src/messageStore.js` – salva as mensagens em `data/messages.json`
- `public/` – tela do chat (HTML + CSS)
