import { getById } from "../../shared/dom"

const formTarefa = getById<HTMLFormElement>("form-tarefa")
const inputTarefa = getById<HTMLInputElement>("input-tarefa")
const listaTarefas = getById<HTMLUListElement>("lista-tarefas")
const contadorTarefas = getById<HTMLSpanElement>("contador-tarefas")

const criarItemElemento = (texto: string): HTMLLIElement => {
    const li = document.createElement("li")
    li.className = "flex items-center justify-between bg-gray-900 border border-gray-700 rounded-lg px-4 py-3"

    const span = document.createElement("span")
    span.textContent = texto
    span.className = "text-sm text-gray-200"

    const acoes = document.createElement("div")
    acoes.className = "flex items-center gap-2"

    const btnConcluir = document.createElement("button")
    btnConcluir.type = "button"
    btnConcluir.textContent = "Concluir"
    btnConcluir.dataset.acao = "concluir"
    btnConcluir.className = "text-xs bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 px-2.5 py-1 rounded transition cursor-pointer"

    const btnRemover = document.createElement("button")
    btnRemover.type = "button"
    btnRemover.textContent = "Remover"
    btnRemover.dataset.acao = "remover"
    btnRemover.className = "text-xs bg-red-600/30 hover:bg-red-600/50 text-red-300 px-2.5 py-1 rounded transition cursor-pointer"

    acoes.append(btnConcluir, btnRemover)
    li.append(span, acoes)
    return li
}

if (formTarefa && inputTarefa && listaTarefas && contadorTarefas) {
    const atualizarContador = (): void => {
        const total: number = listaTarefas.children.length
        contadorTarefas.textContent = total === 1 ? "1 tarefa" : `${total} tarefas`
    }

    formTarefa.addEventListener("submit", (event: SubmitEvent) => {
        event.preventDefault()

        const texto: string = inputTarefa.value.trim()
        if (texto === "") return

        const novoItem: HTMLLIElement = criarItemElemento(texto)
        listaTarefas.appendChild(novoItem)

        inputTarefa.value = ""
        inputTarefa.focus()
        atualizarContador()
    })

    listaTarefas.addEventListener("click", (event: MouseEvent) => {
        const alvo = event.target

        if (!(alvo instanceof HTMLButtonElement)) return

        const item = alvo.closest("li")
        if (!item) return

        const acao: string | undefined = alvo.dataset.acao

        if (acao === "remover") {
            item.remove()
            atualizarContador()
        }

        if (acao === "concluir") {
            const textoSpan = item.querySelector("span")
            if (textoSpan) {
                textoSpan.classList.toggle("line-through")
                textoSpan.classList.toggle("text-gray-500")
            }
        }
    })
}