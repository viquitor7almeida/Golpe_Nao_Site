import type { ChecklistItem } from '@/types/content'

export const checklistItems: ChecklistItem[] = [
  {
    id: 'whatsapp-2fa',
    label: 'Ativei a confirmação em duas etapas no WhatsApp',
    hint: 'Configurações → Conta → Confirmação em duas etapas',
  },
  {
    id: 'email-2fa',
    label: 'Ativei a confirmação em duas etapas no e-mail',
    hint: 'Protege a recuperação de senha de todos os aplicativos',
  },
  {
    id: 'senhas-diferentes',
    label: 'Uso uma senha diferente em cada aplicativo importante',
  },
  {
    id: 'frase-senha',
    label: 'Uso frases-senha longas ou um gerenciador de senhas',
  },
  {
    id: 'palavra-codigo',
    label: 'Combinei uma palavra-código com a minha família',
  },
  {
    id: 'banco-senha',
    label: 'Sei que banco não pede senha, código ou Pix por telefone',
  },
  {
    id: 'links',
    label: 'Não clico em links de SMS ou e-mail: abro o aplicativo oficial',
  },
  {
    id: 'telefone-banco',
    label: 'Tenho o telefone do banco anotado do verso do cartão',
  },
  {
    id: 'documentos',
    label: 'Não envio documentos nem fotos de família em grupos abertos',
  },
  {
    id: 'boletim',
    label: 'Sei onde registrar um boletim de ocorrência na minha cidade',
  },
]
