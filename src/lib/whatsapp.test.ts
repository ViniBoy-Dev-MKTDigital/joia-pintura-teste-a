import { describe, expect, it } from "vitest";

import { quoteMessage, whatsappUrl } from "@/lib/whatsapp";

describe("WhatsApp", () => {
  it("usa o número da empresa", () => {
    expect(new URL(whatsappUrl()).pathname).toBe("/553133954832");
  });

  it("monta a mensagem do formulário sem os campos opcionais vazios", () => {
    const text = quoteMessage({
      nome: "Ana",
      telefone: "(31) 99999-9999",
      servico: "Pintura interna",
    });
    expect(new URL(whatsappUrl(text)).searchParams.get("text")).toBe(
      "Olá! Vim pelo site e quero um orçamento de pintura.\nNome: Ana\nTelefone: (31) 99999-9999\nServiço: Pintura interna",
    );
  });
});
