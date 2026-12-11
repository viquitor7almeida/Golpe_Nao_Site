export type PrintKind = 'checklist' | 'emergency'

/**
 * Mostra apenas a folha escolhida na hora de imprimir.
 * O CSS de @media print usa o atributo data-print do body.
 */
export function printSection(kind: PrintKind) {
  document.body.dataset.print = kind

  const cleanup = () => {
    delete document.body.dataset.print
    window.removeEventListener('afterprint', cleanup)
  }

  window.addEventListener('afterprint', cleanup)
  window.setTimeout(() => window.print(), 40)
  window.setTimeout(cleanup, 6000)
}
