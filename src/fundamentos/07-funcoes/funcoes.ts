import { getById } from "../../shared/dom"

const calcularDesconto = (valor: number, percentual: number = 10): number => {
    return valor * (percentual / 100)
}

const calcularTotal = (valor: number, desconto: number): number => {
    return Math.max(0, valor - desconto)
}

const formatarMoeda = (valor: number): string => {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })
}

const exibirErro = (
    bruto: HTMLParagraphElement,
    desconto: HTMLParagraphElement,
    final: HTMLParagraphElement,
    mensagem: string
): void => {
    bruto.textContent = mensagem
    desconto.textContent = "-"
    final.textContent = "Total Final: -"
}

const inputValor = getById<HTMLInputElement>("input-valor")
const inputDesconto = getById<HTMLInputElement>("input-desconto")
const btnCalcular = getById<HTMLButtonElement>("btn-calcular")
const saidaBruto = getById<HTMLParagraphElement>("saida-bruto")
const saidaDesconto = getById<HTMLParagraphElement>("saida-desconto")
const saidaFinal = getById<HTMLParagraphElement>("saida-final")

if (inputValor && inputDesconto && btnCalcular && saidaBruto && saidaDesconto && saidaFinal) {
    btnCalcular.addEventListener("click", () => {
        const valor: number = Number(inputValor.value)
        const textoDesconto: string = inputDesconto.value.trim()

        if (valor <= 0 || Number.isNaN(valor)) {
            exibirErro(saidaBruto, saidaDesconto, saidaFinal, "Informe um valor maior que zero")
            return
        }

        const percentual: number | undefined = textoDesconto === "" ? undefined : Number(textoDesconto)

        if (percentual !== undefined && (percentual < 0 || percentual > 100 || Number.isNaN(percentual))) {
            exibirErro(saidaBruto, saidaDesconto, saidaFinal, "Desconto deve ficar entre 0% e 100%")
        }

        const valorDesconto: number = calcularDesconto(valor, percentual)
        const valorFinal: number = calcularTotal(valor, valorDesconto)
        const taxaUsada: number = percentual ?? 10

        saidaBruto.textContent = `Valor Bruto: ${formatarMoeda(valor)}`
        saidaDesconto.textContent = `Desconto (${taxaUsada}%): -${formatarMoeda(valorDesconto)}`
        saidaFinal.textContent = `Total Final: ${formatarMoeda(valorFinal)}`
    })
}