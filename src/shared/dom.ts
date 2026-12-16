/**
 * Utilitários compartilhados de DOM, tipados e seguros contra `null`.
 * Centraliza o acesso ao DOM para os módulos de fundamentos e projetos.
 */

/** Retorna o elemento pelo id, tipado, ou `null` se não existir. */
export function getById<T extends HTMLElement>(id: string): T | null {
  return document.getElementById(id) as T | null;
}

/** Atalho tipado para `querySelector`. */
export function qs<T extends Element>(selector: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(selector);
}

interface CreateOptions {
  className?: string;
  text?: string;
  html?: string;
}

/** Cria um elemento tipado com classe/texto/HTML opcionais. */
export function createEl<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  options: CreateOptions = {},
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (options.className) el.className = options.className;
  if (options.text !== undefined) el.textContent = options.text;
  if (options.html !== undefined) el.innerHTML = options.html;
  return el;
}
