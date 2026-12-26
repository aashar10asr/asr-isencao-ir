// Troque aqui o número do WhatsApp (formato internacional, apenas dígitos: 55 + DDD + número)
export const WHATSAPP_NUMBER = '5511953198557'

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá, fiz uma simulação informativa no site sobre isenção de IR de aposentados e gostaria de verificar a viabilidade documental.'

export function buildWhatsAppLink(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const SITE_INFO = {
  lawyerName: 'Dimas Akucevikius Junior',
  oab: 'OAB/MS nº 8.012',
  operation: 'ASR CLB Apoio Administrativo Ltda',
  phone: '(11) 95319-8557',
  city: 'São Paulo – SP',
}
