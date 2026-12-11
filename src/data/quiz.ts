import type { QuizQuestion } from '@/types/content'

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    icon: 'solar:phone-calling-bold-duotone',
    situation:
      'Seu neto liga de um número novo, chorando, dizendo que está em apuros e pede um Pix urgente. O que você faz?',
    options: [
      { text: 'Faço o Pix rápido para ajudar.', correct: false },
      { text: 'Desligo e ligo de volta para o número antigo dele.', correct: true },
      { text: 'Mando metade do dinheiro para não deixar ele esperando.', correct: false },
    ],
    explanation:
      'A voz pode ser imitada por IA. Desligue e confirme por outro canal. Ligue para o número antigo, faça uma pergunta que só a família sabe ou use a palavra-código.',
  },
  {
    id: 2,
    icon: 'solar:letter-unread-bold-duotone',
    situation:
      'Chega um SMS: “Sua encomenda está retida nos Correios. Pague R$ 4,90 no link para liberar.” O que você faz?',
    options: [
      { text: 'Clico e pago, afinal é só R$ 4,90.', correct: false },
      { text: 'Não clico. Abro o site oficial dos Correios ou o aplicativo.', correct: true },
      { text: 'Respondo a mensagem pedindo mais informações.', correct: false },
    ],
    explanation:
      'O valor baixo serve para vencer a desconfiança. O link leva a uma página falsa que pede seus dados. Nunca clique: abra o site oficial digitando o endereço você mesmo.',
  },
  {
    id: 3,
    icon: 'solar:banknote-2-bold-duotone',
    situation:
      'Uma ligação diz ser da central do banco e pede a sua senha para “cancelar uma compra suspeita”. O que você faz?',
    options: [
      { text: 'Informo a senha, pois a ligação é do banco.', correct: false },
      { text: 'Desligo e ligo para o número do verso do meu cartão.', correct: true },
      { text: 'Passo só o código do aplicativo, mas não a senha.', correct: false },
    ],
    explanation:
      'Banco não pede senha nem código por telefone. Desligue e ligue para o número que está no verso do cartão ou use o aplicativo oficial.',
  },
  {
    id: 4,
    icon: 'solar:key-minimalistic-square-bold-duotone',
    situation:
      'Um amigo manda mensagem pedindo o código de 6 dígitos que acabou de chegar no seu celular. O que você faz?',
    options: [
      { text: 'Envio, é uma pessoa conhecida.', correct: false },
      { text: 'Não envio. Código de verificação é pessoal e intransferível.', correct: true },
      { text: 'Envio só os três primeiros números.', correct: false },
    ],
    explanation:
      'Esse código pode dar acesso à sua conta. Nem amigos nem parentes precisam dele. Quem pede o código está tentando entrar na sua conta.',
  },
  {
    id: 5,
    icon: 'solar:smartphone-bold-duotone',
    situation:
      'Você recebe uma notificação de compra suspeita no celular. Qual atitude é mais segura?',
    options: [
      { text: 'Clico no link que veio na notificação.', correct: false },
      { text: 'Abro o aplicativo do banco por conta própria e confiro.', correct: true },
      { text: 'Ligo para o número que apareceu na mensagem.', correct: false },
    ],
    explanation:
      'O link e o telefone da mensagem podem ser falsos. Abra o aplicativo oficial ou ligue para o número do verso do cartão.',
  },
  {
    id: 6,
    icon: 'solar:masks-bold-duotone',
    situation:
      'Um vídeo do seu filho pede dinheiro. A imagem parece real, mas a voz e o jeito de falar estão estranhos. O que você faz?',
    options: [
      { text: 'Mando o dinheiro, afinal eu vi o vídeo.', correct: false },
      { text: 'Confiro por uma ligação no número antigo dele.', correct: true },
      { text: 'Respondo pedindo outro vídeo para tirar a dúvida.', correct: false },
    ],
    explanation:
      'Vídeos e vozes podem ser criados ou alterados com IA. Confirme por uma ligação no número que você já conhece ou faça uma pergunta pessoal.',
  },
  {
    id: 7,
    icon: 'solar:chat-round-dots-bold-duotone',
    situation: 'Qual dessas atitudes protege melhor o seu WhatsApp?',
    options: [
      { text: 'Compartilhar o código de 6 dígitos com a família.', correct: false },
      { text: 'Ativar a confirmação em duas etapas.', correct: true },
      { text: 'Usar a mesma senha do banco no aplicativo.', correct: false },
    ],
    explanation:
      'A confirmação em duas etapas impede que outra pessoa entre na sua conta só com o código. Nunca compartilhe esse código, nem com familiares.',
  },
  {
    id: 8,
    icon: 'solar:hand-heart-bold-duotone',
    situation:
      'Você percebeu que caiu num golpe e fez um Pix. O que fazer primeiro?',
    options: [
      { text: 'Esperar o banco entrar em contato.', correct: false },
      { text: 'Ligar para o banco pelo número do cartão e pedir bloqueio e contestação.', correct: true },
      { text: 'Apagar tudo e não contar para ninguém.', correct: false },
    ],
    explanation:
      'Quanto mais rápido você avisa o banco, maior a chance de bloquear o valor. Peça o MED para Pix, avise a família e registre boletim de ocorrência.',
  },
]
