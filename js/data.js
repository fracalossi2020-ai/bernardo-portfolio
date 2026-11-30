// Conteúdo do portfólio. Tudo aqui foi tirado dos repositórios e sites publicados.
// Para adicionar um projeto, copie um objeto de PROJECTS e ajuste os campos.

export const CONTACT = {
  whatsapp: '5531971075127',
  whatsappLabel: '(31) 97107-5127',
  instagram: 'bernardofracalossi',
  github: 'fracalossi2020-ai',
};

// Mensagem padrão: quando a pessoa chega no WhatsApp sem ter escolhido nada.
export const DEFAULT_MSG = 'Olá, Bernardo! Vim pelo seu site e gostaria de conversar sobre um projeto.';

export const wa = (msg = DEFAULT_MSG) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;

export const PROJECTS = [
  {
    id: 'orbi',
    name: 'Orbi',
    category: 'Plataforma de mobilidade',
    logo: 'assets/orbi-logo.svg',
    frame: 'fracalossi2020-ai.github.io/orbi',
    full: 'assets/orbi-full.jpg',
    images: [
      { src: 'assets/orbi-home.jpg', alt: 'Site da Orbi com cotação de corrida sem cadastro' },
      { src: 'assets/orbi-motoristas.jpg', alt: 'Página para motoristas mostrando quanto o motorista recebe' },
      { src: 'assets/orbi-clube.jpg', alt: 'Página do Clube Orbi, com parceiros para motoristas' },
    ],
    short: 'App de corridas do Vale do Aço: site, app do passageiro, app do motorista e painel administrativo, todos sobre os mesmos dados.',
    intro: 'A Orbi é uma plataforma de mobilidade completa. O passageiro diz para onde vai e vê o preço na hora, sem cadastro. O motorista recebe ofertas e sabe exatamente quanto fica com ele. A equipe opera tudo por um painel administrativo.',
    problem: 'Em apps de corrida, o motorista raramente sabe quanto a plataforma retém e por quê, e o passageiro precisa se cadastrar antes de descobrir o preço.',
    solution: 'Um sistema único com quatro frentes (site, passageiro, motorista e painel) e regras de negócio claras: comissão configurada por tarifa, extrato transparente para o motorista e cotação aberta no site.',
    features: [
      'Cotação de rota, tempo e preço no site, sem cadastro',
      'Distribuição de corridas por critérios com pesos ajustáveis',
      'Atualização em tempo real entre passageiro, motorista e painel',
      'Tarifas por cidade e categoria, com comissão configurável',
      'Extrato do motorista e controle de saldo',
      'Cadastro de motoristas com documentos e aprovação pela equipe',
      'Conferências antifraude pela posição do GPS',
      'Login da equipe com segunda etapa (MFA)',
      'Clube Orbi com parceiros locais',
      'Testes automatizados de ponta a ponta',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle ORM', 'MapLibre', 'Playwright'],
    links: [
      { label: 'Ver site no ar', href: 'https://fracalossi2020-ai.github.io/orbi/' },
      { label: 'Código no GitHub', href: 'https://github.com/fracalossi2020-ai/orbi' },
    ],
  },
  {
    id: 'nexo',
    name: 'Nexo',
    category: 'SaaS de delivery',
    logo: 'assets/nexo-logo.png',
    frame: 'nexo · demonstração',
    full: 'assets/nexo-full.jpg',
    images: [
      { src: 'assets/nexo-site.jpg', alt: 'Página inicial do Nexo: Venda mais. Gerencie menos.' },
      { src: 'assets/nexo-cardapio.jpg', alt: 'Cardápio digital de uma loja no Nexo, visto no celular', phone: true },
    ],
    short: 'Plataforma de delivery e gestão para restaurantes, com cardápio digital próprio, pedidos, financeiro e robô de WhatsApp.',
    intro: 'O Nexo é um SaaS para várias lojas ao mesmo tempo. Cada restaurante cria sua conta, passa por uma configuração guiada e ganha cardápio digital, painel de gestão e atendimento automatizado no WhatsApp.',
    problem: 'Restaurantes pequenos dependem de marketplaces e de ferramentas soltas para cardápio, pedidos, caixa e atendimento.',
    solution: 'Uma plataforma só, com a loja própria do restaurante e um painel que cobre do pedido à cozinha, ao caixa e ao financeiro.',
    features: [
      'Configuração guiada em 6 passos',
      'Cardápio digital com carrinho, adicionais e checkout em 3 passos',
      'Rastreamento do pedido para o cliente',
      'Pedidos em quadro Kanban, tela da cozinha e comanda',
      'Clientes, cupons, avaliações e programa de fidelidade',
      'Caixa, estoque, financeiro, entregadores e zonas de entrega',
      'Robô de WhatsApp e pagamentos com Mercado Pago',
      'Dados isolados por loja e validação de tudo que entra',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'WhatsApp', 'Mercado Pago', 'Docker'],
    links: [
      { label: 'Código no GitHub', href: 'https://github.com/fracalossi2020-ai/PROJETO-GB-AI-' },
    ],
  },
  {
    id: 'condoflow',
    name: 'CondoFlow',
    category: 'Gestão condominial',
    logo: 'assets/condoflow-logo.png',
    frame: 'condoflow · gestão condominial',
    full: 'assets/condoflow-full.jpg',
    images: [
      { src: 'assets/condoflow-painel-app.jpg', alt: 'Painel do síndico no CondoFlow, com saldo, receitas, inadimplência e chamados' },
      { src: 'assets/condoflow-hero.jpg', alt: 'Imagem de capa do CondoFlow' },
      { src: 'assets/condoflow-painel.jpg', alt: 'Imagem de divulgação do CondoFlow: síndica usando o app no celular' },
    ],
    short: 'Gestão de condomínios com áreas separadas para síndico e morador, financeiro conectado a bancos e recursos de IA.',
    intro: 'O CondoFlow organiza a rotina do condomínio em um só lugar. O síndico administra finanças, documentos, assembleias e manutenção; o morador acompanha avisos e abre chamados. Tem versão web e aplicativo.',
    problem: 'A gestão de um condomínio costuma ficar espalhada entre planilhas, extratos, grupos de mensagem e papéis.',
    solution: 'Uma plataforma com ferramentas financeiras que leem extratos e planilhas, geram prestação de contas e se conectam a bancos, além de módulos de assembleias e manutenção.',
    features: [
      'Áreas separadas para síndico e morador',
      'Importação de extrato em PDF e de planilhas',
      'Prestação de contas em PDF, orçamento e fundo de reserva',
      'Integração bancária (Open Finance e Banco Inter)',
      'Assistente com IA e leitura do interfone por foto',
      'Assembleias com pauta e ata, contratos com alertas',
      'Manutenção preventiva, avisos e chamados',
      'Aplicativo para Android e iOS',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Google Gemini', 'Capacitor'],
    links: [
      { label: 'Pedir uma demonstração', wa: 'Olá, Bernardo! Vim pelo seu site e quero ver uma demonstração do CondoFlow.' },
    ],
    note: 'Repositório privado.',
  },
  {
    id: 'erika',
    name: 'Erika Amorim',
    category: 'Site profissional',
    logo: 'assets/erika-selo.svg',
    frame: 'fracalossi2020-ai.github.io/erika-amorim',
    full: 'assets/erika-full.jpg',
    images: [
      { src: 'assets/erika.jpg', alt: 'Site da nutricionista Erika Amorim' },
    ],
    short: 'Site para nutricionista materno-fetal e de fertilidade, com intro animada e agendamento direto pelo WhatsApp.',
    intro: 'Site institucional para a nutricionista Erika Amorim, pensado para transmitir acolhimento e levar a visitante até o agendamento.',
    problem: 'A profissional precisava de uma presença online própria, que explicasse seus acompanhamentos e facilitasse o contato.',
    solution: 'Um site leve, com identidade visual delicada e chamadas diretas para o WhatsApp.',
    features: [
      'Intro animada',
      'Seções de fertilidade, gestantes, sobre, depoimentos e dúvidas',
      'Agendamento direto pelo WhatsApp e link para o Instagram',
      'Layout responsivo',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    links: [
      { label: 'Ver site no ar', href: 'https://fracalossi2020-ai.github.io/erika-amorim/' },
    ],
  },
];

export const SKILLS = [
  { title: 'Front-end', items: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML e CSS'] },
  { title: 'Back-end e dados', items: ['Node.js', 'APIs REST', 'PostgreSQL', 'Prisma', 'Drizzle ORM', 'Zod'] },
  { title: 'Integrações', items: ['WhatsApp', 'Mercado Pago', 'Pix', 'Open Finance', 'Mapas', 'Google Gemini'] },
  { title: 'Infra', items: ['Docker', 'Nginx', 'PM2', 'GitHub Actions', 'Vercel', 'Railway'] },
];

// Estúdio (simulador): o que a pessoa pode escolher em cada tipo de projeto.
export const SIM = {
  site: { label: 'Site', icon: 'layout', features: ['Botão de WhatsApp', 'Galeria de fotos', 'Depoimentos', 'Agendamento', 'Blog', 'Mapa e endereço'], start: ['Botão de WhatsApp', 'Depoimentos', 'Agendamento'] },
  sistema: { label: 'Sistema', icon: 'chart', features: ['Cadastro de clientes', 'Financeiro', 'Relatórios', 'Estoque', 'Agenda', 'Permissões por cargo'], start: ['Cadastro de clientes', 'Financeiro', 'Relatórios'] },
  loja: { label: 'Loja ou cardápio', icon: 'cart', features: ['Carrinho', 'Pagamento por Pix', 'Cupons', 'Pedidos no WhatsApp', 'Entrega por região', 'Painel de pedidos'], start: ['Carrinho', 'Pagamento por Pix', 'Cupons'] },
  automacao: { label: 'Automação', icon: 'bot', features: ['Atendimento automático', 'Respostas com IA', 'Lembretes', 'Cobrança por Pix', 'Avisos em massa', 'Integração com planilhas'], start: ['Atendimento automático', 'Respostas com IA', 'Lembretes'] },
};

// Cores de marca que a pessoa pode testar no estúdio: [cor, texto sobre a cor, nome]
export const SIM_COLORS = [
  ['#C6F06B', '#0D2118', 'Verde-limão'],
  ['#2563EB', '#FFFFFF', 'Azul'],
  ['#F97316', '#FFFFFF', 'Laranja'],
  ['#BE123C', '#FFFFFF', 'Vinho'],
  ['#7C3AED', '#FFFFFF', 'Roxo'],
  ['#0EA5A4', '#FFFFFF', 'Turquesa'],
  ['#DB2777', '#FFFFFF', 'Rosa'],
  ['#111827', '#FFFFFF', 'Grafite'],
];

// Estilos do rascunho: raio dos cantos, raio dos botões e aparência do destaque
export const SIM_STYLES = [
  { id: 'moderno', label: 'Moderno' },
  { id: 'elegante', label: 'Elegante' },
  { id: 'minimal', label: 'Minimalista' },
  { id: 'ousado', label: 'Ousado' },
];

// Fontes dos títulos do rascunho
export const SIM_FONTS = [
  { id: 'moderna', label: 'Moderna', css: "'Bricolage Grotesque',system-ui,sans-serif" },
  { id: 'classica', label: 'Clássica', css: "'Instrument Serif',Georgia,serif" },
  { id: 'tech', label: 'Tech', css: "'JetBrains Mono',ui-monospace,monospace" },
  { id: 'suave', label: 'Suave', css: "'Manrope',system-ui,sans-serif" },
];
