import { getById } from "../../shared/dom"

type Perfil = "vistante" | "editor" | "admin"

const inputXp = getById<HTMLInputElement>("input-xp")
const selectPerfil = getById<HTMLSelectElement>("select-perfil")
const btnAvaliar = getById<HTMLButtonElement>("btn-avaliar")
const saidaPatente = getById<HTMLParagraphElement>("saida-patente")
const saidaPermissao = getById<HTMLParagraphElement>("saida-permissao")

if (inputXp && selectPerfil && btnAvaliar && saidaPatente && saidaPermissao) {
    btnAvaliar.addEventListener("click", () => {
        const xp: number = Number(inputXp.value)
        const perfil = selectPerfil.value as Perfil

        let patente: string

        if (xp < 0 || Number.isNaN(xp)) {
            patente = "XP inválido"
        } else if (xp < 300) {
            patente = "iniciante"
        } else if (xp < 800) {
            patente = "Intermediário"
        } else {
            patente = "Mestre"
        }

        let permissao: string

        switch (perfil) {
            case "admin":
                permissao = "Acesso total ao sistema"
                break
            case "editor":
                permissao = "Pode criar e editar módulos"
                break
            case "vistante":
                permissao = "Apenas visualização"
                break
        }

        saidaPatente.textContent = `Patente (if/else): ${patente} (${xp} XP)`
        saidaPermissao.textContent = `Permissão (switch): ${permissao}`
    })
}