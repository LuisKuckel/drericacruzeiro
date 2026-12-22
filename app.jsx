import React, { useState, useEffect, useRef } from 'react';

/* ============================================================================
 * DATA & CONTENT (Exact real data from EndoSanté)
 * ============================================================================ */

const WHATSAPP_URL = 'https://wa.me/5521967204490';
const MAPS_URL =
  'https://maps.google.com/?q=Av.+Bruxelas,+134,+Sala+507,+Bonsucesso,+Rio+de+Janeiro+-+RJ';
const INSTAGRAM_URL = 'https://instagram.com/draericacruzeiroendocrino';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Consultório', href: '#consultorio' },
  { label: 'Teleconsulta', href: '#teleconsulta' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Artigos', href: '#artigos' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
];

const HERO_SLIDES = [
  {
    badge: 'Endocrinologista Adulto e Pediátrica',
    badgeClass: 'bg-[#F6EFE0] text-[#A4823E]',
    dotClass: 'bg-[#C5A059]',
    title: 'Cuidado Especializado e Humano',
    description:
      'Dra. Érica Cruzeiro – Excelência médica e cuidado personalizado para a saúde hormonal e metabólica em todas as fases da vida.',
    secondaryCta: { label: 'Ver especialidades', href: '#especialidades' },
  },
  {
    badge: 'Diagnóstico Assertivo',
    badgeClass: 'bg-[#E8F0EC] text-[#1B4332]',
    dotClass: 'bg-[#2D6A4F]',
    title: 'Endocrinologia e Metabologia',
    description:
      'Cuidado especializado, diagnóstico assertivo e acompanhamento humanizado para o desenvolvimento infantil e a saúde hormonal do adulto.',
    secondaryCta: { label: 'Como funciona a teleconsulta', href: '#teleconsulta' },
  },
];

const CREDENTIALS = [
  { text: 'Graduada em Medicina pela ', strong: 'UERJ', suffix: ' — CRM 52 72050-0 RJ' },
  { text: 'Residência em Pediatria no ', strong: 'Hospital Federal de Bonsucesso', suffix: '' },
  { text: 'Título de Especialista em Pediatria pela ', strong: 'SBP', suffix: ' (RQE nº 11553)' },
  {
    text: 'Residência em Endocrinologia Pediátrica pelo ',
    strong: 'Hospital dos Servidores do Estado',
    suffix: ' (RQE nº 15319)',
  },
  { text: 'Pós-graduação em Endocrinologia e Metabologia', strong: '', suffix: '' },
  {
    text: 'Título de Especialista em Endocrinologia e Metabologia pela ',
    strong: 'SBEM',
    suffix: ' (RQE nº 23559)',
  },
  { text: 'Mestrado em Ciências Médicas pela ', strong: 'UFF', suffix: '' },
];

const PILLARS = [
  {
    title: 'Experiência',
    description:
      'Mais de 20 anos cuidando de crianças e adultos em endocrinologia e metabologia, com credibilidade e resultados clínicos comprovados.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Atualização',
    description:
      'Presença ativa em congressos e cursos, garantindo uma atuação embasada em evidências científicas e visão integrada do metabolismo.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: 'Cuidado',
    description:
      'Atendimento humano, acolhedor e personalizado. Entendemos as suas dores e valorizamos o tempo dedicado à saúde e ao cuidado.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Confiança',
    description:
      'Consolidada por meio do conhecimento, respeito e resultados consistentes obtidos com todos os pacientes.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
];

const SPECIALTIES = [
  {
    num: '01',
    title: 'Endocrinologia Pediátrica',
    short:
      'Crescimento, puberdade, tireoide, metabolismo, diabetes, saúde óssea e condições hormonais raras, com cuidado especializado para crianças e adolescentes.',
    details: [
      'Avaliação de baixa estatura e acompanhamento da curva de crescimento',
      'Investigação de puberdade precoce ou atrasada',
      'Alterações da tireoide e metabolismo infantil',
      'Diabetes tipo 1 e saúde óssea em crianças e adolescentes',
    ],
  },
  {
    num: '02',
    title: 'Endocrinologia Clínica',
    short:
      'Diagnóstico e tratamento de distúrbios hormonais que afetam o corpo, incluindo alterações da tireoide, síndrome metabólica e distúrbios hormonais femininos e masculinos.',
    details: [
      'Avaliação hormonal completa e individualizada',
      'Diagnóstico e acompanhamento de síndrome metabólica',
      'Distúrbios hormonais femininos e masculinos',
      'Alterações de adrenal, hipófise e metabolismo do cálcio',
    ],
  },
  {
    num: '03',
    title: 'Metabolismo e Controle de Peso',
    short:
      'Abordagem integrada para obesidade, emagrecimento saudável e síndrome metabólica, com foco em resultados sustentáveis e saúde a longo prazo.',
    details: [
      'Investigação de causas hormonais e metabólicas do ganho de peso',
      'Plano de emagrecimento saudável baseado em evidências',
      'Prevenção e controle de resistência à insulina e dislipidemias',
      'Acompanhamento contínuo com foco em qualidade de vida',
    ],
  },
  {
    num: '04',
    title: 'Reposição Hormonal',
    short:
      'Terapia hormonal individualizada para tratar deficiências, aliviar sintomas e promover bem-estar em diferentes fases da vida.',
    details: [
      'Indicação criteriosa com base em exames e sintomas clínicos',
      'Manejo individualizado da menopausa e climatério',
      'Acompanhamento seguro e periódico de níveis hormonais',
      'Foco em vitalidade, sono, humor e saúde óssea',
    ],
  },
  {
    num: '05',
    title: 'Distúrbios da Tireoide',
    short:
      'Avaliação e tratamento de hipo e hipertireoidismo, nódulos, tireoidites e outras condições que afetam a tireoide.',
    details: [
      'Diagnóstico e ajuste preciso de hipotireoidismo e hipertireoidismo',
      'Investigação e acompanhamento de nódulos tireoidianos',
      'Tratamento de tireoidites autoimunes (como Hashimoto)',
      'Acompanhamento da tireoide na gestação e na infância',
    ],
  },
  {
    num: '06',
    title: 'Diabetes Tipo 1 e Tipo 2',
    short:
      'Acompanhamento especializado para diagnóstico, tratamento e controle, com orientação sobre rotina, alimentação, monitorização e uso seguro de medicações.',
    details: [
      'Orientação prática sobre monitorização glicêmica e rotina',
      'Uso seguro e moderno de insulinas e medicações orais',
      'Prevenção ativa de complicações crônicas',
      'Educação em diabetes para pacientes e familiares',
    ],
  },
];

const TELE_BENEFITS = [
  { title: 'Atendimento Online', desc: 'Sua consulta por vídeo, sem sair de casa.' },
  { title: 'Flexibilidade', desc: 'Adapte a consulta à sua rotina, onde quer que esteja.' },
  { title: 'Praticidade', desc: 'Exames e receitas digitais, tudo na palma da mão.' },
  { title: 'Segurança', desc: 'Consultas em uma plataforma segura em conformidade com o CFM.' },
];

const TELE_STEPS = [
  {
    num: 1,
    title: 'Agendamento',
    desc: 'Envie uma mensagem para (21) 96720-4490 para marcar sua consulta no melhor dia e horário disponíveis.',
  },
  {
    num: 2,
    title: 'Recebimento do link',
    desc: 'Após o agendamento, você receberá pelo WhatsApp o link da videochamada ou será contactado(a) no horário combinado.',
  },
  {
    num: 3,
    title: 'Realização da consulta',
    desc: 'No dia e horário marcados, basta acessar o link enviado ou aguardar a chamada pelo WhatsApp para iniciar.',
  },
  {
    num: 4,
    title: 'Envio de documentos',
    desc: 'Receitas, pedidos de exames e demais documentos são enviados digitalmente, de forma segura e prática.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Carlos Magalhães',
    text: '"Erica foi essencial na vida do meu filho! Corrigiu diagnósticos e transformou sua autoestima. Tratamento de sucesso - não abro mão!"',
  },
  {
    name: 'Luana Ribeiro',
    text: '"Dra. Erica foi um presente na vida do meu filho! Atenciosa e dedicada, nos acolheu em um momento de medo e transformou tudo em conquistas. 💙"',
  },
  {
    name: 'Juan Guilherme',
    text: '"Drª Erica é a melhor médica! Minha evolução tem sido positiva e a confiança que ela transmite faz toda a diferença. Indico para todos — ela realmente muda vidas!"',
  },
  {
    name: 'Patrícia Alvarenga',
    text: '"Sou fã dessa profissional! Extremamente dedicada e investigativa, me transmitiu uma confiança única. Serei eternamente grata! 😍"',
  },
  {
    name: 'Monã Baptista',
    text: '"Amei a consulta com a Dra. Érica! Médica excepcional, acolhedora e atenciosa. Me senti ouvida e muito bem cuidada. Atendimento impecável!"',
  },
];

const ARTICLES = [
  {
    title: 'Diabetes: Sintomas, Tratamento e Prevenção',
    desc: 'Entenda os principais sinais do diabetes, como é feito o diagnóstico e as formas de tratamento disponíveis para controlar a doença.',
    img: 'https://placehold.co/480x300/E8F0EC/1B4332?text=Diabetes',
    alt: 'Diabetes',
  },
  {
    title: 'Tireoide: Quando procurar um endocrinologista?',
    desc: 'Conheça os sintomas de problemas na tireoide e saiba quando é importante buscar ajuda médica especializada.',
    img: 'https://placehold.co/480x300/F6EFE0/A4823E?text=Tireoide',
    alt: 'Tireoide',
  },
  {
    title: 'Emagrecimento Saudável: Mitos e Verdades',
    desc: 'Descubra a diferença entre dietas da moda e emagrecimento saudável com acompanhamento médico adequado.',
    img: 'https://placehold.co/480x300/1B4332/FAF8F5?text=Emagrecimento',
    alt: 'Emagrecimento Saudável',
  },
  {
    title: 'Síndrome Metabólica: O que você precisa saber',
    desc: 'A síndrome metabólica aumenta o risco de doenças cardiovasculares. Entenda como identificar e tratar.',
    img: 'https://placehold.co/480x300/2D6A4F/FFFFFF?text=Metabolismo',
    alt: 'Síndrome Metabólica',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Atende crianças e adolescentes?',
    a: 'Sim. A Dra. Érica atende crianças e adolescentes, unindo sua experiência em pediatria e endocrinologia pediátrica ao acompanhamento hormonal e metabólico. Seu trabalho inclui avaliação especializada do crescimento, puberdade, desempenho, metabolismo e saúde óssea, garantindo um cuidado seguro e individualizado para cada fase do desenvolvimento.',
  },
  {
    q: 'Quais planos de saúde são aceitos?',
    a: 'Atendemos pelos planos FioSaúde e Saúde Petrobras (somente para endocrinologia pediátrica). Para outros convênios, emitimos nota fiscal para reembolso. Recomendamos verificar previamente com o seu plano se essa opção está disponível.',
  },
  {
    q: 'Como agendar uma consulta?',
    a: 'O agendamento é feito exclusivamente por meio de mensagem no número (21) 96720-4490. Ao enviar sua mensagem, você receberá todas as orientações sobre dias e horários disponíveis, além de informações adicionais e esclarecimento de dúvidas.',
  },
  {
    q: 'A teleconsulta tem o mesmo valor da consulta presencial?',
    a: 'Sim, a teleconsulta tem o mesmo valor da consulta presencial e oferece a mesma qualidade de atendimento, com a vantagem de você não precisar se deslocar.',
  },
  {
    q: 'Quais formas de pagamento são aceitas?',
    a: 'Dinheiro, Pix e transferência bancária. Para planos de saúde, verifique a cobertura do seu convênio. Cartões não são aceitos.',
  },
  {
    q: 'Preciso levar exames na primeira consulta?',
    a: 'Se você tiver exames recentes relacionados à endocrinologia (como glicemia, tireoide ou perfil hormonal), leve-os para a consulta — isso ajuda a agilizar a avaliação. Caso não possua exames, eles poderão ser solicitados durante o atendimento.',
  },
  {
    q: 'Qual a duração da consulta?',
    a: 'As consultas têm duração média de 30 a 40 minutos, tempo suficiente para uma avaliação completa e esclarecimento de todas as dúvidas.',
  },
  {
    q: 'É possível fazer o acompanhamento apenas com teleconsulta?',
    a: 'Sim! Após a primeira avaliação, muitos pacientes mantêm o acompanhamento apenas por teleconsulta, com resultados excelentes. Casos específicos podem requerer consultas presenciais.',
  },
];

const INSTAGRAM_POSTS = [
  { img: 'https://placehold.co/400x400/E8F0EC/1B4332?text=Post+1', label: 'Dica de Saúde' },
  { img: 'https://placehold.co/400x400/F6EFE0/A4823E?text=Post+2', label: 'Tireoide' },
  { img: 'https://placehold.co/400x400/1B4332/FFFFFF?text=Post+3', label: 'Crescimento' },
  { img: 'https://placehold.co/400x400/2D6A4F/FFFFFF?text=Post+4', label: 'Metabolismo' },
  { img: 'https://placehold.co/400x400/FAF8F5/1B4332?text=Post+5', label: 'EndoSanté' },
];

/* ============================================================================
 * REUSABLE HOOKS & ANIMATION COMPONENTS
 * ============================================================================ */

/** Observes when an element enters the viewport for scroll-reveal animations */
function useInView(options = { threshold: 0.14 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.unobserve(node);
      }
    }, options);
    observer.observe(node);
    return () => observer.disconnect();
  }, [options.threshold]);

  return [ref, inView];
}

/** Smooth scroll-triggered reveal wrapper */
function Reveal({ children, className = '', delay = 0, direction = 'up' }) {
  const [ref, inView] = useInView();
  const initialTransform =
    direction === 'up'
      ? 'translate-y-7'
      : direction === 'left'
      ? 'translate-x-7'
      : direction === 'right'
      ? '-translate-x-7'
      : 'scale-95';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        inView ? 'opacity-100 translate-y-0 translate-x-0 scale-100' : `opacity-0 ${initialTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Animated count-up number (used for 20+ years badge) */
function AnimatedCounter({ target = 20, suffix = '+' }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const stepTime = 45;
    const timer = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/** Reusable WhatsApp SVG Icon */
function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.305A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8.006 8.006 0 01-4.065-1.106l-.291-.173-3.02.792.805-2.944-.189-.301A7.963 7.963 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
    </svg>
  );
}

/* ============================================================================
 * MAIN APPLICATION COMPONENT
 * ============================================================================ */

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0);
  const SLIDE_DURATION = 6500;

  // Interactive Modals
  const [selectedSpecialty, setSelectedSpecialty] = useState(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Interactive Teleconsulta Active Step
  const [activeTeleStep, setActiveTeleStep] = useState(1);

  // Testimonials Carousel State
  const [activeTesti, setActiveTesti] = useState(0);
  const testiTrackRef = useRef(null);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);

  // Inject Google Fonts & Custom Keyframe Styles
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  // Reading scroll progress bar & header shadow
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
      setHeaderScrolled(scrollTop > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hero Carousel Auto-Play with Progress Bar
  useEffect(() => {
    const intervalMs = 50;
    const step = (intervalMs / SLIDE_DURATION) * 100;
    const timer = setInterval(() => {
      setSlideProgress((prev) => {
        if (prev + step >= 100) {
          setCurrentSlide((s) => (s + 1) % HERO_SLIDES.length);
          return 0;
        }
        return prev + step;
      });
    }, intervalMs);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const goToSlide = (idx) => {
    setCurrentSlide((idx + HERO_SLIDES.length) % HERO_SLIDES.length);
    setSlideProgress(0);
  };

  // Testimonials Scroll Controls
  const scrollToTestimonial = (index) => {
    const clamped = (index + TESTIMONIALS.length) % TESTIMONIALS.length;
    setActiveTesti(clamped);
    if (testiTrackRef.current) {
      const card = testiTrackRef.current.children[clamped];
      if (card) {
        testiTrackRef.current.scrollTo({ left: card.offsetLeft - 4, behavior: 'smooth' });
      }
    }
  };

  // Close modals on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedSpecialty(null);
        setVideoModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2937] font-['Plus_Jakarta_Sans',system-ui,sans-serif] antialiased overflow-x-hidden selection:bg-[#1B4332] selection:text-white">
      {/* Inline Keyframes for smooth floating, fade, and pulse effects */}
      <style>{`
        .font-serif-display { font-family: 'Playfair Display', Georgia, serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        @keyframes floatDelayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(8px); }
        }
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes modalPop {
          from { opacity: 0; transform: scale(0.95) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes softPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5); }
          50% { box-shadow: 0 0 0 12px rgba(37, 211, 102, 0); }
        }
        .animate-float-slow { animation: floatSlow 5.5s ease-in-out infinite; }
        .animate-float-delayed { animation: floatDelayed 6.5s ease-in-out infinite; }
        .animate-fade-slide { animation: fadeSlideIn 0.45s ease-out forwards; }
        .animate-modal-pop { animation: modalPop 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-soft-pulse { animation: softPulse 2.4s infinite; }
      `}</style>

      {/* ===================== 1. HEADER FIXO ===================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          headerScrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-md border-[#1B4332]/15'
            : 'bg-[#FAF8F5]/90 backdrop-blur-sm border-[#1B4332]/10'
        }`}
      >
        {/* Reading Progress Bar */}
        <div className="h-1 w-full bg-[#E8F0EC] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#1B4332] via-[#2D6A4F] to-[#C5A059] transition-all duration-100"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* EC Monogram Logo */}
            <a href="#home" className="flex items-center gap-3 group shrink-0">
              <div className="w-10 h-10 rounded-full bg-[#1B4332] text-[#C5A059] flex items-center justify-center font-serif-display font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
                EC
              </div>
              <div className="leading-tight">
                <span className="block font-serif-display font-semibold text-base sm:text-lg text-[#1B4332] group-hover:text-[#2D6A4F] transition-colors">
                  Dra. Érica Cruzeiro
                </span>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#A4823E] font-medium">
                  EndoSanté
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#1F2937]/80">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#1B4332] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#C5A059] hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right CTA & Mobile Menu Button */}
            <div className="flex items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-sm font-medium transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <WhatsAppIcon />
                <span>(21) 96720-4490</span>
              </a>

              <button
                type="button"
                aria-label="Abrir menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="xl:hidden p-2.5 rounded-xl border border-[#1B4332]/15 text-[#1B4332] hover:bg-[#E8F0EC] transition-colors"
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Animated Mobile Drawer */}
        <div
          className={`xl:hidden bg-white border-t border-[#1B4332]/10 shadow-lg overflow-hidden transition-all duration-300 ${
            mobileMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="px-4 py-5 space-y-1 text-base font-medium">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl hover:bg-[#E8F0EC] text-[#1F2937] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-gray-100">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1B4332] text-white font-semibold"
              >
                Agendar pelo WhatsApp (21) 96720-4490
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* ===================== 2. HERO SECTION ===================== */}
        <section id="home" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8F0EC]/80 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F6EFE0]/80 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left: Carousel */}
              <div className="lg:col-span-7">
                <div className="min-h-[320px] sm:min-h-[340px] flex flex-col justify-center">
                  <div key={currentSlide} className="animate-fade-slide">
                    <span
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 ${HERO_SLIDES[currentSlide].badgeClass}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${HERO_SLIDES[currentSlide].dotClass}`} />
                      {HERO_SLIDES[currentSlide].badge}
                    </span>
                    <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1B4332] leading-[1.12] mb-6">
                      {HERO_SLIDES[currentSlide].title}
                    </h1>
                    <p className="text-base sm:text-lg text-[#1F2937]/80 leading-relaxed max-w-2xl mb-8">
                      {HERO_SLIDES[currentSlide].description}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-semibold text-sm sm:text-base transition-all shadow-lg hover:-translate-y-0.5"
                      >
                        Agendar uma consulta
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </a>
                      <a
                        href={HERO_SLIDES[currentSlide].secondaryCta.href}
                        className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#1B4332]/20 text-[#1B4332] hover:bg-white font-semibold text-sm sm:text-base transition-colors"
                      >
                        {HERO_SLIDES[currentSlide].secondaryCta.label}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Carousel Controls + Auto-Play Progress Bar */}
                <div className="flex items-center gap-4 mt-8">
                  <div className="flex items-center gap-2">
                    {HERO_SLIDES.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => goToSlide(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`relative h-2.5 rounded-full overflow-hidden transition-all duration-300 ${
                          idx === currentSlide ? 'w-12 bg-[#1B4332]/20' : 'w-2.5 bg-[#1B4332]/25 hover:bg-[#1B4332]/50'
                        }`}
                      >
                        {idx === currentSlide && (
                          <span
                            className="absolute inset-y-0 left-0 bg-[#1B4332] rounded-full transition-all duration-75"
                            style={{ width: `${slideProgress}%` }}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 ml-2">
                    <button
                      type="button"
                      onClick={() => goToSlide(currentSlide - 1)}
                      aria-label="Slide anterior"
                      className="w-9 h-9 rounded-full border border-[#1B4332]/20 flex items-center justify-center text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => goToSlide(currentSlide + 1)}
                      aria-label="Próximo slide"
                      className="w-9 h-9 rounded-full border border-[#1B4332]/20 flex items-center justify-center text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Portrait & Floating Credential Badges */}
              <div className="lg:col-span-5 relative">
                <Reveal direction="scale">
                  <div className="relative rounded-3xl overflow-hidden bg-[#1B4332] text-white shadow-xl aspect-[4/5] max-w-md mx-auto group">
                    <img
                      src="https://placehold.co/600x750/1B4332/C5A059?text=Dra.+%C3%89rica+Cruzeiro"
                      alt="Dra. Érica Cruzeiro – Endocrinologista Adulto e Pediátrica"
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332] via-[#1B4332]/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <p className="text-[#C5A059] text-xs font-semibold uppercase tracking-[0.2em] mb-1">EndoSanté</p>
                      <h2 className="font-serif-display text-2xl font-semibold">Dra. Érica Cruzeiro</h2>
                      <p className="text-white/80 text-sm mt-1">CRM 52 72050-0 RJ • RQE 23559 | 11553</p>
                    </div>
                  </div>
                </Reveal>

                {/* Animated Floating Badge 1: 20+ Years Count-Up */}
                <div className="animate-float-slow hidden sm:flex items-center gap-3 absolute top-6 -left-4 lg:-left-8 bg-white p-4 rounded-2xl shadow-lg border border-[#1B4332]/10">
                  <div className="w-11 h-11 rounded-xl bg-[#F6EFE0] text-[#A4823E] flex items-center justify-center font-serif-display font-bold text-lg">
                    <AnimatedCounter target={20} suffix="+" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-[#1B4332]">Anos de Experiência</p>
                    <p className="text-xs text-[#1F2937]/70">Atendimento clínico</p>
                  </div>
                </div>

                {/* Animated Floating Badge 2 */}
                <div className="animate-float-delayed hidden sm:flex items-center gap-3 absolute bottom-20 -right-2 lg:-right-6 bg-white px-4 py-3 rounded-2xl shadow-lg border border-[#1B4332]/10">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2D6A4F] animate-pulse" />
                  <p className="text-xs font-semibold text-[#1B4332]">Adulto &amp; Pediátrica</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 3. SOBRE ===================== */}
        <section id="sobre" className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <Reveal className="lg:col-span-6">
                <span className="text-[#A4823E] text-xs font-bold uppercase tracking-[0.2em]">Sobre a Médica</span>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-3 mb-2">
                  Dra. Érica Cruzeiro
                </h2>
                <p className="text-[#2D6A4F] font-medium mb-6">Endocrinologista Pediátrica e Adulto</p>
                <p className="text-[#1F2937]/80 leading-relaxed text-base sm:text-lg mb-8">
                  Com mais de 20 anos de experiência clínica, a Dra. Érica Cruzeiro é médica endocrinologista dedicada ao cuidado integral da saúde hormonal e metabólica de adultos, crianças e adolescentes. Sua prática é guiada por uma abordagem humanizada, que valoriza a escuta atenta, a comunicação clara e o respeito à história de cada paciente. Esse compromisso orienta sua atuação diária, promovendo saúde e bem-estar com responsabilidade e excelência.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#1B4332] font-semibold hover:text-[#A4823E] transition-colors group"
                >
                  Agendar uma avaliação
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </Reveal>

              {/* Credentials Timeline */}
              <Reveal delay={120} className="lg:col-span-6 bg-[#FAF8F5] p-6 sm:p-8 rounded-3xl border border-[#1B4332]/10">
                <h3 className="font-serif-display text-xl font-semibold text-[#1B4332] mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#C5A059]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                  Formação e Credenciais
                </h3>
                <ul className="space-y-4 text-sm sm:text-base text-[#1F2937]/85">
                  {CREDENTIALS.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 group">
                      <span className="w-2 h-2 rounded-full bg-[#C5A059] mt-2 shrink-0 group-hover:scale-150 transition-transform" />
                      <span>
                        {item.text}
                        {item.strong && <strong>{item.strong}</strong>}
                        {item.suffix}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* 4 Pillars */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
              {PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 90}>
                  <div className="h-full p-6 rounded-2xl bg-[#FAF8F5] border border-[#1B4332]/10 hover:border-[#C5A059]/70 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group">
                    <div className="w-11 h-11 rounded-xl bg-[#E8F0EC] text-[#1B4332] group-hover:bg-[#1B4332] group-hover:text-[#C5A059] flex items-center justify-center mb-4 transition-colors">
                      {pillar.icon}
                    </div>
                    <h4 className="font-serif-display text-lg font-semibold text-[#1B4332] mb-2">{pillar.title}</h4>
                    <p className="text-sm text-[#1F2937]/75 leading-relaxed">{pillar.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 4. ESPECIALIDADES ===================== */}
        <section id="especialidades" className="py-20 lg:py-28 bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <span className="text-[#A4823E] text-xs font-bold uppercase tracking-[0.2em]">Especialidades</span>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-3">
                  Áreas de atuação da Dra. Érica Cruzeiro
                </h2>
                <p className="text-sm text-[#1F2937]/70 mt-2">
                  Clique em qualquer especialidade para ver os detalhes do acompanhamento.
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-sm font-semibold transition-all shadow-sm shrink-0"
              >
                Agendar consulta
              </a>
            </Reveal>

            {/* Video Presentation Highlight */}
            <Reveal className="mb-10 rounded-3xl overflow-hidden bg-[#1B4332] text-white p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center shadow-xl">
              <div className="md:col-span-5">
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  aria-label="Assistir vídeo institucional"
                  className="w-full relative rounded-2xl overflow-hidden bg-[#2D6A4F]/40 aspect-video flex items-center justify-center group cursor-pointer border border-white/10"
                >
                  <img
                    src="https://placehold.co/640x360/2D6A4F/FFFFFF?text=Apresenta%C3%A7%C3%A3o+EndoSant%C3%A9"
                    alt="Vídeo institucional Dra. Érica Cruzeiro"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-[#C5A059] text-[#1B4332] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="w-7 h-7 ml-1 fill-current" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </button>
              </div>
              <div className="md:col-span-7">
                <span className="text-[#C5A059] text-xs font-semibold uppercase tracking-[0.2em]">Atendimento Integral</span>
                <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold mt-2 mb-3">
                  Acompanhamento hormonal em todas as fases da vida
                </h3>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                  Do crescimento infantil e puberdade ao equilíbrio metabólico e hormonal do adulto, cada plano terapêutico é individualizado, com escuta atenta e base científica atualizada.
                </p>
              </div>
            </Reveal>

            {/* 6 Interactive Specialty Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SPECIALTIES.map((spec, idx) => (
                <Reveal key={spec.num} delay={idx * 70}>
                  <button
                    type="button"
                    onClick={() => setSelectedSpecialty(spec)}
                    className="w-full h-full text-left bg-white p-7 rounded-2xl border border-[#1B4332]/10 shadow-sm hover:shadow-xl hover:border-[#C5A059]/60 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block text-xs font-bold text-[#A4823E] mb-3">{spec.num}</span>
                      <h3 className="font-serif-display text-xl font-semibold text-[#1B4332] mb-3 group-hover:text-[#2D6A4F] transition-colors">
                        {spec.title}
                      </h3>
                      <p className="text-sm text-[#1F2937]/75 leading-relaxed">{spec.short}</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#1B4332]/5 flex items-center justify-between text-xs font-semibold text-[#1B4332] group-hover:text-[#A4823E] transition-colors">
                      <span>Ver detalhes</span>
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 5. CONSULTÓRIO ===================== */}
        <section id="consultorio" className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <Reveal className="lg:col-span-5">
                <span className="text-[#A4823E] text-xs font-bold uppercase tracking-[0.2em]">Atendimento Presencial</span>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-3 mb-4">
                  Consultório
                </h2>
                <p className="text-[#1F2937]/80 leading-relaxed mb-8">
                  Atendimento presencial na unidade abaixo, com estrutura completa para seu conforto e bem-estar.
                </p>

                <div className="bg-[#FAF8F5] rounded-2xl p-6 border border-[#1B4332]/10 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#E8F0EC] text-[#1B4332] flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#1B4332] text-sm">Endereço</h4>
                      <p className="text-sm text-[#1F2937]/80 mt-0.5">
                        Av. Bruxelas, 134, Sala 507
                        <br />
                        Bonsucesso — Rio de Janeiro - RJ
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#E8F0EC] text-[#1B4332] flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#1B4332] text-sm">Telefone / WhatsApp</h4>
                      <p className="text-sm text-[#1F2937]/80 mt-0.5">(21) 96720-4490</p>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white text-sm font-semibold transition-all"
                    >
                      Agendar uma consulta
                    </a>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#1B4332] hover:text-[#A4823E] transition-colors"
                    >
                      Ver no Google Maps →
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={120} className="lg:col-span-7">
                <div className="rounded-3xl overflow-hidden border border-[#1B4332]/10 shadow-lg bg-[#E8F0EC] aspect-[16/10] relative group">
                  <img
                    src="https://placehold.co/960x600/E8F0EC/1B4332?text=Consult%C3%B3rio+EndoSant%C3%A9+%E2%80%94+Bonsucesso,+RJ"
                    alt="Localização do Consultório em Bonsucesso, Rio de Janeiro"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-5 right-5 px-5 py-2.5 rounded-full bg-white text-[#1B4332] text-sm font-semibold shadow-md hover:bg-[#1B4332] hover:text-white transition-colors"
                  >
                    Abrir rota no mapa
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ===================== 6. TELECONSULTA ===================== */}
        <section id="teleconsulta" className="py-20 lg:py-28 bg-[#1B4332] text-white relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <Reveal className="max-w-2xl mx-auto text-center mb-14">
              <span className="text-[#C5A059] text-xs font-bold uppercase tracking-[0.2em]">Atendimento Online</span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold mt-3 mb-4">Teleconsulta</h2>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                Cuidado médico especializado no conforto da sua casa, com toda atenção e cuidado de uma consulta presencial.
              </p>
            </Reveal>

            {/* 4 Staggered Benefit Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {TELE_BENEFITS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 80}>
                  <div className="h-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#C5A059]/50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                    <h3 className="font-serif-display text-lg font-semibold text-[#C5A059] mb-2">{item.title}</h3>
                    <p className="text-sm text-white/80">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Interactive 4-Step Timeline */}
            <Reveal className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10">
              <h3 className="font-serif-display text-2xl font-semibold text-center mb-10">
                Como funciona a teleconsulta?
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {TELE_STEPS.map((step) => {
                  const isActive = activeTeleStep === step.num;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => setActiveTeleStep(step.num)}
                      className={`text-left p-5 rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? 'bg-white/10 border-[#C5A059] shadow-lg -translate-y-1'
                          : 'bg-transparent border-white/10 hover:bg-white/5'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full font-bold flex items-center justify-center mb-4 transition-colors ${
                          isActive ? 'bg-[#C5A059] text-[#1B4332]' : 'bg-white/15 text-white'
                        }`}
                      >
                        {step.num}
                      </div>
                      <h4 className="font-semibold text-base mb-2">{step.title}</h4>
                      <p className="text-sm text-white/75 leading-relaxed">{step.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="text-center mt-10">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C5A059] hover:bg-[#A4823E] text-[#1B4332] hover:text-white font-semibold transition-all shadow-lg hover:-translate-y-0.5"
                >
                  Agendar uma consulta
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================== 7. DEPOIMENTOS ===================== */}
        <section id="depoimentos" className="py-20 lg:py-28 bg-[#FAF8F5] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-[#A4823E] text-xs font-bold uppercase tracking-[0.2em]">Depoimentos</span>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-3">
                  O que os pacientes dizem sobre o atendimento
                </h2>
                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <div className="inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full border border-[#1B4332]/10 shadow-sm">
                    <span className="text-[#C5A059] tracking-tight">★★★★★</span>
                    <span className="text-xs font-semibold text-[#1B4332]">Excelentes avaliações</span>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#2D6A4F] hover:underline"
                  >
                    Escreva uma avaliação
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToTestimonial(activeTesti - 1)}
                  aria-label="Depoimento anterior"
                  className="w-11 h-11 rounded-full bg-white border border-[#1B4332]/15 text-[#1B4332] hover:bg-[#1B4332] hover:text-white flex items-center justify-center transition-colors shadow-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToTestimonial(activeTesti + 1)}
                  aria-label="Próximo depoimento"
                  className="w-11 h-11 rounded-full bg-white border border-[#1B4332]/15 text-[#1B4332] hover:bg-[#1B4332] hover:text-white flex items-center justify-center transition-colors shadow-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </Reveal>

            <div
              ref={testiTrackRef}
              className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
            >
              {TESTIMONIALS.map((review, idx) => (
                <article
                  key={review.name}
                  onClick={() => setActiveTesti(idx)}
                  className={`snap-start shrink-0 w-[88%] sm:w-[46%] lg:w-[32%] bg-white p-7 rounded-2xl border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                    idx === activeTesti
                      ? 'border-[#C5A059] shadow-lg'
                      : 'border-[#1B4332]/10 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="text-[#C5A059] mb-4">★★★★★</div>
                    <p className="text-sm sm:text-base text-[#1F2937]/85 leading-relaxed mb-6">{review.text}</p>
                  </div>
                  <p className="font-serif-display font-semibold text-[#1B4332]">{review.name}</p>
                </article>
              ))}
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {TESTIMONIALS.map((review, idx) => (
                <button
                  key={review.name}
                  type="button"
                  aria-label={`Ir para depoimento de ${review.name}`}
                  onClick={() => scrollToTestimonial(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === activeTesti ? 'w-8 bg-[#1B4332]' : 'w-2.5 bg-[#1B4332]/25 hover:bg-[#1B4332]/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 8. ARTIGOS E DICAS ===================== */}
        <section id="artigos" className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-[#A4823E] text-xs font-bold uppercase tracking-[0.2em]">Blog &amp; Educação</span>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-3">
                  Artigos e Dicas
                </h2>
                <p className="text-[#1F2937]/75 mt-2">Conteúdo educativo sobre saúde, endocrinologia e bem-estar</p>
              </div>
              <a
                href="#contato"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332] hover:text-[#A4823E] transition-colors"
              >
                Ver todos os artigos →
              </a>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ARTICLES.map((art, idx) => (
                <Reveal key={art.title} delay={idx * 80}>
                  <article className="h-full bg-[#FAF8F5] rounded-2xl overflow-hidden border border-[#1B4332]/10 flex flex-col group hover:shadow-lg transition-shadow">
                    <div className="overflow-hidden">
                      <img
                        src={art.img}
                        alt={art.alt}
                        className="w-full h-44 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="font-serif-display text-lg font-semibold text-[#1B4332] mb-2 leading-snug group-hover:text-[#2D6A4F] transition-colors">
                        {art.title}
                      </h3>
                      <p className="text-sm text-[#1F2937]/75 leading-relaxed">{art.desc}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 9. FAQ ===================== */}
        <section id="faq" className="py-20 lg:py-28 bg-[#FAF8F5]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-12">
              <span className="text-[#A4823E] text-xs font-bold uppercase tracking-[0.2em]">Dúvidas</span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-3">
                Perguntas Frequentes
              </h2>
            </Reveal>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 ${
                      isOpen ? 'border-[#C5A059]/70 shadow-md' : 'border-[#1B4332]/10 hover:border-[#1B4332]/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-[#1B4332]"
                    >
                      <span>{item.q}</span>
                      <span
                        className={`text-[#C5A059] text-2xl leading-none transition-transform duration-300 shrink-0 ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                      >
                        +
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 pb-5 text-sm sm:text-base text-[#1F2937]/80 leading-relaxed">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================== 10. INSTAGRAM ===================== */}
        <section id="instagram" className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Reveal>
              <span className="text-[#A4823E] text-xs font-bold uppercase tracking-[0.2em]">Instagram</span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-3">
                @draericacruzeiroendocrino
              </h2>
              <p className="text-[#1F2937]/75 max-w-xl mx-auto mt-3 mb-10">
                Receba diariamente dicas sobre endocrinologia, saúde hormonal, emagrecimento saudável e muito mais. Participe da nossa comunidade!
              </p>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
              {INSTAGRAM_POSTS.map((post, idx) => (
                <a
                  key={post.label}
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative aspect-square rounded-2xl overflow-hidden group ${
                    idx === 4 ? 'col-span-2 sm:col-span-1 border border-[#1B4332]/10' : ''
                  }`}
                >
                  <img
                    src={post.img}
                    alt={`Instagram ${post.label}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#1B4332]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white text-sm font-semibold">
                    {post.label}
                  </div>
                </a>
              ))}
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#1B4332] text-[#1B4332] hover:bg-[#1B4332] hover:text-white font-semibold text-sm transition-all"
            >
              Seguir no Instagram
            </a>
          </div>
        </section>

        {/* ===================== 11. CONTATO ===================== */}
        <section id="contato" className="py-20 lg:py-28 bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-[#A4823E] text-xs font-bold uppercase tracking-[0.2em]">Contato</span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1B4332] mt-3">
                Entre em Contato
              </h2>
              <p className="text-[#1F2937]/80 mt-3">
                Agende sua consulta e dê o primeiro passo para uma vida mais saudável
              </p>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[
                {
                  title: 'Telefone',
                  value: '(21) 96720-4490',
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  ),
                },
                {
                  title: 'E-mail',
                  value: 'dra.erica@endosante.com.br',
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  ),
                },
                {
                  title: 'Endereço',
                  value: 'Av. Bruxelas, 134 - Sala 507, Bonsucesso, RJ',
                  icon: (
                    <>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </>
                  ),
                },
                {
                  title: 'Horário',
                  value: 'Seg a Sex: 8h às 18h',
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  ),
                },
              ].map((info, idx) => (
                <Reveal key={info.title} delay={idx * 70}>
                  <div className="h-full bg-white p-6 rounded-2xl border border-[#1B4332]/10 text-center hover:-translate-y-1 hover:shadow-md transition-all">
                    <div className="w-11 h-11 rounded-full bg-[#E8F0EC] text-[#1B4332] flex items-center justify-center mx-auto mb-3">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        {info.icon}
                      </svg>
                    </div>
                    <h3 className="font-semibold text-[#1B4332] text-sm">{info.title}</h3>
                    <p className="text-sm text-[#1F2937]/75 mt-1 break-words">{info.value}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="bg-[#1B4332] text-white rounded-3xl p-8 sm:p-12 text-center shadow-xl">
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold mb-4">
                Acompanhamento médico especializado e completo
              </h3>
              <p className="text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed">
                Conte com a experiência da Dra. Érica Cruzeiro para um diagnóstico preciso e um plano de tratamento adequado às suas necessidades.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C5A059] hover:bg-[#A4823E] text-[#1B4332] hover:text-white font-semibold transition-all shadow-lg hover:-translate-y-0.5"
              >
                Agende sua consulta
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ===================== RODAPÉ ===================== */}
      <footer className="bg-[#1B4332] text-white/85 pt-14 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C5A059] hover:text-[#1B4332] flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="mailto:dra.erica@endosante.com.br"
              aria-label="E-mail"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#C5A059] hover:text-[#1B4332] flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>

          <p className="font-serif-display text-xl font-semibold text-white">Dra. Érica Cruzeiro</p>
          <p className="text-sm text-[#C5A059] mt-1">Endocrinologista Adulto e Infantil</p>
          <p className="text-sm text-white/75 mt-2">CRM 720500 RJ – RQE 23559 | RQE 11553</p>
          <p className="text-sm text-white/75">Membro da Sociedade Brasileira de Endocrinologia e Metabologia (SBEM)</p>

          <div className="mt-8 pt-6 border-t border-white/10 text-xs text-white/60">
            © 2026 Dra. Érica Cruzeiro – Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* ===================== 12. BOTÃO FLUTUANTE WHATSAPP ===================== */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
        className="animate-soft-pulse fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE57] text-white font-semibold text-sm shadow-xl hover:scale-105 transition-all"
      >
        <WhatsAppIcon className="w-5 h-5" />
        <span className="hidden sm:inline">Fale Conosco</span>
      </a>

      {/* ===================== MODAL: SPECIALTY DETAILS ===================== */}
      {selectedSpecialty && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B4332]/60 backdrop-blur-sm"
          onClick={() => setSelectedSpecialty(null)}
        >
          <div
            className="animate-modal-pop bg-white rounded-3xl max-w-lg w-full p-7 sm:p-8 shadow-2xl border border-[#1B4332]/10 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedSpecialty(null)}
              aria-label="Fechar modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF8F5] hover:bg-[#E8F0EC] text-[#1B4332] flex items-center justify-center transition-colors"
            >
              ✕
            </button>
            <span className="text-xs font-bold text-[#A4823E] uppercase tracking-widest">
              Especialidade {selectedSpecialty.num}
            </span>
            <h3 className="font-serif-display text-2xl font-bold text-[#1B4332] mt-2 mb-3">
              {selectedSpecialty.title}
            </h3>
            <p className="text-sm text-[#1F2937]/80 leading-relaxed mb-5">
              {selectedSpecialty.short}
            </p>
            <ul className="space-y-2.5 mb-7 text-sm text-[#1F2937]/85">
              {selectedSpecialty.details.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-2 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1B4332] hover:bg-[#2D6A4F] text-white font-semibold text-sm transition-all"
            >
              <WhatsAppIcon />
              Agendar consulta sobre {selectedSpecialty.title}
            </a>
          </div>
        </div>
      )}

      {/* ===================== MODAL: VIDEO PRESENTATION ===================== */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B4332]/75 backdrop-blur-sm"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="animate-modal-pop bg-[#1B4332] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-white/15 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 text-white">
              <span className="font-serif-display text-lg font-semibold">Apresentação EndoSanté</span>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Fechar vídeo"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="aspect-video bg-[#0F291E] flex flex-col items-center justify-center text-center p-8 text-white">
              <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 text-[#C5A059] flex items-center justify-center mb-4">
                <svg className="w-8 h-8 fill-current ml-1" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="font-serif-display text-xl mb-2">Vídeo institucional da Dra. Érica Cruzeiro</p>
              <p className="text-sm text-white/70 max-w-md mb-6">
                Substitua este bloco pelo embed do YouTube/Vimeo ou arquivo MP4 oficial do consultório.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C5A059] text-[#1B4332] font-semibold text-sm hover:bg-[#A4823E] hover:text-white transition-colors"
              >
                Falar com o consultório
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
