import { readFile, writeFile } from 'node:fs/promises'

export async function lerJSON(arquivo){
    try {
       const dados = await readFile(arquivo, 'utf-8')
       return JSON.parse(dados) 
    } catch (erro) {
       // Se o arquivo não existir, retorna array vazio
        if (erro.code === 'ENOENT') return []
        throw erro
    }
}

export async function salvarJSON(dados, arquivo) {
    try {
        const json = JSON.stringify(dados,null, 4) 
        await writeFile(arquivo, json)
       
    } catch (erro) {
        throw erro
    }
}
