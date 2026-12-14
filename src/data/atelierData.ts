export const WHATSAPP_NUMBER = '5514981226355';
export const WHATSAPP_DISPLAY = '+55 (14) 98122-6355';
export const INSTAGRAM_URL = 'https://www.instagram.com/mosaicosmarciahabreu';
export const INSTAGRAM_HANDLE = '@mosaicosmarciahabreu';
export const STUDIO_ADDRESS = 'Av. Guaianazes, 90 · Marília, SP';

export function sanitizeText(value: string, maxLength = 240): string {
  return value
    .replace(/[<>`]/g, '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function isValidBrazilianPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length === 10 || digits.length === 11;
}

export function buildWhatsAppUrl(message: string): string {
  const safeMessage = sanitizeText(message, 400);
  const url = new URL(`https://wa.me/${WHATSAPP_NUMBER}`);
  url.searchParams.set('text', safeMessage);
  return url.toString();
}

export const PHOTOS = {
  logo: '/assets/aistudio/logo_marciah_medallion.png',
  divino: '/assets/aistudio/WhatsApp_Image_2026-11-17_at_18.39.02_ccb24dbd.jpeg',
  mandalaSolar: '/assets/aistudio/WhatsApp_Image_2026-11-17_at_18.39.02__1__cb191883.jpeg',
  vasosGradiente: '/assets/aistudio/WhatsApp_Image_2026-11-17_at_18.39.03_90556353.jpeg',
  retratoSacro: '/assets/aistudio/WhatsApp_Image_2026-11-17_at_18.39.03__1__1abad15e.jpeg',
  placaBoaProsa: '/assets/aistudio/WhatsApp_Image_2026-11-17_at_18.39.03__2__a3214c7e.jpeg',
  heroHands:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC226wM13zbLaE6ZjL6kwj83sIwIf0HuEFubtYKpl5g-sUw-rDVT_YdEK0MnuBPf95Yi6oMttoAX2cQTHyg4qF59y8aHOPfwkvPBRW-c9BbqXSMjvfXrz2x7a2nOemdIeRPxOCrDE5z11GtNuCjinPiVFeSzC3fOaojP-wpu3j0BO_YiORo2uCETH3j7Z3udUvgu2uJEXvCKH30P9o70_PHXoHrXDkjXbXnG1HR0fJIwxtYm6F9tDZH0w',
  moodMosaic:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAvN7rde0qoonNZlOGTWBQu5eLp67K0AaHDm-rtQywA76PNv_99NXL76UvvktRrwg_ZemnhvLMAr0g-4x4zTdrTKiiksn3ZA0twlFcNlet7yxuiVnpZFZH7Zq6BT4GJthBOBvH2k0TP8evc7cP3fIwSmwOb6yEhxM71dXCQxLkhVgRGi-e7cqDaOpxjbe9c-726WBQ1qhSvrZyYBUg6Cwj01dB25PhOhaK29G9t5f9z3e3y8yRyIapk1w',
  marciahPortrait: '/assets/aistudio/marciah_abreu_portrait.jpg',
  beijaFlorAluno: '/assets/aistudio/IMG-20261124-WA0097_b8683cbf.jpg',
  arvoresNatal: '/assets/aistudio/IMG-20261124-WA0076_c0fa50f5.jpg',
  relogioFloral: '/assets/aistudio/relogio_floral_marciah.jpg',
  divinoAzulLilas: '/assets/aistudio/IMG-20261124-WA0069_1__4ec6f0cf.jpg',
  nossaSenhoraAparecida: '/assets/aistudio/IMG-20261124-WA0074_d61204a3.jpg',
  mesasLaterais: '/assets/aistudio/IMG-20261124-WA0081_9fda7227.jpg',
  placaAtelieMarciah: '/assets/aistudio/IMG-20261124-WA0077_0d5dc513.jpg',
};

export const VIDEOS = {
  jessica: '/assets/aistudio/WhatsApp_Video_2026-11-16_at_23.03.50_546b1d37.mp4',
  marianaAtelie: '/assets/aistudio/WhatsApp_Video_2026-11-17_at_18.39.02_a4c586c1.mp4',
};

export interface HeroShowcaseItem {
  id: string;
  url: string;
  alt: string;
  caption: string;
  dimension: string;
  imageClassName?: string;
}

export const HERO_SHOWCASE: HeroShowcaseItem[] = [
  {
    id: 'divino',
    url: PHOTOS.divino,
    alt: 'Obra autoral Divino Espírito Santo em alto relevo cercada por raios em tesselas vítreas âmbar, bronze e madrepérola de Márciah Abreu',
    caption: 'Divino Espírito Santo · Vidro Bronze e Madrepérola',
    dimension: '55 cm',
    imageClassName: 'object-center',
  },
  {
    id: 'nossa-senhora-aparecida',
    url: PHOTOS.nossaSenhoraAparecida,
    alt: 'Quadro Nossa Senhora Aparecida em mosaico azul cobalto sobre vidro transparente com coroa dourada',
    caption: 'Nossa Senhora Aparecida · Vidro Transparente',
    dimension: 'Arte Sacra',
    imageClassName: 'object-center',
  },
  {
    id: 'mandala',
    url: PHOTOS.mandalaSolar,
    alt: 'Mandala circular artesanal em mosaico com pétalas azul cobalto ao centro e anéis concêntricos amarelos e laranjas',
    caption: 'Mandala Solar · Vidro Cobalto e Âmbar',
    dimension: '50 cm',
    imageClassName: 'object-center',
  },
  {
    id: 'relogio-floral',
    url: PHOTOS.relogioFloral,
    alt: 'Relógio de parede floral colorido feito em mosaico artesanal por Márciah Abreu',
    caption: 'Relógio Floral · Recorte Artesanal Colorido',
    dimension: '40 cm',
    imageClassName: 'object-center',
  },
  {
    id: 'divino-azul-lilas',
    url: PHOTOS.divinoAzulLilas,
    alt: 'Divino Espírito Santo em mandala circular de vidro azul e lilás com borda magenta',
    caption: 'Divino Espírito Santo · Vidro Azul e Lilás',
    dimension: '50 cm',
    imageClassName: 'object-center',
  },
  {
    id: 'mesas-laterais',
    url: PHOTOS.mesasLaterais,
    alt: 'Dupla de mesas laterais redondas em mosaico concêntrico terroso e bronze',
    caption: 'Dupla de Mesas Laterais · Mosaico Concêntrico',
    dimension: '2 mesas',
    imageClassName: 'object-[50%_58%]',
  },
  {
    id: 'arvores-natal',
    url: PHOTOS.arvoresNatal,
    alt: 'Dupla de árvores de Natal iluminadas em mosaico de vidro verde e vermelho sobre madeira rústica',
    caption: 'Árvores Natalinas Iluminadas · Vidro & Espelho',
    dimension: 'Par decorativo',
    imageClassName: 'object-center',
  },
  {
    id: 'vasos',
    url: PHOTOS.vasosGradiente,
    alt: 'Conjunto de sete vasos de cerâmica terracota decorados com mosaico geométrico em degradê arco-íris',
    caption: 'Vasos em Degradê Arco-Íris · Cerâmica & Vidro',
    dimension: '7 peças',
    imageClassName: 'object-center',
  },
  {
    id: 'placa',
    url: PHOTOS.placaBoaProsa,
    alt: 'Placa residencial personalizada em mosaico azul com flores amarelas em relevo Chácara Boa Prosa',
    caption: 'Placa “Chácara Boa Prosa” · Área Externa',
    dimension: '90 × 55 cm',
    imageClassName: 'object-[50%_75%]',
  },
];

export const MARCIAH_MESSAGE_VIDEO = {
  title: 'Recado da Bancada do Ateliê',
  subtitle: 'Ateliê Márciah Abreu Mosaicos · Marília, SP',
  description:
    'Um vislumbre direto da bancada do ateliê com a professora Márciah Abreu e a aluna Mariana: acolhimento real, foco manual e peças cheias de significado.',
  videoUrl: VIDEOS.marianaAtelie,
};

export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: 'Desde 2005',
    label: 'Trajetória nas artes manuais e ensino',
    detail: '',
  },
  {
    value: '15+ anos',
    label: 'Dedicação exclusiva ao mosaico',
    detail: '',
  },
  {
    value: '1.000+',
    label: 'Alunas, alunos e obras guiadas',
    detail: '',
  },
  {
    value: 'Marília / SP',
    label: 'Av. Guaianazes, 90 · Envio nacional',
    detail: '',
  },
];

export interface SciencePillar {
  index: string;
  title: string;
  description: string;
  mechanism: string;
}

export const SCIENCE_PILLARS: SciencePillar[] = [
  {
    index: '01',
    title: 'Neuroplasticidade ativa',
    description:
      'Ao escolher ângulos, cortar pastilhas e calcular proporções espaciais, o cérebro estabelece novas rotas sinápticas que fortalecem a cognição.',
    mechanism: 'Estímulo bi-hemisférico',
  },
  {
    index: '02',
    title: 'Estado de flow sem telas',
    description:
      'A precisão exigida pelo alicate e pelo encaixe interrompe a ruminação mental. A atenção retorna ao gesto presente.',
    mechanism: 'Atenção plena tátil',
  },
  {
    index: '03',
    title: 'Regulação emocional',
    description:
      'O ritmo manual contínuo desacelera os batimentos e reduz a respiração rasa associada ao esgotamento e à ansiedade diária.',
    mechanism: 'Descompressão motora',
  },
  {
    index: '04',
    title: 'Autoria física duradoura',
    description:
      'Ao finalizar uma peça, você segura um objeto permanente construído pelas próprias mãos — com presença real no ambiente.',
    mechanism: 'Resultado concreto',
  },
];

export const MASTER_CURRICULUM_HIGHLIGHTS: string[] = [
  'Mosaicos em madeiras e vidros',
  'Mosaicos em cerâmicas e cimentos',
  'Murais artísticos e arte sacra',
  'Pintura em madeira e cerâmica',
  'Acabamento, rejunte e selamento',
  'Harmonia cromática e precificação',
];

export interface TechniqueModule {
  id: string;
  index: string;
  title: string;
  summary: string;
  details: string;
  deliverables: string[];
}

export const TECHNIQUE_MODULES: TechniqueModule[] = [
  {
    id: 'madeira-vidro',
    index: '01.',
    title: 'Madeiras & Vidros',
    summary: 'Corte translúcido de gemas, espelhos e vidrotesselas sobre bases nobres.',
    details:
      'Domine o manuseio seguro do alicate roldana e a composição luminosa em bandejas, caixas e quadros decorativos de alto brilho sobre MDF e madeira de demolição.',
    deliverables: [
      'Corte limpo em vidrotesselas e espelhos sem desperdício',
      'Preparo e selamento de bases de MDF e madeira de demolição',
      'Paginação orgânica e refração de luz natural',
    ],
  },
  {
    id: 'ceramica-cimento',
    index: '02.',
    title: 'Cerâmica & Cimento',
    summary: 'Peças externas resistentes ao sol e à chuva para jardins e arquitetura.',
    details:
      'Aprenda a técnica clássica com azulejos esmaltados, vasos rústicos, pedras naturais e argamassa de alta aderência para tampos de mesa, jardins e placas residenciais.',
    deliverables: [
      'Impermeabilização estrutural para áreas externas',
      'Corte preciso em curvas e encaixes geométricos',
      'Escolha correta de colas e argamassas por superfície',
    ],
  },
  {
    id: 'murais-sacra',
    index: '03.',
    title: 'Murais & Arte Sacra',
    summary: 'Rostos expressivos, relevos devocionais e painéis residenciais de grande formato.',
    details:
      'Desenvolva leitura espacial e proporção para retratos em vidro iridiscente, imagens sacras com auréolas douradas ou murais arquitetônicos personalizados.',
    deliverables: [
      'Estudo de volume, sombreamento e expressão facial',
      'Integração de relevos artesanais e pastilhas metalizadas',
      'Montagem em tela e assentamento seguro em parede',
    ],
  },
  {
    id: 'rejunte-venda',
    index: '04.',
    title: 'Rejunte, Selamento & Precificação',
    summary: 'O acabamento digno de galeria que transforma técnica em renda autoral.',
    details:
      'Do traço do rejunte sem riscar o vidro à proteção final e composição justa de orçamento para quem deseja atender encomendas residenciais e corporativas.',
    deliverables: [
      'Formulação de rejunte pigmentado sem manchas ou riscos',
      'Selamento profissional para longevidade da peça',
      'Precificação prática de custos, margem e encomendas',
    ],
  },
];

export interface VideoChapter {
  time: number;
  label: string;
  note: string;
}

export interface VideoTestimonialItem {
  id: string;
  studentName: string;
  role: string;
  tenure: string;
  durationDisplay: string;
  videoUrl: string;
  headline: string;
  quote: string;
  piecesShown: string;
  transcript: string;
  chapters?: VideoChapter[];
}

export const VIDEO_TESTIMONIALS: VideoTestimonialItem[] = [
  {
    id: 'jessica-rossi',
    studentName: 'Jéssica Rossi',
    role: 'Médica e Professora Universitária',
    tenure: 'Aluna há cerca de 8 anos',
    durationDisplay: '02:50',
    videoUrl: VIDEOS.jessica,
    headline:
      '“O mosaico é uma arte de reconstrução: pegar peças quebradas e transformá-las em arte.”',
    quote:
      'Foi com o mosaico e com as aulas da Márciah que consegui atravessar a fase mais difícil da pandemia atuando na linha de frente. Ela passa todo o conhecimento com naturalidade, respeitando o tempo e o estilo de cada aluno.',
    piecesShown:
      'Apresenta no vídeo seu primeiro centro de mesa giratório em pastilhas pretas e uma bandeja recente em vidrotesselas rosadas e espelhos.',
    transcript:
      'Olá, meu nome é Jéssica Rossi, tenho 37 anos, sou médica e professora universitária, e sou aluna da professora Márciah há mais ou menos 8 anos. Comecei um pouquinho antes da pandemia e foi com o mosaico que consegui passar por uma fase tão difícil, principalmente para quem atuava na linha de frente. Ela é uma professora incrível, passa o conhecimento com naturalidade e simplicidade, respeitando o tempo e o estilo de cada aluno. Mostro aqui duas peças: meu primeiro centro de mesa giratório feito só com pastilhas pretas, que uso até hoje em casa, e esta bandeja mais recente que fiz em cerca de uma semana. Para mim, o mosaico é uma arte de reconstrução que traz significado muito além de colar pecinhas.',
    chapters: [
      {
        time: 0,
        label: '00:01 · Linha de frente e acolhimento',
        note: 'Como o mosaico a ajudou a atravessar a pandemia.',
      },
      {
        time: 82,
        label: '01:22 · Primeira obra em pastilhas pretas',
        note: 'Centro de mesa giratório usado até hoje em casa.',
      },
      {
        time: 108,
        label: '01:48 · Bandeja recente com espelhos',
        note: 'Evolução técnica concluída em uma semana.',
      },
    ],
  },
  {
    id: 'mariana-aluna',
    studentName: 'Mariana',
    role: 'Aluna do Ateliê Presencial',
    tenure: 'Aluna desde 2017',
    durationDisplay: '01:21',
    videoUrl: VIDEOS.marianaAtelie,
    headline: '“O mosaico para mim é tudo: relaxa a cabeça e treina a paciência.”',
    quote:
      'Faço aulas com a professora Márciah Abreu desde 2017. Aqui na bancada a mente descansa de verdade enquanto criamos presentes cheios de afeto para quem amamos.',
    piecesShown:
      'Gravado na bancada real do ateliê enquanto monta uma bandeja florida para sua sobrinha, com participação da professora Márciah Abreu.',
    transcript:
      'O mosaico para mim é tudo: relaxa a cabeça, treina a paciência, porque isso relaxa de verdade! Estou fazendo uma bandeja especial com flores coloridas para a minha sobrinha amada. E minha professora, organizadora e produtora maravilhosa aqui no mosaico é a Márciah Abreu, que me dá aulas há anos, desde 2017. Olha aqui a minha bandeja maravilhosa tomando forma na bancada do ateliê!',
  },
];

export type GalleryCategory = 'todos' | 'acervo' | 'alunos';

export interface GalleryPiece {
  id: string;
  category: 'acervo' | 'alunos';
  categoryLabel: string;
  title: string;
  author: string;
  origin: string;
  dimensions: string;
  material: string;
  description: string;
  imageUrl: string;
  imageClassName?: string;
  whatsappContext: string;
}

export const GALLERY_PIECES: GalleryPiece[] = [
  {
    id: 'divino-espirito-santo',
    category: 'acervo',
    categoryLabel: 'Acervo Márciah Abreu',
    title: 'Divino Espírito Santo em Raios Bronze e Madrepérola',
    author: 'Márciah Abreu',
    origin: 'Marília / SP',
    dimensions: '55 cm de diâmetro',
    material: 'Escultura central em relevo e radiação em vidro bronze, âmbar e cobre',
    description:
      'Peça devocional exclusiva com transição luminosa do marfim central para tons de cobre e bronze metalizado, finalizada com rejunte pigmentado tom sobre tom.',
    imageUrl: PHOTOS.divino,
    imageClassName: 'object-center',
    whatsappContext: 'Divino Espírito Santo em Raios Bronze e Madrepérola',
  },
  {
    id: 'mandala-azul-ambar',
    category: 'acervo',
    categoryLabel: 'Acervo Márciah Abreu',
    title: 'Mandala Solar em Vidro Cobalto e Âmbar',
    author: 'Ateliê Márciah Abreu',
    origin: 'Marília / SP',
    dimensions: '50 cm de diâmetro',
    material: 'Vidrotesselas cobalto, âmbar, laranja e vidro iridiscente',
    description:
      'Composição concêntrica com cortes em formato de pétala ao centro e pastilhas iridescentes que refletem nuances conforme a luz natural.',
    imageUrl: PHOTOS.mandalaSolar,
    imageClassName: 'object-center',
    whatsappContext: 'Mandala Solar em Vidro Cobalto e Âmbar',
  },
  {
    id: 'placa-boa-prosa',
    category: 'acervo',
    categoryLabel: 'Encomenda Sob Medida',
    title: 'Placa Residencial “Chácara Boa Prosa”',
    author: 'Márciah Abreu',
    origin: 'Envio Nacional',
    dimensions: '90 × 55 cm',
    material: 'Azulejo artístico, flores amarelas em relevo e base externa impermeável',
    description:
      'Placa personalizada para fachada de chácara, projetada para resistir ao sol e à chuva com caligrafia em relevo e florada amarela.',
    imageUrl: PHOTOS.placaBoaProsa,
    imageClassName: 'object-[50%_75%]',
    whatsappContext: 'Placa Residencial Chácara Boa Prosa',
  },
  {
    id: 'nossa-senhora-aparecida-vidro',
    category: 'acervo',
    categoryLabel: 'Acervo Márciah Abreu',
    title: 'Nossa Senhora Aparecida em Vidro Transparente',
    author: 'Márciah Abreu',
    origin: 'Marília / SP',
    dimensions: 'Quadro em moldura clássica',
    material: 'Vidrotesselas cobalto, pérolas, coroa dourada, terço e base transparente',
    description:
      'Obra sacra montada sobre vidro transparente que deixa a luz atravessar o quadro, destacando o manto em cobalto profundo com arabescos dourados e estrelas.',
    imageUrl: PHOTOS.nossaSenhoraAparecida,
    imageClassName: 'object-center',
    whatsappContext: 'Quadro Nossa Senhora Aparecida em Vidro Transparente',
  },
  {
    id: 'divino-azul-lilas',
    category: 'acervo',
    categoryLabel: 'Acervo Márciah Abreu',
    title: 'Divino Espírito Santo em Raios Azul e Lilás',
    author: 'Márciah Abreu',
    origin: 'Marília / SP',
    dimensions: '50 cm de diâmetro',
    material: 'Escultura central branca em relevo, vidrotesselas azuis, lilases e borda magenta',
    description:
      'Mandala devocional com alternância suave de raios azul-celeste e lavanda emoldurados por pastilhas vitrificadas em azul-marinho e magenta.',
    imageUrl: PHOTOS.divinoAzulLilas,
    imageClassName: 'object-center',
    whatsappContext: 'Divino Espírito Santo em Raios Azul e Lilás',
  },
  {
    id: 'mesas-laterais-concentrico',
    category: 'acervo',
    categoryLabel: 'Acervo Márciah Abreu',
    title: 'Dupla de Mesas Laterais em Mosaico Concêntrico',
    author: 'Márciah Abreu',
    origin: 'Marília / SP',
    dimensions: 'Conjunto com 2 mesas redondas',
    material: 'Vidrotesselas terrosas, bronze, dourado, coral e pés palito em madeira',
    description:
      'Par de mesas de apoio para sala ou varanda coberta com paginação concêntrica geométrica em tons quentes que aquecem e sofisticam o ambiente.',
    imageUrl: PHOTOS.mesasLaterais,
    imageClassName: 'object-[50%_58%]',
    whatsappContext: 'Dupla de Mesas Laterais em Mosaico Concêntrico',
  },
  {
    id: 'relogio-floral-mosaico',
    category: 'acervo',
    categoryLabel: 'Acervo Márciah Abreu',
    title: 'Relógio Floral de Parede em Mosaico',
    author: 'Márciah Abreu',
    origin: 'Marília / SP',
    dimensions: '40 cm de diâmetro',
    material: 'Recorte artesanal floral colorido, mostrador em vidro branco e máquina silenciosa',
    description:
      'Relógio funcional com pétalas coloridas recortadas uma a uma em harmonia botânica, ideal para áreas gourmet, varandas e cozinhas afetivas.',
    imageUrl: PHOTOS.relogioFloral,
    imageClassName: 'object-center',
    whatsappContext: 'Relógio Floral de Parede em Mosaico',
  },
  {
    id: 'arvores-natal-iluminadas',
    category: 'acervo',
    categoryLabel: 'Acervo Márciah Abreu',
    title: 'Dupla de Árvores Natalinas Iluminadas em Vidro',
    author: 'Márciah Abreu',
    origin: 'Marília / SP',
    dimensions: 'Par decorativo em bolacha de madeira',
    material: 'Vidro esmeralda e rubi, faixas de espelho, luzes de fada e madeira rústica',
    description:
      'Esculturas cônicas de mesa com fileiras de espelho e vidro colorido que multiplicam o brilho das micro-luzes sobre bases de madeira natural.',
    imageUrl: PHOTOS.arvoresNatal,
    imageClassName: 'object-center',
    whatsappContext: 'Dupla de Árvores Natalinas Iluminadas em Vidro',
  },
  {
    id: 'placa-fachada-atelie',
    category: 'acervo',
    categoryLabel: 'Acervo Márciah Abreu',
    title: 'Placa de Fachada Autoral “Márciah Abreu Mosaicos”',
    author: 'Márciah Abreu',
    origin: 'Marília / SP',
    dimensions: 'Placa externa em ferro forjado',
    material: 'Pastilhas cobalto, corações em vidro vermelho, caligrafia recortada e ferro forjado',
    description:
      'Símbolo oficial da fachada do ateliê em Marília/SP — demonstração de durabilidade externa para placas comerciais e residenciais personalizadas.',
    imageUrl: PHOTOS.placaAtelieMarciah,
    imageClassName: 'object-[50%_55%]',
    whatsappContext: 'Placa de Fachada Personalizada em Mosaico',
  },
  {
    id: 'beija-flor-aluno',
    category: 'alunos',
    categoryLabel: 'Obra de Aluna',
    title: 'Beija-Flor em Vidro Iridiscente',
    author: 'Aluna do Ateliê',
    origin: 'Marília / SP',
    dimensions: 'Escultura de parede',
    material: 'Vidrotesselas iridiscentes turquesa, coral, âmbar e azul cobalto',
    description:
      'Recorte minucioso em vidro artesanal iridiscente capturando o movimento das asas e o degradê luminoso das penas, finalizado diretamente nas aulas do ateliê.',
    imageUrl: PHOTOS.beijaFlorAluno,
    imageClassName: 'object-center',
    whatsappContext: 'Beija-Flor em Vidro Iridiscente feito por aluna',
  },
  {
    id: 'vasos-gradiente',
    category: 'alunos',
    categoryLabel: 'Obra de Aluno',
    title: 'Conjunto de 7 Vasos em Gradiente Arco-Íris',
    author: 'Ricardo S.',
    origin: 'Londrina / PR',
    dimensions: 'Conjunto com 7 peças',
    material: 'Cerâmica terracota e pastilhas vítreas em degradê cromático',
    description:
      'Conjunto autoral em cerâmica rústica unindo seis vasos monocromáticos a uma peça central em espectro completo, comercializado para paisagismo.',
    imageUrl: PHOTOS.vasosGradiente,
    imageClassName: 'object-center',
    whatsappContext: 'Conjunto de 7 Vasos em Gradiente Arco-Íris',
  },
  {
    id: 'quadro-sacro-vitreo',
    category: 'alunos',
    categoryLabel: 'Obra de Aluna',
    title: 'Retrato Sacro em Tesselas Vítreas',
    author: 'Carmen L.',
    origin: 'Bauru / SP',
    dimensions: '60 × 70 cm',
    material: 'Microcorte manual em vidro artesanal e moldura clássica dourada',
    description:
      'Estudo minucioso de feições faciais, sombreamento em tons terrosos e manto em vidro iridiscente azul-celeste executado no ateliê.',
    imageUrl: PHOTOS.retratoSacro,
    imageClassName: 'object-[50%_48%]',
    whatsappContext: 'Retrato Sacro em Tesselas Vítreas',
  },
  {
    id: 'aluna-beatriz',
    category: 'alunos',
    categoryLabel: 'Obra de Aluna',
    title: 'Conjunto de Jardim em Mosaico Geométrico',
    author: 'Beatriz R.',
    origin: 'Marília / SP',
    dimensions: 'Tampo + 2 banquetas',
    material: 'Cerâmica esmaltada e cimento impermeável',
    description:
      'Tampo circular e banquetas para área externa resistentes ao sol e à chuva. Obra executada por aluna que iniciou sem experiência prévia com cortes.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAn3nZ1mm_Q_XR2jw6n3Cf9ZW_rmwIF1eYsIfZ_yZpGf7lhj0xKu4wiRTZIHateipA-lEu2VDSpvASrtiZ0aq2n6KRzlX6EFbGaOJKhnwwiWNDmXPZIt0aqxWa_u3u_AB2K2PXJ9CM25Jo9acFT3IkGJRJSrS_SLG3RXSs1ii_LflNBPNz2H05Wv424YZ6XafGGf6WNgdkvJTYfc5B6SmwLAcndWO03WyykaazoM24oNgDa1nueRC4H-Q',
    imageClassName: 'object-center',
    whatsappContext: 'Conjunto de Jardim em Mosaico Geométrico',
  },
  {
    id: 'aluna-marina',
    category: 'alunos',
    categoryLabel: 'Obra de Aluna',
    title: 'Mandala Floral em Vidro e Cerâmica',
    author: 'Marina P.',
    origin: 'São Paulo / SP',
    dimensions: '45 cm de diâmetro',
    material: 'Vidrotesselas, cerâmica e gema central',
    description:
      'Composição simétrica em tons suaves de rosa e verde sobre base preparada. Peça concebida durante a prática semanal de foco e desaceleração.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBXXNCchh7RA5K4cAmE2tHy1OWhXXnBYLijT6M9FU4dkPkpYi6YwZP-ZTrBYa6FxpzG57A4EO7coNzDu9NGmvYuymaO3NbAjgy-IkDn9pVemyV-rDIyp9o93NREMJ2kIig1gzvBEtrhx0ZHr72vL4sYxztXFXdBPhn2PclL5fzx0WYx2qMOO1kcbd1CndiD71rIrJc_3YH-Qzfkjgg08pq_OJ7_0S2W6S7O3Fk2H4kosUjjCphDNNdYRA',
    imageClassName: 'object-center',
    whatsappContext: 'Mandala Floral em Vidro e Cerâmica',
  },
  {
    id: 'aluna-lucia',
    category: 'alunos',
    categoryLabel: 'Obra de Aluna',
    title: 'Rosa Imperial em Relevo Tridimensional',
    author: 'Lúcia F.',
    origin: 'Ourinhos / SP',
    dimensions: '50 × 60 cm',
    material: 'Cerâmica sobreposta, pastilhas brancas e douração artesanal',
    description:
      'Quadro com pétalas azuis em camadas de relevo, fundo neutro em pastilhas e moldura entalhada com acabamento dourado.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqtztkg48QZ3K4ZGEf7XXMgKiAHg39_bW5eP6tW_yezwWgh7cO5VKSBza7XR9yMzNPl6uU72Vfq7EkfLOHEbkYG6YFb6r2Ddg1cohb0gYsljiuulTk8cOQ7B1lPynKx_Hf7himKU13q9E2bUh9ep5ismfSbXFYiLM03XPftSiC5Fg1_rFCHqZslYp_ae_Zb5LS_TTIeRITQYdVVNMzM6cTT0VK1nlQSw7jcVj-4ACREeWk4xn5qbPcVg',
    imageClassName: 'object-center',
    whatsappContext: 'Rosa Imperial em Relevo Tridimensional',
  },
];

export interface Testimonial {
  id: string;
  initials: string;
  name: string;
  role: string;
  location: string;
  context: string;
  quote: string;
  outcome: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'carla',
    initials: 'CL',
    name: 'Carla Lucena',
    role: 'Aluna há 2 anos',
    location: 'Marília, SP',
    context: 'Burnout & Ansiedade',
    quote:
      'Eu estava no ápice do burnout corporativo. Já tinha tentado três aplicativos de respiração e nenhum segurava minha cabeça. No momento em que segurei o alicate e precisei focar no corte da primeira pastilha, o turbilhão silenciou.',
    outcome: 'Substituiu o excesso de telas por prática semanal contínua',
  },
  {
    id: 'renata',
    initials: 'RP',
    name: 'Renata Prado',
    role: 'Artesã e Empreendedora',
    location: 'Interior de SP',
    context: 'Nova Carreira Manual',
    quote:
      'A Márciah não esconde nenhum segredo técnico. Aprendi a cortar vidro com segurança, a rejuntar sem arranhar e a calcular preços. Hoje vendo placas para condomínios e casas de campo com agenda cheia.',
    outcome: 'Primeiras encomendas comerciais em 90 dias de formação',
  },
  {
    id: 'marcelo',
    initials: 'MA',
    name: 'Marcelo Augusto',
    role: 'Oficina em Família',
    location: 'Marília, SP',
    context: 'Conexão Sem Telas',
    quote:
      'Fizemos uma oficina de fim de semana com meus filhos adolescentes. Foi a primeira vez em anos que passamos quatro horas inteiras conversando, rindo e criando um painel de jardim sem ninguém olhar o celular.',
    outcome: 'Painel de jardim concluído em família em uma tarde',
  },
];

export type InterestId = 'oficina-presencial' | 'formacao-profissional' | 'encomenda-sob-medida';

export interface CoursePath {
  id: InterestId;
  kicker: string;
  cadence: string;
  title: string;
  shortLabel: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  featured?: boolean;
  whatsappMessage: string;
}

export const COURSE_PATHS: CoursePath[] = [
  {
    id: 'oficina-presencial',
    kicker: 'Presencial em Marília / SP',
    cadence: 'Semanal · Turmas reduzidas',
    title: 'Oficina de Desaceleração',
    shortLabel: 'Oficina Presencial',
    description:
      'Turmas semanais reduzidas na Av. Guaianazes, 90 para aliviar o estresse, exercitar a concentração manual e finalizar suas peças com calma.',
    highlights: [
      '4 encontros mensais de 3 horas em ambiente acolhedor',
      'Alicates, espátulas e orientação completa no ateliê',
      'Respeito total ao seu ritmo e projeto pessoal',
    ],
    ctaLabel: 'Solicitar vaga presencial',
    whatsappMessage:
      'Olá, Márciah! Quero saber sobre disponibilidade e horários da Oficina Presencial de Desaceleração.',
  },
  {
    id: 'formacao-profissional',
    kicker: 'Método Completo · Certificado',
    cadence: 'Acompanhamento direto',
    title: 'Formação Profissional em Mosaico',
    shortLabel: 'Formação Profissional',
    description:
      'Do corte inicial às técnicas avançadas de madeira, vidro, cerâmica, cimento e precificação para criar com autonomia ou empreender.',
    highlights: [
      'Todas as 4 frentes técnicas e acabamento fino de galeria',
      'Correção direta de paginação e cortes com a Márciah',
      'Guia de orçamentos e atendimento de encomendas',
    ],
    ctaLabel: 'Reservar vaga na formação',
    featured: true,
    whatsappMessage:
      'Olá, Márciah! Gostaria de receber os detalhes e datas da Formação Profissional em Mosaico.',
  },
  {
    id: 'encomenda-sob-medida',
    kicker: 'Acervo Exclusivo',
    cadence: 'Envio nacional',
    title: 'Obra Personalizada Sob Medida',
    shortLabel: 'Encomenda Sob Medida',
    description:
      'Encomende murais, placas para chácaras e residências, mandalas, tampos de mesa ou arte sacra desenvolvidos para o seu espaço.',
    highlights: [
      'Estudo cromático e projeto aprovados antes do corte',
      'Materiais impermeáveis e durabilidade permanente',
      'Embalagem reforçada com envio para todo o Brasil',
    ],
    ctaLabel: 'Solicitar orçamento sob medida',
    whatsappMessage:
      'Olá, Márciah! Gostaria de solicitar um orçamento para uma obra de mosaico sob encomenda.',
  },
];
