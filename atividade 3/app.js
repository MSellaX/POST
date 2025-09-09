const express = require('express'); // Importar Express
const app = express(); //criar uma aplicação Express
const PORT = 8081; //porta onde o servidor vai rodar

app.use(express.json()); //middleware

app.post(`/Login`, (req, res) => {
    try {
        const {login} = req.body; //pegar o objeto login do corpo da requisição

        if (login.usuario != "Miguel sella" || login.senha != "3030") {
            return res.status(401).json({Errormensage: `usuario ou senha incorretos`});
            
        } //se o usuario ou senha estiverem incorretos, retorna 401
        res.status(201).json({mensage: `usuario e senha corretos`});//se estiverem corretos, retorna 201
        console.log(login.usuario, login.senha); 
    } catch (error) {
        console.error(`error`, error);
    res.status(500).json({Errormensage: `erro interno do servidor`});
    }});
app.listen(PORT, () => {
    console.log(`servidor rodando na porta ${PORT}`); 
}); //mensagem no console quando o servidor estiver rodando