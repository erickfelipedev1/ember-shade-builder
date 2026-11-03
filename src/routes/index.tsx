import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import video1 from "@/assets/videos/video1.mp4.asset.json";
import video2 from "@/assets/videos/video2.mp4.asset.json";
import video3 from "@/assets/videos/video3.mp4.asset.json";
import video4 from "@/assets/videos/video4.mp4.asset.json";
import video5 from "@/assets/videos/video5.mp4.asset.json";
import video6 from "@/assets/videos/video6.mp4.asset.json";
import heroVideo from "@/assets/videos/hero-port-aerial.mp4.asset.json";
import heroPoster from "@/assets/videos/hero-port-aerial-poster.jpg.asset.json";
import sociosImg from "@/assets/socios-jornada-4s.png.asset.json";
import guiaPdf from "@/assets/guia-importador-iniciante-4s.pdf.asset.json";
import imgSourcing from "@/assets/images/service-sourcing.jpg";
import imgConsulting from "@/assets/images/service-consulting.jpg.asset.json";
import imgLogistics from "@/assets/images/service-logistics.jpg.asset.json";
import imgCustoms from "@/assets/images/service-customs.jpg.asset.json";
import imgKitchen from "@/assets/images/product-kitchen.jpg.asset.json";
import imgMachinery from "@/assets/images/product-machinery.jpg.asset.json";
import imgGym from "@/assets/images/product-gym.jpg.asset.json";
import imgAutoparts from "@/assets/images/product-autoparts.jpg.asset.json";
import logo4s from "@/assets/logo-4s.png.asset.json";
import logoW2Academia from "@/assets/clients/W2ACADEMIA.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jornada 4S | Assessoria de Importação da China" },
      {
        name: "description",
        content:
          "Assessoria completa em importação da China: sourcing, gestão, logística, seguro e desembaraço aduaneiro para empresas que querem importar com segurança e previsibilidade.",
      },
      { property: "og:title", content: "Jornada 4S | Assessoria de Importação da China" },
      {
        property: "og:description",
        content:
          "Assessoria completa em importação da China: sourcing, gestão, logística, seguro e desembaraço aduaneiro para empresas que querem importar com segurança e previsibilidade.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://lp.ogruponow.com.br/" },
      {
        property: "og:image",
        content:
          "https://lp.ogruponow.com.br/__l5e/assets-v1/77da87d1-3283-4d88-8749-7ed5e04a3fb7/jornada-4s-social-preview.jpg",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Página inicial da Jornada 4S" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Jornada 4S | Assessoria de Importação da China" },
      {
        name: "twitter:description",
        content:
          "Assessoria completa em importação da China: sourcing, gestão, logística, seguro e desembaraço aduaneiro para empresas que querem importar com segurança e previsibilidade.",
      },
      {
        name: "twitter:image",
        content:
          "https://lp.ogruponow.com.br/__l5e/assets-v1/77da87d1-3283-4d88-8749-7ed5e04a3fb7/jornada-4s-social-preview.jpg",
      },
    ],
    links: [{ rel: "canonical", href: "https://lp.ogruponow.com.br/" }],
  }),
  component: Index,
});

const WEBHOOK_URL =
  "https://functions-api.clint.digital/endpoints/integration/webhook/be258552-c586-4e40-8568-a63a9770753a";
const BACKUP_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbx9sLto7775bAJgpE1jWQXSZb82LjnyiJpYkeVedR7nfebwREETMKYH93W_vz2LoxMo/exec";

const NOT_ITEMS = [
  "Tênis",
  "Roupas",
  "Chuteira",
  "Camisas de time",
  "Produtos de Marca",
  "Vinhos",
  "Animais",
  "Celulares",
  "Perfumes",
  "Jogos de Videogame",
];

const FAQS: [string, string][] = [
  [
    "Qual o melhor produto para começar a importar?",
    "O melhor produto é aquele em que você já tem conhecimento de mercado, fornecedor ou canal de venda. Durante o diagnóstico inicial, nossa equipe analisa viabilidade, margem e demanda para te ajudar a validar, ou ajustar, essa escolha antes de qualquer investimento.",
  ],
  [
    "A Jornada 4S pode importar produtos de marca para mim?",
    "Não. Não realizamos a importação de produtos de marcas registradas como Nike, Adidas, Apple, Xiaomi ou JBL sem autorização do detentor da marca, o que inclui réplicas, camisas de time, celulares, perfumes e jogos licenciados. Trabalhamos apenas com operações dentro da legalidade aduaneira.",
  ],
  [
    "Existe um valor mínimo para contratar a assessoria?",
    "Não há um valor fixo de entrada. O investimento na importação varia conforme o produto, a quantidade e o modal de transporte escolhidos, pontos definidos junto com você durante o diagnóstico.",
  ],
  [
    "Por que pago por uma estimativa de custos antes de importar?",
    "Porque levantar um custo confiável envolve cotação com fornecedores, cálculo de frete, impostos, taxas portuárias e câmbio. É um trabalho técnico que evita que você feche um pedido com base em números irreais e descubra prejuízo só depois do embarque.",
  ],
  [
    "E se a estimativa ficar acima do que eu esperava?",
    "Buscamos alternativas: outros fornecedores, ajustes de especificação, volume ou modal de transporte, até encontrar uma configuração viável dentro da sua margem, sem comprometer a qualidade do produto.",
  ],
  [
    "Em quanto tempo minha carga chega ao Brasil?",
    "Em uma importação formal via modal marítimo, o prazo médio entre a produção e a chegada ao porto brasileiro é de cerca de 90 dias, podendo variar conforme origem, porto de destino e época do ano.",
  ],
  [
    "O que preciso ter para começar a importar com a Jornada 4S?",
    "Você precisa de CNPJ ativo, Radar SISCOMEX habilitado e um produto definido. Se algum desses itens ainda não estiver pronto, nossa equipe orienta a regularização durante o processo de diagnóstico.",
  ],
];

const TESTI: [string, string, string][] = [
  [
    "Renato Faustino",
    "Nicoboco Surf School",
    "O processo foi bem rápido, recomendo muito para quem necessita importar.",
  ],
  [
    "Luís Júnior",
    "Comunix RH",
    "Com a 4S, você tem todo um acompanhamento sobre cada etapa da sua importação, isso traz segurança.",
  ],
  ["Luís Júnior", "Infocell Celulares", "A equipe coloca o mercado chinês mais próximo da minha empresa."],
  [
    "Wolney Cyrillo",
    "Academia W2",
    "Estou feliz demais, todos os nossos aparelhos chegaram em perfeito estado. Pode confiar.",
  ],
];

const SERVICES = [
  {
    img: imgSourcing,
    title: "Sourcing Internacional",
    desc: "Mapeamos e auditamos fornecedores na China para o melhor equilíbrio entre preço, qualidade e prazo.",
  },
  {
    img: imgConsulting.url,
    title: "Gestão da Importação",
    desc: "Negociação, contratos, documentação e comunicação com fornecedores conduzidos pela nossa equipe.",
  },
  {
    img: imgLogistics.url,
    title: "Logística de Ponta a Ponta",
    desc: "Follow-up de produção, transporte marítimo e coordenação com despachantes até a entrega no Brasil.",
  },
  {
    img: imgCustoms.url,
    title: "Seguro & Conformidade",
    desc: "Seguro de carga internacional e adequação fiscal e aduaneira para reduzir riscos da operação.",
  },
];

const STATS: { target: number; suffix: string; label: string }[] = [
  { target: 30, suffix: "+", label: "Anos de experiência no comércio exterior" },
  { target: 700, suffix: "+", label: "Empresas atendidas" },
  { target: 4, suffix: "", label: "Etapas da nossa metodologia" },
  { target: 100, suffix: "%", label: "Dentro da legislação aduaneira" },
];

const CLIENTS: { name: string; logo: string | null; className?: string }[] = [
  { name: "Petz", logo: "/logo-petz.png" },
  { name: "Maxfix", logo: "/logo-maxfix.png" },
  { name: "Deceuninck", logo: "/logo-deceuninck.png", className: "h-10 sm:h-12" },
  { name: "W2 Academia", logo: logoW2Academia.url, className: "h-16 sm:h-20 scale-150" },
  { name: "Eletromidia", logo: "/logo-eletromidia.png" },
];

const PRODUCTS = [
  {
    img: imgKitchen.url,
    title: "Itens de Cozinha",
    desc: "Linha completa de utensílios e acessórios com excelente custo-benefício para o varejo.",
  },
  {
    img: imgMachinery.url,
    title: "Maquinários",
    desc: "Equipamentos industriais para empresas que buscam ganho de produtividade.",
  },
  {
    img: imgGym.url,
    title: "Aparelhos de Academia",
    desc: "Equipamentos fitness com forte demanda e margens atrativas no mercado nacional.",
  },
  {
    img: imgAutoparts.url,
    title: "Autopeças",
    desc: "Peças e acessórios automotivos, um dos segmentos com maior crescimento na importação da China.",
  },
];

function sanitizeUTM(v: string | null) {
  if (!v) return "n/a";
  const s = String(v).trim().substring(0, 200);
  return s || "n/a";
}

function getUTMs() {
  if (typeof window === "undefined") {
    return { utm_source: "n/a", utm_medium: "n/a", utm_campaign: "n/a", utm_term: "n/a", utm_content: "n/a" };
  }
  const p = new URLSearchParams(window.location.search);
  return {
    utm_source: sanitizeUTM(p.get("utm_source")),
    utm_medium: sanitizeUTM(p.get("utm_medium")),
    utm_campaign: sanitizeUTM(p.get("utm_campaign")),
    utm_term: sanitizeUTM(p.get("utm_term")),
    utm_content: sanitizeUTM(p.get("utm_content")),
  };
}

function useInView<T extends HTMLElement>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedCounter({
  target,
  suffix = "",
  duration = 1500,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    let raf: number;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) raf = requestAnimationFrame(step);
      else setValue(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

function Star({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#FFDE00" aria-hidden="true">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z" />
    </svg>
  );
}

function ChinaWord() {
  return (
    <span className="relative inline-block text-[#DE2910] whitespace-nowrap">
      China
      <Star className="absolute top-[4%] left-[4%] w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
      <Star className="absolute top-[2%] left-[24%] w-1.5 h-1.5 sm:w-2 sm:h-2 rotate-12" />
      <Star className="absolute top-[16%] left-[32%] w-1.5 h-1.5 sm:w-2 sm:h-2 rotate-6" />
      <Star className="absolute top-[32%] left-[28%] w-1.5 h-1.5 sm:w-2 sm:h-2 -rotate-6" />
    </span>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/5513991309727?text=Ol%C3%A1%21%20Vi%20voc%C3%AAs%20no%20Google%20e%20tenho%20interesse%20em%20importar%20da%20China.%20Podem%20me%20ajudar%3F"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1DA851] shadow-lg shadow-black/30 transition-transform hover:scale-105"
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white" aria-hidden="true">
        <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.34.653 4.527 1.789 6.393L4 29l7.828-1.744A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3zm0 21.7a9.63 9.63 0 0 1-4.917-1.35l-.353-.21-3.51.782.744-3.42-.23-.352A9.62 9.62 0 0 1 6.3 15c0-5.352 4.352-9.7 9.704-9.7 5.352 0 9.696 4.348 9.696 9.7 0 5.352-4.344 9.7-9.696 9.7zm5.317-7.264c-.29-.145-1.716-.847-1.982-.943-.267-.097-.462-.145-.656.145-.194.29-.75.943-.92 1.137-.17.194-.34.218-.63.073-.29-.145-1.223-.451-2.33-1.437-.861-.768-1.443-1.717-1.612-2.007-.17-.29-.018-.447.127-.592.13-.13.29-.34.435-.51.145-.17.194-.29.29-.484.097-.194.048-.363-.024-.508-.073-.145-.656-1.582-.9-2.166-.237-.567-.478-.49-.656-.5l-.559-.01c-.194 0-.508.073-.774.363-.267.29-1.017.994-1.017 2.424s1.041 2.812 1.186 3.006c.145.194 2.05 3.132 4.968 4.393.694.3 1.235.48 1.657.614.696.221 1.33.19 1.83.115.558-.083 1.716-.702 1.958-1.38.242-.678.242-1.259.17-1.38-.073-.121-.267-.194-.556-.34z" />
      </svg>
    </a>
  );
}

type LeadStatus = { kind: "idle" | "ok" | "err"; text: string };

const LOW_TIERS = ["Ainda não tenho faturamento", "Até 30 mil", "30 - 50 mil"];
const LOW_INVEST_TIERS = ["Não tenho investimento", "Até 30 mil", "Até 50 mil"];
const NOT_QUALIFIED_TEXT =
  "Obrigado pelo seu interesse! No momento, o seu perfil de investimento não corresponde ao perfil que a Jornada 4S está buscando. Para te ajudar a dar os primeiros passos, preparamos um material completo:";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function pushDataLayer(event: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
}

function buildLeadPayload(form: HTMLFormElement, includeInstagram: boolean) {
  const fd = new FormData(form);
  return {
    contact_nome: fd.get("nome")?.toString().trim(),
    contact_nome_empresa: fd.get("empresa")?.toString().trim() || "",
    contact_email: fd.get("email")?.toString().trim(),
    contact_telefone: fd.get("telefone")?.toString().trim(),
    instagram: includeInstagram ? fd.get("instagram")?.toString().trim() || "" : "",
    contact_possuir_cnpj: fd.get("cnpj")?.toString().trim() || "",
    contact_area_fornecedor: fd.get("area_fornecedor")?.toString().trim() || "",
    contact_valor: fd.get("faixa_investimento"),
    contact_faturamento: fd.get("faturamento")?.toString() || "",
    origem: "site-4s-comex-assessoria",
    enviado_em: new Date().toISOString(),
    ...getUTMs(),
  };
}

// Backup do lead para o Google Sheets — sempre enviado, mesmo para leads
// não qualificados (sem CNPJ ou faixa de faturamento/investimento abaixo de 75 mil).
async function sendToBackup(payload: Record<string, unknown>) {
  try {
    await fetch(BACKUP_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // o backup não deve impedir o fluxo principal
  }
}

async function submitLead(form: HTMLFormElement, includeInstagram: boolean, formLocation: string = "form") {
  const payload = buildLeadPayload(form, includeInstagram);
  const results = await Promise.allSettled([
    fetch(WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
    fetch(BACKUP_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  ]);
  if (results.every((r) => r.status === "rejected")) {
    throw new Error("Falha ao enviar lead para todos os destinos");
  }

  pushDataLayer({
    event: "generate_lead",
    form_location: formLocation,
    form_name: "diagnostico-jornada-4s",
    lead_empresa: payload.contact_nome_empresa,
    lead_possui_cnpj: payload.contact_possuir_cnpj,
    lead_area_fornecedor: payload.contact_area_fornecedor,
    lead_faixa_investimento: payload.contact_valor,
    lead_faturamento: payload.contact_faturamento,
    origem: payload.origem,
    utm_source: payload.utm_source,
    utm_medium: payload.utm_medium,
    utm_campaign: payload.utm_campaign,
  });
}

const NAV_LINKS: [string, string][] = [
  ["#about", "Quem Somos"],
  ["#diferenciais", "Diferenciais"],
  ["#servicos", "Serviços"],
  ["#processo", "Como Funciona"],
  ["#faq", "FAQ"],
];

function Index() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [inlineStatus, setInlineStatus] = useState<LeadStatus>({ kind: "idle", text: "" });
  const [modalStatus, setModalStatus] = useState<LeadStatus>({ kind: "idle", text: "" });
  const [inlineLoading, setInlineLoading] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [inlineGuide, setInlineGuide] = useState(false);
  const [modalGuide, setModalGuide] = useState(false);

  const openLead = () => setModalOpen(true);
  const closeLead = () => setModalOpen(false);
  const scrollToDiagnostico = () => {
    document.getElementById("diagnostico")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  const onInlineSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const cnpj = new FormData(form).get("cnpj")?.toString();
    if (cnpj !== "Sim") {
      // Mesmo sem CNPJ, o lead é registrado no backup do Google Sheets.
      void sendToBackup(buildLeadPayload(form, false));
      setInlineStatus({ kind: "err", text: "Para prosseguir, é necessário possuir CNPJ." });
      return;
    }
    setInlineLoading(true);
    try {
      const faturamento = new FormData(form).get("faturamento")?.toString() || "";
      const investimento = new FormData(form).get("faixa_investimento")?.toString() || "";
      const lowTier = LOW_TIERS.includes(faturamento) || LOW_INVEST_TIERS.includes(investimento);
      if (lowTier) {
        // Lead não qualificado: registra no backup do Sheets mas não vai ao webhook.
        void sendToBackup(buildLeadPayload(form, false));
        setInlineGuide(true);
        setInlineStatus({ kind: "ok", text: NOT_QUALIFIED_TEXT });
      } else {
        await submitLead(form, false, "inline");
        setInlineGuide(false);
        navigate({ to: "/obrigado" });
      }
      form.reset();
    } catch {
      setInlineGuide(false);
      setInlineStatus({ kind: "err", text: "Erro ao enviar. Tente novamente." });
    } finally {
      setInlineLoading(false);
    }
  };

  const onModalSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const cnpj = new FormData(form).get("cnpj")?.toString();
    if (cnpj !== "Sim") {
      // Mesmo sem CNPJ, o lead é registrado no backup do Google Sheets.
      void sendToBackup(buildLeadPayload(form, true));
      setModalStatus({ kind: "err", text: "Para prosseguir, é necessário possuir CNPJ." });
      return;
    }
    setModalLoading(true);
    try {
      const faturamento = new FormData(form).get("faturamento")?.toString() || "";
      const investimento = new FormData(form).get("faixa_investimento")?.toString() || "";
      const lowTier = LOW_TIERS.includes(faturamento) || LOW_INVEST_TIERS.includes(investimento);
      if (lowTier) {
        // Lead não qualificado: registra no backup do Sheets mas não vai ao webhook.
        void sendToBackup(buildLeadPayload(form, true));
        setModalGuide(true);
        setModalStatus({ kind: "ok", text: NOT_QUALIFIED_TEXT });
      } else {
        await submitLead(form, true, "modal");
        setModalGuide(false);
        setModalStatus({ kind: "ok", text: "Redirecionando..." });
      }
      form.reset();
      if (!lowTier) {
        setTimeout(() => {
          setModalOpen(false);
          navigate({ to: "/obrigado" });
        }, 800);
      }
    } catch {
      setModalGuide(false);
      setModalStatus({ kind: "err", text: "Erro ao enviar. Tente novamente." });
    } finally {
      setModalLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen text-white antialiased main-bg"
      style={{
        fontFamily: "'Montserrat', sans-serif",
        backgroundAttachment: "fixed",
      }}
    >
      <style>{`
        .main-bg {
          background: linear-gradient(180deg, #050B1C 0%, #040D1E 30%, #0A1226 60%, #050B1C 100%);
        }
        @media (max-width: 768px) {
          .main-bg {
            background: linear-gradient(180deg, #050B1C 0%, #040D1E 40%, #0A1226 70%, #050B1C 100%);
          }
        }
        h1,h2,h3,h4 { font-family: 'Montserrat', sans-serif; font-weight: 800; }
        html { scroll-behavior: smooth; }
        .text-gradient-gold { color: #FF4B12; }
        .bg-gold-grad { background: #FF4B12; }
        .shadow-gold { box-shadow: 0 8px 30px -4px rgba(255,75,18,.5); }
        @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        .animate-marquee { animation: marquee 20s linear infinite; }
        @keyframes bounce-slow { 0%,100%{transform:translate(-50%,0)} 50%{transform:translate(-50%,6px)} }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        details[open] summary .chev { transform: rotate(180deg); }
        details summary::-webkit-details-marker { display:none; }
      `}</style>

      {/* NAVBAR */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#040D1E]/85 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3 shrink-0">
            <img src="/logo-4s.png" alt="Logo Jornada 4S" className="h-9 sm:h-11 w-auto" />
            <img src="/logo-nlg.png" alt="Logo NLG" className="h-7 sm:h-9 w-auto" />
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="text-white/70 hover:text-white text-sm font-medium transition-colors"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={scrollToDiagnostico}
              className="bg-gold-grad hover:brightness-110 text-white font-bold px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm uppercase tracking-wide transition-colors shrink-0"
            >
              Diagnóstico grátis
            </button>
            <button
              onClick={() => setNavOpen((v) => !v)}
              aria-label="Abrir menu"
              className="md:hidden text-white/80 hover:text-white p-2 -mr-2"
            >
              {navOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>
        </div>
        {navOpen && (
          <nav className="md:hidden border-t border-white/10 bg-[#040D1E]/95 px-4 sm:px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setNavOpen(false)}
                className="text-white/70 hover:text-white text-sm font-medium py-2.5 border-b border-white/5 last:border-0"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section id="hero" className="relative isolate pt-28 pb-10 sm:pt-36 sm:pb-14 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <video
            src={heroVideo.url}
            poster={heroPoster.url}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#040D1E]/35 via-[#040D1E]/55 to-[#040D1E]" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 text-center max-w-3xl">
          <span className="inline-block text-[#FF8A5C] font-semibold text-xs sm:text-sm uppercase tracking-wider mb-4 border border-[#FF4B12]/30 rounded-full px-4 py-1.5 bg-[#FF4B12]/10">
            Assessoria completa em importação
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-5">
            Sua importação da <ChinaWord /> começa aqui.
          </h1>
          <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Da cotação ao desembaraço aduaneiro, cuidamos de cada etapa da sua importação, para empresas que querem
            importar com segurança e previsibilidade.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={scrollToDiagnostico}
              className="w-full sm:w-auto bg-gold-grad hover:brightness-110 text-white font-bold px-8 py-4 rounded-full shadow-gold uppercase tracking-wide text-sm transition-colors"
            >
              Quero meu diagnóstico gratuito
            </button>
            <a
              href="#servicos"
              className="w-full sm:w-auto text-center border-2 border-white/30 hover:border-white text-white font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Conheça nossos serviços
            </a>
          </div>
        </div>
        <a
          href="#stats"
          aria-label="Rolar para baixo"
          className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border border-white/30 items-center justify-center text-white/70 hover:text-white hover:border-white/60 transition-colors animate-bounce-slow"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </section>

      {/* STATS */}
      <section id="stats" className="py-10 sm:py-14 border-y border-white/10 bg-white/[0.02]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-3xl sm:text-4xl font-bold text-gradient-gold mb-1">
                  <AnimatedCounter target={s.target} suffix={s.suffix} />
                </p>
                <p className="text-white/60 text-xs sm:text-sm leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD FORM INLINE */}
      <section id="diagnostico" className="pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-lg mx-auto mb-8 text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
              Preencha seus dados e agende seu diagnóstico gratuito
            </h2>
          </div>
          <div className="max-w-lg mx-auto bg-white/[0.04] border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            <form onSubmit={onInlineSubmit} className="space-y-4">
              <p className="text-[#FF8A5C] text-xs font-bold uppercase tracking-wider border-b border-white/10 pb-2.5">
                Seus dados
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Nome completo" name="nome" placeholder="Seu nome" required />
                <Field label="Nome da empresa" name="empresa" placeholder="Nome da empresa" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="WhatsApp" name="telefone" type="tel" placeholder="(00) 00000-0000" required />
                <Field label="E-mail" name="email" type="email" placeholder="seu@email.com" required />
              </div>
              <div className="pt-2">
                <Label>Você possui CNPJ?</Label>
                <DarkSelect name="cnpj" required>
                  <option value="">Selecione uma opção</option>
                  <option value="Sim">Sim</option>
                  <option value="Não">Não</option>
                </DarkSelect>
              </div>
              <div>
                <Label>Qual área representa melhor o tipo de fornecedor que você procura?</Label>
                <DarkSelect name="area_fornecedor" required>
                  <option value="">Selecione uma área</option>
                  <option value="Insumos e Matéria-prima para a indústria">
                    Insumos e Matéria-prima para a indústria
                  </option>
                  <option value="Máquinas e Equipamentos">Máquinas e Equipamentos</option>
                  <option value="Eletrônicos e Tecnologia">Eletrônicos e Tecnologia</option>
                  <option value="Itens para Varejo">Itens para Varejo</option>
                  <option value="Outros">Outros</option>
                </DarkSelect>
              </div>
              <div>
                 <Label>Qual o faturamento mensal da sua empresa?</Label>
                 <DarkSelect name="faturamento" required>
                   <option value="">Selecione uma faixa</option>
                   <option value="Ainda não tenho faturamento">Ainda não tenho faturamento</option>
                   <option value="Até 30 mil">Até 30 mil</option>
                   <option value="30 - 50 mil">30 - 50 mil</option>
                   <option value="75 - 100 mil">75 - 100 mil</option>
                   <option value="100 - 200 mil">100 - 200 mil</option>
                   <option value="Acima de 200 mil">Acima de 200 mil</option>
                 </DarkSelect>
               </div>
               <div>
                 <Label>Qual o valor que pretende investir?</Label>
                 <DarkSelect name="faixa_investimento" required>
                    <option value="">Selecione uma faixa</option>
                    <option value="Não tenho investimento">Não tenho investimento</option>
                    <option value="Até 30 mil">Até 30 mil</option>
                    <option value="Até 50 mil">Até 50 mil</option>
                    <option value="75 - 100 mil">75 - 100 mil</option>
                   <option value="100 - 200 mil">100 - 200 mil</option>
                   <option value="Acima de 200 mil">Acima de 200 mil</option>
                </DarkSelect>
              </div>
              <button
                type="submit"
                disabled={inlineLoading}
                className="w-full bg-gold-grad hover:brightness-110 disabled:opacity-60 text-white font-bold py-4 rounded-full shadow-gold uppercase tracking-wide text-sm mt-2 transition-colors"
              >
                {inlineLoading ? "Enviando..." : "Enviar"}
              </button>
              {inlineStatus.kind !== "idle" && (
                <p className={`text-sm text-center ${inlineStatus.kind === "ok" ? "text-green-400" : "text-red-400"}`}>
                  {inlineStatus.text}
                </p>
              )}
              {inlineGuide && (
                <a
                  href={guiaPdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Guia-do-Importador-Iniciante-4S.pdf"
                  className="block w-full text-center bg-gold-grad hover:brightness-110 text-white font-bold py-3 rounded-full shadow-gold uppercase tracking-wide text-xs"
                >
                  Baixar o Guia do Importador Iniciante (PDF)
                </a>
              )}
              <p className="text-white/30 text-xs text-center flex items-center justify-center gap-1.5">
                🔒 Seus dados estão protegidos. Sem spam.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* CLIENT VIDEOS CAROUSEL */}
      <section className="pb-8 sm:pb-12">
        <div className="container mx-auto px-4 sm:px-6">
          <ClientVideosCarousel />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <span className="inline-block text-[#FF8A5C] font-semibold text-sm uppercase tracking-wider mb-3">
            ● Quem Somos
          </span>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-5 text-white">
                Mais do que uma assessoria: um parceiro operacional para a sua importação.
              </h2>
              <p className="text-white/70 leading-relaxed mb-6 text-sm sm:text-base">
                A Jornada 4S e a Now Logistics fazem parte do Grupo NOW, com mais de 30 anos de experiência no comércio
                exterior brasileiro.
              </p>

              <p className="text-white/70 leading-relaxed mb-6 text-sm sm:text-base">
                Conectamos sua empresa aos melhores fornecedores da China e cuidamos de toda a sua importação, da
                cotação ao desembaraço aduaneiro.
              </p>

              <p className="text-white/70 leading-relaxed mb-6 text-sm sm:text-base">
                Você foca no seu negócio. Nós cuidamos da sua operação internacional.
              </p>

              <a
                href="#diagnostico"
                className="inline-block border-2 border-white/40 text-white hover:bg-white hover:text-[#0A1226] font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                CONHEÇA NOSSOS SERVIÇOS
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-white/5">
              <img
                src={sociosImg.url}
                alt="Sócios da Jornada 4S"
                className="w-full h-[28rem] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section id="diferenciais" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-14 max-w-2xl">
            <span className="inline-block text-[#FF8A5C] font-semibold text-sm uppercase tracking-wider mb-3">
              ● Diferenciais
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Importar da China <span className="text-white/40">por conta própria</span> ou{" "}
              <span className="text-gradient-gold">com a Jornada 4S?</span>
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
              <span className="inline-block text-white/40 text-xs font-bold uppercase tracking-widest mb-5">
                Sem assessoria
              </span>
              <ul className="space-y-3.5">
                {[
                  "Negociação direta com fornecedores chineses, sem domínio do idioma e da cultura de negócios local",
                  "Risco de pagar por fornecedores não auditados e receber produto fora do combinado",
                  "Toda a parte documental, cambial e fiscal concentrada na sua equipe",
                  "Pouca visibilidade da operação até a carga chegar ao porto",
                  "Erros de classificação fiscal podem gerar multa, retenção ou perda da carga",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="text-red-400 shrink-0 mt-0.5">✕</span>
                    <span className="text-white/60 text-sm leading-relaxed">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative bg-white/5 border-2 border-[#FF4B12] rounded-2xl p-6 sm:p-8 shadow-gold backdrop-blur-sm">
              <span className="absolute -top-3 right-6 bg-gold-grad text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                Caminho recomendado
              </span>
              <span className="inline-block text-[#FF8A5C] text-xs font-bold uppercase tracking-widest mb-5">
                Com a Jornada 4S
              </span>
              <ul className="space-y-3.5">
                {[
                  "Equipe especializada negocia diretamente com fábricas e fornecedores auditados",
                  "Sourcing com controle de qualidade e amostras antes do embarque",
                  "Documentação, câmbio e desembaraço conduzidos pela nossa equipe",
                  "Acompanhamento etapa a etapa, com relatórios de status da operação",
                  "Classificação fiscal correta, dentro da legislação aduaneira vigente",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3">
                    <span className="text-[#FF8A5C] shrink-0 mt-0.5">✓</span>
                    <span className="text-white text-sm leading-relaxed">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 text-center">
            <button
              onClick={scrollToDiagnostico}
              className="bg-gold-grad hover:brightness-110 text-white font-bold px-8 py-4 rounded-full shadow-gold transition-colors"
            >
              Quero falar com um especialista!
            </button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicos" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-14">
            <span className="inline-block text-[#FF8A5C] font-semibold text-sm uppercase tracking-wider mb-3">
              ● Serviços
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Uma assessoria pensada para a sua operação, do início ao fim.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#FF4B12]/40 backdrop-blur-sm transition-all"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold mb-1.5 text-white">{s.title}</h3>
                  <p className="text-sm text-white/60">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button
              onClick={scrollToDiagnostico}
              className="bg-gold-grad hover:brightness-110 text-white font-bold px-8 py-4 rounded-full shadow-gold transition-colors"
            >
              Quero falar com um especialista!
            </button>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="processo" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-14">
            <span className="inline-block text-[#FF8A5C] font-semibold text-sm uppercase tracking-wider mb-3">
              ● Como Funciona
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Do diagnóstico à entrega: nosso processo em <span className="text-gradient-gold">4 etapas.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              [
                "1",
                "Diagnóstico & Sourcing",
                "Avaliamos seu produto, mapeamos fornecedores e fábricas qualificadas na China e levantamos as melhores condições de preço e prazo.",
              ],
              [
                "2",
                "Negociação & Gestão",
                "Cuidamos de toda a negociação, contratos, amostras e comunicação com os fornecedores chineses em seu nome.",
              ],
              [
                "3",
                "Follow-up & Embarque",
                "Acompanhamento detalhado da produção e do controle de qualidade até o embarque e transporte marítimo.",
              ],
              [
                "4",
                "Desembaraço & Entrega",
                "Conduzimos toda a parte fiscal e aduaneira para que sua carga chegue sem problemas até o seu endereço.",
              ],
            ].map(([n, t, d]) => (
              <div key={n}>
                <span className="text-6xl font-bold block mb-2 text-gradient-gold">{n}</span>
                <h3 className="text-xl font-bold text-white mb-3">{t}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* URGENCY / CAPACITY */}
      <section className="py-14 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center bg-white/5 border-2 border-[#FF4B12] rounded-2xl p-8 sm:p-12 shadow-gold backdrop-blur-sm">
            <span className="inline-block text-[#FF8A5C] font-semibold text-xs sm:text-sm uppercase tracking-wider mb-4">
              ● Atendimento Consultivo
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Atendimento personalizado, com vagas limitadas por mês
            </h2>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-8">
              Para garantir acompanhamento próximo em cada etapa da sua importação, atendemos um número limitado de
              novas empresas por mês. Isso significa atenção real da nossa equipe, do diagnóstico ao desembaraço, não um
              atendimento genérico.
            </p>
            <button
              onClick={scrollToDiagnostico}
              className="bg-gold-grad hover:brightness-110 text-white font-bold px-8 py-4 rounded-full shadow-gold uppercase tracking-wide text-sm transition-colors"
            >
              Quero garantir meu diagnóstico
            </button>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-14">
            <span className="inline-block text-[#FF8A5C] font-semibold text-sm uppercase tracking-wider mb-3">
              ● Segmentos
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Setores em que a Jornada 4S já atua
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((p) => (
              <div key={p.title} className="group relative rounded-2xl overflow-hidden h-80 ring-1 ring-white/10">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E] via-[#040D1E]/40 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{p.title}</h3>
                  <p className="text-white/70 text-sm">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button
              onClick={scrollToDiagnostico}
              className="bg-gold-grad hover:brightness-110 text-white font-bold px-8 py-4 rounded-full shadow-gold transition-colors"
            >
              Quero falar com um especialista!
            </button>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <span className="inline-block text-[#FF8A5C] font-semibold text-sm uppercase tracking-wider mb-3">
              ● Clientes
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Empresas que confiam na Jornada 4S
            </h2>
          </div>
          <div
            className="relative overflow-hidden"
            style={{
              maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div className="flex gap-6 w-max animate-marquee-x">
              {[...CLIENTS, ...CLIENTS].map((c, i) => (
                <div
                  key={`${c.name}-${i}`}
                  className="shrink-0 bg-white/5 border border-white/10 rounded-xl px-8 py-5 backdrop-blur-sm flex items-center justify-center"
                >
                  {c.logo ? (
                    <img
                      src={c.logo}
                      alt={c.name}
                      className={`h-8 sm:h-10 w-auto object-contain ${c.className || ""}`}
                    />
                  ) : (
                    <span className="font-bold text-lg text-white whitespace-nowrap">{c.name}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NOT IMPORT */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
            <div>
              <span className="inline-block text-red-400 font-semibold text-sm uppercase tracking-wider mb-3">
                ● Fora do nosso escopo
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Confira os produtos que <span className="text-red-400">não fazem parte da nossa assessoria.</span>
              </h2>
              <p className="text-white/60 text-sm sm:text-base">
                Atendemos exclusivamente empresas com CNPJ ativo. Por questões de marca, regulação e risco fiscal, os
                itens abaixo estão fora do nosso escopo de atuação.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {NOT_ITEMS.map((i) => (
                <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-4 py-3">
                  <span className="text-red-400">✕</span>
                  <span className="text-white/80 text-sm font-medium">{i}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 text-center">
            <button
              onClick={scrollToDiagnostico}
              className="bg-gold-grad hover:brightness-110 text-white font-bold px-8 py-4 rounded-full shadow-gold transition-colors"
            >
              Quero falar com um especialista!
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="mb-10">
            <span className="inline-block text-[#FF8A5C] font-semibold text-sm uppercase tracking-wider mb-3">
              ● FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">Perguntas Frequentes</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map(([q, a]) => (
              <details key={q} className="bg-white/5 border border-white/10 rounded-xl px-5 backdrop-blur-sm group">
                <summary className="cursor-pointer list-none flex justify-between items-center py-4 font-semibold text-sm sm:text-base text-white">
                  <span>{q}</span>
                  <span className="chev transition-transform text-[#FF8A5C]">▼</span>
                </summary>
                <div className="text-white/70 text-sm pb-4 leading-relaxed">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-[#FF8A5C] font-semibold text-sm uppercase tracking-wider mb-3">
              ● Depoimentos
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Empresas que já transformaram sua operação de importação com a Jornada 4S.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {TESTI.map(([n, r, t]) => (
              <div key={n + r} className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm">
                <div className="text-[#FF8A5C] mb-3">★★★★★</div>
                <p className="text-white/70 text-sm mb-4 leading-relaxed">{t}</p>
                <p className="font-semibold text-white text-sm">{n}</p>
                <p className="text-white/50 text-xs">{r}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button
              onClick={scrollToDiagnostico}
              className="bg-gold-grad hover:brightness-110 text-white font-bold px-8 py-4 rounded-full shadow-gold transition-colors"
            >
              Quero falar com um especialista!
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section id="contact" className="py-16 lg:py-24">
        <div className="overflow-hidden mb-12">
          <div className="flex animate-marquee whitespace-nowrap">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className="mx-10 text-sm font-bold tracking-[0.25em] uppercase text-white/80">
                {i % 2 === 0 ? "JORNADA 4S" : "ASSESSORIA DE IMPORTAÇÃO"}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <img
                src={logo4s.url}
                alt="Jornada 4S"
                className="h-12 w-auto mb-4"
              />
              <p className="text-white/50 text-sm">Assessoria completa em importação da China para o seu negócio.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Endereço</h4>
              <p className="text-white/60 text-sm">📍 Praça Antônio Teles, 12 - Andar 8 - Centro, Santos - SP</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Contato</h4>
              <p className="text-white/60 text-sm mb-2">📞 +55 (13) 99130-9727</p>
              <p className="text-white/60 text-sm">✉ jornada4s@gmail.com</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Menu</h4>
              <div className="space-y-2">
                {[
                  ["#diagnostico", "Início"],
                  ["#about", "Quem somos"],
                  ["#diferenciais", "Diferenciais"],
                  ["#servicos", "Serviços"],
                  ["#contact", "Contato"],
                ].map(([h, l]) => (
                  <a key={h} href={h} className="block text-white/60 hover:text-[#FF8A5C] text-sm">
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/10 text-center">
            <p className="text-white/40 text-xs">© 2024 Jornada 4S, Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* LEAD MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040D1E]/70 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLead();
          }}
        >
          <div className="bg-[#0A1226] border border-white/10 text-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative">
            <button
              onClick={closeLead}
              className="absolute top-4 right-4 text-white/60 hover:text-white text-2xl leading-none"
            >
              ×
            </button>
            <h3 className="text-2xl font-bold mb-1 text-white">Agende seu diagnóstico gratuito</h3>
            <p className="text-sm text-white/60 mb-5">
              Preencha os dados abaixo e nossa equipe entrará em contato em até 1 dia útil.
            </p>
            <form onSubmit={onModalSubmit} className="space-y-4">
              <Field label="Nome" name="nome" required />
              <Field label="Nome da empresa" name="empresa" placeholder="Nome da empresa" required />
              <Field label="E-mail" name="email" type="email" required />
              <Field label="Telefone" name="telefone" type="tel" placeholder="(00) 00000-0000" required />
              <Field
                label="Site ou Instagram da empresa"
                name="instagram"
                placeholder="@suaempresa ou seusite.com.br"
              />
              <div>
                <Label>Você possui CNPJ?</Label>
                <DarkSelect name="cnpj" required>
                  <option value="">Selecione uma opção</option>
                  <option value="Sim">Sim</option>
                  <option value="Não">Não</option>
                </DarkSelect>
              </div>
              <div>
                <Label>Qual área representa melhor o tipo de fornecedor que você procura?</Label>
                <DarkSelect name="area_fornecedor" required>
                  <option value="">Selecione uma área</option>
                  <option value="Insumos e Matéria-prima para a indústria">
                    Insumos e Matéria-prima para a indústria
                  </option>
                  <option value="Máquinas e Equipamentos">Máquinas e Equipamentos</option>
                  <option value="Eletrônicos e Tecnologia">Eletrônicos e Tecnologia</option>
                  <option value="Itens para Varejo">Itens para Varejo</option>
                  <option value="Outros">Outros</option>
                </DarkSelect>
              </div>
              <div>
                 <Label>Qual o faturamento mensal da sua empresa?</Label>
                 <DarkSelect name="faturamento" required>
                   <option value="">Selecione uma faixa</option>
                   <option value="Ainda não tenho faturamento">Ainda não tenho faturamento</option>
                   <option value="Até 30 mil">Até 30 mil</option>
                   <option value="30 - 50 mil">30 - 50 mil</option>
                   <option value="75 - 100 mil">75 - 100 mil</option>
                   <option value="100 - 200 mil">100 - 200 mil</option>
                   <option value="Acima de 200 mil">Acima de 200 mil</option>
                 </DarkSelect>
               </div>
               <div>
                 <Label>Qual o valor que pretende investir na importação?</Label>
                 <DarkSelect name="faixa_investimento" required>
                    <option value="">Selecione uma faixa</option>
                    <option value="Não tenho investimento">Não tenho investimento</option>
                    <option value="Até 30 mil">Até 30 mil</option>
                    <option value="Até 50 mil">Até 50 mil</option>
                    <option value="75 - 100 mil">75 - 100 mil</option>
                   <option value="100 - 200 mil">100 - 200 mil</option>
                   <option value="Acima de 200 mil">Acima de 200 mil</option>
                </DarkSelect>
              </div>
              <button
                type="submit"
                disabled={modalLoading}
                className="w-full bg-gold-grad hover:brightness-110 disabled:opacity-60 text-white font-bold py-4 rounded-full shadow-gold transition-colors"
              >
                {modalLoading ? "Enviando..." : "QUERO MEU DIAGNÓSTICO"}
              </button>
              {modalStatus.kind !== "idle" && (
                <p className={`text-sm text-center ${modalStatus.kind === "ok" ? "text-green-400" : "text-red-400"}`}>
                  {modalStatus.text}
                </p>
              )}
              {modalGuide && (
                <a
                  href={guiaPdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Guia-do-Importador-Iniciante-4S.pdf"
                  className="block w-full text-center bg-gold-grad hover:brightness-110 text-white font-bold py-3 rounded-full shadow-gold uppercase tracking-wide text-xs"
                >
                  Baixar o Guia do Importador Iniciante (PDF)
                </a>
              )}
            </form>
          </div>
        </div>
      )}

      <FloatingWhatsApp />
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-semibold text-white/70 mb-1.5 uppercase tracking-wide">
      {children} <span className="text-[#FF8A5C]">*</span>
    </label>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-white/70 mb-1.5 uppercase tracking-wide">
        {label} {required && <span className="text-[#FF8A5C]">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={180}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/15 text-white placeholder-white/30 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF4B12] focus:border-[#FF4B12]"
      />
    </div>
  );
}

function DarkSelect({ name, required, children }: { name: string; required?: boolean; children: React.ReactNode }) {
  return (
    <select
      name={name}
      required={required}
      className="w-full bg-white/5 border border-white/15 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF4B12] focus:border-[#FF4B12] [&>option]:bg-[#0A1226] [&>option]:text-white"
    >
      {children}
    </select>
  );
}

const CLIENT_VIDEOS = [video1.url, video2.url, video3.url, video4.url, video5.url, video6.url];

function ClientVideosCarousel() {
  const loop = [...CLIENT_VIDEOS, ...CLIENT_VIDEOS];
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const togglePlay = (i: number) => {
    const target = videoRefs.current[i];
    if (!target) return;
    if (playingIndex === i) {
      target.pause();
      setPlayingIndex(null);
      return;
    }
    videoRefs.current.forEach((v, idx) => {
      if (v && idx !== i) {
        v.pause();
        v.currentTime = 0;
        v.muted = true;
      }
    });
    target.muted = false;
    target.play();
    setPlayingIndex(i);
  };

  return (
    <div className="mt-12">
      <div
        className="relative overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className={`flex gap-5 w-max animate-marquee-x ${playingIndex !== null ? "is-paused" : ""}`}>
          {loop.map((src, i) => {
            const isPlaying = playingIndex === i;
            return (
              <div
                key={`${src}-${i}`}
                className="group relative shrink-0 w-[240px] sm:w-[260px] aspect-[9/16] bg-[#040D1E] rounded-2xl overflow-hidden border border-white/10 shadow-lg"
              >
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  src={src}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onPause={() => setPlayingIndex((cur) => (cur === i ? null : cur))}
                  className="w-full h-full object-cover"
                />
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={() => togglePlay(i)}
                    aria-label="Reproduzir depoimento"
                    className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors"
                  >
                    <span className="w-12 h-12 rounded-full bg-white/95 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#040D1E] ml-0.5" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </button>
                )}
                {isPlaying && (
                  <button
                    type="button"
                    onClick={() => togglePlay(i)}
                    aria-label="Pausar depoimento"
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-sm flex items-center justify-center transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
                      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                    </svg>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        @keyframes marquee-x { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .animate-marquee-x { animation: marquee-x 20s linear infinite; }
        .animate-marquee-x.is-paused { animation-play-state: paused; }
        @media (max-width: 640px) {
          .animate-marquee-x { animation: marquee-x 45s linear infinite; }
        }
      `}</style>
    </div>
  );
}
