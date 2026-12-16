import { getById } from "../../shared/dom"

const inputNumero = getById<HTMLInputElement>("input-numero")
const btnExecutar = getById<HTMLButtonElement>("btn-executar")
const saidaFor = getById<HTMLPreElement>("saida-for")
const saidaWhile = getById<HTMLParagraphElement>("saida-while")
const saidaForOf = getById<HTMLParagraphElement>("saida-for-of")

if (inputNumero && btnExecutar && saidaFor && saidaWhile && saidaForOf) {
    btnExecutar.addEventListener("click", () => {
        const base: number = Number(inputNumero.value)

        if (base < 1 || base > 20 || Number.isNaN(base)) {
            saidaFor.textContent = "Digite um número entre 1 e 20"
            saidaWhile.textContent = "-"
            saidaForOf.textContent = "-"
            return
        }

        const linhasTabuada: string[] = []

        for (let i = 1; i <= 5; i++) {
            linhasTabuada.push(`${base} x ${i} = ${base * i}`)
        }

        saidaFor.textContent = linhasTabuada.join("\n")

        let contador: number = base
        const passos: number[] = []

        while (contador >= 0) {
            passos.push(contador)
            contador--
        }

        saidaWhile.textContent = passos.join(" → ")

        const etapas: string[] = ["Início", "Processamento", "Conclusão"]
        const resumo: string[] = []

        for (const etapa of etapas) {
            resumo.push(`[${etapa.toUpperCase()}]`)
        }

        saidaForOf.textContent = resumo.join(" ")
    })
}