import { describe, expect, it } from 'vitest';
import { quoteMessage, whatsappUrl } from '@/lib/painting';
describe('Pedidos de pintura pelo WhatsApp',()=>{
 it('usa o telefone fornecido pelo proprietário',()=>{expect(new URL(whatsappUrl()).pathname).toBe('/553133954832');});
 it('prepara todos os dados para o cliente enviar',()=>{const data={nome:'Ana',telefone:'(31) 99999-9999',servico:'Pintura interna',metragem:'40',modalidade:'Com material'}; const url=new URL(whatsappUrl(quoteMessage(data)));expect(url.searchParams.get('text')).toBe('Olá! Quero um orçamento de pintura.\nNome: Ana\nTelefone: (31) 99999-9999\nServiço: Pintura interna\nÁrea aproximada das paredes: 40 m²\nModalidade: Com material');});
});
