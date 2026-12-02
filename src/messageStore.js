const fs = require('fs');
const path = require('path');

class MessageStore {
  constructor(arquivo) {
    this.arquivo = arquivo;
    this.mensagens = [];
    this.carregar();
  }

  // Ao iniciar: lê o arquivo, se existir
  carregar() {
    fs.mkdirSync(path.dirname(this.arquivo), { recursive: true });
    try {
      this.mensagens = JSON.parse(fs.readFileSync(this.arquivo, 'utf8'));
    } catch {
      this.mensagens = [];   // arquivo não existe ainda ou está inválido
    }
  }

  adicionar(mensagem) {
    this.mensagens.push(mensagem);
    fs.writeFileSync(this.arquivo, JSON.stringify(this.mensagens, null, 2));
    return mensagem;
  }

  ultimas(quantidade = 50) {
    return this.mensagens.slice(-quantidade);
  }
}

module.exports = MessageStore;