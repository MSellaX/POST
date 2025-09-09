const express = require('express'); // Importar Express
const app = express();//criar uma aplicação Express
const PORT = 8081; //porta onde o servidor vai rodar

app.use(express.json()); //middleware

app.post(`/mensagem`, (req, res) => { 
    try {
        const {mensagem} = req.body; //pegar o objeto mensagem do corpo da requisição
        console.log(mensagem.nome, mensagem.idade, mensagem.timefavorito); //imprimir no console os valores do objeto mensagem
        res.status(201).json({mensage: `Olá, ${mensagem.nome}! Você tem ${mensagem.idade} anos e torce para o ${mensagem.timefavorito}!`}); //responder com uma mensagem personalizada
    } catch (error) {
        console.error(`error`, error); //imprimir o erro no console
    res.status(500).json({Errormensage: `erro interno do servidor`});
    }
});
app.listen(PORT, () => {
    console.log(`servidor rodando na porta ${PORT}`);
}); //mensagem no console quando o servidor estiver rodando