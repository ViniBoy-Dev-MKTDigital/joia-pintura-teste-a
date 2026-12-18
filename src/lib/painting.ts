export const whatsappNumber = '553133954832';
export function whatsappUrl(message = 'Olá! Quero um orçamento de pintura.') {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
export function track(event: string) {
  const w = window as Window & { dataLayer?: Record<string, unknown>[] };
  (w.dataLayer ??= []).push({ event });
}
export function quoteMessage(data: { nome: string; telefone: string; servico: string; metragem: string; modalidade: string }) {
  return `Olá! Quero um orçamento de pintura.\nNome: ${data.nome}\nTelefone: ${data.telefone}\nServiço: ${data.servico}\nÁrea aproximada das paredes: ${data.metragem} m²\nModalidade: ${data.modalidade}`;
}
