const express = require('express')
const app = express()

const PORTA = '3000'

//Rota raiz
app.get('/', (req, res)=>res.send('<h1 style="color:blue">Olá Mundo</h1>'))
app.get('/intervalo', (req, res)=>res.send('<h1 style="color:red">Bora pro café</h1>'))

//Inicia o serviço HTTP
app.listen(PORTA, ()=>console.log(`Servidor rodando em http://localhost:${PORTA}`))

