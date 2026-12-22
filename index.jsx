import React, { useState, useEffect, useRef, useMemo } from 'react';

// ============================================================================
// DADOS DA LANDING PAGE (Todo o conteúdo real preservado)
// ============================================================================

const WHATSAPP_URL = 'https://wa.me/5521967204490';
const WHATSAPP_DISPLAY = '(21) 96720-4490';
const MAPS_URL =
  'https://maps.google.com/?q=Av.+Bruxelas,+134,+Sala+507,+Bonsucesso,+Rio+de+Janeiro+-+RJ';
const INSTAGRAM_URL = 'https://instagram.com/draericacruzeiroendocrino';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'especialidades', label: 'Especialidades' },
  { id: 'consultorio', label: 'Consultório' },
  { id: 'teleconsulta', label: 'Teleconsulta' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'artigos', label: 'Artigos' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contato', label: 'Contato' },
];

const HERO_SLIDES = [
  {
    eyebrow: 'Endocrinologista Adulto e Pediátrica',
    dotColor: '#C5A059',
    badgeBg: '#F6EFE0',
    badgeText: '#A4823E',
    title: 'Cuidado Especializado e Humano',
    subtitle:
      'Dra. Érica Cruzeiro – Excelência médica e cuidado personalizado para a saúde hormonal e metabólica em todas as fases da vida.',
    secondaryLabel: 'Ver especialidades',
    secondaryHref: '#especialidades',
  },
  {
    eyebrow: 'Diagnóstico Assertivo',
    dotColor: '#2D6A4F',
    badgeBg: '#E8F0EC',
    badgeText: '#1B4332',
    title: 'Endocrinologia e Metabologia',
    subtitle:
      'Cuidado especializado, diagnóstico assertivo e acompanhamento humanizado para o desenvolvimento infantil e a saúde hormonal do adulto.',
    secondaryLabel: 'Como funciona a teleconsulta',
    secondaryHref: '#teleconsulta',
  },
];

const CREDENTIALS = [
  <>Graduada em Medicina pela <strong>UERJ</strong> — CRM 52 72050-0 RJ</>,
  <>Residência em Pediatria no <strong>Hospital Federal de Bonsucesso</strong></>,
  <>Título de Especialista em Pediatria pela <strong>SBP</strong> (RQE nº 11553)</>,
  <>Residência em Endocrinologia Pediátrica pelo <strong>Hospital dos Servidores do Estado</strong> (RQE nº 15319)</>,
  <>Pós-graduação em Endocrinologia e Metabologia</>,
  <>Título de Especialista em Endocrinologia e Metabologia pela <strong>SBEM</strong> (RQE nº 23559)</>,
  <>Mestrado em Ciências Médicas pela <strong>UFF</strong></>,
];

const PILLARS = [
  {
    title: 'Experiência',
    text: 'Mais de 20 anos cuidando de crianças e adultos em endocrinologia e metabologia, com credibilidade e resultados clínicos comprovados.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'Atualização',
    text: 'Presença ativa em congressos e cursos, garantindo uma atuação embasada em evidências científicas e visão integrada do metabolismo.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: 'Cuidado',
    text: 'Atendimento humano, acolhedor e personalizado. Entendemos as suas dores e valorizamos o tempo dedicado à saúde e ao cuidado.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Confiança',
    text: 'Consolidada por meio do conhecimento, respeito e resultados consistentes obtidos com todos os pacientes.',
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
    text: 'Crescimento, puberdade, tireoide, metabolismo, diabetes, saúde óssea e condições hormonais raras, com cuidado especializado para crianças e adolescentes.',
  },
  {
    num: '02',
    title: 'Endocrinologia Clínica',
    text: 'Diagnóstico e tratamento de distúrbios hormonais que afetam o corpo, incluindo alterações da tireoide, síndrome metabólica e distúrbios hormonais femininos e masculinos.',
  },
  {
    num: '03',
    title: 'Metabolismo e Controle de Peso',
    text: 'Abordagem integrada para obesidade, emagrecimento saudável e síndrome metabólica, com foco em resultados sustentáveis e saúde a longo prazo.',
  },
  {
    num: '04',
    title: 'Reposição Hormonal',
    text: 'Terapia hormonal individualizada para tratar deficiências, aliviar sintomas e promover bem-estar em diferentes fases da vida.',
  },
  {
    num: '05',
    title: 'Distúrbios da Tireoide',
    text: 'Avaliação e tratamento de hipo e hipertireoidismo, nódulos, tireoidites e outras condições que afetam a tireoide.',
  },
  {
    num: '06',
    title: 'Diabetes Tipo 1 e Tipo 2',
    text: 'Acompanhamento especializado para diagnóstico, tratamento e controle, com orientação sobre rotina, alimentação, monitorização e uso seguro de medicações.',
  },
];

const TELE_BENEFITS = [
  { title: 'Atendimento Online', text: 'Sua consulta por vídeo, sem sair de casa.' },
  { title: 'Flexibilidade', text: 'Adapte a consulta à sua rotina, onde quer que esteja.' },
  { title: 'Praticidade', text: 'Exames e receitas digitais, tudo na palma da mão.' },
  { title: 'Segurança', text: 'Consultas em uma plataforma segura em conformidade com o CFM.' },
];

const TELE_STEPS = [
  {
    step: '1',
    title: 'Agendamento',
    text: 'Envie uma mensagem para (21) 96720-4490 para marcar sua consulta no melhor dia e horário disponíveis.',
  },
  {
    step: '2',
    title: 'Recebimento do link',
    text: 'Após o agendamento, você receberá pelo WhatsApp o link da videochamada ou será contactado(a) no horário combinado.',
  },
  {
    step: '3',
    title: 'Realização da consulta',
    text: 'No dia e horário marcados, basta acessar o link enviado ou aguardar a chamada pelo WhatsApp para iniciar.',
  },
  {
    step: '4',
    title: 'Envio de documentos',
    text: 'Receitas, pedidos de exames e demais documentos são enviados digitalmente, de forma segura e prática.',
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
    id: 'diabetes',
    tag: 'Diabetes',
    readTime: '3 min de leitura',
    img: 'https://placehold.co/480x300/E8F0EC/1B4332?text=Diabetes',
    title: 'Diabetes: Sintomas, Tratamento e Prevenção',
    summary:
      'Entenda os principais sinais do diabetes, como é feito o diagnóstico e as formas de tratamento disponíveis para controlar a doença.',
    content: [
      'O diabetes é uma condição metabólica caracterizada pelo aumento dos níveis de glicose no sangue. Os sinais mais comuns incluem sede excessiva, aumento da frequência urinária, cansaço persistente e perda de peso inexplicada.',
      'O diagnóstico é simples e realizado por meio de exames laboratoriais como glicemia em jejum, hemoglobina glicada (HbA1c) e curva glicêmica. Acompanhamento precoce faz toda a diferença para prevenir complicações.',
      'O tratamento moderno é individualizado e combina ajustes na alimentação, prática regular de atividade física, monitorização glicêmica e, quando necessário, medicações seguras para cada perfil de paciente — adulto ou pediátrico.',
    ],
  },
  {
    id: 'tireoide',
    tag: 'Tireoide',
    readTime: '3 min de leitura',
    img: 'https://placehold.co/480x300/F6EFE0/A4823E?text=Tireoide',
    title: 'Tireoide: Quando procurar um endocrinologista?',
    summary:
      'Conheça os sintomas de problemas na tireoide e saiba quando é importante buscar ajuda médica especializada.',
    content: [
      'A tireoide é uma glândula localizada no pescoço que regula o metabolismo, a energia, a temperatura corporal e o funcionamento de diversos órgãos.',
      'Alterações como hipotireoidismo (cansaço, ganho de peso, queda de cabelo, intolerância ao frio) ou hipertireoidismo (aceleração cardíaca, ansiedade, perda de peso) merecem avaliação especializada.',
      'A consulta com a endocrinologista permite solicitar exames hormonais e ultrassonografia quando indicados, garantindo diagnóstico preciso e acompanhamento seguro.',
    ],
  },
  {
    id: 'emagrecimento',
    tag: 'Metabolismo',
    readTime: '4 min de leitura',
    img: 'https://placehold.co/480x300/1B4332/FAF8F5?text=Emagrecimento',
    title: 'Emagrecimento Saudável: Mitos e Verdades',
    summary:
      'Descubra a diferença entre dietas da moda e emagrecimento saudável com acompanhamento médico adequado.',
    content: [
      'Emagrecer com saúde vai muito além de cortar calorias drasticamente. Dietas restritivas da moda frequentemente causam efeito sanfona, perda de massa muscular e frustração.',
      'O acompanhamento endocrinológico investiga fatores hormonais e metabólicos que podem dificultar a perda de peso, como resistência à insulina, alterações da tireoide e qualidade do sono.',
      'O foco está em construir resultados sustentáveis, respeitando a rotina e a saúde a longo prazo de cada paciente.',
    ],
  },
  {
    id: 'sindrome-metabolica',
    tag: 'Prevenção',
    readTime: '3 min de leitura',
    img: 'https://placehold.co/480x300/2D6A4F/FFFFFF?text=Metabolismo',
    title: 'Síndrome Metabólica: O que você precisa saber',
    summary:
      'A síndrome metabólica aumenta o risco de doenças cardiovasculares. Entenda como identificar e tratar.',
    content: [
      'A síndrome metabólica é um conjunto de fatores de risco que incluem aumento da circunferência abdominal, pressão arterial elevada, glicemia alterada, triglicerídeos altos e HDL (colesterol bom) baixo.',
      'Por ser silenciosa na maioria dos casos, a avaliação médica periódica é essencial para identificar precocemente esses sinais.',
      'Com mudança de estilo de vida orientada e acompanhamento médico contínuo, é possível reverter diversos desses parâmetros e proteger a saúde cardiovascular.',
    ],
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
  { label: 'Post 1', src: 'https://placehold.co/400x400/E8F0EC/1B4332?text=Post+1', bg: '#E8F0EC' },
  { label: 'Post 2', src: 'https://placehold.co/400x400/F6EFE0/A4823E?text=Post+2', bg: '#F6EFE0' },
  { label: 'Post 3', src: 'https://placehold.co/400x400/1B4332/FFFFFF?text=Post+3', bg: '#1B4332' },
  { label: 'Post 4', src: 'https://placehold.co/400x400/2D6A4F/FFFFFF?text=Post+4', bg: '#2D6A4F' },
  { label: 'Post 5', src: 'https://placehold.co/400x400/FAF8F5/1B4332?text=Post+5', bg: '#FAF8F5' },
];

// ============================================================================
// COMPONENTES UTILITÁRIOS DE ANIMAÇÃO (Reveal, Contador e Ícone WhatsApp)
// ============================================================================

function Reveal({ children, delay = 0, className = '', y = 24 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
        transition: `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function AnimatedCounter({ target, suffix = '', duration = 1400 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(step);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.305A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8.006 8.006 0 01-4.065-1.106l-.291-.173-3.02.792.805-2.944-.189-.301A7.963 7.963 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
    </svg>
  );
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Carousel State
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroTick, setHeroTick] = useState(0);

  // Testimonials Carousel
  const testiTrackRef = useRef(null);
  const [testiActiveDot, setTestiActiveDot] = useState(0);

  // FAQ State
  const [openFaq, setOpenFaq] = useState(null);
  const [faqQuery, setFaqQuery] = useState('');

  // Interactive Modals
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);

  // Injeta fontes do Google e estilos customizados (paleta + keyframes)
  useEffect(() => {
    const link = document.createElement('link');
    link.href =
      'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Barra de progresso, sombra do header e Scroll Spy
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setHeaderScrolled(scrollTop > 16);

      // Detecta seção ativa
      let current = 'home';
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 140) {
            current = link.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Autoplay do Hero com barra de progresso e pausa no hover
  useEffect(() => {
    if (heroPaused) return;
    const DURATION = 6500;
    const STEP = 50;
    const interval = setInterval(() => {
      setHeroTick((prev) => {
        if (prev + STEP >= DURATION) {
          setHeroIndex((i) => (i + 1) % HERO_SLIDES.length);
          return 0;
        }
        return prev + STEP;
      });
    }, STEP);
    return () => clearInterval(interval);
  }, [heroPaused, heroIndex]);

  const goToHeroSlide = (index) => {
    setHeroIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
    setHeroTick(0);
  };

  // Controle do carrossel de depoimentos
  const scrollTestimonials = (dir) => {
    const track = testiTrackRef.current;
    if (!track) return;
    const amount = Math.max(track.clientWidth * 0.72, 300);
    track.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  const handleTestiScroll = () => {
    const track = testiTrackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = track.scrollLeft / maxScroll;
    setTestiActiveDot(Math.round(ratio * (TESTIMONIALS.length - 1)));
  };

  const scrollToTesti = (idx) => {
    const track = testiTrackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const target = (idx / (TESTIMONIALS.length - 1)) * maxScroll;
    track.scrollTo({ left: target, behavior: 'smooth' });
  };

  // Filtro do FAQ
  const filteredFaq = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [faqQuery]);

  // Fechar modais com tecla ESC
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setVideoModalOpen(false);
        setSelectedArticle(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const currentHero = HERO_SLIDES[heroIndex];

  return (
    <div
      className="min-h-screen overflow-x-hidden antialiased"
      style={{
        backgroundColor: '#FAF8F5',
        color: '#1F2937',
        fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
      }}
    >
      {/* Estilos globais e animações personalizadas */}
      <style>{`
        html { scroll-behavior: smooth; }
        .font-serif-display { font-family: "Playfair Display", Georgia, serif; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes heroFadeSlide {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-hero { animation: heroFadeSlide 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-modal { animation: modalIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        @keyframes softFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-float { animation: softFloat 5s ease-in-out infinite; }
      `}</style>

      {/* ===================== BARRA DE PROGRESSO DE LEITURA ===================== */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-1 bg-transparent pointer-events-none">
        <div
          className="h-full transition-[width] duration-100 ease-out"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #1B4332 0%, #2D6A4F 50%, #C5A059 100%)',
          }}
        />
      </div>

      {/* ===================== HEADER DINÂMICO ===================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          headerScrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-md border-[#1B4332]/10'
            : 'bg-[#FAF8F5]/85 backdrop-blur-sm border-[#1B4332]/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group shrink-0">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-serif-display font-bold text-lg shadow-sm transition-transform duration-300 group-hover:scale-105"
                style={{ backgroundColor: '#1B4332', color: '#C5A059' }}
              >
                EC
              </div>
              <div className="leading-tight">
                <span
                  className="block font-serif-display font-semibold text-base sm:text-lg transition-colors"
                  style={{ color: '#1B4332' }}
                >
                  Dra. Érica Cruzeiro
                </span>
                <span
                  className="block text-[11px] uppercase tracking-[0.18em] font-medium"
                  style={{ color: '#A4823E' }}
                >
                  EndoSanté
                </span>
              </div>
            </a>

            {/* Desktop Navigation com Scroll Spy */}
            <nav className="hidden xl:flex items-center gap-1 text-sm font-medium">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`relative px-3 py-2 rounded-full transition-colors ${
                      isActive
                        ? 'text-[#1B4332] font-semibold'
                        : 'text-[#1F2937]/75 hover:text-[#1B4332]'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-1 left-3 right-3 h-0.5 rounded-full transition-transform duration-300 origin-center ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                      style={{ backgroundColor: '#C5A059' }}
                    />
                  </a>
                );
              })}
            </nav>

            {/* CTA WhatsApp & Hamburger Mobile */}
            <div className="flex items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-white text-sm font-medium transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                style={{ backgroundColor: '#1B4332' }}
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>

              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="xl:hidden p-2.5 rounded-xl border border-[#1B4332]/15 text-[#1B4332] hover:bg-[#E8F0EC] transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer com transição suave */}
        <div
          className={`xl:hidden overflow-hidden transition-all duration-300 ease-in-out bg-white border-t border-[#1B4332]/10 ${
            mobileMenuOpen ? 'max-h-[540px] opacity-100 shadow-lg' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="px-4 py-5 space-y-1 text-base font-medium">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#E8F0EC] text-[#1B4332] font-semibold'
                      : 'text-[#1F2937] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-gray-100">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white font-semibold"
                style={{ backgroundColor: '#1B4332' }}
              >
                <WhatsAppIcon className="w-4 h-4" />
                Agendar pelo WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* ===================== 2. HERO SECTION (CARROSSEL DINÂMICO) ===================== */}
        <section
          id="home"
          className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden"
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
        >
          {/* Decorative Blurs */}
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3 opacity-70"
            style={{ backgroundColor: '#E8F0EC' }}
          />
          <div
            className="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3 opacity-70"
            style={{ backgroundColor: '#F6EFE0' }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Slide Content */}
              <div className="lg:col-span-7">
                <div className="min-h-[330px] sm:min-h-[350px] flex flex-col justify-center">
                  <div key={heroIndex} className="animate-hero">
                    <span
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
                      style={{
                        backgroundColor: currentHero.badgeBg,
                        color: currentHero.badgeText,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: currentHero.dotColor }}
                      />
                      {currentHero.eyebrow}
                    </span>
                    <h1
                      className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] mb-6"
                      style={{ color: '#1B4332' }}
                    >
                      {currentHero.title}
                    </h1>
                    <p className="text-base sm:text-lg text-[#1F2937]/80 leading-relaxed max-w-2xl mb-8">
                      {currentHero.subtitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-white font-semibold text-sm sm:text-base transition-all shadow-lg hover:-translate-y-0.5 hover:opacity-95"
                        style={{ backgroundColor: '#1B4332' }}
                      >
                        Agendar uma consulta
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </a>
                      <a
                        href={currentHero.secondaryHref}
                        className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#1B4332]/20 text-[#1B4332] hover:bg-white font-semibold text-sm sm:text-base transition-colors"
                      >
                        {currentHero.secondaryLabel}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Carousel Controls + Barra de Progresso do Autoplay */}
                <div className="flex items-center gap-4 mt-8">
                  <div className="flex items-center gap-2">
                    {HERO_SLIDES.map((_, idx) => {
                      const active = idx === heroIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => goToHeroSlide(idx)}
                          aria-label={`Slide ${idx + 1}`}
                          className={`relative h-2.5 rounded-full overflow-hidden transition-all duration-300 ${
                            active ? 'w-14 bg-[#1B4332]/20' : 'w-2.5 bg-[#1B4332]/25 hover:bg-[#1B4332]/50'
                          }`}
                        >
                          {active && (
                            <span
                              className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-75 linear"
                              style={{
                                width: `${Math.min(100, (heroTick / 6500) * 100)}%`,
                                backgroundColor: '#1B4332',
                              }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2 ml-2">
                    <button
                      type="button"
                      onClick={() => goToHeroSlide(heroIndex - 1)}
                      aria-label="Slide anterior"
                      className="w-9 h-9 rounded-full border border-[#1B4332]/20 flex items-center justify-center text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => goToHeroSlide(heroIndex + 1)}
                      aria-label="Próximo slide"
                      className="w-9 h-9 rounded-full border border-[#1B4332]/20 flex items-center justify-center text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {heroPaused && (
                    <span className="text-[11px] font-medium text-[#1B4332]/60 hidden sm:inline">
                      Pausado
                    </span>
                  )}
                </div>
              </div>

              {/* Right Column: Portrait Card + Floating Animated Badges */}
              <div className="lg:col-span-5 relative">
                <Reveal delay={150}>
                  <div
                    className="relative rounded-3xl overflow-hidden text-white shadow-2xl aspect-[4/5] max-w-md mx-auto group"
                    style={{ backgroundColor: '#1B4332' }}
                  >
                    <img
                      src="https://placehold.co/600x750/1B4332/C5A059?text=Dra.+%C3%89rica+Cruzeiro"
                      alt="Dra. Érica Cruzeiro – Endocrinologista Adulto e Pediátrica"
                      className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B4332] via-[#1B4332]/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                      <p
                        className="text-xs font-semibold uppercase tracking-[0.2em] mb-1"
                        style={{ color: '#C5A059' }}
                      >
                        EndoSanté
                      </p>
                      <h2 className="font-serif-display text-2xl font-semibold">
                        Dra. Érica Cruzeiro
                      </h2>
                      <p className="text-white/80 text-sm mt-1">
                        CRM 52 72050-0 RJ • RQE 23559 | 11553
                      </p>
                    </div>
                  </div>
                </Reveal>

                {/* Badge Flutuante com Contador Animado */}
                <div className="hidden sm:flex items-center gap-3 absolute top-6 -left-4 lg:-left-8 bg-white p-4 rounded-2xl shadow-xl border border-[#1B4332]/10 animate-float">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-serif-display font-bold text-lg"
                    style={{ backgroundColor: '#F6EFE0', color: '#A4823E' }}
                  >
                    <AnimatedCounter target={20} suffix="+" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-bold" style={{ color: '#1B4332' }}>
                      Anos de Experiência
                    </p>
                    <p className="text-xs text-[#1F2937]/70">Atendimento clínico</p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-2.5 absolute bottom-20 -right-2 lg:-right-6 bg-white px-4 py-3 rounded-2xl shadow-xl border border-[#1B4332]/10">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2D6A4F] animate-pulse" />
                  <p className="text-xs font-semibold" style={{ color: '#1B4332' }}>
                    Adulto &amp; Pediátrica
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 3. SOBRE ===================== */}
        <section id="sobre" className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Bio */}
              <Reveal className="lg:col-span-6">
                <span
                  className="text-xs font-bold uppercase tracking-[0.2em]"
                  style={{ color: '#A4823E' }}
                >
                  Sobre a Médica
                </span>
                <h2
                  className="font-serif-display text-3xl sm:text-4xl font-bold mt-3 mb-2"
                  style={{ color: '#1B4332' }}
                >
                  Dra. Érica Cruzeiro
                </h2>
                <p className="font-medium mb-6" style={{ color: '#2D6A4F' }}>
                  Endocrinologista Pediátrica e Adulto
                </p>
                <p className="text-[#1F2937]/80 leading-relaxed text-base sm:text-lg mb-8">
                  Com mais de 20 anos de experiência clínica, a Dra. Érica Cruzeiro é médica
                  endocrinologista dedicada ao cuidado integral da saúde hormonal e metabólica de
                  adultos, crianças e adolescentes. Sua prática é guiada por uma abordagem
                  humanizada, que valoriza a escuta atenta, a comunicação clara e o respeito à
                  história de cada paciente. Esse compromisso orienta sua atuação diária, promovendo
                  saúde e bem-estar com responsabilidade e excelência.
                </p>

                {/* Estatísticas Rápidas com Contadores */}
                <div className="grid grid-cols-3 gap-4 py-5 px-5 rounded-2xl bg-[#FAF8F5] border border-[#1B4332]/10 mb-7">
                  <div>
                    <p className="font-serif-display text-2xl font-bold" style={{ color: '#1B4332' }}>
                      <AnimatedCounter target={20} suffix="+" />
                    </p>
                    <p className="text-xs text-[#1F2937]/70 mt-0.5">Anos de prática</p>
                  </div>
                  <div>
                    <p className="font-serif-display text-2xl font-bold" style={{ color: '#1B4332' }}>
                      <AnimatedCounter target={3} />
                    </p>
                    <p className="text-xs text-[#1F2937]/70 mt-0.5">Títulos RQE</p>
                  </div>
                  <div>
                    <p className="font-serif-display text-2xl font-bold" style={{ color: '#1B4332' }}>
                      <AnimatedCounter target={6} />
                    </p>
                    <p className="text-xs text-[#1F2937]/70 mt-0.5">Áreas de foco</p>
                  </div>
                </div>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold transition-colors hover:opacity-80"
                  style={{ color: '#1B4332' }}
                >
                  Agendar uma avaliação
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </Reveal>

              {/* Credenciais */}
              <Reveal delay={150} className="lg:col-span-6">
                <div
                  className="p-6 sm:p-8 rounded-3xl border border-[#1B4332]/10"
                  style={{ backgroundColor: '#FAF8F5' }}
                >
                  <h3
                    className="font-serif-display text-xl font-semibold mb-6 flex items-center gap-2"
                    style={{ color: '#1B4332' }}
                  >
                    <svg className="w-5 h-5" style={{ color: '#C5A059' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                    </svg>
                    Formação e Credenciais
                  </h3>
                  <ul className="space-y-4 text-sm sm:text-base text-[#1F2937]/85">
                    {CREDENTIALS.map((cred, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span
                          className="w-2 h-2 rounded-full mt-2 shrink-0"
                          style={{ backgroundColor: '#C5A059' }}
                        />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* 4 Pilares */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
              {PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 90}>
                  <div
                    className="h-full p-6 rounded-2xl border border-[#1B4332]/10 hover:border-[#C5A059] hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                    style={{ backgroundColor: '#FAF8F5' }}
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: '#E8F0EC', color: '#1B4332' }}
                    >
                      {pillar.icon}
                    </div>
                    <h4
                      className="font-serif-display text-lg font-semibold mb-2"
                      style={{ color: '#1B4332' }}
                    >
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-[#1F2937]/75 leading-relaxed">{pillar.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 4. ESPECIALIDADES ===================== */}
        <section id="especialidades" className="py-20 lg:py-28" style={{ backgroundColor: '#FAF8F5' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                <div className="max-w-2xl">
                  <span
                    className="text-xs font-bold uppercase tracking-[0.2em]"
                    style={{ color: '#A4823E' }}
                  >
                    Especialidades
                  </span>
                  <h2
                    className="font-serif-display text-3xl sm:text-4xl font-bold mt-3"
                    style={{ color: '#1B4332' }}
                  >
                    Áreas de atuação da Dra. Érica Cruzeiro
                  </h2>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-white text-sm font-semibold transition-all shadow-sm hover:-translate-y-0.5 shrink-0"
                  style={{ backgroundColor: '#1B4332' }}
                >
                  Agendar consulta
                </a>
              </div>
            </Reveal>

            {/* Destaque de Vídeo Institucional (abre modal interativo) */}
            <Reveal delay={100}>
              <div
                className="mb-10 rounded-3xl overflow-hidden text-white p-6 sm:p-10 grid md:grid-cols-12 gap-8 items-center shadow-xl"
                style={{ backgroundColor: '#1B4332' }}
              >
                <div className="md:col-span-5">
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    className="w-full relative rounded-2xl overflow-hidden aspect-video flex items-center justify-center group border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                    style={{ backgroundColor: 'rgba(45, 106, 79, 0.4)' }}
                    aria-label="Assistir apresentação institucional EndoSanté"
                  >
                    <img
                      src="https://placehold.co/640x360/2D6A4F/FFFFFF?text=Apresenta%C3%A7%C3%A3o+EndoSant%C3%A9"
                      alt="Vídeo institucional Dra. Érica Cruzeiro"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: '#C5A059', color: '#1B4332' }}
                      >
                        <svg className="w-7 h-7 ml-1 fill-current" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </div>
                  </button>
                </div>
                <div className="md:col-span-7">
                  <span
                    className="text-xs font-semibold uppercase tracking-[0.2em]"
                    style={{ color: '#C5A059' }}
                  >
                    Atendimento Integral
                  </span>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold mt-2 mb-3">
                    Acompanhamento hormonal em todas as fases da vida
                  </h3>
                  <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                    Do crescimento infantil e puberdade ao equilíbrio metabólico e hormonal do
                    adulto, cada plano terapêutico é individualizado, com escuta atenta e base
                    científica atualizada.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* 6 Especialidades */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SPECIALTIES.map((spec, idx) => (
                <Reveal key={spec.num} delay={idx * 70}>
                  <div className="h-full bg-white p-7 rounded-2xl border border-[#1B4332]/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <span
                      className="inline-block text-xs font-bold mb-3"
                      style={{ color: '#A4823E' }}
                    >
                      {spec.num}
                    </span>
                    <h3
                      className="font-serif-display text-xl font-semibold mb-3 transition-colors group-hover:text-[#2D6A4F]"
                      style={{ color: '#1B4332' }}
                    >
                      {spec.title}
                    </h3>
                    <p className="text-sm text-[#1F2937]/75 leading-relaxed">{spec.text}</p>
                  </div>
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
                <span
                  className="text-xs font-bold uppercase tracking-[0.2em]"
                  style={{ color: '#A4823E' }}
                >
                  Atendimento Presencial
                </span>
                <h2
                  className="font-serif-display text-3xl sm:text-4xl font-bold mt-3 mb-4"
                  style={{ color: '#1B4332' }}
                >
                  Consultório
                </h2>
                <p className="text-[#1F2937]/80 leading-relaxed mb-8">
                  Atendimento presencial na unidade abaixo, com estrutura completa para seu conforto
                  e bem-estar.
                </p>

                <div
                  className="rounded-2xl p-6 border border-[#1B4332]/10 space-y-5"
                  style={{ backgroundColor: '#FAF8F5' }}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: '#E8F0EC', color: '#1B4332' }}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm" style={{ color: '#1B4332' }}>
                        Endereço
                      </h4>
                      <p className="text-sm text-[#1F2937]/80 mt-0.5">
                        Av. Bruxelas, 134, Sala 507
                        <br />
                        Bonsucesso — Rio de Janeiro - RJ
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: '#E8F0EC', color: '#1B4332' }}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm" style={{ color: '#1B4332' }}>
                        Telefone / WhatsApp
                      </h4>
                      <p className="text-sm text-[#1F2937]/80 mt-0.5">{WHATSAPP_DISPLAY}</p>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-3 rounded-full text-white text-sm font-semibold transition-all hover:opacity-95"
                      style={{ backgroundColor: '#1B4332' }}
                    >
                      Agendar uma consulta
                    </a>
                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold transition-colors hover:text-[#A4823E]"
                      style={{ color: '#1B4332' }}
                    >
                      Ver no Google Maps →
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={150} className="lg:col-span-7">
                <div
                  className="rounded-3xl overflow-hidden border border-[#1B4332]/10 shadow-xl aspect-[16/10] relative group"
                  style={{ backgroundColor: '#E8F0EC' }}
                >
                  <img
                    src="https://placehold.co/960x600/E8F0EC/1B4332?text=Consult%C3%B3rio+EndoSant%C3%A9+%E2%80%94+Bonsucesso,+RJ"
                    alt="Localização do Consultório em Bonsucesso, Rio de Janeiro"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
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
        <section
          id="teleconsulta"
          className="py-20 lg:py-28 text-white relative overflow-hidden"
          style={{ backgroundColor: '#1B4332' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <Reveal className="max-w-2xl mx-auto text-center mb-14">
              <span
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: '#C5A059' }}
              >
                Atendimento Online
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold mt-3 mb-4">
                Teleconsulta
              </h2>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                Cuidado médico especializado no conforto da sua casa, com toda atenção e cuidado de
                uma consulta presencial.
              </p>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {TELE_BENEFITS.map((b, idx) => (
                <Reveal key={b.title} delay={idx * 80}>
                  <div className="h-full bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                    <h3
                      className="font-serif-display text-lg font-semibold mb-2"
                      style={{ color: '#C5A059' }}
                    >
                      {b.title}
                    </h3>
                    <p className="text-sm text-white/80">{b.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10">
                <h3 className="font-serif-display text-2xl font-semibold text-center mb-10">
                  Como funciona a teleconsulta?
                </h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {TELE_STEPS.map((s) => (
                    <div key={s.step} className="group">
                      <div
                        className="w-10 h-10 rounded-full font-bold flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                        style={{ backgroundColor: '#C5A059', color: '#1B4332' }}
                      >
                        {s.step}
                      </div>
                      <h4 className="font-semibold text-base mb-2">{s.title}</h4>
                      <p className="text-sm text-white/75 leading-relaxed">{s.text}</p>
                    </div>
                  ))}
                </div>

                <div className="text-center mt-10">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:-translate-y-0.5"
                    style={{ backgroundColor: '#C5A059', color: '#1B4332' }}
                  >
                    Agendar uma consulta
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================== 7. DEPOIMENTOS ===================== */}
        <section
          id="depoimentos"
          className="py-20 lg:py-28 overflow-hidden"
          style={{ backgroundColor: '#FAF8F5' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <span
                    className="text-xs font-bold uppercase tracking-[0.2em]"
                    style={{ color: '#A4823E' }}
                  >
                    Depoimentos
                  </span>
                  <h2
                    className="font-serif-display text-3xl sm:text-4xl font-bold mt-3"
                    style={{ color: '#1B4332' }}
                  >
                    O que os pacientes dizem sobre o atendimento
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 mt-4">
                    <div className="inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 rounded-full border border-[#1B4332]/10">
                      <span className="tracking-tight" style={{ color: '#C5A059' }}>
                        ★★★★★
                      </span>
                      <span className="text-xs font-semibold" style={{ color: '#1B4332' }}>
                        Excelentes avaliações
                      </span>
                    </div>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium hover:underline"
                      style={{ color: '#2D6A4F' }}
                    >
                      Escreva uma avaliação
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollTestimonials(-1)}
                    aria-label="Depoimento anterior"
                    className="w-11 h-11 rounded-full bg-white border border-[#1B4332]/15 text-[#1B4332] hover:bg-[#1B4332] hover:text-white flex items-center justify-center transition-colors shadow-sm"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTestimonials(1)}
                    aria-label="Próximo depoimento"
                    className="w-11 h-11 rounded-full bg-white border border-[#1B4332]/15 text-[#1B4332] hover:bg-[#1B4332] hover:text-white flex items-center justify-center transition-colors shadow-sm"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </Reveal>

            <div
              ref={testiTrackRef}
              onScroll={handleTestiScroll}
              className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
            >
              {TESTIMONIALS.map((t) => (
                <article
                  key={t.name}
                  className="snap-start shrink-0 w-[88%] sm:w-[46%] lg:w-[32%] bg-white p-7 rounded-2xl border border-[#1B4332]/10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-4" style={{ color: '#C5A059' }}>
                      ★★★★★
                    </div>
                    <p className="text-sm sm:text-base text-[#1F2937]/85 leading-relaxed mb-6">
                      {t.text}
                    </p>
                  </div>
                  <p className="font-serif-display font-semibold" style={{ color: '#1B4332' }}>
                    {t.name}
                  </p>
                </article>
              ))}
            </div>

            {/* Indicadores */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToTesti(idx)}
                  aria-label={`Ver depoimento ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === testiActiveDot ? 'w-6 bg-[#1B4332]' : 'w-2 bg-[#1B4332]/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 8. ARTIGOS E DICAS (COM MODAL) ===================== */}
        <section id="artigos" className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <div>
                  <span
                    className="text-xs font-bold uppercase tracking-[0.2em]"
                    style={{ color: '#A4823E' }}
                  >
                    Blog &amp; Educação
                  </span>
                  <h2
                    className="font-serif-display text-3xl sm:text-4xl font-bold mt-3"
                    style={{ color: '#1B4332' }}
                  >
                    Artigos e Dicas
                  </h2>
                  <p className="text-[#1F2937]/75 mt-2">
                    Conteúdo educativo sobre saúde, endocrinologia e bem-estar
                  </p>
                </div>
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 text-sm font-semibold hover:text-[#A4823E] transition-colors"
                  style={{ color: '#1B4332' }}
                >
                  Ver todos os artigos →
                </a>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ARTICLES.map((art, idx) => (
                <Reveal key={art.id} delay={idx * 80}>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(art)}
                    className="text-left h-full w-full rounded-2xl overflow-hidden border border-[#1B4332]/10 flex flex-col group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    style={{ backgroundColor: '#FAF8F5' }}
                  >
                    <div className="overflow-hidden w-full">
                      <img
                        src={art.img}
                        alt={art.title}
                        className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <span
                        className="text-[11px] font-bold uppercase tracking-wider mb-1.5"
                        style={{ color: '#A4823E' }}
                      >
                        {art.tag} • {art.readTime}
                      </span>
                      <h3
                        className="font-serif-display text-lg font-semibold mb-2 leading-snug group-hover:text-[#2D6A4F] transition-colors"
                        style={{ color: '#1B4332' }}
                      >
                        {art.title}
                      </h3>
                      <p className="text-sm text-[#1F2937]/75 leading-relaxed mb-4 flex-1">
                        {art.summary}
                      </p>
                      <span
                        className="text-xs font-semibold inline-flex items-center gap-1"
                        style={{ color: '#1B4332' }}
                      >
                        Ler resumo →
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== 9. FAQ (ACCORDION + BUSCA RÁPIDA) ===================== */}
        <section id="faq" className="py-20 lg:py-28" style={{ backgroundColor: '#FAF8F5' }}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-10">
              <span
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: '#A4823E' }}
              >
                Dúvidas
              </span>
              <h2
                className="font-serif-display text-3xl sm:text-4xl font-bold mt-3"
                style={{ color: '#1B4332' }}
              >
                Perguntas Frequentes
              </h2>

              {/* Campo de busca rápida */}
              <div className="max-w-md mx-auto mt-6 relative">
                <svg
                  className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#1B4332]/50"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
                <input
                  type="text"
                  value={faqQuery}
                  onChange={(e) => setFaqQuery(e.target.value)}
                  placeholder="Buscar dúvida (ex: teleconsulta, pagamento, plano)..."
                  className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-[#1B4332]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                />
              </div>
            </Reveal>

            <div className="space-y-3">
              {filteredFaq.length === 0 ? (
                <p className="text-center text-sm text-[#1F2937]/70 py-6">
                  Nenhuma pergunta encontrada para &ldquo;{faqQuery}&rdquo;.
                </p>
              ) : (
                filteredFaq.map((item, idx) => {
                  const isOpen = openFaq === item.q;
                  return (
                    <div
                      key={item.q}
                      className="bg-white rounded-2xl border border-[#1B4332]/10 overflow-hidden transition-shadow hover:shadow-sm"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : item.q)}
                        aria-expanded={isOpen}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold"
                        style={{ color: '#1B4332' }}
                      >
                        <span>{item.q}</span>
                        <span
                          className={`text-2xl leading-none transition-transform duration-300 shrink-0 ${
                            isOpen ? 'rotate-45' : 'rotate-0'
                          }`}
                          style={{ color: '#C5A059' }}
                        >
                          +
                        </span>
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <div className="px-6 pb-5 text-sm sm:text-base text-[#1F2937]/80 leading-relaxed">
                          {item.a}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>

        {/* ===================== 10. INSTAGRAM ===================== */}
        <section id="instagram" className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Reveal>
              <span
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: '#A4823E' }}
              >
                Instagram
              </span>
              <h2
                className="font-serif-display text-3xl sm:text-4xl font-bold mt-3"
                style={{ color: '#1B4332' }}
              >
                @draericacruzeiroendocrino
              </h2>
              <p className="text-[#1F2937]/75 max-w-xl mx-auto mt-3 mb-10">
                Receba diariamente dicas sobre endocrinologia, saúde hormonal, emagrecimento
                saudável e muito mais. Participe da nossa comunidade!
              </p>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
              {INSTAGRAM_POSTS.map((post, idx) => (
                <Reveal key={post.label} delay={idx * 70} className={idx === 4 ? 'col-span-2 sm:col-span-1' : ''}>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block aspect-square rounded-2xl overflow-hidden border border-[#1B4332]/10 group"
                    style={{ backgroundColor: post.bg }}
                  >
                    <img
                      src={post.src}
                      alt={`Instagram ${post.label}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </a>
                </Reveal>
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
        <section id="contato" className="py-20 lg:py-28" style={{ backgroundColor: '#FAF8F5' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-2xl mx-auto mb-14">
              <span
                className="text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: '#A4823E' }}
              >
                Contato
              </span>
              <h2
                className="font-serif-display text-3xl sm:text-4xl font-bold mt-3"
                style={{ color: '#1B4332' }}
              >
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
                  value: WHATSAPP_DISPLAY,
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                },
                {
                  title: 'E-mail',
                  value: 'dra.erica@endosante.com.br',
                  breakAll: true,
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                },
                {
                  title: 'Endereço',
                  value: 'Av. Bruxelas, 134 - Sala 507, Bonsucesso, RJ',
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                },
                {
                  title: 'Horário',
                  value: 'Seg a Sex: 8h às 18h',
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                },
              ].map((info, idx) => (
                <Reveal key={info.title} delay={idx * 80}>
                  <div className="h-full bg-white p-6 rounded-2xl border border-[#1B4332]/10 text-center hover:-translate-y-1 hover:shadow-md transition-all">
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-3"
                      style={{ backgroundColor: '#E8F0EC', color: '#1B4332' }}
                    >
                      {info.icon}
                    </div>
                    <h3 className="font-semibold text-sm" style={{ color: '#1B4332' }}>
                      {info.title}
                    </h3>
                    <p
                      className={`text-sm text-[#1F2937]/75 mt-1 ${
                        info.breakAll ? 'break-all' : ''
                      }`}
                    >
                      {info.value}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={150}>
              <div
                className="text-white rounded-3xl p-8 sm:p-12 text-center shadow-xl"
                style={{ backgroundColor: '#1B4332' }}
              >
                <h3 className="font-serif-display text-2xl sm:text-3xl font-bold mb-4">
                  Acompanhamento médico especializado e completo
                </h3>
                <p className="text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed">
                  Conte com a experiência da Dra. Érica Cruzeiro para um diagnóstico preciso e um
                  plano de tratamento adequado às suas necessidades.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:-translate-y-0.5"
                  style={{ backgroundColor: '#C5A059', color: '#1B4332' }}
                >
                  Agende sua consulta
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ===================== 12. RODAPÉ ===================== */}
      <footer
        className="text-white/85 pt-14 pb-10 border-t border-white/10"
        style={{ backgroundColor: '#1B4332' }}
      >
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

          <p className="font-serif-display text-xl font-semibold text-white">
            Dra. Érica Cruzeiro
          </p>
          <p className="text-sm mt-1" style={{ color: '#C5A059' }}>
            Endocrinologista Adulto e Infantil
          </p>
          <p className="text-sm text-white/75 mt-2">
            CRM 720500 RJ – RQE 23559 | RQE 11553
          </p>
          <p className="text-sm text-white/75">
            Membro da Sociedade Brasileira de Endocrinologia e Metabologia (SBEM)
          </p>

          <div className="mt-8 pt-6 border-t border-white/10 text-xs text-white/60">
            © 2026 Dra. Érica Cruzeiro – Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* ===================== BOTÃO FLUTUANTE WHATSAPP ===================== */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco pelo WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE57] text-white font-semibold text-sm shadow-xl hover:scale-105 transition-all"
      >
        <span className="relative flex h-3 w-3 sm:hidden">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
        </span>
        <WhatsAppIcon className="w-5 h-5" />
        <span className="hidden sm:inline">Fale Conosco</span>
      </a>

      {/* ===================== MODAL: VÍDEO INSTITUCIONAL ===================== */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="animate-modal bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="font-serif-display text-lg font-semibold" style={{ color: '#1B4332' }}>
                Apresentação — EndoSanté
              </h3>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 text-[#1B4332]"
                aria-label="Fechar modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 text-center">
              <div
                className="aspect-video rounded-2xl flex flex-col items-center justify-center text-white p-6"
                style={{ backgroundColor: '#1B4332' }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                  style={{ backgroundColor: '#C5A059', color: '#1B4332' }}
                >
                  <svg className="w-8 h-8 ml-1 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="font-serif-display text-xl font-semibold">
                  Vídeo institucional da Dra. Érica Cruzeiro
                </p>
                <p className="text-sm text-white/75 mt-2 max-w-md">
                  Substitua este bloco pelo link do YouTube ou Vimeo da clínica para reprodução
                  direta dentro da página.
                </p>
              </div>
              <div className="mt-5 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  className="px-5 py-2.5 rounded-full text-sm font-medium border border-[#1B4332]/20 text-[#1B4332] hover:bg-[#FAF8F5]"
                >
                  Fechar
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-white"
                  style={{ backgroundColor: '#1B4332' }}
                >
                  Agendar consulta
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================== MODAL: LEITURA DE ARTIGO ===================== */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="animate-modal bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedArticle.img}
                alt={selectedArticle.title}
                className="w-full h-52 object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Fechar artigo"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 text-[#1B4332] flex items-center justify-center shadow-md hover:bg-white"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: '#A4823E' }}
              >
                {selectedArticle.tag} • {selectedArticle.readTime}
              </span>
              <h3
                className="font-serif-display text-2xl sm:text-3xl font-bold mt-2 mb-5"
                style={{ color: '#1B4332' }}
              >
                {selectedArticle.title}
              </h3>
              <div className="space-y-4 text-sm sm:text-base text-[#1F2937]/85 leading-relaxed">
                {selectedArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#1F2937]/60">
                  Conteúdo educativo — Dra. Érica Cruzeiro | EndoSanté
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full text-sm font-semibold text-white"
                  style={{ backgroundColor: '#1B4332' }}
                >
                  Tirar dúvidas na consulta
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
