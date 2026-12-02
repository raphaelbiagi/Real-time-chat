const { WebSocketServer, WebSocket } = require('ws');

module.exports = function setupWebSocket(httpServer, store) {
    const wss = new WebSocketServer({ server: httpServer });

    function broadcast(objeto) {
        const json = JSON.stringify(objeto);
        wss.clients.forEach((c) => {
            if (c.readyState === WebSocket.OPEN) c.send(json);
        });
    }

    // Quantos usuários já disseram o nome (conexões "logadas")
    function online() {
        let total = 0;
        wss.clients.forEach((c) => { if (c.nome) total++; });
        return total;
    }

    function aviso(texto) {
        broadcast({ type: 'system', text: texto, online: online() });
    }

    wss.on('connection', (ws) => {
        ws.send(JSON.stringify({ type: 'history', messages: store.ultimas(50) }));

        ws.on('message', (raw) => {
            let dados;
            try { dados = JSON.parse(raw.toString()); } catch { return; }   // ignora lixo

            // Primeira coisa que o cliente manda: o nome
            if (dados.type === 'join') {
                if (ws.nome) return;
                ws.nome = String(dados.user || 'Anônimo').trim().slice(0, 20) || 'Anônimo';
                aviso(`${ws.nome} entrou`);
                return;
            }

            const texto = String(dados.text || '').trim().slice(0, 500);
            if (!texto || !ws.nome) return;

            const msg = store.adicionar({ user: ws.nome, text: texto, time: Date.now() });
            broadcast(msg);
        });

        ws.on('close', () => {
            if (ws.nome) aviso(`${ws.nome} saiu`);
        });
    });
};
