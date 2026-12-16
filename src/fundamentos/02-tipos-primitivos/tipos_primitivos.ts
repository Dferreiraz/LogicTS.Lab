import { getById } from "../../shared/dom"

const inputProduto = getById<HTMLInputElement>("input-produto")
const inputPreco = getById<HTMLInputElement>("input-preco")
const inputEstoque = getById<HTMLInputElement>("input-estoque")
const botao = getById<HTMLButtonElement>("btn-validar")
const saidaResumo = getById<HTMLParagraphElement>("saida-resumo")
const saidaTipos = getById<HTMLParagraphElement>("saida-tipos")

if (inputProduto && inputPreco && inputEstoque && botao && saidaResumo && saidaTipos) {
    botao.addEventListener("click", () => {
        const produto: string = inputEstoque.value.trim()
        const preco: number = Number(inputPreco.value)
        const emEstoque: boolean = inputEstoque.checked

        if (!produto || preco <= 0) {
            saidaResumo.textContent = "Informe um nome de produto e preço válido."
            saidaTipos.textContent = ""
            return
        }

        const textoDisponibilidade = emEstoque ? "Disponível" : "Esgotado"

        saidaResumo.textContent = `${produto} - R$ ${preco.toFixed(2)} (${textoDisponibilidade})`
        saidaTipos.textContent = `typeof → produto: ${typeof produto} | preco: ${typeof preco} | estoque: ${typeof emEstoque}`

        console.log({produto, preco, emEstoque})
    })
}