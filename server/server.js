const express = require('express');
const http = require('http');
const path = require('path');
const setupWebSocket = require('../src/connectionManager');
const MessageStore = require('../src/messageStore');

const root = path.join(__dirname, '..');

const app = express();
const server = http.createServer(app);

const store = new MessageStore(path.join(root, 'data', 'messages.json'));

app.use(express.static(path.join(root, 'public')));

setupWebSocket(server, store);

server.listen(3000, () => console.log('Rodando em http://localhost:3000'));
