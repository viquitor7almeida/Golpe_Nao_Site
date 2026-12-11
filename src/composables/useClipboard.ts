import { useToast } from './useToast'

async function writeToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      /* tenta o modo antigo abaixo */
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-9999px'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

export function useClipboard() {
  const { showToast } = useToast()

  async function copy(text: string, successMessage = 'Copiado! Agora é só colar.') {
    const copied = await writeToClipboard(text)

    if (copied) {
      showToast(successMessage)
    } else {
      showToast('Não foi possível copiar. Selecione o texto e copie manualmente.')
    }

    return copied
  }

  return { copy }
}
