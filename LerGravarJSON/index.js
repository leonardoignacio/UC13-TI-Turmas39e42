import express from 'express' //configurar "type": "module" em package.json 
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { lerJSON, salvarJSON } from './rwjson.js'

const arquivo = 'cadastro.json'
const app = express()

const PORTA = '3000'

//  __dirname para ES Modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Definição do diretório de "templates" como repositório de views 
const baseDir = path.join(__dirname, 'templates')

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

//Rotas rederizando arquivos
app.get('/', (req, res)=>res.sendFile(path.join(baseDir, 'index.html')))
app.get('/cadastrar', (req, res)=>res.sendFile(path.join(baseDir, 'cadastrar.html')))
app.get('/sobre', (req, res)=>res.sendFile(path.join(baseDir, 'sobre.html')))

app.post('/cadastrar', async (req, res)=>{
    console.log(req.body)
    try {
        const novoDado = req.body
        const dados = await lerJSON(arquivo)
        dados.push(novoDado)
        await salvarJSON(dados, arquivo)
        res.json(novoDado)     
    } catch (erro) {
        res.json({ erro: 'Erro ao salvar dados' })
    }
})

app.get('/registros', async (req, res) => {
    try {
      const dados = await lerJSON(arquivo)
      res.json(dados);
    } catch (erro) {
      res.json({ erro: 'Erro ao ler dados' })
    }
  })

// Medware para carregar página de erro
app.use((req, res)=>res.sendFile(path.join(baseDir, 'pg404.html')))


//Inicia o serviço HTTP
app.listen(PORTA, ()=>console.log(`Servidor rodando em http://localhost:${PORTA}`))