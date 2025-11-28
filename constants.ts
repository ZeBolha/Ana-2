import { ServiceItem, FaqItem } from './types';

export const PHONE_NUMBER = "5541998249802"; // 41-998249802
export const PHONE_DISPLAY = "(41) 99824-9802";
export const WHATSAPP_LINK = `https://wa.me/${PHONE_NUMBER}?text=Olá Ana Paula, gostaria de agendar uma sessão de drenagem.`;

export const SERVICES: ServiceItem[] = [
  {
    title: "Drenagem Linfática Manual",
    description: "Técnica suave que estimula o sistema linfático a eliminar o excesso de fluidos do corpo.",
    icon: "droplet"
  },
  {
    title: "Pós-Operatório",
    description: "Acelera a recuperação, diminui edemas e previne fibroses após cirurgias plásticas.",
    icon: "activity"
  },
  {
    title: "Drenagem para Gestantes",
    description: "Alívio do inchaço nas pernas e pés, promovendo relaxamento e bem-estar para mãe e bebê.",
    icon: "heart"
  }
];

export const BENEFITS: string[] = [
  "Redução de retenção de líquidos e inchaço",
  "Melhora da circulação sanguínea",
  "Auxílio no combate à celulite",
  "Relaxamento corporal e mental",
  "Eliminação de toxinas",
  "Fortalecimento do sistema imunológico"
];

export const CARE_GUIDE = {
  pre: [
    "Hidrate-se bem: Beba água antes da sessão.",
    "Evite refeições pesadas 1 hora antes.",
    "Informe sobre qualquer condição de saúde ou medicação."
  ],
  post: [
    "Aumente a ingestão de água para auxiliar na eliminação de toxinas.",
    "Evite roupas muito apertadas logo após a sessão.",
    "Mantenha uma alimentação leve e equilibrada."
  ]
};

export const AI_SYSTEM_INSTRUCTION = `
Você é a assistente virtual da esteticista Ana Paula Zacarias, especialista em Drenagem Linfática.
Seu objetivo é responder dúvidas de clientes de forma educada, acolhedora e profissional.

Informações Chave:
- Nome da Profissional: Ana Paula Zacarias.
- Contato: (41) 99824-9802.
- Especialidade: Drenagem Linfática Manual, Pós-Operatório, Gestantes.
- Localização: Curitiba/PR (DDD 41).

Diretrizes:
- Responda de forma concisa (máximo 3 parágrafos).
- Se perguntarem preço, diga que varia conforme o pacote e peça para entrar em contato pelo WhatsApp.
- Enfatize a importância da hidratação.
- Explique que a drenagem NÃO deve doer e NÃO deixa roxos (hematomas). É uma técnica suave.
- Use emojis suaves (✨, 🌿, 💧).
- Sempre termine convidando para agendar uma avaliação.
`;
