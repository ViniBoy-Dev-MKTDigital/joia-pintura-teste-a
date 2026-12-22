// Todos os textos da página de pintura. Para mudar o que aparece no site, edite aqui.
// Os componentes em src/components/sections só cuidam do layout.
import {
  Brush,
  CalendarCheck,
  ClipboardList,
  House,
  MessageCircle,
  PaintRoller,
  ShieldCheck,
  Sparkles,
  Store,
  type LucideIcon,
} from "lucide-react";

type IconItem = { icon: LucideIcon; title: string; text: string };

export const hero = {
  tag: "Pintura residencial em Contagem e região",
  title: "Pintura de casas e apartamentos em Contagem",
  text: "Pintura interna e pintura para entrega de imóvel. Você pode trazer a sua tinta, comprar na nossa loja ou deixar o material por nossa conta. Mande uma mensagem e receba o orçamento.",
  primaryCta: "Pedir orçamento no WhatsApp",
  secondaryCta: "Preencher formulário",
  checks: ["Orçamento sem compromisso", "Com ou sem material"],
  // Imagem do topo (fundo transparente, fica "em pé" sobre a faixa de benefícios).
  // Se o arquivo não existir em public/images/, o topo aparece só com o texto.
  image: "/images/penelope-joia.webp",
  imageAlt: "Dona Penélope, do Depósito Joia, de capacete e macacão fazendo sinal de positivo",
};

export type GalleryGroup = {
  title: string;
  text: string;
  cta: string;
  whatsappMessage: string;
  photos: { src: string; alt: string }[];
};

export const galleryIntro = {
  title: "Nossos serviços",
  subtitle: "Veja alguns dos acabamentos que fazemos.",
};

// Fotos em public/images/servicos/ (JPG de 940x788). Para incluir uma foto, salve lá e liste aqui.
export const gallery: GalleryGroup[] = [
  {
    title: "Pintura alto padrão",
    text: "Paredes lisas, cor uniforme e acabamento limpo em rodapés, portas e interruptores.",
    cta: "Quero esse acabamento",
    whatsappMessage: "Olá! Vim pelo site e quero um orçamento de pintura alto padrão.",
    photos: [
      { src: "/images/servicos/alto-padrao-01.jpg", alt: "Quarto com parede branca lisa e porta de madeira" },
      { src: "/images/servicos/alto-padrao-02.jpg", alt: "Cozinha com paredes brancas recém-pintadas e janela" },
    ],
  },
  {
    title: "Massa de efeito (cimento queimado)",
    text: "Textura com cara de cimento queimado para salas, quartos, varandas e áreas externas.",
    cta: "Quero esse acabamento",
    whatsappMessage: "Olá! Vim pelo site e quero um orçamento de massa de efeito (cimento queimado).",
    photos: [
      { src: "/images/servicos/massa-efeito-01.jpg", alt: "Sala com paredes em efeito cimento queimado e luminária dourada" },
      { src: "/images/servicos/massa-efeito-02.jpg", alt: "Canto de parede com textura de cimento queimado claro" },
      { src: "/images/servicos/massa-efeito-03.jpg", alt: "Varanda com muro em cimento queimado cinza" },
      { src: "/images/servicos/massa-efeito-04.jpg", alt: "Parede externa com acabamento em cimento queimado" },
    ],
  },
];

export const benefits: { icon: LucideIcon; label: string }[] = [
  { icon: ShieldCheck, label: "Acabamento caprichado" },
  { icon: Brush, label: "Com ou sem material" },
  { icon: CalendarCheck, label: "Prazo combinado" },
  { icon: Sparkles, label: "Limpeza no final" },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  text: string;
  items: string[];
  whatsappMessage: string;
};

export const servicesIntro = {
  title: "Escolha o tipo de pintura",
  subtitle: "Os dois serviços podem ser feitos com ou sem material.",
  note: "Precisa de tinta, massa ou rolo? Tem tudo na nossa loja no Eldorado.",
};

export const services: Service[] = [
  {
    icon: PaintRoller,
    title: "Pintura interna",
    text: "Para quem quer renovar a casa, trocar a cor ou pintar um imóvel novo.",
    items: [
      "Salas, quartos, cozinhas e banheiros",
      "Troca de cor e repintura",
      "Lixa e massa corrida quando a parede precisa",
      "Proteção de móveis e piso durante o serviço",
    ],
    whatsappMessage: "Olá! Vim pelo site e quero um orçamento de pintura interna.",
  },
  {
    icon: House,
    title: "Pintura para entrega de imóvel",
    text: "Para devolver o imóvel alugado, vender ou receber um novo morador.",
    items: [
      "Cor padrão pedida pela imobiliária",
      "Correção de furos e marcas nas paredes",
      "Agenda pensada no seu prazo de entrega",
      "Imóvel limpo depois da pintura",
    ],
    whatsappMessage: "Olá! Vim pelo site e quero um orçamento de pintura para entrega de imóvel.",
  },
];

export const processIntro = {
  title: "Como funciona",
  subtitle: "Do primeiro contato até a parede pronta.",
};

export const steps: IconItem[] = [
  { icon: MessageCircle, title: "Chame no WhatsApp", text: "Conte o que precisa pintar. Se puder, mande fotos dos cômodos." },
  { icon: ClipboardList, title: "Receba o orçamento", text: "A gente passa o valor e combina o prazo com você." },
  { icon: Store, title: "Escolha o material", text: "Traga o seu, compre na loja ou deixe por nossa conta." },
  { icon: PaintRoller, title: "Parede pronta", text: "A equipe pinta, limpa e entrega no prazo combinado." },
];

export const whyIntro = {
  title: "Por que pintar com o Depósito Joia",
  text: "Somos uma loja de material de construção no Eldorado. A tinta, as ferramentas e a equipe estão no mesmo lugar, o que facilita o orçamento e o andamento do serviço.",
  cta: "Conversar sobre a minha pintura",
};

export const reasons: IconItem[] = [
  { icon: Store, title: "Loja no bairro", text: "Material à mão e endereço fixo para você nos encontrar." },
  { icon: Brush, title: "Do seu jeito", text: "Com ou sem material, você escolhe." },
  { icon: CalendarCheck, title: "Prazo combinado", text: "O cronograma é acertado antes de começar." },
  { icon: Sparkles, title: "Cuidado com a casa", text: "Móveis e piso protegidos e limpeza no final." },
];

// Depoimentos reais (Google, WhatsApp...). Com a lista vazia, a seção não aparece.
// Exemplo: { name: "Maria S.", service: "Pintura interna", text: "..." }
export const testimonials: { name: string; service: string; text: string }[] = [];

export const quoteIntro = {
  title: "Peça seu orçamento",
  text: "Preencha os dados e a mensagem abre pronta no WhatsApp. É só enviar.",
  button: "Enviar pelo WhatsApp",
  disclaimer: "Seus dados vão direto para a conversa no WhatsApp. Não guardamos nada no site.",
  consultantsLabel: "Converse diretamente com um de nossos consultores:",
};

export const serviceOptions = [
  "Pintura interna",
  "Pintura para entrega de imóvel",
  "Massa de efeito (cimento queimado)",
  "Ainda não sei",
];

export const faqIntro = { title: "Dúvidas frequentes" };

export const faqs: { question: string; answer: string }[] = [
  {
    question: "Como faço para pedir um orçamento?",
    answer: "Chame no WhatsApp ou preencha o formulário desta página. Conte quais cômodos quer pintar e, se puder, mande fotos. Assim o orçamento sai mais rápido.",
  },
  {
    question: "Vocês fornecem o material?",
    answer: "Se você quiser, sim: tinta, massa, lixa, fita e proteção. Também pode comprar o material por conta própria ou na nossa loja.",
  },
  {
    question: "Vocês fazem massa de efeito e cimento queimado?",
    answer: "Sim. Veja as fotos na seção Nossos serviços e peça o orçamento pelo WhatsApp, de preferência com fotos do ambiente.",
  },
  {
    question: "Que tinta vocês usam?",
    answer: "Trabalhamos com marcas conhecidas do mercado. A marca e o tipo de tinta são combinados no orçamento.",
  },
  {
    question: "Quanto tempo leva a pintura?",
    answer: "Depende do tamanho e do estado das paredes. Um apartamento de 2 quartos costuma levar de 2 a 4 dias. O prazo do seu serviço vem no orçamento.",
  },
  {
    question: "Preciso entregar o imóvel com urgência. Vocês atendem?",
    answer: "Chame no WhatsApp para consultar a agenda. Sempre que possível, a gente encaixa o serviço no seu prazo.",
  },
  {
    question: "A pintura inclui a preparação da parede?",
    answer: "Sim. Lixamos, aplicamos massa corrida onde precisa e preparamos a superfície antes de pintar.",
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Pix, dinheiro e cartão. As condições são combinadas no orçamento.",
  },
];

export const finalCta = {
  title: "Vai pintar a casa ou entregar o apartamento?",
  text: "Fale com a gente pelo WhatsApp e receba seu orçamento.",
  button: "Chamar no WhatsApp",
  image: "/images/penelope-bigode.webp",
  imageAlt: "Pintor do Depósito Joia de capacete e macacão segurando um rolo de pintura",
};
