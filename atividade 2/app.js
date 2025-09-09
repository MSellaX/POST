const express = require('express'); // Importar Express
const app = express(); //criar uma aplicação Express
const PORT = 8081; //porta onde o servidor vai rodar

app.use(express.json()); 

app.post(`/soma`, (req, res) => {
    try {
        const {numeros} = req.body; //pegar o objeto numeros do corpo da requisição
        const soma = numeros.numUm + numeros.numDois + numeros.numTres; //somar os números
        console.log(`a soma é ${soma}`);
        res.status(201).json({mensage: `A soma dos números é ${soma}`}); //responder com a soma
    } catch (error) {
        console.error(`error`, error); //imprimir o erro no console
    res.status(500).json({Errormensage: `erro interno do servidor`});
    }});
app.listen(PORT, () => {
    console.log(`servidor rodando na porta ${PORT}`);
}); //mensagem no console quando o servidor estiver rodando