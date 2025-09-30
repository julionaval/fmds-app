// abstrai leitura/escrita no localStorage
const KEY = 'library-items-v1'

export function readItems() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch (e) {
    console.error('Erro ao ler localStorage', e)
    return []
  }
}

export function saveItems(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch (e) {
    console.error('Erro ao salvar localStorage', e)
  }
}

// gera id simples (timestamp + random)
export function genId() {
  return Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36)
}
