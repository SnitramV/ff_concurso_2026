window.studyModules = window.studyModules || [];

// ============================================================
// MODULO 1 - Politica Nacional do Meio Ambiente (PNMA)
// ============================================================
window.studyModules.push(
  {
    id: 'pnma',
    title: 'Política Nacional do Meio Ambiente - PNMA',
    icon: '🏛️',
    category: 'especificos',
    color: '#059669',
    summary: [
      { emoji: '📜', text: 'A Lei nº 6.938/1981 é o MARCO LEGAL da proteção ambiental no Brasil. Foi a primeira lei a tratar o meio ambiente de forma global e integrada.', highlight: true },
      { emoji: '🎯', text: 'Objetivos da PNMA: preservação, melhoria e recuperação da qualidade ambiental, visando assegurar condições ao desenvolvimento socioeconômico, à segurança nacional e à proteção da dignidade da vida humana.', highlight: false },
      { emoji: '⚖️', text: 'Princípios fundamentais: POLUIDOR-PAGADOR (quem polui paga pelo dano), PREVENÇÃO (evitar o dano antes que ocorra), PARTICIPAÇÃO (sociedade no processo decisório).', highlight: true },
      { emoji: '🏢', text: 'SISNAMA (Sistema Nacional do Meio Ambiente) - estrutura hierárquica de 7 níveis: Conselho de Governo (superior) → CONAMA (consultivo e deliberativo) → MMA (central) → IBAMA (executor federal) → ICMBio (executor de UCs) → Órgãos Estaduais (seccionais) → Órgãos Municipais (locais).', highlight: true },
      { emoji: '🗣️', text: 'CONAMA: órgão CONSULTIVO e DELIBERATIVO. Edita resoluções (caráter normativo) e pareceres. Tem composição paritária entre governo e sociedade civil.', highlight: false },
      { emoji: '🛠️', text: 'Instrumentos da PNMA (Art. 9º): padrões de qualidade ambiental, zoneamento ambiental, avaliação de impactos ambientais (AIA), licenciamento ambiental, criação de espaços protegidos, SINIMA, Cadastro Técnico Federal de Defesa Ambiental, penalidades disciplinares ou compensatórias.', highlight: true },
      { emoji: '⚠️', text: 'Responsabilidade OBJETIVA do poluidor (Art. 14, §1º): NÃO precisa provar CULPA! Basta comprovar o dano e o nexo causal. O poluidor responde independentemente de ter agido com dolo ou culpa.', highlight: true },
      { emoji: '💨', text: 'Poluição (Art. 3º, III): degradação da qualidade ambiental resultante de atividades que direta ou indiretamente prejudiquem saúde, segurança, bem-estar, fauna, flora, estética, condições sanitárias ou lançamento de matéria/energia em desacordo com os padrões.', highlight: false },
      { emoji: '🌍', text: 'Degradação ambiental (Art. 3º, II): alteração adversa das características do meio ambiente.', highlight: false },
      { emoji: '🌿', text: 'Recursos ambientais (Art. 3º, V): a atmosfera, as águas interiores, superficiais e subterrâneas, os estuários, o mar territorial, o solo, o subsolo, os elementos da biosfera, a fauna e a flora.', highlight: false },
      { emoji: '📌', text: 'IBAMA: órgão EXECUTOR da política ambiental federal. Exerce poder de polícia ambiental, fiscalização e controle.', highlight: false },
      { emoji: '📌', text: 'ICMBio: órgão executor específico para gestão de UNIDADES DE CONSERVAÇÃO federais.', highlight: false }
    ],
    flashcards: [
      { front: 'Qual lei instituiu a Política Nacional do Meio Ambiente?', back: 'Lei nº 6.938/1981. É considerada o marco legal da proteção ambiental no Brasil.' },
      { front: 'O que significa a responsabilidade OBJETIVA do poluidor (Art. 14, §1º)?', back: 'O poluidor é obrigado a indenizar/reparar o dano ambiental INDEPENDENTEMENTE de culpa. Basta provar o dano e o nexo causal (ligação entre a ação e o dano).' },
      { front: 'Quais são os 3 princípios fundamentais da PNMA?', back: 'Poluidor-Pagador (quem polui paga pelo dano), Prevenção (evitar o dano antes que ocorra) e Participação (envolvimento da sociedade no processo decisório).' },
      { front: 'Qual a diferença entre IBAMA e ICMBio dentro do SISNAMA?', back: 'IBAMA é o órgão executor GERAL da política ambiental federal (fiscalização, poder de polícia). ICMBio é o órgão executor ESPECÍFICO para a gestão das Unidades de Conservação federais.' }
    ],
    quiz: [
      {
        question: 'A responsabilidade do poluidor por danos ambientais, nos termos da Lei 6.938/81, é:',
        options: [
          'Subjetiva, exigindo prova de culpa',
          'Objetiva, independendo de culpa',
          'Solidária, mas apenas entre pessoas jurídicas',
          'Subjetiva, exigindo prova de dolo'
        ],
        correct: 1,
        explanation: 'Art. 14, §1º da Lei 6.938/81: a responsabilidade é OBJETIVA. Não é necessário provar culpa ou dolo, basta demonstrar o dano e o nexo causal.'
      },
      {
        question: 'No SISNAMA, o órgão CONSULTIVO e DELIBERATIVO, de composição paritária entre governo e sociedade civil, que edita resoluções de caráter normativo, é:',
        options: ['IBAMA', 'CONAMA', 'ICMBio', 'Conselho de Governo'],
        correct: 1,
        explanation: 'O CONAMA (Conselho Nacional do Meio Ambiente) é o órgão consultivo e deliberativo do SISNAMA, com composição paritária, responsável por editar resoluções normativas.'
      },
      {
        question: 'São instrumentos da Política Nacional do Meio Ambiente (Art. 9º da Lei 6.938/81), EXCETO:',
        options: ['Zoneamento ambiental', 'Licenciamento ambiental', 'Avaliação de impactos ambientais', 'Concessão de crédito rural subsidiado'],
        correct: 3,
        explanation: 'Concessão de crédito rural subsidiado não é instrumento da PNMA. Os instrumentos legais incluem padrões de qualidade, zoneamento, AIA, licenciamento, criação de espaços protegidos, SINIMA, Cadastro Técnico Federal e penalidades.'
      },
      {
        question: 'Poluição, conforme o Art. 3º, III da Lei 6.938/81, é definida como:',
        options: [
          'Qualquer alteração química da água',
          'Degradação da qualidade ambiental resultante de atividades que prejudiquem saúde, segurança, bem-estar, fauna, flora ou condições sanitárias',
          'Apenas emissões atmosféricas industriais',
          'Somente o lançamento de esgoto sem tratamento'
        ],
        correct: 1,
        explanation: 'O conceito legal de poluição é amplo: abrange qualquer degradação resultante de atividades que direta ou indiretamente prejudiquem saúde, segurança, bem-estar, fauna, flora, estética ou condições sanitárias.'
      }
    ],
    mnemonics: [
      { title: 'SISNAMA - Hierarquia: "COnselho COmanda, MInistro IBama ICMbio EStadual MUnicípio"', text: 'Lembre: CO-CO-MI-IB-IC-ES-MU → Conselho de Governo → CONAMA → MMA (Ministério) → IBAMA → ICMBio → Estaduais → Municipais. Visualize uma escada descendo do governo federal até o município!' },
      { title: 'Instrumentos da PNMA: "PAZ A LICença CriaSINa CaPe"', text: 'PA = Padrões de qualidade | Z = Zoneamento ambiental | A = Avaliação de impactos | LIC = LICenciamento | Cria = Criação de espaços protegidos | SINa = SINIMA | Ca = Cadastro Técnico Federal | Pe = Penalidades.' },
      { title: 'Responsabilidade OBJETIVA: "Sem CULPA, com DANO = PAGA"', text: 'Na responsabilidade objetiva do poluidor: não importa se teve culpa ou não. Poluiu? Causou dano? PAGA! Só precisa provar: 1) o DANO e 2) o NEXO CAUSAL (ligação entre a ação e o resultado). Lembre: "OBjetiva = OBrigou, pagou!"' }
    ]
  }
);

// ============================================================
// MODULO 2 - SNUC (Sistema Nacional de Unidades de Conservacao)
// ============================================================
window.studyModules.push(
  {
    id: 'snuc',
    title: 'SNUC - Sistema Nacional de Unidades de Conservação',
    icon: '🌲',
    category: 'especificos',
    color: '#16a34a',
    summary: [
      { emoji: '📜', text: 'Lei nº 9.985/2000: institui o SNUC. Regulamenta o art. 225, §1º, I, II, III e VII da CF/88. Estabelece critérios para criação, implantação e gestão das Unidades de Conservação (UCs).', highlight: true },
      { emoji: '📌', text: 'Unidade de Conservação (UC): espaço territorial com seus recursos ambientais, legalmente instituído pelo Poder Público, com objetivo de conservação e limites definidos, sob regime especial de administração.', highlight: false },
      { emoji: '🔒', text: 'PROTEÇÃO INTEGRAL (PI) - 5 categorias: uso INDIRETO dos recursos naturais (não consome, não coleta, não destrói). Objetivo: PRESERVAR a natureza.', highlight: true },
      { emoji: '🔬', text: 'Estação Ecológica (ESEC): preservação + pesquisa científica. MUITO restritiva. Posse/domínio PÚBLICO. Visitação proibida (exceto educacional). Alteração de até 3% da área para pesquisa.', highlight: false },
      { emoji: '🦠', text: 'Reserva Biológica (REBIO): preservação INTEGRAL da biota. MAIS restritiva de todas. Posse/domínio PÚBLICO. Proibida visitação (exceto educacional). Proibida interferência humana direta.', highlight: false },
      { emoji: '🏞️', text: 'Parque Nacional (PARNA): preservação de ecossistemas. Posse/domínio PÚBLICO. PERMITE VISITAÇÃO PÚBLICA (turística/educativa). Pesquisa científica permitida.', highlight: true },
      { emoji: '🗿', text: 'Monumento Natural (MONAT): preservar sítios naturais raros/grande beleza. PODE ter áreas PARTICULARES (desde que compatível). Visitação permitida.', highlight: false },
      { emoji: '🦅', text: 'Refúgio de Vida Silvestre (REVIS): proteger ambientes naturais para reprodução/existência de espécies da fauna/flora. PODE ter áreas PARTICULARES. Visitação permitida.', highlight: false },
      { emoji: '♻️', text: 'USO SUSTENTÁVEL (US) - 7 categorias: compatibiliza conservação com USO SUSTENTÁVEL dos recursos. Permite uso DIRETO (coleta, extração).', highlight: true },
      { emoji: '🏕️', text: 'APA (Área de Proteção Ambiental): MENOS restritiva. PODE ter terras PÚBLICAS e PRIVADAS. Pode ter ocupação humana. Não exige zona de amortecimento.', highlight: false },
      { emoji: '🔍', text: 'ARIE (Área de Relevante Interesse Ecológico): pequena extensão, pouca ou nenhuma ocupação humana, características extraordinárias. Pode ter terras públicas ou privadas.', highlight: false },
      { emoji: '🌲', text: 'Floresta Nacional (FLONA): uso múltiplo sustentável dos recursos florestais + pesquisa científica. Posse/domínio PÚBLICO. Admite populações tradicionais que já habitavam.', highlight: false },
      { emoji: '🪓', text: 'RESEX (Reserva Extrativista): populações EXTRATIVISTAS TRADICIONAIS. Domínio PÚBLICO com CONCESSÃO DE USO. Proibida extração mineral e caça. Conselho DELIBERATIVO.', highlight: true },
      { emoji: '🌾', text: 'RDS (Reserva de Desenvolvimento Sustentável): populações tradicionais + sistemas sustentáveis de exploração + pesquisa científica. Domínio PÚBLICO. Conselho DELIBERATIVO.', highlight: false },
      { emoji: '🏡', text: 'RPPN (Reserva Particular do Patrimônio Natural): área PRIVADA, gravada com perpetuidade, criada por ATO VOLUNTÁRIO do proprietário. Só permite pesquisa, turismo e educação ambiental.', highlight: true },
      { emoji: '🐒', text: 'Reserva de Fauna: área com populações animais adequadas para estudos científicos sobre manejo econômico sustentável de recursos faunísticos. Posse/domínio público. Proibida caça amadorística/profissional.', highlight: false },
      { emoji: '🛡️', text: 'Zona de Amortecimento: entorno da UC onde as atividades estão sujeitas a normas específicas para minimizar impactos negativos. OBRIGATÓRIA para todas as UCs, EXCETO APA e RPPN.', highlight: true },
      { emoji: '🔗', text: 'Corredores Ecológicos: faixas de ecossistemas que ligam UCs, possibilitando fluxo genético e movimento da biota. Facilitam dispersão de espécies e recolonização.', highlight: false },
      { emoji: '📖', text: 'Plano de Manejo: documento técnico que estabelece o zoneamento e normas de uso da UC. OBRIGATÓRIO, deve ser elaborado em até 5 ANOS da criação da UC. Abrange a UC + zona de amortecimento + corredores ecológicos.', highlight: true },
      { emoji: '👥', text: 'Conselho Gestor: CONSULTIVO para UCs de Proteção Integral | DELIBERATIVO para RESEX e RDS. Garante participação social na gestão.', highlight: true },
      { emoji: '⚠️', text: 'Criação de UC: por ATO DO PODER PÚBLICO (decreto ou lei). Mas DESAFETAÇÃO ou REDUÇÃO só por LEI específica. Não pode por decreto! (princípio da proibição do retrocesso)', highlight: true }
    ],
    flashcards: [
      { front: 'Qual a diferença entre criar e desafetar uma UC?', back: 'CRIAR: pode ser por ATO do Poder Público (decreto ou lei). DESAFETAR ou REDUZIR: somente por LEI específica. Não se pode diminuir ou extinguir UC por decreto (proibição do retrocesso).' },
      { front: 'Quais UCs NÃO precisam de zona de amortecimento?', back: 'APA (Área de Proteção Ambiental) e RPPN (Reserva Particular do Patrimônio Natural). Todas as demais UCs devem ter zona de amortecimento.' },
      { front: 'Quais categorias de UC de Proteção Integral permitem visitação pública?', back: 'Parque Nacional, Monumento Natural e Refúgio de Vida Silvestre permitem visitação. Estação Ecológica e Reserva Biológica PROÍBEM visitação (exceto com objetivo educacional).' },
      { front: 'Qual é o prazo para elaboração do Plano de Manejo de uma UC?', back: 'Até 5 ANOS a partir da data de criação da UC. O plano abrange a UC, sua zona de amortecimento e os corredores ecológicos.' }
    ],
    quiz: [
      {
        question: 'A RPPN (Reserva Particular do Patrimônio Natural) é caracterizada por ser:',
        options: [
          'De domínio público, com concessão de uso',
          'Privada, temporária e obrigatória',
          'Privada, perpétua e voluntária',
          'Pública, perpétua e compulsória'
        ],
        correct: 2,
        explanation: 'A RPPN é área PRIVADA, gravada com PERPETUIDADE (para sempre), criada por ato VOLUNTÁRIO do proprietário. É a única UC que permanece como propriedade privada de forma permanente.'
      },
      {
        question: 'Qual categoria de Unidade de Conservação de USO SUSTENTÁVEL admite apenas populações extrativistas tradicionais e proíbe exploração de recursos minerais e caça?',
        options: ['APA', 'FLONA', 'RESEX', 'RPPN'],
        correct: 2,
        explanation: 'A RESEX (Reserva Extrativista) é destinada a populações extrativistas tradicionais, com domínio público sob concessão de uso, e proíbe expressamente exploração mineral e caça.'
      },
      {
        question: 'A desafetação (redução ou extinção) de uma Unidade de Conservação só pode ser feita:',
        options: ['Por decreto do Poder Executivo', 'Por portaria do órgão gestor', 'Por lei específica', 'Por decisão do Conselho Gestor'],
        correct: 2,
        explanation: 'Embora a CRIAÇÃO de uma UC possa ocorrer por decreto ou lei, a DESAFETAÇÃO ou REDUÇÃO exige LEI ESPECÍFICA — princípio da proibição do retrocesso ambiental.'
      },
      {
        question: 'Assinale a UC de Proteção Integral em que é permitida a presença de propriedades PARTICULARES, desde que compatíveis com os objetivos da unidade:',
        options: ['Estação Ecológica', 'Reserva Biológica', 'Monumento Natural', 'Parque Nacional'],
        correct: 2,
        explanation: 'O Monumento Natural (assim como o Refúgio de Vida Silvestre) pode ter áreas particulares, desde que compatíveis com os objetivos de conservação. As demais categorias de PI exigem domínio público.'
      }
    ],
    mnemonics: [
      { title: 'Proteção Integral - "Es Re Pa Mo Re" (É só REPARAR o MOREL!)', text: 'Es = Estação Ecológica | Re = Reserva Biológica | Pa = Parque Nacional | Mo = Monumento Natural | Re = Refúgio de Vida Silvestre. Imagine um MOREL (cogumelo) gigante que você precisa REPARAR dentro de uma estação ecológica!' },
      { title: 'Uso Sustentável - "Ana ARIE Flor REcolheu RoDas de RPG na Fauna"', text: 'A = APA | ARIE = ARIE | Flor = Floresta Nacional | RE = RESEX | Ro/RD = RDS | RPG/RPPN = RPPN | Fauna = Reserva de Fauna. São 7 categorias de US. Lembre-se: APA é a MENOS restritiva, RPPN é a única PRIVADA.' },
      { title: 'RPPN - "PriPeVo" (PRIvada, PErpétua, VOluntária)', text: 'PRI = PRIvada (propriedade particular) | PE = PErpétua (gravação para sempre, não tem volta) | VO = VOluntária (o proprietário escolhe criar). Atividades permitidas: PTE = Pesquisa, Turismo, Educação ambiental.' }
    ]
  }
);

// ============================================================
// MODULO 3 - Codigo Florestal
// ============================================================
window.studyModules.push(
  {
    id: 'codigo_florestal',
    title: 'Código Florestal Brasileiro',
    icon: '🌲',
    category: 'especificos',
    color: '#15803d',
    summary: [
      { emoji: '📜', text: 'Lei nº 12.651/2012 - Novo Código Florestal. Substitui o antigo Código de 1965 (Lei 4.771). Estabelece normas sobre proteção da vegetação nativa, APPs, Reserva Legal, exploração florestal e suppressão de vegetação.', highlight: true },
      { emoji: '🚧', text: 'APP - Área de Preservação Permanente: área protegida, coberta ou não por vegetação nativa, com função ambiental de preservar recursos hídricos, paisagem, estabilidade geológica e biodiversidade, e proteger o solo.', highlight: true },
      { emoji: '🌊', text: 'APPs em CURSOS D\'AGUA (faixas marginais medidas da borda da calha do leito regular): • Largura até 10m → APP de 30m • Largura de 10-50m → APP de 50m • Largura de 50-200m → APP de 100m • Largura de 200-600m → APP de 200m • Largura >600m → APP de 500m', highlight: true },
      { emoji: '💧', text: 'APP em NASCENTES e olhos d\'agua perenes: raio mínimo de 50 metros ao redor.', highlight: true },
      { emoji: '🌊', text: 'APP em LAGOS e LAGOAS NATURAIS: • Zona Rural (>20 ha): faixa de 50m • Zona Rural (≤20 ha): faixa de 30m • Zona Urbana: faixa de 30m', highlight: false },
      { emoji: '⛰️', text: 'Outras APPs: topos de morros/montanhas, encostas com declive >45°, restingas (fixadoras de dunas/estabilizadoras de mangues), manguezais (toda extensão), veredas (faixa marginal de 50m), bordas de tabuleiros/chapadas.', highlight: false },
      { emoji: '🌿', text: 'RESERVA LEGAL (RL): área no interior de propriedade rural com função de uso econômico sustentável e conservação da biodiversidade. Percentuais mínimos variam por bioma/região.', highlight: true },
      { emoji: '🗺️', text: 'Percentuais de Reserva Legal: • Amazônia Legal (floresta): 80% • Amazônia Legal (cerrado): 35% • Amazônia Legal (campos gerais): 20% • Demais regiões do país: 20%', highlight: true },
      { emoji: '💻', text: 'CAR (Cadastro Ambiental Rural): registro público ELETRÔNICO OBRIGATÓRIO para TODOS os imóveis rurais. Integra informações ambientais da propriedade (APPs, RL, reman. de vegetação nativa, uso consolidado). Declaratório, não substitui título de posse.', highlight: true },
      { emoji: '📋', text: 'PRA (Programa de Regularização Ambiental): conjunto de ações para adequar propriedade às exigências do Código Florestal. Adesão suspende multas por desmatamento anterior a 22/07/2008.', highlight: false },
      { emoji: '✅', text: 'Intervenção em APP/RL: REGRA é a proteção. EXCEÇÕES: utilidade pública (obras essenciais, segurança nacional), interesse social (infraestrutura pública, saneamento), atividades eventuais de baixo impacto ambiental.', highlight: false },
      { emoji: '📆', text: 'Áreas Consolidadas em APP (Art. 61-A): atividades agropecuárias, ecoturismo e turismo rural consolidadas até 22 de JULHO de 2008 podem continuar, desde que não haja ampliação. Faixas de recomposição variam conforme tamanho do imóvel.', highlight: true }
    ],
    flashcards: [
      { front: 'Qual a data-marco para áreas consolidadas em APP?', back: '22 de julho de 2008. Atividades consolidadas até essa data têm regras de transição no Art. 61-A, desde que não sejam ampliadas.' },
      { front: 'Qual o percentual de Reserva Legal exigido para imóveis rurais em área de floresta na Amazônia Legal?', back: '80% da área do imóvel. Na Amazônia Legal: floresta 80%, cerrado 35%, campos gerais 20%. Nas demais regiões do país: 20%.' },
      { front: 'O CAR (Cadastro Ambiental Rural) substitui o título de propriedade do imóvel?', back: 'NÃO. O CAR é um registro público eletrônico obrigatório e DECLARATÓRIO, que integra informações ambientais do imóvel (APP, RL, uso consolidado), mas não tem efeito de regularização fundiária nem substitui a matrícula do imóvel.' },
      { front: 'Qual a APP mínima em torno de lagos e lagoas naturais em zona rural, para imóveis com área superior a 20 hectares?', back: 'Faixa marginal de 50 metros. Para imóveis rurais com área até 20 ha e em zona urbana, a faixa é de 30 metros.' }
    ],
    quiz: [
      {
        question: 'A APP ao redor de nascentes e olhos d\'agua perenes é de:',
        options: [
          'Raio de 30 metros',
          'Raio de 50 metros',
          'Raio de 100 metros',
          'Faixa de 15 metros'
        ],
        correct: 1,
        explanation: 'O Art. 4º, IV do Código Florestal define APP de raio mínimo de 50 metros ao redor de nascentes e olhos d\'agua perenes.'
      },
      {
        question: 'A Área de Preservação Permanente (APP) ao longo de um curso d\'água com largura entre 10 e 50 metros deve ter faixa marginal mínima de:',
        options: ['30 metros', '50 metros', '100 metros', '200 metros'],
        correct: 1,
        explanation: 'Pela escala progressiva do Código Florestal: até 10m→APP 30m; 10-50m→APP 50m; 50-200m→APP 100m; 200-600m→APP 200m; acima de 600m→APP 500m.'
      },
      {
        question: 'O CAR (Cadastro Ambiental Rural) é:',
        options: ['Facultativo e em papel', 'Obrigatório e eletrônico, com caráter declaratório', 'Um título de propriedade rural', 'Exigido apenas para propriedades acima de 100 hectares'],
        correct: 1,
        explanation: 'O CAR é um registro público ELETRÔNICO e OBRIGATÓRIO para todos os imóveis rurais, de natureza declaratória, mas não substitui o título de posse ou propriedade.'
      },
      {
        question: 'Sobre a Reserva Legal (RL), é correto afirmar:',
        options: [
          'É uma área localizada fora dos limites da propriedade rural.',
          'Tem função de uso econômico sustentável e conservação da biodiversidade dentro do imóvel rural.',
          'Aplica-se apenas a propriedades urbanas.',
          'Seu percentual é sempre de 20%, independente do bioma.'
        ],
        correct: 1,
        explanation: 'A Reserva Legal é área NO INTERIOR da propriedade rural, com função de uso sustentável e conservação da biodiversidade. Seu percentual varia conforme o bioma/região (20% a 80%).'
      }
    ],
    mnemonics: [
      { title: 'APPs em rios - "Trinta, Cinquenta, Cem, Duzentos, Quinhentos" (30-50-100-200-500)', text: 'Associe com a largura do rio: até 10m → APP 30m | 10-50m → APP 50m | 50-200m → APP 100m | 200-600m → APP 200m | >600m → APP 500m. Macete: "Rio FINO, APP FINA. Rio GORDO, APP GORDA." Quanto maior o rio, maior a proteção!' },
      { title: 'Reserva Legal - "80-35-20-20" (Amazônia é a RAINHA)', text: 'Amazônia Legal: Floresta = 80% (a floresta amazônica é a maior, 80% de proteção!) | Cerrado = 35% (cerrado fica no meio, valor intermediário) | Campos = 20%. Restante do Brasil = 20%. Lembre: "Amazônia FLORESTA = OITENTÃO!"' },
      { title: 'Data-marco: "22/07/2008 - Dia do CONSOLIDÃO"', text: 'Tudo que foi desmatado/ocupado ATÉ 22 de julho de 2008 é área CONSOLIDADA (pode manter, com regras de recomposição). Depois dessa data? Não é consolidada e deve recuperar TUDO. Lembre: "2008 = o ano que CONSOLIDOU!"' }
    ]
  }
);

// ============================================================
// MODULO 4 - Licenciamento Ambiental
// ============================================================
window.studyModules.push(
  {
    id: 'licenciamento',
    title: 'Licenciamento Ambiental',
    icon: '📋',
    category: 'especificos',
    color: '#0d9488',
    summary: [
      { emoji: '📜', text: 'Lei nº 15.190/2025 - Lei Geral do Licenciamento Ambiental. Estabelece normas gerais para o licenciamento ambiental de atividades ou empreendimentos efetiva ou potencialmente poluidores ou degradadores do meio ambiente.', highlight: true },
      { emoji: '🔍', text: 'Conceito: licenciamento ambiental é o PROCEDIMENTO ADMINISTRATIVO pelo qual o órgão ambiental competente licencia a localização, instalação, ampliação e operação de atividades utilizadoras de recursos ambientais, efetiva ou potencialmente poluidoras ou degradadoras.', highlight: false },
      { emoji: '🟢', text: 'LP - LICENÇA PRÉVIA: concedida na fase de PLANEJAMENTO. Atesta a VIABILIDADE AMBIENTAL do empreendimento. Estabelece requisitos e condicionantes. Validade: até 5 ANOS. Não autoriza obras!', highlight: true },
      { emoji: '🟡', text: 'LI - LICENÇA DE INSTALAÇÃO: autoriza a INSTALAÇÃO do empreendimento conforme as especificações da LP. Inclui medidas de controle ambiental e condicionantes. Validade: até 6 ANOS.', highlight: true },
      { emoji: '🔴', text: 'LO - LICENÇA DE OPERAÇÃO: autoriza o FUNCIONAMENTO/OPERAÇÃO da atividade após verificação do cumprimento das exigências da LP e LI. Validade: de 4 a 10 ANOS. Renovada periodicamente.', highlight: true },
      { emoji: '📊', text: 'EIA/RIMA - Estudo de Impacto Ambiental e Relatório de Impacto Ambiental: exigidos para atividades de SIGNIFICATIVO impacto ambiental (Art. 225, §1º, IV da CF). O EIA é técnico; o RIMA é o resumo em linguagem acessível ao público.', highlight: true },
      { emoji: '🗣️', text: 'RIMA: deve ser apresentado de forma objetiva, em LINGUAGEM SIMPLES e acessível. Inclui mapas, quadros, gráficos. Deve ser disponibilizado para consulta pública.', highlight: false },
      { emoji: '🎤', text: 'Audiência Pública: mecanismo de participação popular no processo de licenciamento. Pode ser solicitada pelo MP, por entidade civil ou por 50 ou mais cidadãos. Objetivo: informar, coletar opiniões e sanar dúvidas sobre o empreendimento.', highlight: false },
      { emoji: '🏛️', text: 'Competência para licenciar: FEDERAL (IBAMA) - impacto nacional/transfronteiriço, terras indígenas, mar territorial; ESTADUAL (órgão ambiental estadual) - impacto estadual ou regional; MUNICIPAL (órgão ambiental municipal) - impacto local.', highlight: true },
      { emoji: '💰', text: 'Princípio do POLUIDOR-PAGADOR: o empreendedor arca com os custos do licenciamento, estudos ambientais, medidas mitigatórias e compensação ambiental.', highlight: false },
      { emoji: '🌲', text: 'Compensação Ambiental: nos empreendimentos de significativo impacto ambiental (com EIA/RIMA), o empreendedor é obrigado a apoiar a implantação/manutenção de Unidade de Conservação de Proteção Integral.', highlight: true }
    ],
    flashcards: [
      { front: 'Qual a validade máxima da Licença Prévia (LP)?', back: 'Até 5 ANOS. A LP atesta a viabilidade ambiental do projeto, mas NÃO autoriza o início das obras.' },
      { front: 'Qual a diferença entre EIA e RIMA?', back: 'EIA (Estudo de Impacto Ambiental): documento TÉCNICO detalhado. RIMA (Relatório de Impacto Ambiental): RESUMO do EIA em linguagem SIMPLES e acessível ao público, com mapas, gráficos e quadros.' },
      { front: 'Quem pode solicitar Audiência Pública no processo de licenciamento ambiental?', back: 'O Ministério Público, entidade civil, ou um grupo de 50 ou mais cidadãos. A audiência serve para informar, coletar opiniões e sanar dúvidas sobre o empreendimento.' },
      { front: 'Qual a competência para licenciar um empreendimento de impacto ambiental estritamente municipal?', back: 'O órgão ambiental MUNICIPAL. A regra geral de competência segue a abrangência do impacto: federal (IBAMA) para impacto nacional/transfronteiriço, estadual para impacto regional, municipal para impacto local.' }
    ],
    quiz: [
      {
        question: 'O RIMA (Relatório de Impacto Ambiental) deve ser:',
        options: [
          'Sigiloso e restrito aos técnicos',
          'Escrito em linguagem técnica exclusivamente',
          'Acessível ao público, em linguagem simples e objetiva',
          'Disponibilizado apenas ao Ministério Público'
        ],
        correct: 2,
        explanation: 'O RIMA é o resumo do EIA e deve ser apresentado em linguagem SIMPLES e ACESSÍVEL ao público, com mapas, quadros e gráficos para facilitar a compreensão.'
      },
      {
        question: 'A Licença de Instalação (LI) autoriza:',
        options: ['O funcionamento definitivo da atividade', 'A instalação do empreendimento conforme especificações da LP', 'Apenas os estudos ambientais preliminares', 'A dispensa de licenciamento futuro'],
        correct: 1,
        explanation: 'A LI autoriza a INSTALAÇÃO do empreendimento, de acordo com as especificações constantes nos planos aprovados na Licença Prévia (LP), incluindo medidas de controle ambiental.'
      },
      {
        question: 'O EIA/RIMA é exigido obrigatoriamente para:',
        options: ['Qualquer atividade que gere resíduos sólidos', 'Atividades e obras de significativo impacto ambiental', 'Apenas atividades de mineração', 'Somente obras públicas federais'],
        correct: 1,
        explanation: 'Conforme o Art. 225, §1º, IV da CF/88, o EIA/RIMA é exigido para instalação de obra ou atividade potencialmente causadora de SIGNIFICATIVA degradação do meio ambiente.'
      },
      {
        question: 'A compensação ambiental, exigida de empreendimentos com significativo impacto ambiental licenciados com EIA/RIMA, destina-se a:',
        options: ['Pagamento de multas ambientais em atraso', 'Apoiar a implantação e manutenção de Unidade de Conservação de Proteção Integral', 'Custear apenas a fiscalização do próprio empreendimento', 'Substituir a exigência de Licença de Operação'],
        correct: 1,
        explanation: 'A compensação ambiental obriga o empreendedor a apoiar a implantação/manutenção de UC de Proteção Integral, como forma de compensar o impacto significativo causado.'
      }
    ],
    mnemonics: [
      { title: 'Sequência das licenças: "PIO" (Prévia, Instalação, Operação)', text: 'LP → LI → LO = P-I-O. Como um PINTINHO fazendo "PIO"! Primeiro PLANEJA (LP), depois INSTALA (LI), depois OPERA (LO). Nunca pule etapas, o pintinho sempre pia na ordem!' },
      { title: 'Validades: "5-6-DezQuatro" (LP=5, LI=6, LO=4a10)', text: 'LP = até 5 anos (5 letras em "PRÉVIA" sem acento) | LI = até 6 anos (6 letras em "INSTAL") | LO = 4 a 10 anos (a operação é a mais longa, mas precisa RENOVAR). Macete numérico: 5 → 6 → 4a10, os números vão crescendo!' }
    ]
  }
);

// ============================================================
// MODULO 5 - Politica Nacional de Residuos Solidos (PNRS)
// ============================================================
window.studyModules.push(
  {
    id: 'pnrs',
    title: 'Política Nacional de Resíduos Sólidos - PNRS',
    icon: '♻️',
    category: 'especificos',
    color: '#ca8a04',
    summary: [
      { emoji: '📜', text: 'Lei nº 12.305/2010 - Política Nacional de Resíduos Sólidos (PNRS). Marco legal para gestão integrada e gerenciamento de resíduos no Brasil. Integra a Política Nacional do Meio Ambiente e articula-se com a Política Nacional de Saneamento Básico.', highlight: true },
      { emoji: '📉', text: 'HIERARQUIA da gestão de resíduos (ORDEM DE PRIORIDADE): 1º Não geração → 2º Redução → 3º Reutilização → 4º Reciclagem → 5º Tratamento → 6º Disposição final ambientalmente adequada. Esta ordem é OBRIGATÓRIA!', highlight: true },
      { emoji: '❓', text: 'RESÍDUO vs REJEITO: RESÍDUO = material descartado que AINDA pode ser reaproveitado/reciclado, tem valor econômico potencial. REJEITO = resíduos que já esgotaram TODAS as possibilidades de tratamento/recuperação, não há mais como reaproveitar.', highlight: true },
      { emoji: '🔄', text: 'LOGÍSTICA REVERSA: conjunto de ações para viabilizar a coleta e restituição dos resíduos ao setor empresarial para reaproveitamento ou destinação adequada.', highlight: false },
      { emoji: '⚠️', text: 'Logística reversa OBRIGATÓRIA para 6 tipos: 1) Agrotóxicos e embalagens 2) Pilhas e baterias 3) Pneus 4) Óleos lubrificantes e embalagens 5) Lâmpadas fluorescentes 6) Produtos eletroeletrônicos e componentes', highlight: true },
      { emoji: '🤝', text: 'RESPONSABILIDADE COMPARTILHADA pelo ciclo de vida dos produtos: fabricantes, importadores, distribuidores, comerciantes, consumidores e titulares dos serviços de limpeza urbana compartilham a responsabilidade pelos resíduos.', highlight: true },
      { emoji: '📑', text: 'PLANOS DE RESÍDUOS: devem ser elaborados em 4 níveis: Nacional, Estadual, Municipal/Intermunicipal e Setorial. São instrumentos fundamentais para a gestão integrada.', highlight: false },
      { emoji: '🏭', text: 'PGRS (Plano de Gerenciamento de Resíduos Sólidos): documento que identifica tipo/quantidade de resíduos gerados, procedimentos para segregação, coleta, transporte, tratamento e disposição. Obrigatório para geradores específicos (indústrias, saúde, mineração, construção etc.).', highlight: false },
      { emoji: '🚫', text: 'PROIBIÇÕES da PNRS: • Lixões a céu aberto • Catação/criação de animais/moradia em aterros sanitários • Queima de resíduos a céu aberto • Lançamento de resíduos em corpos hídricos • Importação de resíduos perigosos', highlight: true },
      { emoji: '🟢', text: 'ATERRO SANITÁRIO: destinação apenas de REJEITOS! (não de resíduos recicláveis). Somente após esgotadas todas as possibilidades de tratamento e recuperação é que o material vai para o aterro.', highlight: true },
      { emoji: '👷', text: 'Inclusão social: a PNRS reconhece e incentiva cooperativas e associações de CATADORES DE MATERIAIS RECICLÁVEIS. Prioridade na contratação para serviços de coleta seletiva.', highlight: false },
      { emoji: '📝', text: 'Acordo Setorial: ato de natureza contratual entre o Poder Público e o setor empresarial para implementar a responsabilidade compartilhada. Termos de Compromisso: alternativa quando não for possível o acordo setorial.', highlight: false }
    ],
    flashcards: [
      { front: 'Qual a diferença entre RESÍDUO e REJEITO?', back: 'RESÍDUO: material descartado que AINDA pode ser reaproveitado/reciclado (tem valor). REJEITO: resíduos que já esgotaram TODAS as possibilidades de tratamento, sem mais como reaproveitar.' },
      { front: 'O que deve ser destinado ao aterro sanitário?', back: 'Somente REJEITOS! O aterro sanitário é destino final apenas para materiais que já esgotaram todas as possibilidades de tratamento e recuperação. Resíduos recicláveis NÃO devem ir para aterro.' },
      { front: 'Cite 3 dos 6 produtos com Logística Reversa obrigatória pela PNRS.', back: 'Agrotóxicos e embalagens, pilhas e baterias, pneus, óleos lubrificantes e embalagens, lâmpadas fluorescentes, produtos eletroeletrônicos (qualquer 3 desses).' },
      { front: 'O que é um Acordo Setorial na PNRS?', back: 'É um ato de natureza contratual firmado entre o Poder Público e o setor empresarial para implementar a responsabilidade compartilhada pelo ciclo de vida dos produtos. Quando não é possível, usa-se o Termo de Compromisso.' }
    ],
    quiz: [
      {
        question: 'É expressamente PROIBIDO pela PNRS:',
        options: [
          'A instalação de aterros sanitários',
          'A coleta seletiva por cooperativas de catadores',
          'A queima de resíduos a céu aberto e a manutenção de lixões',
          'A reciclagem de materiais metálicos'
        ],
        correct: 2,
        explanation: 'A PNRS proíbe expressamente: lixões a céu aberto, queima de resíduos a céu aberto, catação/moradia em aterros, lançamento em corpos hídricos e importação de resíduos perigosos.'
      },
      {
        question: 'Segundo a hierarquia obrigatória de gestão de resíduos da PNRS, a ordem correta de prioridade é:',
        options: [
          'Reciclagem, redução, reutilização, não geração, tratamento, disposição final',
          'Não geração, redução, reutilização, reciclagem, tratamento, disposição final',
          'Disposição final, tratamento, reciclagem, reutilização, redução, não geração',
          'Reutilização, reciclagem, redução, não geração, tratamento, disposição final'
        ],
        correct: 1,
        explanation: 'A ordem de prioridade obrigatória é: 1º Não geração, 2º Redução, 3º Reutilização, 4º Reciclagem, 5º Tratamento, 6º Disposição final ambientalmente adequada.'
      },
      {
        question: 'A responsabilidade compartilhada pelo ciclo de vida dos produtos, prevista na PNRS, envolve:',
        options: ['Apenas os fabricantes', 'Apenas o poder público municipal', 'Fabricantes, importadores, distribuidores, comerciantes, consumidores e titulares dos serviços de limpeza urbana', 'Somente os consumidores finais'],
        correct: 2,
        explanation: 'A responsabilidade compartilhada é um conjunto de atribuições de TODOS os elos da cadeia: fabricantes, importadores, distribuidores, comerciantes, consumidores e poder público.'
      },
      {
        question: 'Um material que já passou por todas as etapas de tratamento e recuperação possíveis, sem mais utilidade, é classificado pela PNRS como:',
        options: ['Resíduo reciclável', 'Rejeito', 'Resíduo perigoso apenas', 'Insumo secundário'],
        correct: 1,
        explanation: 'REJEITO é o resíduo que já esgotou todas as possibilidades de tratamento e recuperação por processos tecnológicos disponíveis, restando apenas a disposição final ambientalmente adequada (aterro sanitário).'
      }
    ],
    mnemonics: [
      { title: 'Hierarquia PNRS: "Não Re-Re-Re Tratou Dispensa" (6 passos)', text: 'Não = Não geração | Re = Redução | Re = Reutilização | Re = Reciclagem | Tratou = Tratamento | Dispensa = Disposição final. Os 3 "Rês" ficam no meio! Lembre: "Não gerar é o MELHOR, aterro é o ÚLTIMO recurso!"' },
      { title: 'Logística Reversa: "A PILHA do PNEU ÓLEO na LÂMPADA ELETRÔNICA do AGRO"', text: 'A = Agrotóxicos | PILHA = Pilhas e baterias | PNEU = Pneus | ÓLEO = Óleos lubrificantes | LÂMPADA = Lâmpadas fluorescentes | ELETRÔNICA = Eletroeletrônicos. Mnemonic visual: imagine uma PILHA de PNEUS coberta de ÓLEO, iluminada por LÂMPADA, controlada por aparelho ELETRÔNICO, usada no AGRO!' },
      { title: 'Resíduo vs Rejeito: "Resíduo = REUTILIZA, Rejeito = REJEITOU DE VEZ"', text: 'Se tem a letra U (resid-U-o = r-U-tiliza), ainda dá pra usar. Se é REJEITO, foi REJEITADO de vez, não tem mais jeito. Aterro = só pra rejeito. Se reciclou mal, é porque era RESÍDUO e devia ter reciclado!' }
    ]
  }
);

// ============================================================
// MODULO 6 - Saneamento Basico
// ============================================================
window.studyModules.push(
  {
    id: 'saneamento',
    title: 'Saneamento Básico',
    icon: '🚰',
    category: 'especificos',
    color: '#2563eb',
    summary: [
      { emoji: '📜', text: 'Lei nº 11.445/2007 - Lei Nacional de Saneamento Básico, atualizada pela Lei nº 14.026/2020 (Marco Legal do Saneamento). Estabelece as diretrizes nacionais para o saneamento básico no Brasil.', highlight: true },
      { emoji: '💧', text: '4 COMPONENTES do saneamento básico: 1) ABASTECIMENTO DE ÁGUA potável | 2) ESGOTAMENTO SANITÁRIO (coleta/tratamento de esgoto) | 3) LIMPEZA URBANA e MANEJO DE RESÍDUOS sólidos | 4) DRENAGEM e manejo de ÁGUAS PLUVIAIS urbanas.', highlight: true },
      { emoji: '⚖️', text: 'Princípios fundamentais: UNIVERSALIZAÇÃO do acesso (saneamento para todos), INTEGRALIDADE (todas as atividades de saneamento), EFICIÊNCIA e SUSTENTABILIDADE econômica, TRANSPARÊNCIA, CONTROLE SOCIAL e SEGURANÇA/QUALIDADE.', highlight: false },
      { emoji: '🎯', text: 'METAS DO MARCO DO SANEAMENTO (Lei 14.026/2020): 99% da população com acesso a ÁGUA POTÁVEL e 90% com coleta e TRATAMENTO DE ESGOTO até 31 de dezembro de 2033. Metas ambiciosas e obrigatórias!', highlight: true },
      { emoji: '🏢', text: 'TITULARIDADE do serviço: o MUNICÍPIO é o titular dos serviços de saneamento. Em REGIÕES METROPOLITANAS, a titularidade pode ser COMPARTILHADA entre estado e municípios (interesse comum).', highlight: true },
      { emoji: '📖', text: 'PLANO MUNICIPAL DE SANEAMENTO BÁSICO: OBRIGATÓRIO para todos os municípios. Deve ser revisado a cada 10 ANOS. É condição para acesso a recursos federais para saneamento.', highlight: true },
      { emoji: '🏛️', text: 'ANA (Agência Nacional de Águas e Saneamento Básico): após o Marco do Saneamento, passou a ter competência para editar NORMAS DE REFERÊNCIA para a regulação dos serviços de saneamento em todo o país.', highlight: true },
      { emoji: '🔗', text: 'REGIONALIZAÇÃO: o Marco do Saneamento incentiva a prestação REGIONALIZADA dos serviços. Blocos regionais de municípios para ganhar escala, eficiência e viabilidade econômica.', highlight: false },
      { emoji: '💰', text: 'CONTRATOS: exigência de comprovação de CAPACIDADE ECONÔMICO-FINANCEIRA para os prestadores de serviços. Contratos devem conter metas de universalização. Prazo máximo: 30 anos (prorrogação conforme metas).', highlight: false },
      { emoji: '⚠️', text: 'FIM DOS CONTRATOS DE PROGRAMA: o Marco do Saneamento vedou novos contratos de programa (antes usados entre municípios e empresas estatais sem licitação). Agora exige LICITAÇÃO para concessão dos serviços.', highlight: true },
      { emoji: '👥', text: 'CONTROLE SOCIAL: participação da sociedade na formulação de políticas, planejamento e avaliação dos serviços de saneamento. Mecanismos: audiências públicas, consultas públicas, conselhos.', highlight: false }
    ],
    flashcards: [
      { front: 'Quais são os 4 componentes do saneamento básico?', back: '1) Abastecimento de água potável | 2) Esgotamento sanitário | 3) Limpeza urbana e manejo de resíduos sólidos | 4) Drenagem e manejo de águas pluviais urbanas.' },
      { front: 'Quais as metas de universalização do Marco do Saneamento (2020)?', back: '99% de cobertura de ÁGUA POTÁVEL e 90% de coleta e TRATAMENTO DE ESGOTO até 31/12/2033.' },
      { front: 'Quem detém a titularidade dos serviços de saneamento básico no Brasil?', back: 'O MUNICÍPIO é o titular. Em regiões metropolitanas, a titularidade pode ser COMPARTILHADA entre estado e municípios, por se tratar de interesse comum.' },
      { front: 'O que o Marco Legal do Saneamento (Lei 14.026/2020) fez com os contratos de programa?', back: 'Vedou a celebração de NOVOS contratos de programa (que dispensavam licitação entre municípios e estatais). Agora, a prestação dos serviços exige LICITAÇÃO para concessão.' }
    ],
    quiz: [
      {
        question: 'O Plano Municipal de Saneamento Básico deve ser revisado a cada:',
        options: [
          '2 anos',
          '4 anos',
          '5 anos',
          '10 anos'
        ],
        correct: 3,
        explanation: 'O Plano Municipal de Saneamento Básico é obrigatório e deve ser revisado a cada 10 anos. É condição para o município acessar recursos federais.'
      },
      {
        question: 'São componentes do saneamento básico, segundo a Lei 11.445/2007, EXCETO:',
        options: ['Abastecimento de água potável', 'Esgotamento sanitário', 'Distribuição de energia elétrica', 'Drenagem e manejo de águas pluviais urbanas'],
        correct: 2,
        explanation: 'Os 4 componentes do saneamento básico são: abastecimento de água, esgotamento sanitário, limpeza urbana/manejo de resíduos sólidos e drenagem/manejo de águas pluviais. Energia elétrica NÃO é um deles.'
      },
      {
        question: 'Após o Marco Legal do Saneamento, a competência para editar normas de referência para a regulação dos serviços de saneamento em todo o país passou a ser da:',
        options: ['ANA (Agência Nacional de Águas e Saneamento Básico)', 'ANEEL', 'ANVISA', 'Cada município isoladamente'],
        correct: 0,
        explanation: 'A ANA passou a editar normas de referência nacionais para a regulação dos serviços de saneamento básico, buscando padronização em todo o país.'
      },
      {
        question: 'As metas de universalização estabelecidas pelo Marco Legal do Saneamento para 31/12/2033 são:',
        options: ['100% de água e 100% de esgoto', '99% de água potável e 90% de coleta/tratamento de esgoto', '90% de água potável e 99% de coleta/tratamento de esgoto', '80% de água e 80% de esgoto'],
        correct: 1,
        explanation: 'A meta legal é 99% da população com acesso a água potável e 90% com coleta e tratamento de esgoto, até 31 de dezembro de 2033.'
      }
    ],
    mnemonics: [
      { title: 'Os 4 componentes: "Água, Esgoto, Lixo, Chuva" (AELC)', text: 'A = Abastecimento de Água potável | E = Esgotamento sanitário | L = Limpeza urbana e manejo de resíduos sólidos | C = Chuva (drenagem de águas pluviais). Lembre: "Água ENTRA (abastecimento), Água SAI (esgoto), LIXO sai, CHUVA escoa."' },
      { title: 'Metas 2033: "99 é quase 100, 90 é nota A"', text: 'Até 2033: ÁGUA = 99% (quase TODO MUNDO com água potável!) | ESGOTO = 90% (nota A em tratamento!). Lembre: "Água é mais fácil (99%), esgoto é mais difícil (90%)". Ano 2033 = 33 é a idade de Cristo, um MILAGRE do saneamento!' }
    ]
  }
);

// ============================================================
// MODULO 7 - Lei de Crimes Ambientais (Lei 9.605/98)
// ============================================================
window.studyModules.push({
    id: "crimes_ambientais",
    title: "Lei de Crimes Ambientais (LCA)",
    icon: "⚖️",
    category: "especificos",
    color: "#dc2626",
    summary: [
      { emoji: "📜", text: "Lei nº 9.605/1998: Dispõe sobre as sanções penais e administrativas derivadas de condutas lesivas ao meio ambiente.", highlight: true },
      { emoji: "🏢", text: "RESPONSABILIDADE DA PESSOA JURÍDICA: As empresas podem ser penalizadas civil, administrativa e PENALMENTE se o crime for cometido por decisão de seu representante no interesse da entidade.", highlight: true },
      { emoji: "⛓️", text: "DESCONSIDERAÇÃO DA PERSONALIDADE JURÍDICA: A barreira da empresa pode ser ignorada se for obstáculo ao ressarcimento de prejuízos ambientais.", highlight: false },
      { emoji: "💰", text: "PENAS PARA PJ: Multa, restritivas de direitos (suspensão de atividades, proibição de contratar) e prestação de serviços à comunidade.", highlight: false },
      { emoji: "🐒", text: "CRIMES CONTRA A FAUNA: Matar, caçar, apanhar espécimes da fauna silvestre sem permissão. Pena aumentada se for em Unidade de Conservação.", highlight: true },
      { emoji: "🔥", text: "CRIMES CONTRA A FLORA: cortar, destruir ou explorar floresta considerada de preservação permanente sem autorização é crime, com pena de reclusão. Provocar incêndio em mata é conduta ainda mais grave.", highlight: true },
      { emoji: "💨", text: "CRIMES DE POLUIÇÃO: causar poluição que resulte ou possa resultar em danos à saúde humana, mortandade de animais ou destruição significativa da flora é crime, com pena agravada se de natureza grave/irreversível.", highlight: true },
      { emoji: "📜", text: "CRIMES CONTRA O ORDENAMENTO URBANO E O PATRIMÔNIO CULTURAL: também estão previstos na Lei 9.605/98, como pichação e destruição de bem tombado.", highlight: false },
      { emoji: "⚖️", text: "TRÍPLICE RESPONSABILIZAÇÃO: um mesmo fato pode gerar responsabilização simultânea nas esferas PENAL, CIVIL e ADMINISTRATIVA, sem que uma exclua a outra (independência das instâncias).", highlight: true },
      { emoji: "🔧", text: "CIRCUNSTÂNCIAS AGRAVANTES: reincidência, cometer o crime à noite/domingos/feriados, em época de seca/inundação, em Unidade de Conservação, contra espécie rara/ameaçada, com uso de métodos cruéis.", highlight: false },
      { emoji: "✅", text: "CIRCUNSTÂNCIAS ATENUANTES: baixo grau de instrução do agente, arrependimento eficaz (evitar/minimizar consequências), comunicação espontânea às autoridades sobre o perigo.", highlight: false },
      { emoji: "🔄", text: "TRANSAÇÃO PENAL E SUSPENSÃO CONDICIONAL: nas infrações de menor potencial ofensivo, a composição/reparação do dano ambiental pode ser condição para a proposta de suspensão condicional do processo.", highlight: false }
    ],
    flashcards: [
      { front: "Uma Pessoa Jurídica (empresa) pode sofrer pena criminal no Brasil?", back: "SIM, especificamente para crimes ambientais (Lei 9.605/98), caso a infração seja cometida por decisão do seu representante legal e em benefício da empresa." },
      { front: "O que diz a LCA sobre a desconsideração da personalidade jurídica?", back: "A personalidade jurídica pode ser desconsiderada sempre que a sua existência for obstáculo ao ressarcimento de prejuízos causados à qualidade do meio ambiente." },
      { front: "Um mesmo crime ambiental pode gerar punição penal, civil e administrativa ao mesmo tempo?", back: "SIM. A Lei 9.605/98 adota o princípio da INDEPENDÊNCIA DAS INSTÂNCIAS — as responsabilidades penal, civil e administrativa são autônomas e podem ser aplicadas cumulativamente." },
      { front: "Cite 3 circunstâncias que AGRAVAM a pena de um crime ambiental.", back: "Cometer o crime em Unidade de Conservação, contra espécie rara/ameaçada de extinção, ou durante a noite/domingos/feriados/período de seca ou inundação (qualquer 3 dessas)." }
    ],
    quiz: [
      {
        question: "Segundo a Lei de Crimes Ambientais, é correto afirmar sobre a responsabilidade das Pessoas Jurídicas:",
        options: [
          "Estão isentas de responsabilidade penal, respondendo apenas administrativamente.",
          "São responsabilizadas apenas se não houver identificação dos autores físicos.",
          "A responsabilidade penal da PJ exclui a das pessoas físicas autoras da infração.",
          "Serão responsabilizadas quando a infração for cometida por decisão de seu representante, no interesse da entidade."
        ],
        correct: 3,
        explanation: "Art. 3º da Lei 9.605/98: A responsabilidade da pessoa jurídica decorre da decisão de seu órgão colegiado ou representante, no interesse ou benefício da sua entidade. Não exclui a pena da pessoa física."
      },
      {
        question: "Sobre as instâncias de responsabilização por dano ambiental, é correto afirmar:",
        options: [
          "A responsabilidade penal exclui a civil e a administrativa.",
          "As instâncias penal, civil e administrativa são independentes entre si.",
          "Somente a esfera administrativa pode punir o infrator.",
          "É necessário esgotar a via administrativa antes de haver ação penal."
        ],
        correct: 1,
        explanation: "Pelo princípio da independência das instâncias, um mesmo fato pode gerar responsabilização simultânea e autônoma nas esferas penal, civil e administrativa."
      },
      {
        question: "É considerada circunstância AGRAVANTE de crime ambiental:",
        options: ["Ter baixo grau de instrução", "Cometer o crime em Unidade de Conservação", "Comunicar espontaneamente o perigo às autoridades", "Ser réu primário"],
        correct: 1,
        explanation: "Cometer o crime dentro de Unidade de Conservação é circunstância agravante expressa na Lei 9.605/98. Baixo grau de instrução e comunicação espontânea são ATENUANTES."
      },
      {
        question: "Provocar incêndio em mata ou floresta é conduta tipificada pela Lei de Crimes Ambientais como crime contra:",
        options: ["A fauna", "A flora", "O ordenamento urbano", "O patrimônio cultural"],
        correct: 1,
        explanation: "Provocar incêndio em mata/floresta é crime contra a FLORA, com pena de reclusão, sendo uma das condutas mais graves previstas na lei."
      },
      {
        question: "Nos crimes ambientais de menor potencial ofensivo, a reparação do dano ambiental pode ser exigida como condição para:",
        options: ["A absolvição automática do réu", "A proposta de suspensão condicional do processo (sursis processual)", "O arquivamento sem qualquer contrapartida", "A prescrição imediata do crime"],
        correct: 1,
        explanation: "Nas infrações de menor potencial ofensivo, a composição/reparação do dano ambiental pode ser condição para a suspensão condicional do processo, incentivando a recuperação do meio ambiente."
      }
    ],
    mnemonics: [
      { title: "Tríplice Responsabilização: PCA (Penal, Civil, Administrativa)", text: "⚖️ Um crime ambiental pode render PCA ao infrator: Pena (criminal), Civil (indenização) e Administrativa (multa do órgão ambiental) — as três SIMULTANEAMENTE, sem excluir uma à outra!" },
      { title: "Agravantes: 'Crime na UC, à Noite, contra Espécie Rara'", text: "🚨 Decore o combo mais cobrado de agravantes: cometer o crime dentro de Unidade de Conservação (UC), durante a NOITE/feriado, ou contra espécie RARA/ameaçada de extinção. Quanto mais 'sujo' o contexto, maior a pena!" }
    ]
});

// ============================================================
// MODULO 8 - Políticas e Resoluções CONAMA
// ============================================================
window.studyModules.push({
    id: "politicas_conama",
    title: "Educação, Recursos Hídricos e CONAMA",
    icon: "💧",
    category: "especificos",
    color: "#2563eb",
    summary: [
      { emoji: "🎓", text: "POLÍTICA NAC. DE EDUCAÇÃO AMBIENTAL (Lei 9.795/99): É um componente essencial e permanente da educação nacional. Regra geral: NÃO deve ser implantada como disciplina específica, mas sim de forma transversal.", highlight: true },
      { emoji: "🚰", text: "RECURSOS HÍDRICOS (Lei 9.433/97): A água é um bem de domínio público, dotado de valor económico. A gestão deve ser descentralizada (bacia hidrográfica como unidade territorial).", highlight: true },
      { emoji: "📑", text: "INSTRUMENTOS DA LEI DE ÁGUAS: Planos de Recursos Hídricos, Enquadramento de corpos d'água, Outorga de uso e Cobrança pelo uso da água.", highlight: false },
      { emoji: "📋", text: "RES. CONAMA 01/1986: Instituiu o EIA/RIMA no Brasil. Exigido para obras de significativo impacto ambiental (ex: portos, estradas, usinas).", highlight: false },
      { emoji: "⚖️", text: "RES. CONAMA 237/1997: Regulamenta procedimentos e critérios do Licenciamento Ambiental (LP, LI, LO).", highlight: true },
      { emoji: "🌊", text: "Em situação de ESCASSEZ, a Lei de Águas estabelece que o uso prioritário dos recursos hídricos é o CONSUMO HUMANO e a DESSEDENTAÇÃO DE ANIMAIS.", highlight: true },
      { emoji: "🏞️", text: "OUTORGA de direito de uso: ato administrativo que autoriza o uso da água (captação, lançamento de efluentes etc.). NÃO transfere a propriedade da água, que é bem público.", highlight: false },
      { emoji: "🎓", text: "Objetivos da Educação Ambiental (Lei 9.795/99): desenvolver compreensão integrada do meio ambiente, incentivar participação individual e coletiva, fortalecer cidadania e capacidade de avaliação crítica.", highlight: false },
      { emoji: "🏫", text: "A Educação Ambiental deve estar presente em TODOS os níveis e modalidades do processo educativo, de forma FORMAL (escolas) e NÃO FORMAL (ações comunitárias, ONGs, mídia).", highlight: false },
      { emoji: "📋", text: "RES. CONAMA 01/1986 (detalhe): define impacto ambiental e estabelece as atividades que exigem EIA/RIMA (rodovias, portos, aeroportos, usinas, complexos industriais, entre outros).", highlight: true },
      { emoji: "⚙️", text: "RES. CONAMA 237/1997 (detalhe): definiu o licenciamento como processo TRIFÁSICO (LP-LI-LO), estabeleceu lista de atividades sujeitas a licenciamento e detalhou competências dos entes federativos.", highlight: false }
    ],
    flashcards: [
      { front: "Segundo a Lei 9.795/99, a Educação Ambiental deve ser uma disciplina obrigatória isolada no Ensino Básico?", back: "NÃO. A Educação Ambiental deve ser desenvolvida como uma prática educativa integrada e transversal, contínua e permanente." },
      { front: "Qual é a unidade territorial básica para a gestão dos recursos hídricos no Brasil?", back: "A Bacia Hidrográfica. (Lei 9.433/97)" },
      { front: "Em situação de escassez hídrica, qual é o uso prioritário da água segundo a Lei 9.433/97?", back: "Consumo humano e dessedentação de animais têm prioridade sobre os demais usos (irrigação, indústria, geração de energia etc.) em situações de escassez." },
      { front: "A outorga de direito de uso da água transfere a propriedade do recurso hídrico ao usuário?", back: "NÃO. A outorga apenas autoriza o USO da água por prazo determinado; a água continua sendo um bem de domínio público, não sujeito a apropriação privada." }
    ],
    quiz: [
      {
        question: "Sobre a Política Nacional de Recursos Hídricos, assinale a opção que apresenta um de seus fundamentos:",
        options: [
          "A água é um recurso natural infinito e gratuito.",
          "A gestão deve ser centralizada no Ministério do Meio Ambiente.",
          "Em situações de escassez, o uso prioritário é a navegação e geração de energia.",
          "A água é um bem de domínio público e recurso natural limitado, dotado de valor económico."
        ],
        correct: 3,
        explanation: "Os fundamentos (Art. 1º): Água é domínio público; recurso limitado com valor económico; em escassez, prioridade é consumo humano e dessedentação de animais; gestão descentralizada."
      },
      {
        question: "São instrumentos da Política Nacional de Recursos Hídricos, EXCETO:",
        options: ["Outorga de direito de uso", "Cobrança pelo uso da água", "Enquadramento dos corpos d'água", "Concessão de posse definitiva sobre o recurso hídrico"],
        correct: 3,
        explanation: "A água é bem público e não admite apropriação privada definitiva. Os instrumentos legais são: Planos de Recursos Hídricos, Enquadramento, Outorga e Cobrança pelo uso."
      },
      {
        question: "Segundo a Lei 9.795/99, a Educação Ambiental deve ser desenvolvida:",
        options: [
          "Somente no Ensino Fundamental, como matéria obrigatória",
          "De forma integrada e transversal, em todos os níveis e modalidades de ensino",
          "Apenas de forma não formal, fora das escolas",
          "Exclusivamente por ONGs ambientais"
        ],
        correct: 1,
        explanation: "A Educação Ambiental deve ser um componente essencial, permanente e presente em TODOS os níveis do processo educativo, de forma integrada e transversal — NÃO como disciplina isolada."
      },
      {
        question: "A Resolução CONAMA que instituiu no Brasil a exigência de EIA/RIMA para atividades de significativo impacto ambiental é a:",
        options: ["CONAMA 357/2005", "CONAMA 01/1986", "CONAMA 237/1997", "CONAMA 430/2011"],
        correct: 1,
        explanation: "A Resolução CONAMA nº 01/1986 instituiu o EIA/RIMA no Brasil, definindo impacto ambiental e listando as atividades que exigem esse estudo."
      },
      {
        question: "A Resolução CONAMA 237/1997 tratou principalmente de:",
        options: ["Classificação dos corpos d'água", "Procedimentos e critérios do licenciamento ambiental", "Padrões de emissão de poluentes atmosféricos", "Gestão de resíduos sólidos urbanos"],
        correct: 1,
        explanation: "A CONAMA 237/1997 revisou e complementou os procedimentos e critérios utilizados para o licenciamento ambiental (LP, LI, LO), detalhando competências dos entes federativos."
      }
    ],
    mnemonics: [
      { title: "Prioridade em escassez: 'Gente e Bicho bebem primeiro'", text: "🚱 Em falta d'água, a lei manda priorizar o CONSUMO HUMANO e a DESSEDENTAÇÃO DE ANIMAIS antes de qualquer outro uso (irrigação, indústria, energia)." },
      { title: "CONAMA 01 e 237: '01 CRIA o EIA, 237 REGULA o processo'", text: "📋 Resolução 01/1986 = criou a exigência do EIA/RIMA. Resolução 237/1997 = organizou o PROCESSO de licenciamento (LP-LI-LO) e as competências. Números crescem, o processo amadurece!" }
    ]
});