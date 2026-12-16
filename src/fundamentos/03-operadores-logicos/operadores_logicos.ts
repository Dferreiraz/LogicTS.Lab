import { getById } from "../../shared/dom"

const checkIdade = getById<HTMLInputElement>("check-idade")
const checkIngresso = getById<HTMLInputElement>("check-ingresso")
const checkVip = getById<HTMLInputElement>("check-vip")
const checkBloqueado = getById<HTMLInputElement>("check-bloqueado")
const botao = getById<HTMLButtonElement>("btn-verificar")
const saidaAcesso = getById<HTMLParagraphElement>("saida-acesso")
const saidaDetalhes = getById<HTMLParagraphElement>("saida-detalhes")

if (checkIdade && checkIngresso && checkVip && checkBloqueado && botao && saidaAcesso && saidaDetalhes) {
    botao.addEventListener("click", ()=> {
        const maiorDeIdade: boolean = checkIdade.checked
        const temIngresso: boolean = checkIngresso.checked
        const ehVip: boolean = checkVip.checked
        const estaBloqueado: boolean = checkBloqueado.checked

        const temPermissaoEntrada: boolean = temIngresso || ehVip
        const cadastroLivre: boolean = !estaBloqueado
        const acessoLiberado: boolean = maiorDeIdade && temPermissaoEntrada && cadastroLivre

        saidaAcesso.textContent = acessoLiberado
            ? "Acesso Liberado! Bem-vindo ao evento."
            : "Acesso Negado! Requisitos não atendidos"
        
        saidaDetalhes.textContent = `AND (final): ${acessoLiberado} | OR (ingresso/vip): ${temPermissaoEntrada} | NOT (!bloqueado): ${cadastroLivre}`

        console.log({maiorDeIdade, temPermissaoEntrada, cadastroLivre, acessoLiberado})
    })
}