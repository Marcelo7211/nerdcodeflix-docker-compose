const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// permitir acessos de outros hosts/portas (útil para desenvolvimento)
app.use(cors());

app.get('/mensagem', (req, res) => {
    res.send('Olá! O Docker Compose conectou o Frontend ao Backend com sucesso!');
});

app.listen(port, '0.0.0.0', () => {
    console.log(`Backend rodando na porta ${port}`);
});