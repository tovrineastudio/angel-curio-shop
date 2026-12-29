'use strict';
/* Brazilian Portuguese (Português do Brasil) localization tables for
 * O Gabinete de Curiosidades do Anjo (天使の珍品商 / The Angel's Curio Cabinet).
 * Loaded alongside i18n.js by both index.html and desktop-game.html.
 */
(function (root) {
  const SHELL_PT_BR = {
    docTitle: 'Gabinete do Anjo',
    docTitleGame: 'O Gabinete de Curiosidades do Anjo | 90 Dias de Outono',
    installBtn: 'Instalar app',
    fsRecommend: 'Tela cheia',
    fsEnterAria: 'Ativar tela cheia',
    fsExitAria: 'Sair da tela cheia',
    rotatePwaTitle: 'Gire o aparelho para a horizontal',
    rotatePwaBody: 'Este app foi feito para jogar na horizontal em tela cheia. Se o bloqueio de rotação estiver ativo, desative-o e vire o aparelho.',
    rotateBrowserTitle: 'Modo horizontal recomendado',
    rotateBrowserBody: 'Gire o aparelho na horizontal para ver a loja com mais amplitude e clareza.',
    rotateDismiss: 'Continuar na vertical',
    updateTitle: 'Nova versão disponível',
    updateBody: 'Atualize com segurança: seus dados salvos serão mantidos intactos.',
    updateLater: 'Mais tarde',
    updateApply: 'Atualizar agora',
    close: 'Fechar',
    offlineBadge: 'Modo offline (Cache)',
    cachingBadge: 'Preparando dados offline ({cached}/{total})',
    fsExitFailTitle: 'Não foi possível sair da tela cheia',
    fsExitFailBody: 'Pressione Esc ou use o gesto de voltar do navegador para sair da tela cheia.',
    fsIosTitle: 'Tela cheia no iPhone',
    fsIosBody: 'Toque em Compartilhar (□↑) no Safari e escolha "Adicionar à Tela de Início" para abrir sem barra de endereços. Você também pode continuar jogando aqui normalmente.',
    fsUnsupportedTitle: 'Tela cheia não suportada',
    fsUnsupportedBody: 'Seu navegador ou modo atual não suporta a API de tela cheia. Você pode jogar normalmente no modo padrão.',
    fsBlockedTitle: 'Não foi possível ativar a tela cheia',
    fsBlockedBody: 'As configurações do navegador impediram a tela cheia. Você pode continuar jogando no modo padrão.',
    installNativeTitle: 'Instalar como app',
    installNativeSteps: ['Selecione "Instalar" para adicionar o jogo à sua Tela de Início ou lista de aplicativos.'],
    installNativeNote: 'Você poderá continuar jogando pelo navegador normalmente sempre que quiser.',
    installIosTitle: 'Adicionar à Tela de Início (iPhone / iPad)',
    installIosSteps: [
      'Toque no botão Compartilhar (□↑) na parte inferior do Safari (ou superior no iPad).',
      'Role o menu e toque em "Adicionar à Tela de Início".',
      'Toque em "Adicionar" no canto superior direito para abrir direto como um app.'
    ],
    installIosNote: 'Aviso: No iPhone/iPad, o Safari e o app instalado podem salvar o progresso separadamente. Use Exportar/Importar save em Ajustes para transferir seus dados.',
    installAndroidTitle: 'Instalar como app (Android)',
    installAndroidSteps: [
      'Toque no menu do navegador (⋮) no canto superior direito do Chrome ou outro navegador compatível.',
      'Selecione "Instalar aplicativo" ou "Adicionar à tela inicial".'
    ],
    installAndroidNote: 'Aviso: Se abriu o link dentro de outro app, abra-o no Chrome para instalar. Também funciona direto pelo navegador.',
    installUnsupportedTitle: 'Sobre a instalação do app',
    installUnsupportedSteps: [
      'A instalação direta não é suportada neste navegador ou janela.',
      'Abra esta página no Chrome / Edge (PC ou Android) ou Safari (iPhone / iPad) para adicioná-la à Tela de Início.'
    ],
    installUnsupportedNote: 'Não é obrigatório instalar: todos os recursos funcionam normalmente direto no navegador.'
  };

  const PRODUCTS_PT_BR = {
    dust: {
      name: 'Pó de Asas Celestial',
      rarity: 'Comum',
      desc: 'Pó luminoso que dizem aguçar o talento. Eficácia não comprovada.',
      comment: 'Hmph. Só pelo brilho já sei exatamente quanto vale.'
    },
    tear: {
      name: 'Lágrima de Anjo',
      rarity: 'Comum',
      desc: 'Destilado de brilho suave que, segundo rumores, desperta memórias perdidas.',
      comment: 'Até lágrimas precisam manter certa elegância, não acha?'
    },
    feather: {
      name: 'Pena de Anjo',
      rarity: 'Regular',
      desc: 'Pena de brilho sereno muito cobiçada por nobres e colecionadores.',
      comment: 'Uma pena autêntica? Eu reconheceria até de olhos semicerrados.'
    },
    blood: {
      name: 'Sangue Vivo de Anjo',
      rarity: 'Regular',
      desc: 'Líquido carmesim anunciado como ingrediente de panaceia.',
      comment: 'Nem mesmo o estado de conservação escapa ao meu olhar.'
    },
    bone: {
      name: 'Osso da Raiz Alar',
      rarity: 'Regular',
      desc: 'Osso antigo valorizado em artesanato esotérico e ritual.',
      comment: 'Mesmo ossos antigos ainda guardam um vestígio celestial.'
    },
    voice: {
      name: 'Voz de Anjo em Frasco',
      rarity: 'Curioso',
      desc: 'Frasco selado do qual ainda ecoa uma voz distante.',
      comment: 'Ressonância autêntica — nada dessas imitações baratas.'
    },
    halo_shard: {
      name: 'Fragmento de Auréola',
      rarity: 'Curioso',
      desc: 'Lasca de auréola gravada com Escrita Celestial.',
      comment: 'Vou decifrar até o último glifo gravado nela.'
    },
    oil: {
      name: 'Bálsamo Celestial',
      rarity: 'Curioso',
      desc: 'Óleo aromático luminoso cujo perfume dura por horas.',
      comment: 'Só a fragrância já denuncia seu verdadeiro preço.'
    },
    eye: {
      name: 'Olho de Anjo Selado',
      rarity: 'Raro',
      desc: 'Olho angelical confinado sob rigorosos selos arcanos.',
      comment: 'Um selo desse porte não é brinquedo para amadores.'
    },
    silver_bone: {
      name: 'Osso Alar de Prata',
      rarity: 'Raro',
      desc: 'Espécime primoroso que reluz como prata polida.',
      comment: 'Simetria impecável — a marca inconfundível da excelência.'
    },
    memory: {
      name: 'Cristal de Memória',
      rarity: 'Raro',
      desc: 'Cristal que guarda fragmentos de lembranças dos Céus.',
      comment: 'Quem mais na Terra seria capaz de ler memórias como estas?'
    },
    core: {
      name: 'Núcleo de Anjo Caído',
      rarity: 'Lendário',
      desc: 'Núcleo de brilho sombrio contido sob múltiplas camadas de selos.',
      comment: 'Perigoso, sem dúvida... mas inegavelmente valioso.'
    },
    ark: {
      name: 'Relicário Celestial',
      rarity: 'Lendário',
      desc: 'Arca sagrada cujo interior nenhum mortal jamais confirmou.',
      comment: 'Até o acabamento do selo é fascinante de se admirar.'
    },
    halo: {
      name: 'Auréola Primordial',
      rarity: 'Lendário',
      desc: 'Relíquia que preserva a forma mais antiga de uma auréola.',
      comment: 'Um verdadeiro tesouro supremo dos Céus, sem tirar nem pôr!'
    },
    ear: { name: 'Orelha Confessional', rarity: 'Comum', desc: '', comment: '' },
    nose: { name: 'Nariz Aromático de Anjo', rarity: 'Comum', desc: '', comment: '' },
    little_finger: { name: 'Mindinho em Prece', rarity: 'Regular', desc: '', comment: '' },
    golden_hair: { name: 'Mecha de Cabelo Áureo', rarity: 'Regular', desc: '', comment: '' },
    nail: { name: 'Lâmina de Unha Sacra', rarity: 'Regular', desc: '', comment: '' },
    tongue: { name: 'Língua Silenciada', rarity: 'Curioso', desc: '', comment: '' },
    teeth: { name: 'Dentes de Porcelana', rarity: 'Curioso', desc: '', comment: '' },
    skin: { name: 'Pele Sacra Preservada', rarity: 'Curioso', desc: '', comment: '' },
    spinal_cord: { name: 'Medula Espinhal Proibida', rarity: 'Raro', desc: '', comment: '' },
    trapped_soul: { name: 'Alma Cativa', rarity: 'Lendário', desc: '', comment: '' }
  };

  const EQUIPMENT_PT_BR = {
    shelf: { name: 'Prateleiras Extras', desc: 'Libera 3 curiosidades / Estoque +8' },
    case: { name: 'Vitrine com Tranca', desc: 'Libera 3 itens raros / Estoque +6' },
    cellar: { name: 'Cofre Subterrâneo', desc: 'Libera 3 lendários / Estoque +12' },
    magnifier: { name: 'Lupa de Latão', desc: 'Avaliação cai de 15 → 12 G (-20%)' },
    book: { name: 'Códice Celestial', desc: 'Avalia Fragmentos, Cristais de Memória e Auréolas' },
    meter: { name: 'Medidor de Luz', desc: 'Valor exato Grau A e +4% extra no Grau A' },
    seal: { name: 'Mesa de Selagem', desc: 'Avalia Olhos, Núcleos e Relicários; reduz penalidade sem avaliar' },
    sign: { name: 'Placa de Latão', desc: 'Clientes por dia +1' },
    ad: { name: 'Cartazes de Rua', desc: 'Clientes +1 e mais compradores de alto padrão' },
    counter: { name: 'Balcão de Luxo', desc: 'Mais vendas de luxo e +6% de gorjeta em curiosos+' }
  };

  const ROUTES_PT_BR = {
    market: { name: 'Mercado Negro Terrestre', desc: 'Rota confiável para mercadorias do dia a dia.' },
    peddler: { name: 'Mascate Asa-Caída', desc: 'Barato, mas com muitos itens de grau baixo.' },
    auction: { name: 'Leilão Clandestino', desc: 'Caro, com alta chance de peças finas.' },
    heaven: { name: 'Contrabando Celestial', desc: 'Relíquias raras e lendárias em lote limitado.' }
  };

  const CUSTOMERS_PT_BR = {
    customer_collector: { name: 'Colecionador de Cinzas', line: 'Mostre-me algo verdadeiramente raro.' },
    customer_researcher: { name: 'Estudioso de Caderno', line: 'Gostaria de examinar o estado de conservação.' },
    customer_healer: { name: 'Boticário da Cidade', line: 'Ouvi dizer que você trabalha com ótimos ingredientes.' },
    customer_noble: { name: 'Nobre de Manto', line: 'Procuro uma peça de autêntica distinção.' },
    customer_artisan: { name: 'Artesão Viajante', line: 'Tem algo fino para trabalho de acabamento?' },
    customer_seer: { name: 'Vidente da Feira Noturna', line: 'O destino guiou meus passos até a sua porta.' },
    npc_passerby: { name: 'Cliente de Passagem', line: 'Alguma boa oferta nas prateleiras hoje?' },
    npc_smuggler: { name: 'Contrabandista', line: 'Hoje vim como comprador. Mostre o que tem.' },
    npc_discount_peddler: { name: 'Mascate', line: 'Olá, senhorita; hoje passei para comprar.' },
    npc_regular: { name: 'Cliente Habitual', line: 'Passei para dar mais uma olhada por aqui.' },
    npc_grandmother: { name: 'Senhora Pechinchadeira', line: 'Vai fazer um descontinho para esta velha senhora hoje?' },
    npc_neighbor_merchant: { name: 'Mercador Vizinho', line: 'Dei uma passada depois de olhar a loja ao lado.' },
    npc_noble_messenger: { name: 'Mensageiro Nobre', line: 'Vim adquirir uma peça a mando do meu senhor.' },
    npc_return_customer: { name: 'Comprador de Penas', line: 'Desta vez, prefiro algo bem silencioso.' },
    npc_fake_peddler: { name: 'Mascate Suspeito', line: '' },
    npc_wingless_child: { name: 'Criança sem Asas', line: '' },
    npc_covered_guest: { name: 'Visitante de Véu', line: '' },
    npc_masked_collector: { name: 'Colecionador Mascarado', line: '' },
    npc_auctioneer: { name: 'Leiloeiro', line: '' },
    npc_hooded_guest: { name: 'Cliente Encapuzado', line: '' },
    npc_debt_collector: { name: 'Cobrador', line: '' }
  };

  const CLIENT_NAME_JA_TO_PT_BR = {
    '外套の貴族': 'Nobre de Manto',
    '帳面を抱えた研究者': 'Estudioso de Caderno',
    '夜市の占い師': 'Vidente da Feira Noturna',
    '旅の職人': 'Artesão Viajante',
    '貴族の使い': 'Mensageiro Nobre'
  };

  const REPUTATION_PT_BR = {
    1: { title: 'Lojinha Desconhecida', perkText: 'Movimento padrão' },
    2: { title: 'Comentada no Bairro', perkText: 'Clientes +1' },
    3: { title: 'Casa de Curiosidades', perkText: 'Clientes +1 · Compra +3%' },
    4: { title: 'Boutique de Prestígio', perkText: 'Clientes +2 · Compra +4% · Gorjeta +4%' },
    5: { title: 'Mercadora Lendária', perkText: 'Clientes +2 · Compra +6% · Gorjeta +8%' }
  };

  const BOOMS_PT_BR = {
    ornaments: {
      name: 'Febre de Adornos',
      line: 'Adornos celestiais viraram febre entre a nobreza neste momento.'
    },
    specimens: {
      name: 'Febre de Espécimes',
      line: 'Estudiosos estão disputando espécimes anatômicos de anjos.'
    },
    mysticism: {
      name: 'Febre do Misticismo',
      line: 'Pesquisadores do oculto buscam curiosidades místicas dos Céus.'
    },
    forbidden: {
      name: 'Febre de Relíquias',
      line: 'Aristocratas compram em segredo relíquias proibidas do Alto.'
    },
    prayer: {
      name: 'Febre de Devoção',
      line: 'Devotos procuram com fervor curiosidades ligadas a preces.'
    }
  };

  const SPEECH_PT_BR = {
    prepare: [
      'Hmph. Hoje também negociarei com a mais impecável elegância.',
      'Com o meu olho de avaliadora sem igual, o lucro está garantido!'
    ],
    opening: ['Muito bem! Vamos faturar alto no expediente de hoje!'],
    customer: [
      'Seja bem-vindo. Diga-me, qual peça chamou a sua atenção?',
      'Ora, que olhar refinado o senhor possui.'
    ],
    appraisalA: ['Hmph! Meu olho de avaliadora jamais falha!'],
    appraisalOther: ['O verdadeiro valor já salta aos meus olhos.'],
    sold: ['Muitíssimo obrigada pela sua distinta compra!'],
    expensive: ['Oh-ho-ho! Eis o gênio comercial desta humilde proprietária!'],
    reject: ['Que aborrecimento lidar com quem não reconhece o verdadeiro valor!'],
    empty: ['Ora essa... ficamos sem mercadoria. Que situação constrangedora.'],
    zero: ['...Claramente os visitantes de hoje não tinham o menor bom gosto!'],
    loss: ['E-Espere um instante... estas contas não podem estar certas...'],
    closed: ['E assim encerramos o expediente. Vamos conferir o livro-razão.'],
    bought: ['Uma aquisição esplêndida, modéstia à parte!'],
    repaid: ['Mais uma parcela da dívida paga... tudo conforme o meu plano.'],
    victory: ['Quitada enfim! Que ninguém jamais volte a duvidar do meu talento!']
  };

  const AFTER_OPENING_PT_BR = [
    'Muito bem! Abre-se a cortina para a minha ilustre carreira como mercadora!',
    '...Aham. Primeiro, suponho que eu deva comprar alguma mercadoria.'
  ];

  const DEBT_CELEBRATION_PT_BR = [
    '...Finalmente paguei a dívida até a última moeda!',
    'Oh-ho-ho! Agora esta loja é verdadeiramente minha por direito!',
    '...No entanto, seria um tremendo desperdício parar por aqui.',
    'É a loja que tanto lutei para proteger. Vou torná-la ainda mais grandiosa!',
    'Acumular fortuna, avaliar raridades, enxergar o valor melhor do que ninguém...',
    'Só existe um título à minha altura a partir de hoje!',
    'A Mercadora Lendária de Curiosidades!'
  ];

  const ENDINGS_PT_BR = {
    ending_01: 'Loja Tomada',
    ending_02: 'Por um Fio',
    ending_03: 'Fama no Mercado Negro',
    ending_04: 'Mercadora Lendária'
  };

  const MOODS_PT_BR = {
    proud: 'Orgulhosa',
    happy: 'Sorridente',
    surprised: 'Surpresa',
    worried: 'Sem jeito',
    angry: 'Indignada',
    normal: 'Serena'
  };

  const SPEAKER_JA_TO_PT_BR = {
    'リゼット': 'Lisette',
    '地の文': 'Narração',
    '演出': 'Cena',
    '天上の声': 'Voz dos Céus',
    '老人': 'Senhor Idoso',
    '借金取り': 'Cobrador',
    '客': 'Cliente',
    '客A': 'Cliente A',
    '客B': 'Cliente B',
    '通りすがりの客': 'Cliente de Passagem',
    '行商人': 'Mascate',
    '常連客': 'Cliente Habitual',
    '老婆': 'Senhora',
    '子ども': 'Criança',
    '翼のない子ども': 'Criança sem Asas',
    '近隣商人': 'Mercador Vizinho',
    '使い': 'Mensageiro',
    '貴族の使い': 'Mensageiro Nobre',
    '顔を隠した客': 'Visitante de Véu',
    '仮面の収集家': 'Colecionador Mascarado',
    '密輸商人': 'Contrabandista',
    '競売人': 'Leiloeiro',
    'フードの客': 'Cliente Encapuzado'
  };

  root.I18N_PT_BR = {
    SHELL_PT_BR,
    PRODUCTS_PT_BR,
    EQUIPMENT_PT_BR,
    ROUTES_PT_BR,
    CUSTOMERS_PT_BR,
    CLIENT_NAME_JA_TO_PT_BR,
    REPUTATION_PT_BR,
    BOOMS_PT_BR,
    SPEECH_PT_BR,
    AFTER_OPENING_PT_BR,
    DEBT_CELEBRATION_PT_BR,
    ENDINGS_PT_BR,
    MOODS_PT_BR,
    SPEAKER_JA_TO_PT_BR
  };
})(typeof window !== 'undefined' ? window : globalThis);
