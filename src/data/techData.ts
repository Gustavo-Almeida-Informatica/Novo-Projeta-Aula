import { TimelineEra, HardwarePart, PCBuildStep, OperatingSystem, QuizQuestion } from '../types/tech';

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'era-1',
    period: '1940 - 1953',
    yearRange: '1940s',
    title: 'Gênese dos Gigantes: Válvulas e Relés',
    highlight: 'ENIAC, Colossus e Arquitetura von Neumann',
    badge: '1ª GERAÇÃO // VÁLVULAS',
    description: 'A computação moderna nasceu da urgência científica e militar da Segunda Guerra Mundial. Máquinas ocupavam galpões inteiros, consumiam eletricidade de bairros inteiros e operavam com milhares de válvulas termoiônicas incandescentes que queimavam a cada poucas horas.',
    techMilestones: [
      '1943: Colossus decodifica mensagens da máquina alemã Lorenz em Bletchley Park.',
      '1946: ENIAC é ativado na Universidade da Pensilvânia com 17.468 válvulas e peso de 30 toneladas.',
      '1945: John von Neumann formaliza o modelo com CPU, memória e barramento compartilhado.',
      '1951: UNIVAC I torna-se o primeiro computador comercial a prever a eleição presidencial dos EUA.'
    ],
    keyFigures: ['Alan Turing', 'John von Neumann', 'J. Presper Eckert', 'John Mauchly', 'Grace Hopper'],
    specs: {
      transistorCount: '0 (17.500 Válvulas)',
      clockSpeed: '100 kHz (5.000 adições/s)',
      storage: 'Cartões perfurados & Linhas de mercúrio (1 KB)',
      architecture: 'Decimal serial com fiação manual'
    },
    impact: 'Comprovou que cálculos matemáticos complexos podiam ser automatizados eletronicamente em velocidades antes impensáveis.',
    icon: 'electric_bolt'
  },
  {
    id: 'era-2',
    period: '1954 - 1970',
    yearRange: '1950s - 1960s',
    title: 'A Revolução do Silício: Transistores e Mainframes',
    highlight: 'IBM System/360 & Computador Apollo da NASA',
    badge: '2ª & 3ª GERAÇÃO // CIRCUITOS INTEGRADOS',
    description: 'A invenção do transistor no Bell Labs em 1947 substituiu as frágeis válvulas por semicondutores de estado sólido. Em seguida, Robert Noyce e Jack Kilby criaram o Circuito Integrado (chip), reunindo múltiplos transistores na mesma pastilha de silício.',
    techMilestones: [
      '1954: TRADIC, primeiro computador transistorizado totalmente funcional.',
      '1958: Jack Kilby demonstra o primeiro circuito integrado monolítico em germânio.',
      '1964: IBM lança a família System/360, padronizando a arquitetura de 8 bits por byte.',
      '1969: O Apollo Guidance Computer (AGC) leva o homem à Lua com apenas 2 KB de RAM.'
    ],
    keyFigures: ['William Shockley', 'Robert Noyce', 'Jack Kilby', 'Margaret Hamilton', 'Gordon Moore'],
    specs: {
      transistorCount: '10.000 a 100.000 transistores',
      clockSpeed: '1 MHz a 2 MHz',
      storage: 'Memória de ferrite magnética (64 KB a 512 KB)',
      architecture: 'Palavras de 32 bits, canais multiplexados'
    },
    impact: 'Computadores se tornaram confiáveis o suficiente para guiar missões espaciais e gerenciar bancos de dados corporativos globais.',
    icon: 'developer_board'
  },
  {
    id: 'era-3',
    period: '1971 - 1989',
    yearRange: '1970s - 1980s',
    title: 'A Era do Microprocessador: O Computador Pessoal',
    highlight: 'Intel 4004, Apple II, IBM PC & Commodore 64',
    badge: '4ª GERAÇÃO // MICROPROCESSADORES',
    description: 'Pela primeira vez na história, uma Unidade Central de Processamento inteira coube em um único chip de silício. Isso permitiu o nascimento dos computadores pessoais (PCs), tirando a tecnologia dos centros corporativos e levando-a para as mesas de milhões de lares.',
    techMilestones: [
      '1971: Intel 4004 é lançado por Federico Faggin como o 1º microprocessador comercial (4-bit).',
      '1977: "Trindade de 1977" - Apple II, Commodore PET e TRS-80 popularizam os microcomputadores.',
      '1981: IBM lança o IBM PC 5150 com CPU Intel 8088 e o sistema operacional MS-DOS da Microsoft.',
      '1984: Apple lança o Macintosh 128k, popularizando a interface gráfica (GUI) e o mouse comercial.'
    ],
    keyFigures: ['Steve Jobs & Steve Wozniak', 'Bill Gates & Paul Allen', 'Federico Faggin', 'Gary Kildall'],
    specs: {
      transistorCount: '2.300 (Intel 4004) → 1,2 milhão (Intel 486)',
      clockSpeed: '740 kHz a 33 MHz',
      storage: 'Disquetes 5.25" e 3.5" (360 KB - 1.44 MB) e HDDs de 10 a 40 MB',
      architecture: 'x86 de 16/32 bits, barramentos ISA'
    },
    impact: 'Transformou o computador de um instrumento industrial para uma ferramenta criativa, educacional e doméstica fundamental.',
    icon: 'desktop_windows'
  },
  {
    id: 'era-4',
    period: '1990 - 2009',
    yearRange: '1990s - 2000s',
    title: 'A Explosão da Internet, 3D & Mobilidade',
    highlight: 'Pentium, GPUs 3dfx/NVIDIA, Windows 95 e Wi-Fi',
    badge: 'CONECTIVIDADE // ACELERAÇÃO 3D',
    description: 'A Web mundial (World Wide Web) conectou computadores por cabos de fibra óptica e placas de rede. O processamento gráfico tridimensional explodiu com GPUs dedicadas, enquanto notebooks permitiram trabalhar em qualquer lugar do planeta.',
    techMilestones: [
      '1991: Tim Berners-Lee publica a World Wide Web; Linus Torvalds lança o Kernel Linux v0.01.',
      '1995: Lançamento do Windows 95 com botão Iniciar e arquitetura multitarefa preemptiva 32-bit.',
      '1999: NVIDIA cria a GeForce 256, cunhando formalmente o termo GPU (Unidade de Processamento Gráfico).',
      '2007: Apple lança o iPhone, unindo computador x86 miniaturizado em arquitetura ARM no bolso.'
    ],
    keyFigures: ['Tim Berners-Lee', 'Linus Torvalds', 'Jensen Huang', 'Marc Andreessen'],
    specs: {
      transistorCount: '3 milhões (Pentium) a 731 milhões (Core 2 Quad)',
      clockSpeed: '60 MHz a 3.2 GHz',
      storage: 'CD-ROM, DVD, HDDs de 1 GB a 1 TB',
      architecture: 'x86_64 (AMD64 / Intel 64), barramentos PCI / PCIe'
    },
    impact: 'A computação convergiu com a comunicação global instantânea e os gráficos foto-realistas interativos.',
    icon: 'public'
  },
  {
    id: 'era-5',
    period: '2010 - 2025',
    yearRange: '2010s - 2020s',
    title: 'Hiperescala, Litografia de 3nm & Inteligência Artificial',
    highlight: 'Chips Híbridos, Memória Unificada & Tensor Cores',
    badge: 'ERA ATUAL // MULTICORE & TENSOR ACCEL',
    description: 'Atingindo os limites físicos da Lei de Moore tradicional, os engenheiros inovaram com transistores 3D (FinFET, Gate-All-Around), empilhamento 3D V-Cache e arquiteturas heterogêneas (núcleos de alta performance e alta eficiência com NPUs dedicadas a redes neurais).',
    techMilestones: [
      '2017: AMD lança a arquitetura Zen / Ryzen com chiplets modulares e alta contagem de núcleos.',
      '2020: Apple lança a transição M1 (Apple Silicon), unificando CPU, GPU, NPU e RAM em SoC ARM veloz e eficiente.',
      '2023: Litografia extrema UV (EUV) de 3 nanômetros entra em produção comercial em massa pela TSMC.',
      '2024: GPUs NVIDIA Blackwell com 208 bilhões de transistores aceleram modelos de IA com trilhões de parâmetros.'
    ],
    keyFigures: ['Lisa Su', 'Jensen Huang', 'Jim Keller', 'Demis Hassabis', 'Sam Altman'],
    specs: {
      transistorCount: '15 bilhões a 208 bilhões de transistores',
      clockSpeed: '3.5 GHz a 6.0 GHz Boost + Milhares de núcleos CUDA',
      storage: 'SSDs NVMe PCIe Gen 5 (14.000 MB/s)',
      architecture: 'Híbrida x86_64, ARMv9, RISC-V, Tensor Core Arrays'
    },
    impact: 'O computador tornou-se um nó cognitivo inteligente capaz de gerar código, processar linguagem natural e simular o universo físico.',
    icon: 'neurology'
  },
  {
    id: 'era-6',
    period: '2026 - 2035+',
    yearRange: '2030s+ Futuro',
    title: 'Fronteiras Quânticas, Fotônica & Biocomputação',
    highlight: 'Qubits Supercondutores, Chips Ópticos & DNA Storage',
    badge: 'PRÓXIMO HORIZONTE // SUPREMACIA QUÂNTICA',
    description: 'O futuro rompe com a barreira do bit binário. Processadores quânticos utilizam superposição e entrelaçamento quântico para resolver problemas de criptografia, física de materiais e medicina em minutos que levariam bilhões de anos em supercomputadores clássicos.',
    techMilestones: [
      'Processadores quânticos com correção de erros tolerante a falhas (FTQC) com mais de 10.000 qubits lógicos.',
      'Chips de computação fotônica usando feixes de laser no lugar de elétrons para latência zero e consumo quase nulo.',
      'Armazenamento molecular em fitas sintéticas de DNA com capacidade de 1 Exabyte em um milímetro cúbico.',
      'Processadores neuromórficos simulando a sinapse biológica com memristores de baixa voltagem.'
    ],
    keyFigures: ['John Preskill', 'David Deutsch', 'Pesquisadores IBM Quantum, Google Quantum AI e MIT'],
    specs: {
      transistorCount: 'Substituído por Qubits de transmon / íons aprisionados',
      clockSpeed: 'Pulsos de micro-ondas de nanossegundos / Frequências ópticas THz',
      storage: 'Memória quântica coerente & DNA Storage de densidade atômica',
      architecture: 'Portas quânticas unitárias (Hadamard, CNOT, Phase)'
    },
    impact: 'Simulação molecular exata de novos remédios, quebra de criptografias clássicas e modelos climáticos planetários em tempo real.',
    icon: 'hub'
  }
];

export const HARDWARE_PARTS: HardwarePart[] = [
  {
    id: 'cpu',
    name: 'Processador (CPU)',
    category: 'Unidade Central de Processamento',
    jumpFactor: '1.000.000.000x FLOPS',
    vintage: {
      name: 'Válvulas Eletrônicas & Intel 4004 (1971)',
      era: 'Era Primordial (1940 - 1971)',
      specs: '740 kHz • 2.300 Transistores • Barramento 4-bit',
      description: 'As primeiras CPUs eram formadas por armários repletos de tubos de vácuo termoiônicos aquecidos a 800°C. Com o Intel 4004 em cerâmica branca, todo o cérebro do cálculo passou a caber em um único chip de silício desenhado à mão com microscópio.',
      efficiency: '0.00001 MIPS por Watt',
      physicalSize: 'Salas inteiras (ENIAC) ou DIP-16 cerâmico de 12mm',
      voltage: '150V - 300V (Válvulas) / 12V (4004)',
      interconnect: 'Fiação manual em soquetes octais de baquelite',
      curiosity: 'Uma mariposa ficou presa em um relé do computador Mark II em 1947, originando o termo "bug" literal da informática!'
    },
    modern: {
      name: 'AMD Ryzen 9 9950X / Intel Core i9-14900KS (2025)',
      era: 'Era Hiperescalar (Moderno)',
      specs: 'Até 6.0 GHz • 24 Núcleos / 32 Threads • 80+ Bilhões de Transistores',
      description: 'Litografia EUV FinFET de 3nm / 4nm, arquitetura de chiplets modulares, 3D V-Cache vertical empilhado por fusão atômica de cobre e aceleradores neurais dedicados para inferência de IA local.',
      efficiency: 'Mais de 15.000 MIPS por Watt',
      physicalSize: 'Die monolítico de ~200mm² com trilhas de poucos átomos de largura',
      voltage: '0.8V a 1.35V com controle dinâmico por nanossegundo',
      interconnect: 'Soquete LGA 1700 / AM5 com 1.700+ pinos de ouro puro',
      curiosity: 'Se um transistor de 3nm tivesse o tamanho de uma bola de futebol, um glóbulo vermelho humano seria do tamanho de uma metrópole!'
    }
  },
  {
    id: 'ram',
    name: 'Memória RAM',
    category: 'Memória de Acesso Aleatório',
    jumpFactor: '16.000.000x Capacidade',
    vintage: {
      name: 'Tubos Williams & Memória de Ferrite Magnética (1950)',
      era: 'Era Vintage (1950 - 1980)',
      specs: '1 KB a 64 KB • Ciclos de ~10 microssegundos • Não-volátil',
      description: 'A memória RAM primordial consistia em minúsculos anéis de ferrite magnética entrelaçados manualmente por fios de cobre finos em malhas ortogonais. Cada anel armazenava 1 bit de acordo com o sentido de polarização magnética.',
      efficiency: 'Dezenas de Watts para poucos KBs',
      physicalSize: 'Placas pesadas de 30x30cm pesando quase 1 kg',
      voltage: '12V a 24V de pulso indutivo',
      interconnect: 'Fiação soldada ponto a ponto em pinos de cobre',
      curiosity: 'A memória do computador de bordo da Apollo 11 era costurada à mão por operárias têxteis, apelidada de "LOL memory" (Little Old Lady memory)!'
    },
    modern: {
      name: 'DDR5 SDRAM 7200+ MHz com On-Die ECC (2025)',
      era: 'Era Moderna',
      specs: '32 GB a 128 GB por módulo • 7.200 a 8.400 MT/s • Dual-Subchannel de 32-bit',
      description: 'Módulos DIMM ultrarrápidos com circuitos integrados de gerenciamento de energia na própria placa (PMIC), correção de erro embutida (On-Die ECC) e dissipadores de alumínio anodizado com iluminação RGB endereçável.',
      efficiency: 'Transferência de 60+ GB/s consumindo apenas ~3 Watts',
      physicalSize: 'Pente fino de 133mm com 288 contatos banhados a ouro',
      voltage: '1.1V a 1.4V regulado por PMIC onboard',
      interconnect: 'Soquete DIMM de 288 pinos com travas de retenção',
      curiosity: 'Um único pente de 32GB de RAM DDR5 tem capacidade para armazenar cerca de 22 milhões de livros de 300 páginas inteiros na memória imediata!'
    }
  },
  {
    id: 'gpu',
    name: 'Placa de Vídeo (GPU)',
    category: 'Processamento Gráfico e Paralelo',
    jumpFactor: '2.500.000.000x Polígonos/s',
    vintage: {
      name: 'Adaptador MDA & CGA / Cartão IBM Monochrome (1981)',
      era: 'Era das Telas de Fósforo (1981 - 1995)',
      specs: 'Resolução 320x200 • 4 Cores simultâneas • 16 KB de VRAM',
      description: 'Placas gráficas antigas apenas traduziam códigos ASCII armazenados na RAM em sinais analógicos de varredura para monitores CRT de fósforo verde ou âmbar. Não possuíam aceleração 3D ou cálculo geométrico algum.',
      efficiency: 'Texto monocromático simples sem cálculos de ponto flutuante',
      physicalSize: 'Cartão longo ISA de 33 centímetros',
      voltage: '5V e 12V do barramento ISA',
      interconnect: 'Slot ISA de 8 ou 16 bits banhado a estanho',
      curiosity: 'A paleta original CGA tinha apenas 4 cores: preto, ciano, magenta e branco!'
    },
    modern: {
      name: 'NVIDIA GeForce RTX 4090 / 5090 Blackwell (2025)',
      era: 'Era da Renderização Neural & Ray Tracing',
      specs: '24 GB a 32 GB GDDR6X/GDDR7 • 16.384+ Núcleos CUDA • 1.300+ AI TOPS',
      description: 'Monstro de silício dedicado a traçar bilhões de raios de luz em tempo real (Ray Tracing) e reconstruir quadros com inteligência artificial (DLSS 3.5 com Frame Generation e Ray Reconstruction).',
      efficiency: '100+ TFLOPS em precisão simples FP32 com eficiência incomparável',
      physicalSize: 'Design robusto de 3 a 4 slots, 33cm de comprimento e 2 kg com câmara de vapor',
      voltage: '12V através do conector seguro 12V-2x6 / 12VHPWR',
      interconnect: 'Interface PCIe 4.0 / 5.0 x16 com largura de banda de até 64 GB/s',
      curiosity: 'A RTX 4090 sozinha tem mais poder computacional bruto do que todos os supercomputadores da Terra reunidos no ano 2000!'
    }
  },
  {
    id: 'motherboard',
    name: 'Placa-Mãe (Motherboard)',
    category: 'Espinha Dorsal e Barramentos',
    jumpFactor: '300.000x Taxa de Barramento',
    vintage: {
      name: 'Placa Mãe IBM PC 5150 com Fio Wire-Wrap (1981)',
      era: 'Era dos Circuitos Discretos',
      specs: 'Barramento ISA 8-bit • 4.77 MHz • 5 Slots de Expansão',
      description: 'Placas formadas por dezenas de chips lógicos discretos TTL da série 7400 interligados por trilhas simples de cobre. Não existia chipsets unificados: cada função (teclado, DMA, interrupções, som beeper) exigia um chip separado.',
      efficiency: 'Consumo constante em resistores de terminação',
      physicalSize: 'Formato original IBM PC largo sem shields térmicos',
      voltage: '+5V, -5V, +12V, -12V obrigatórios',
      interconnect: 'Trilhas expostas de 2 camadas com solda manual',
      curiosity: 'Não existia BIOS gráfica ou mouse: a configuração da quantidade de RAM e discos era feita mudando micro-chaves (DIP switches) físicas com uma caneta!'
    },
    modern: {
      name: 'Motherboard ATX Z790 / X670E / X870 com Wi-Fi 7 (2025)',
      era: 'Era dos PCBs Multicamadas de Alta Frequência',
      specs: 'PCIe 5.0 • M.2 Gen 5 com Dissipadores • VRM de 24+2 Fases Digitais • Wi-Fi 7 6GHz',
      description: 'Placa de circuito impresso de 8 a 10 camadas de cobre de alta densidade com isolamento de sinal dielétrico para frequências de gigahertz, blindagem EMI, botões de Clear CMOS e tela de código POST para diagnóstico.',
      efficiency: 'Fases digitais com Power Stages de 105A e eficiência de 96%',
      physicalSize: 'Padrão ATX / E-ATX com backplate de reforço estrutural metálico',
      voltage: 'Conector ATX 24 pinos + Dual EPS 8 pinos 12V',
      interconnect: 'PCIe 5.0 de 32 GT/s por via, USB4 / Thunderbolt 4 de 40 Gbps',
      curiosity: 'As trilhas de dados entre o processador e a memória RAM têm comprimentos milimetricamente calculados em curvas serpenteantes para que os elétrons cheguem exatamente no mesmo nanossegundo!'
    }
  },
  {
    id: 'storage',
    name: 'Armazenamento (Storage)',
    category: 'Memória Secundária Permanente',
    jumpFactor: '2.800.000x Velocidade & 1.000.000x Capacidade',
    vintage: {
      name: 'IBM 350 RAMAC (1956) & Disquetes Flexíveis 5.25" / 3.5"',
      era: 'Era dos Pratos Magnéticos Primordiais',
      specs: '5 MB (RAMAC: 50 pratos de 24") / 1.44 MB (Disquete 3.5") • 0.05 MB/s',
      description: 'O primeiro disco rígido comercial pesava mais de 1 tonelada, ocupava o espaço de duas geladeiras e armazenava apenas 5 Megabytes. Disquetes de plástico flexível com camada de óxido de ferro reinavam para transportar arquivos.',
      efficiency: 'Alto atrito mecânico, cabeçotes pneumáticos barulhentos',
      physicalSize: 'Tamanho de armário industrial (1.000 kg) ou disco de 5.25 polegadas',
      voltage: 'Alimentação trifásica de 220V com compressores de ar',
      interconnect: 'Cabos planos Ribbon IDE de 40 vias cinzas com conectores Molex',
      curiosity: 'Para transportar o HDD IBM de 5MB nos anos 50, era necessário alugar um avião de carga militar com guindastes!'
    },
    modern: {
      name: 'SSD NVMe M.2 PCIe 5.0 3D NAND (2025)',
      era: 'Era de Estado Sólido Quântico Flash',
      specs: '4 TB a 8 TB • Leitura de 14.500 MB/s • Gravação de 12.000 MB/s • 3D TLC 232 Camadas',
      description: 'Nenhum componente mecânico em movimento. Células de memória flash 3D NAND empilhadas verticalmente em mais de 200 camadas com controlador com cache LPDDR4 e protocolo NVMe 2.0 ultrarrápido.',
      efficiency: 'Mais de 1.500 MB/s por Watt consumido',
      physicalSize: 'M.2 2280 medindo apenas 80mm x 22mm x 3mm (peso: 8 gramas)',
      voltage: '3.3V direto do barramento PCI Express',
      interconnect: 'Slot M.2 Key-M PCIe 5.0 x4 direto na CPU',
      curiosity: 'Um SSD moderno de 4TB pesa menos que uma tampa de caneta e armazena o equivalente a 2,8 milhões de disquetes clássicos!'
    }
  },
  {
    id: 'psu_cooling',
    name: 'Fonte & Arrefecimento',
    category: 'Energia e Gerenciamento Térmico',
    jumpFactor: 'Proteção Ativa Inteligente',
    vintage: {
      name: 'Fontes Lineares & Ventoinhas AC Ruidosas',
      era: 'Era do Calor Desperdiçado',
      specs: 'Eficiência ~50% • Chave 110V/220V manual • Dissipadores de ferro cru',
      description: 'Transformadores massivos de núcleo de ferro que transformavam metade da energia elétrica pura em calor desperdiçado no gabinete. Ventoinhas de alta rotação sem controle de curva PWM geravam ruído de turbina.',
      efficiency: 'Perdia até 50% da energia em calor e ruído indutivo',
      physicalSize: 'Fontes pesadas de chapa galvanizada sem cabos modulares',
      voltage: 'Troca manual de chave seletora vermelha 110V / 220V (risco de explosão)',
      interconnect: 'Chicote grosso de fios rígidos coloridos soldados permanentemente',
      curiosity: 'Se você ligasse a fonte em 220V com a chave seletora em 110V, os capacitores explodiam com fumaça e estalo ensurdecedor na hora!'
    },
    modern: {
      name: 'Fonte ATX 3.1 80 Plus Titanium & Water Cooler 360mm AIO',
      era: 'Era Digital Silenciosa e Eficiente',
      specs: '850W a 1600W • Eficiência 94%+ • Conector 12V-2x6 nativo • Zero RPM silencioso',
      description: 'Fontes digitais com capacitores japoneses a 105°C, microcontrolador para telemetria de consumo via software, PFC ativo automático bivolt total e sistemas de resfriamento líquido com câmara de vapor e micro-aletas de cobre.',
      efficiency: 'Certificação 80 Plus Titanium / Cybernetics ETA A+',
      physicalSize: 'Formato compacto com cabeamento 100% modular mallado flexível',
      voltage: 'Full Range automático 100V-240V com proteção OVP, UVP, OCP e OTP',
      interconnect: 'Conectores modulares banhados a ouro e cabo 12V-2x6 com sensor térmico',
      curiosity: 'As bombas dos water coolers modernos usam rolamentos cerâmicos autolubrificantes que duram mais de 70.000 horas ininterruptas de silêncio!'
    }
  }
];

export const PC_BUILD_STEPS: PCBuildStep[] = [
  {
    stepNumber: 1,
    id: 'esd-prep',
    title: 'Preparação da Bancada & Segurança Anti-Estática (ESD)',
    shortDesc: 'Organize a bancada de trabalho, ferramentas magnéticas e descarregue a energia estática do seu corpo.',
    detailedGuide: [
      'Escolha uma superfície limpa, plana e não condutiva (madeira ou manta antiestática de silicone). Evite tapetes e roupas de lã que acumulam eletricidade estática.',
      'Toque periodicamente em uma parte metálica sem tinta de um gabinete aterrado ou utilize uma pulseira antiestática presa a um ponto metálico de aterramento.',
      'Separe as ferramentas essenciais: Chave Phillips magnética nº 2, pasta térmica de alta condutividade, braçadeiras de velcro e álcool isopropílico 99%.',
      'Desembale a placa-mãe e apoie-a com cuidado em cima de sua própria caixa de papelão (nunca em cima do plástico antiestático externo, que é condutor na superfície!).'
    ],
    keyWarning: 'A descarga eletrostática (ESD) pode queimar componentes sem emitir faísca visível. Nunca monte o PC diretamente sobre carpetes ou cobertores!',
    toolsNeeded: ['Chave Phillips #2', 'Manta ou bancada limpa', 'Pulseira antiestática'],
    icon: 'verified_user',
    estimatedMinutes: 10
  },
  {
    stepNumber: 2,
    id: 'cpu-install',
    title: 'Instalação do Processador (CPU) no Soquete',
    shortDesc: 'Abra a alavanca do soquete da placa-mãe, alinhe a marcação dourada e insira a CPU sem forçar.',
    detailedGuide: [
      'Identifique o tipo de soquete: LGA (pinos na placa-mãe, como Intel e AMD AM5) ou PGA (pinos no processador, como AMD AM4 antigo).',
      'Pressione a alavanca de retenção de metal para baixo e puxe suavemente para o lado para destravá-la, erguendo a tampa do soquete.',
      'Localize o triângulo dourado marcado no canto do processador e alinhe-o com o triângulo gravado na carcaça do soquete da placa-mãe.',
      'Segure o processador apenas pelas bordas laterais. Posicione-o suavemente sobre o soquete: a CPU deve assentar perfeitamente por gravidade com força zero (Zero Insertion Force).',
      'Abaixe a tampa de metal e pressione a alavanca de volta até travá-la sob a presilha. A tampa protetora de plástico preta saltará automaticamente (guarde-a para garantia!).'
    ],
    keyWarning: 'JAMAIS force a CPU para baixo. Se não assentar suavemente, verifique o alinhamento. Pinos tortos no soquete LGA causam perda imediata da placa-mãe!',
    toolsNeeded: ['Nenhuma (apenas mãos limpas e secas)'],
    icon: 'memory',
    estimatedMinutes: 5
  },
  {
    stepNumber: 3,
    id: 'ram-install',
    title: 'Instalação dos Módulos de Memória RAM em Dual Channel',
    shortDesc: 'Abra as travas dos slots de memória e instale os módulos nos slots prioritários (geralmente slots 2 e 4).',
    detailedGuide: [
      'Consulte o manual da sua placa-mãe para verificar a prioridade de Dual Channel: na maioria das placas de 4 slots, os slots prioritários são o 2º e o 4º (A2 e B2).',
      'Abra as travas plásticas superiores (e inferiores, se houver) dos slots selecionados.',
      'Observe o entalhe físico (corte) na parte inferior do pente de RAM: ele é assimétrico para impedir que a memória seja encaixada ao contrário.',
      'Alinhe o entalhe do módulo com a guia do slot. Aplique pressão firme e uniforme com os dois polegares em ambas as extremidades até ouvir um "click" metálico nítido das travas se fechando.'
    ],
    keyWarning: 'Usar apenas 1 pente de RAM ou colocá-los lado a lado em slots incorretos perde até 30% do desempenho em jogos devido à perda do Dual Channel.',
    toolsNeeded: ['Nenhuma'],
    icon: 'straighten',
    estimatedMinutes: 5
  },
  {
    stepNumber: 4,
    id: 'ssd-install',
    title: 'Instalação do Armazenamento SSD M.2 NVMe',
    shortDesc: 'Remova o dissipador térmico do primeiro slot M.2 ligado diretamente à CPU e fixe o SSD com o parafuso ou trava rápida.',
    detailedGuide: [
      'Localize o slot M.2 superior (mais próximo do soquete da CPU), que conta com linhas PCIe 4.0/5.0 dedicadas de menor latência.',
      'Desparafuse o dissipador de calor de alumínio da placa-mãe com a chave Phillips e remova o plástico protetor azul transparente do thermal pad térmico.',
      'Insira o SSD M.2 no slot com uma inclinação de aproximadamente 30 graus até que os contatos dourados fiquem totalmente cobertos.',
      'Abaixe a extremidade do SSD suavemente e trave-o com o mecanismo de trava rápida (Q-Latch) ou aperte o microparafuso de fixação sem apertar com força excessiva.',
      'Recoloque o dissipador de calor metálico da placa-mãe e aperte os parafusos para garantir contato térmico uniforme.'
    ],
    keyWarning: 'Lembre-se SEMPRE de retirar a película plástica protetora do thermal pad do dissipador! Deixar o plástico faz o SSD esquentar a 90°C e reduzir drasticamente a velocidade.',
    toolsNeeded: ['Chave Phillips de precisão'],
    icon: 'storage',
    estimatedMinutes: 5
  },
  {
    stepNumber: 5,
    id: 'cooler-install',
    title: 'Aplicação de Pasta Térmica e Instalação do Cooler',
    shortDesc: 'Aplique a quantidade ideal de pasta térmica na CPU e fixe o Air Cooler ou a bomba do Water Cooler em padrão cruzado.',
    detailedGuide: [
      'Se o cooler já possuir pasta térmica pré-aplicada de fábrica, não precisa aplicar mais nada. Caso contrário, aplique uma gota do tamanho de uma ervilha (ou padrão de 5 pontos) no centro do heatspreader da CPU.',
      'Remova a película plástica de advertência transparente da base de cobre do cooler (a causa mais frequente de superaquecimento em novos montadores!).',
      'Posicione o bloco ou dissipador do cooler sobre o processador.',
      'Aperte os parafusos de fixação em padrão cruzado diagonal (em forma de "X"), dando 2 voltas em cada parafuso alternadamente para garantir pressão homogênea sobre o chip.',
      'Conecte o cabo da ventoinha ao conector identificado como "CPU_FAN" na borda superior da placa-mãe. Caso seja water cooler, conecte a bomba ao "AIO_PUMP" ou "PUMP_FAN".'
    ],
    keyWarning: 'CRÍTICO: Retire a película adesiva plástica colada na base do cooler antes de instalá-lo! Deixá-la derrete o plástico e faz o PC desligar por sobreaquecimento em segundos.',
    toolsNeeded: ['Chave Phillips #2', 'Pasta térmica de qualidade'],
    icon: 'ac_unit',
    estimatedMinutes: 15
  },
  {
    stepNumber: 6,
    id: 'case-install',
    title: 'Preparação do Gabinete e Fixação da Placa-Mãe',
    shortDesc: 'Instale o espelho traseiro I/O Shield e os espaçadores dourados (standoffs) antes de parafusar a placa no gabinete.',
    detailedGuide: [
      'Abra as tampas laterais do gabinete e organize os cabos do painel frontal.',
      'Verifique se os espaçadores metálicos (standoffs) estão parafusados no gabinete exatamente na furação correspondente ao padrão da sua placa (ATX, Micro-ATX ou Mini-ITX).',
      'Se a sua placa-mãe não possuir espelho traseiro integrado, encaixe o espelho metálico (I/O Shield) na abertura traseira do gabinete por dentro, pressionando os 4 cantos até ouvir o encaixe.',
      'Deite o gabinete de lado e insira a placa-mãe delicadamente, alinhando as portas traseiras com o espelho e os furos da placa com os espaçadores.',
      'Aperte os parafusos da placa-mãe sem apertar em demasia para não esmagar as trilhas do PCB.'
    ],
    keyWarning: 'NUNCA instale a placa-mãe diretamente encostada na chapa metálica do gabinete sem os espaçadores! Isso causa curto-circuito fatal na primeira inicialização.',
    toolsNeeded: ['Chave Phillips #2', 'Alicate de bico fino ou chave sextavada'],
    icon: 'developer_board',
    estimatedMinutes: 20
  },
  {
    stepNumber: 7,
    id: 'psu-cabling',
    title: 'Instalação da Fonte de Alimentação (PSU) & Cabos do Gabinete',
    shortDesc: 'Fixe a fonte na base do gabinete com a ventoinha voltada para o filtro de poeira e conecte a alimentação de 24 pinos, EPS e cabos do painel frontal.',
    detailedGuide: [
      'Oriente a fonte de alimentação com a ventoinha virada para baixo (caso o gabinete possua grade e filtro inferior de ar frio) ou para cima se a base for fechada.',
      'Parafuse a fonte na traseira do gabinete com os 4 parafusos específicos sextavados.',
      'Passe e conecte o cabo principal ATX de 24 pinos na borda direita da placa-mãe.',
      'Passe o cabo de alimentação do processador (EPS 8-pin ou 4+4 pin) por trás do gabinete e plugue-o no canto superior esquerdo da placa-mãe.',
      'Conecte os conectores frontais do gabinete: Áudio HD frontal, USB 3.0, USB-C e os pinos do Front Panel (Power SW, Reset SW, Power LED, HDD LED) respeitando a polaridade descrita na placa-mãe.'
    ],
    keyWarning: 'Nunca use cabos modulares de fontes de marcas diferentes, mesmo que encaixem! A fiação interna não é padronizada e pode queimar todos os componentes do PC.',
    toolsNeeded: ['Chave Phillips #2', 'Abraçadeiras de nylon ou velcro'],
    icon: 'power',
    estimatedMinutes: 25
  },
  {
    stepNumber: 8,
    id: 'gpu-boot',
    title: 'Instalação da Placa de Vídeo (GPU) e Primeiro Boot',
    shortDesc: 'Remova os protetores traseiros do gabinete, encaixe a GPU no primeiro slot PCIe x16, conecte os cabos de energia e ligue para testar!',
    detailedGuide: [
      'Remova as tampas metálicas traseiras do gabinete correspondentes ao primeiro slot PCIe x16 (geralmente slots 2 e 3).',
      'Abra a trava plástica do final do slot PCIe x16 na placa-mãe.',
      'Alinhe a placa de vídeo perpendicularmente e empurre com firmeza até a trava do slot estalar no lugar.',
      'Parafuse a GPU nas abas traseiras do gabinete para suportar seu peso com segurança.',
      'Conecte os cabos de energia da GPU (cabos PCIe 8 pinos dedicados ou o novo cabo 12V-2x6 / 12VHPWR até o final, certificando-se de que não há folga alguma).',
      'Conecte o cabo HDMI ou DisplayPort do monitor DIRETAMENTE na placa de vídeo (nunca na placa-mãe!).',
      'Ligue a chave da fonte, pressione o botão Power do gabinete e prepare-se para entrar na BIOS/UEFI pressionando repetidamente a tecla DEL ou F2.'
    ],
    keyWarning: 'Ligue o cabo de vídeo na PLACA DE VÍDEO dedicada e NUNCA na saída de vídeo da placa-mãe, ou você ficará com tela preta ou sem aceleração gráfica!',
    toolsNeeded: ['Chave Phillips #2'],
    icon: 'desktop_windows',
    estimatedMinutes: 15
  }
];

export const OPERATING_SYSTEMS: OperatingSystem[] = [
  {
    id: 'windows',
    name: 'Microsoft Windows',
    subtitle: 'O Padrão Global de Compatibilidade & Jogos AAA',
    marketShare: '~72% Desktop Global',
    kernel: 'Windows NT Kernel 10.0 (Híbrido)',
    releaseYear: '1985 (Win 1.0) / 1993 (Windows NT) / Atual: Windows 11',
    creator: 'Microsoft Corporation (Dave Cutler liderou o NT)',
    description: 'O sistema operacional desktop mais utilizado no planeta. Projetado sobre o estável kernel híbrido NT, equilibra décadas de retrocompatibilidade de software x86/Win32 legado com subsistemas modernos de conteinerização, virtualização de hardware e aceleração gráfica de ponta com DirectX 12 Ultimate.',
    primaryUse: 'Jogos de alta performance (PC Gaming), estações de trabalho corporativas, produtividade diária em suítes Office e ambientes integrados com Active Directory.',
    strengths: [
      'Ecossistema absoluto e inigualável para jogos AAA com DirectX 12 Ultimate, DirectStorage e drivers Day-One de GPUs.',
      'Maior biblioteca de programas de terceiros do mundo, com suporte a aplicações desenvolvidas há mais de 25 anos.',
      'Integração nativa com WSL2 (Windows Subsystem for Linux), permitindo rodar distribuições completas de Linux com aceleração por GPU dentro do Windows.',
      'Domínio completo na infraestrutura corporativa mundial com gestão unificada por Group Policy, Intune e Microsoft Entra ID.'
    ],
    weaknesses: [
      'Consumo de recursos mais elevado de memória e serviços em segundo plano (telemetria e anúncios de sistema).',
      'Histórico de atualizações automáticas que exigem reinicializações frequentes do sistema.',
      'Maior superfície de ataque e alvo preferencial de malwares e vírus devido ao seu gigantismo no mercado.'
    ],
    architectureLayers: [
      { name: 'Ring 3 - User Mode', role: 'Win32 APIs, Windows Explorer, WinUI 3, UWP, Jogos e Navegadores' },
      { name: 'Subsystem DLLs', role: 'kernel32.dll, user32.dll, gdi32.dll, ntdll.dll' },
      { name: 'System Service Dispatcher', role: 'Traduz chamadas de APIs de usuário para instruções de sistema' },
      { name: 'Ring 0 - Kernel Mode', role: 'Executive (Gerenciador de Memória, Processos, I/O, Segurança)' },
      { name: 'Microkernel NT', role: 'Escalonador de threads, despacho de interrupções e sincronização multiprocessador' },
      { name: 'HAL (Hardware Abstraction Layer)', role: 'Camada de abstração que isola o kernel de diferenças de placas-mãe' }
    ],
    benchmarks: {
      gaming: 99,
      servers: 55,
      developer: 82,
      creative: 88,
      efficiency: 68
    },
    terminalSample: {
      shellName: 'PowerShell 7.5 // Terminal Windows',
      prompt: 'PS C:\\ProjetoTech\\Kernel>',
      command: 'Get-ComputerInfo | Select-Object WindowsProductName, OsArchitecture, WindowsVersion',
      output: [
        'WindowsProductName : Windows 11 Pro Enterprise',
        'OsArchitecture    : 64-bit (x86_64 EUV)',
        'WindowsVersion     : 24H2 (Build 26100.2161)',
        'KernelVersion      : 10.0.26100.1 NT-Hybrid',
        'DirectX            : DirectX 12 Ultimate (Feature Level 12_2)',
        'WSL_State          : Running (Ubuntu 24.04 LTS Kernel 6.6.36)'
      ]
    }
  },
  {
    id: 'linux',
    name: 'GNU / Linux',
    subtitle: 'A Espinha Dorsal da Nuvem, Supercomputadores & Código Aberto',
    marketShare: '~4% Desktop / 96%+ Servidores / 100% Top 500 Supercomputadores',
    kernel: 'Linux Monolítico 6.x Modular',
    releaseYear: '1991 (Linus Torvalds)',
    creator: 'Linus Torvalds e a Comunidade Mundial de Software Livre',
    description: 'Criado pelo estudante finlandês Linus Torvalds em 1991 como um clone livre e compatível com UNIX, o Linux tornou-se o projeto de software colaborativo mais bem-sucedido da história da humanidade. É a fundação do Android, da computação em nuvem, da internet e dos 500 supercomputadores mais potentes do mundo.',
    primaryUse: 'Infraestrutura de nuvem global (AWS, GCP, Azure), servidores web, containers Docker e Kubernetes, desenvolvimento de software, cibersegurança e sistemas embarcados.',
    strengths: [
      'Código-fonte 100% aberto e auditável, garantindo soberania digital, privacidade total e controle irrestrito.',
      'Eficiência extrema e estabilidade: servidores Linux rodam por anos sem jamais necessitar de uma reinicialização.',
      'Poder incomparável de automação via shell script e gerenciadores de pacotes nativos (apt, pacman, dnf).',
      'Suporte a qualquer arquitetura conhecida: de processadores x86 e ARM a RISC-V, MIPS e supercomputadores quânticos.'
    ],
    weaknesses: [
      'Fragmentação do ecossistema entre diversas distribuições e múltiplos servidores gráficos (Wayland vs X11).',
      'Curva de aprendizado inicial mais íngreme para usuários leigos acostumados com instaladores .exe visuais.',
      'Ausência de suporte nativo a softwares corporativos proprietários específicos (como Adobe Creative Cloud).'
    ],
    architectureLayers: [
      { name: 'Userspace (Espaço de Usuário)', role: 'Ambientes Desktop (GNOME, KDE Plasma), Shells (Bash, Zsh), Navegadores' },
      { name: 'GNU C Library (glibc)', role: 'Implementação padrão da biblioteca C e ponte de syscalls POSIX' },
      { name: 'Syscall Interface', role: 'Entrada segura em modo privilegiado via int 0x80 / sysenter / syscall' },
      { name: 'VFS (Virtual File System)', role: 'Abstração que trata tudo como arquivo (ext4, Btrfs, /dev, /proc, /sys)' },
      { name: 'Kernel Monolítico Modular', role: 'Escalonador CFS/EEVDF, gerenciador de memória virtual, stack TCP/IP' },
      { name: 'Loadable Kernel Modules (LKM)', role: 'Módulos dinâmicos de drivers de hardware carregados em tempo de execução' }
    ],
    benchmarks: {
      gaming: 84,
      servers: 100,
      developer: 98,
      creative: 72,
      efficiency: 96
    },
    terminalSample: {
      shellName: 'Bash 5.2 // Arch Linux Terminal',
      prompt: 'operador@synthcore:~$',
      command: 'uname -a && free -h && cat /etc/os-release | grep PRETTY_NAME',
      output: [
        'Linux synthcore-workstation 6.11.5-arch1-1 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux',
        '              total        used        free      shared  buff/cache   available',
        'Mem:           31Gi       2.8Gi        24Gi       412Mi       4.9Gi        28Gi',
        'Swap:         8.0Gi          0B       8.0Gi',
        'PRETTY_NAME="Arch Linux (Rolling Release - Kernel Monolithic)"',
        'Systemd Uptime: 42 days, 16 hours, 0 restarts'
      ]
    }
  },
  {
    id: 'macos',
    name: 'Apple macOS',
    subtitle: 'Engenharia de Silício Vertical & Excelência Criativa',
    marketShare: '~15% Desktop Global',
    kernel: 'Darwin / XNU Híbrido (Mach 3.0 + FreeBSD POSIX)',
    releaseYear: '1984 (Macintosh System 1) / 2001 (Mac OS X) / Atual: macOS Sequoia',
    creator: 'Apple Inc. (Steve Jobs, Avie Tevanian e engenheiros da NeXT)',
    description: 'Fruto direto da aquisição da NeXT pela Apple, o macOS combina a solidez de um sistema operacional formalmente certificado como UNIX (UNIX 03) com a interface gráfica elegante e intuitiva Aqua. Desde a transição para o Apple Silicon (M1, M2, M3, M4), alcançou uma simbiose incomparável entre hardware e software.',
    primaryUse: 'Produção audiovisual e cinematográfica profissional (Logic Pro, Final Cut Pro), design de interfaces, desenvolvimento nativo para iOS/macOS e computação criativa.',
    strengths: [
      'Integração vertical perfeita com processadores Apple Silicon: memória unificada com largura de banda de até 800 GB/s e eficiência térmica impecável.',
      'Certificação oficial UNIX 03: terminal BSD nativo com compatibilidade POSIX perfeita para desenvolvedores.',
      'Gerenciamento de cores ColorSync com padrão industrial para telas Retina DCI-P3 calibradas de fábrica.',
      'Continuidade e ecossistema transparente com dispositivos do usuário (AirDrop, Universal Control, Handoff).'
    ],
    weaknesses: [
      'Amarrado estritamente ao hardware proprietário da Apple: não é permitido nem suportado montar em PCs comuns (Hackintosh em desuso).',
      'Catálogo restrito de jogos de grande porte em comparação com o ecossistema Windows.',
      'Impossibilidade de upgrade de hardware interno (RAM e SSD soldados diretamente no SoC de fábrica).'
    ],
    architectureLayers: [
      { name: 'Application Environment', role: 'SwiftUI, Cocoa, Catalyst, Metal 3 API de baixíssima sobrecarga' },
      { name: 'Core Services & Graphics', role: 'Quartz Compositor, Core Animation, CoreAudio, CoreML para IA' },
      { name: 'POSIX Layer (BSD)', role: 'Modelo de segurança, sockets de rede, permissões de usuários e terminal Zsh' },
      { name: 'Mach Microkernel Core', role: 'Comunicação entre processos (IPC), gerenciador de threads e memória virtual' },
      { name: 'I/O Kit (C++ Driver Framework)', role: 'Framework orientado a objetos para drivers dinâmicos e plug-and-play' },
      { name: 'Apple Silicon Hardware Abstraction', role: 'Acesso direto à Neural Engine (NPU), GPU Metal e encoders ProRes' }
    ],
    benchmarks: {
      gaming: 65,
      servers: 50,
      developer: 94,
      creative: 99,
      efficiency: 98
    },
    terminalSample: {
      shellName: 'Zsh 5.9 // Terminal macOS Darwin',
      prompt: 'operador@MacBook-Pro-M4 ~ %',
      command: 'sysctl -n machdep.cpu.brand_string && sw_vers && system_profiler SPHardwareDataType | grep Memory',
      output: [
        'Apple M4 Max (16 Cores: 12 Performance + 4 Efficiency)',
        'ProductName:            macOS',
        'ProductVersion:         15.1.1 (Sequoia)',
        'BuildVersion:           24B91',
        'Kernel:                 Darwin Kernel Version 24.1.0: XNU-11215.41.3',
        '      Memory: 64 GB Unified Memory (LPDDR5X 546 GB/s bandwidth)',
        'Neural Engine: 38 TOPS (Hardware Accelerated)'
      ]
    }
  }
];

export const TECH_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Qual foi o primeiro microprocessador comercial em um único chip de silício da história?',
    options: ['Intel 4004 (1971)', 'MOS 6502 (1975)', 'Intel 8086 (1978)', 'Motorola 68000 (1979)'],
    correctIndex: 0,
    explanation: 'O Intel 4004, projetado por Federico Faggin em 1971 para uma calculadora japonesa Busicom, reuniu uma CPU completa de 4 bits em uma pastilha cerâmica com 2.300 transistores.',
    category: 'historia'
  },
  {
    id: 2,
    question: 'Ao montar um computador, por que é obrigatório usar espaçadores (standoffs) entre a placa-mãe e o gabinete?',
    options: [
      'Apenas para melhorar o fluxo de ar debaixo da placa',
      'Para evitar que a parte traseira da placa toque na chapa de metal e cause curto-circuito',
      'Para segurar o peso da placa de vídeo',
      'Porque a placa não funciona sem estar inclinada'
    ],
    correctIndex: 1,
    explanation: 'A traseira da placa-mãe possui centenas de pontos de solda expostos com condução elétrica. Sem espaçadores, esses pontos entram em contato direto com a chapa de metal do gabinete, fechando curto fatal na fonte e nos componentes!',
    category: 'hardware'
  },
  {
    id: 3,
    question: 'Qual camada do sistema operacional opera em nível privilegiado (Ring 0) controlando diretamente o hardware?',
    options: ['Userspace / Aplicações', 'Navegador Web', 'Kernel do Sistema', 'Compilador C++'],
    correctIndex: 2,
    explanation: 'O Kernel é o núcleo do sistema operacional que opera em Ring 0, o anel mais privilegiado da CPU, tendo autoridade máxima para acessar registradores de hardware, memória física e interrupções.',
    category: 'software'
  },
  {
    id: 4,
    question: 'O que o bicho-preguiça mascote do Projeto Tech faz quando ocorre um erro de autenticação ou validação no terminal?',
    options: [
      'Desliga o computador',
      'Aparece pendurado segurando uma placa digital com o determinado erro e dica para revalidar',
      'Envia um e-mail de bloqueio',
      'Apaga a conta do operador'
    ],
    correctIndex: 1,
    explanation: 'No Projeto Tech, o mascote bicho-preguiça surge animado com uma placa de LED cibernética indicando o erro específico e permitindo acordá-lo para revalidar com calma sem estresse!',
    category: 'software'
  },
  {
    id: 5,
    question: 'O que caracteriza a computação quântica frente aos computadores clássicos binários?',
    options: [
      'Usa fios mais grossos de cobre para conduzir eletricidade',
      'Trabalha com qubits que podem estar em superposição (0 e 1 simultaneamente)',
      'Não precisa de eletricidade para funcionar',
      'É apenas um programa de inteligência artificial'
    ],
    correctIndex: 1,
    explanation: 'Diferente dos bits clássicos que são estritamente 0 ou 1, os qubits quânticos exploram propriedades quânticas de superposição e entrelaçamento, permitindo avaliar milhões de possibilidades computacionais simultaneamente.',
    category: 'historia'
  }
];

export const GLOSSARY_TERMS = [
  { term: 'Von Neumann', def: 'Arquitetura onde código de programa e dados dividem a mesma memória e barramento, base de quase todos os computadores modernos.' },
  { term: 'Litografia (nm)', def: 'Escala de fabricação em nanômetros dos transistores em um chip de silício. Quanto menor, mais transistores cabem com menor consumo.' },
  { term: 'Dual Channel', def: 'Tecnologia que dobra a largura de banda da memória RAM ao usar dois canais independentes de 64 bits em paralelo na placa-mãe.' },
  { term: 'NVMe', def: 'Non-Volatile Memory Express: protocolo de comunicação criado especificamente para memórias flash SSD ligadas diretamente ao barramento PCIe de altíssima velocidade.' },
  { term: 'Kernel Panic / BSOD', def: 'Mecanismo de proteção onde o sistema operacional para a execução imediatamente após detectar uma violação de memória ou falha crítica de hardware para não corromper dados.' },
  { term: 'Qubit', def: 'Unidade fundamental da informação quântica que pode representar 0, 1 ou uma superposição quântica de ambos os estados ao mesmo tempo.' },
  { term: 'Overclocking', def: 'Técnica de aumentar a frequência de clock (ciclos por segundo) de um processador ou GPU além dos limites de fábrica para extrair maior desempenho.' },
  { term: 'TDP (Thermal Design Power)', def: 'Potência de projeto térmico em Watts que o sistema de arrefecimento deve ser capaz de dissipar sob carga máxima contínua.' }
];
