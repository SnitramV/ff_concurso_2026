window.studyModules = window.studyModules || [];

// ============================================================
// MODULE 1: Tratamento de Agua
// ============================================================
window.studyModules.push(
  {
    id: "tratamento_agua",
    title: "Tratamento de Água",
    icon: "💧",
    category: "especificos",
    color: "#0284c7",
    summary: [
      { emoji: "🏭", text: "ETA (Estação de Tratamento de Água) é a unidade onde a água bruta é transformada em água potável, própria para consumo humano.", highlight: true },
      { emoji: "1️⃣", text: "Captação: retirada da água do manancial (rio, represa, poço). Primeiro passo do processo.", highlight: false },
      { emoji: "2️⃣", text: "Coagulação: adição de coagulante (ex: sulfato de alumínio) para desestabilizar as partículas em suspensão. Ocorre em mistura rápida.", highlight: false },
      { emoji: "3️⃣", text: "Floculação: agitação lenta para que as partículas desestabilizadas se aglomerem formando flocos maiores.", highlight: false },
      { emoji: "4️⃣", text: "Decantação: os flocos, por serem mais pesados que a água, sedimentam no fundo do decantador por ação da gravidade.", highlight: false },
      { emoji: "5️⃣", text: "Filtração: a água passa por filtros de areia, cascalho e/ou carvão ativado para reter partículas menores que não decantaram.", highlight: false },
      { emoji: "6️⃣", text: "Desinfecção: adição de cloro (mais comum) ou outro desinfetante para eliminar microrganismos patógenos (bactérias, vírus).", highlight: false },
      { emoji: "7️⃣", text: "Fluoretação: adição de flúor para prevenção de cárie dentária. Obrigatória no Brasil.", highlight: false },
      { emoji: "8️⃣", text: "Correção de pH: adição de cal (hidróxido de cálcio) para ajustar o pH da água, evitando corrosão das tubulações.", highlight: false },
      { emoji: "⚖️", text: "Padrões de potabilidade: definidos pela Portaria GM/MS nº 888/2021 (substituiu a antiga Portaria 2.914/2011). Estabelece parâmetros físicos, químicos, microbiológicos e radiológicos.", highlight: true },
      { emoji: "🌊", text: "Resolução CONAMA 357/2005: classifica os corpos d'água em classes conforme o uso preponderante.", highlight: true },
      { emoji: "⭐", text: "Classe Especial: usos mais nobres (abastecimento sem tratamento ou preservação do equilíbrio natural).", highlight: false },
      { emoji: "🟢", text: "Classe 1: abastecimento humano após tratamento SIMPLIFICADO; proteção de comunidades aquáticas.", highlight: false },
      { emoji: "🟡", text: "Classe 2: abastecimento humano após tratamento CONVENCIONAL (ETA completa); é a classe padrão quando não há enquadramento.", highlight: true },
      { emoji: "🟠", text: "Classe 3: abastecimento humano após tratamento AVANÇADO; irrigação de culturas arbustivas.", highlight: false },
      { emoji: "🔴", text: "Classe 4: usos menos nobres – navegação e harmonia paisagística. Não serve para abastecimento.", highlight: false },
      { emoji: "📊", text: "Parâmetros de qualidade da água: DBO (Demanda Bioquímica de Oxigênio), OD (Oxigênio Dissolvido), pH, Turbidez e Coliformes Termotolerantes.", highlight: false },
      { emoji: "💡", text: "DBO alta = muita matéria orgânica = água poluída. OD alto = água saudável. São inversamente proporcionais!", highlight: true }
    ],
    flashcards: [
      { front: "Quais são as 8 etapas do tratamento convencional de água em uma ETA?", back: "1) Captação, 2) Coagulação, 3) Floculação, 4) Decantação, 5) Filtração, 6) Desinfecção, 7) Fluoretação, 8) Correção de pH." },
      { front: "Qual portaria define os padrões de potabilidade da água no Brasil atualmente?", back: "Portaria GM/MS nº 888/2021, do Ministério da Saúde. Ela substituiu a Portaria 2.914/2011." },
      { front: "O que caracteriza a Classe 2 na Resolução CONAMA 357/2005?", back: "Águas destinadas ao abastecimento humano após tratamento CONVENCIONAL (ETA completa). É a classe padrão adotada quando o corpo d'água não tem enquadramento específico." },
      { front: "Qual a relação entre DBO e OD (Oxigênio Dissolvido) na água?", back: "São INVERSAMENTE proporcionais: quanto MAIOR a DBO (mais matéria orgânica/poluição), MENOR o OD disponível, pois os microrganismos consomem oxigênio para decompor a matéria orgânica." }
    ],
    quiz: [
      {
        question: "Na ETA, a etapa em que é adicionado sulfato de alumínio para desestabilizar partículas é chamada de:",
        options: ["Floculação", "Coagulação", "Decantação", "Filtração"],
        correct: 1,
        explanation: "A coagulação é a etapa de mistura rápida com adição de coagulante (como sulfato de alumínio). A floculação vem depois, com agitação lenta."
      },
      {
        question: "Na sequência do tratamento de água em uma ETA, a etapa que ocorre IMEDIATAMENTE ANTES da filtração é:",
        options: ["Coagulação", "Floculação", "Decantação", "Desinfecção"],
        correct: 2,
        explanation: "A sequência é: Coagulação → Floculação → Decantação → Filtração → Desinfecção → Fluoretação → Correção de pH. A decantação remove os flocos maiores antes que a água passe pelos filtros."
      },
      {
        question: "A classe de corpo d'água que serve para abastecimento humano após tratamento SIMPLIFICADO é a:",
        options: ["Classe Especial", "Classe 1", "Classe 2", "Classe 3"],
        correct: 1,
        explanation: "A Classe 1 permite abastecimento humano após tratamento simplificado, além de proteção de comunidades aquáticas. A Classe Especial exige água já própria para consumo, sem tratamento."
      },
      {
        question: "Qual norma atualmente estabelece os padrões de potabilidade da água para consumo humano no Brasil?",
        options: ["Resolução CONAMA 357/2005", "Portaria GM/MS nº 888/2021", "NBR 10.004", "Lei 11.445/2007"],
        correct: 1,
        explanation: "A Portaria GM/MS nº 888/2021 (Ministério da Saúde) define os padrões de potabilidade da água. A CONAMA 357/2005 classifica corpos d'água, não trata de potabilidade para consumo direto."
      }
    ],
    mnemonics: [
      {
        title: "CO-FLO-DE-FIL – Sequência da ETA",
        text: "Lembre: 'CApitoa COelha FLOriu, DEpois FILtrou, DEu FLuor e Corrigiu o pH'. Ou simplesmente: CA-CO-FLO-DE-FIL-DES-FLU-COR. Pense numa capitoa (captação) que COmpra (coagulação), FLOres (floculação), DEita (decantação), FILma (filtração), DEScansa (desinfecção), FLUtua (fluoretação) e CORre (correção de pH)."
      }
    ]
  }
);

// ============================================================
// MODULE 2: Tratamento de Esgoto
// ============================================================
window.studyModules.push(
  {
    id: "tratamento_esgoto",
    title: "Tratamento de Esgoto",
    icon: "🏭",
    category: "especificos",
    color: "#7c3aed",
    summary: [
      { emoji: "🏭", text: "ETE (Estação de Tratamento de Esgoto) recebe o esgoto doméstico/industrial e o trata antes de devolver ao corpo d'água. O tratamento possui níveis crescentes de complexidade.", highlight: true },
      { emoji: "🔧", text: "Tratamento PRELIMINAR: remoção física de sólidos grosseiros. Usa GRADES (retêm objetos grandes) e CAIXA DE AREIA (retém areia e material mineral). Não remove carga orgânica.", highlight: false },
      { emoji: "🧱", text: "Tratamento PRIMÁRIO: decantação primária – os sólidos sedimentáveis se depositam no fundo. Remove cerca de 60% dos sólidos em suspensão e 30-35% da DBO.", highlight: false },
      { emoji: "🦠", text: "Tratamento SECUNDÁRIO: tratamento BIOLÓGICO – microrganismos decompositores consomem a matéria orgânica. Remove cerca de 85% da DBO. É o nível mais comum no Brasil.", highlight: true },
      { emoji: "🧪", text: "Sistemas de tratamento secundário: Lodos Ativados (aeração forçada + recirculação de lodo), Lagoas de Estabilização (uso de luz solar e vento) e Filtro Biológico (leito de pedras com biofilme).", highlight: false },
      { emoji: "✨", text: "Tratamento TERCIÁRIO (avançado): remoção de NUTRIENTES (nitrogênio e fósforo) e desinfecção. Evita eutrofização do corpo receptor. Mais caro e sofisticado.", highlight: false },
      { emoji: "⚠️", text: "Eutrofização: excesso de nutrientes (N e P) no corpo d'água causa proliferação de algas, redução do oxigênio e morte da fauna aquática.", highlight: true },
      { emoji: "📜", text: "Resolução CONAMA 430/2011: define condições e padrões para lançamento de efluentes em corpos d'água.", highlight: true },
      { emoji: "📏", text: "CONAMA 430 – Principais padrões: pH entre 5 e 9; temperatura até 40°C; remoção mínima de 60% da DBO.", highlight: true },
      { emoji: "💩", text: "Lodo de esgoto: subproduto do tratamento. Destinações: aterro sanitário, compostagem, uso agrícola (com restrições – Resolução CONAMA 498/2020).", highlight: false },
      { emoji: "🏡", text: "Sistemas alternativos (para áreas rurais/sem rede): fossas sépticas + filtro anaeróbio; wetlands construídos (áreas alagadas artificiais com plantas que absorvem poluentes).", highlight: false },
      { emoji: "🌿", text: "Wetlands construídos: sistemas que imitam áreas úmidas naturais, usando plantas (macrófitas) e substrato para tratar o esgoto. Baixo custo operacional.", highlight: false }
    ],
    flashcards: [
      { front: "Quais são os 4 níveis de tratamento de esgoto em uma ETE?", back: "1) Preliminar (grades e caixa de areia), 2) Primário (decantação), 3) Secundário (biológico), 4) Terciário (remoção de nutrientes e desinfecção)." },
      { front: "Qual o percentual aproximado de remoção de DBO no tratamento secundário?", back: "Cerca de 85% da DBO é removida no tratamento secundário, por meio de processos biológicos (microrganismos decompositores)." },
      { front: "O que causa a EUTROFIZAÇÃO de um corpo d'água?", back: "O excesso de nutrientes (nitrogênio e fósforo) lançados no corpo receptor, geralmente por deficiência no tratamento terciário do esgoto, causa proliferação de algas, redução do oxigênio dissolvido e morte da fauna aquática." },
      { front: "O que são wetlands construídos e qual sua vantagem?", back: "São sistemas artificiais que imitam áreas úmidas naturais, usando plantas (macrófitas) e substrato para tratar esgoto. Vantagem: baixo custo operacional, ideais para áreas rurais/sem rede de coleta." }
    ],
    quiz: [
      {
        question: "O tratamento de esgoto que utiliza microrganismos para decompor a matéria orgânica é classificado como:",
        options: ["Preliminar", "Primário", "Secundário", "Terciário"],
        correct: 2,
        explanation: "O tratamento secundário é o biológico. O preliminar remove sólidos grosseiros, o primário usa decantação, e o terciário remove nutrientes."
      },
      {
        question: "A Resolução CONAMA que define condições e padrões para lançamento de efluentes em corpos d'água é a:",
        options: ["CONAMA 357/2005", "CONAMA 01/1986", "CONAMA 430/2011", "CONAMA 237/1997"],
        correct: 2,
        explanation: "A Resolução CONAMA 430/2011 estabelece as condições e padrões de lançamento de efluentes (pH entre 5 e 9, temperatura até 40°C, remoção mínima de 60% da DBO, entre outros)."
      },
      {
        question: "O tratamento PRELIMINAR de esgoto, feito com grades e caixa de areia, tem como objetivo principal:",
        options: ["Remover a carga orgânica (DBO)", "Remover sólidos grosseiros e areia", "Remover nutrientes (N e P)", "Desinfectar o efluente final"],
        correct: 1,
        explanation: "O tratamento preliminar é apenas físico: as grades retêm objetos grandes e a caixa de areia retém material mineral. NÃO remove carga orgânica — isso é feito nos tratamentos primário/secundário."
      },
      {
        question: "Qual sistema de tratamento secundário utiliza aeração forçada e recirculação de lodo?",
        options: ["Lagoas de estabilização", "Filtro biológico", "Lodos ativados", "Wetlands construídos"],
        correct: 2,
        explanation: "O sistema de Lodos Ativados utiliza aeração forçada (injeção de ar/oxigênio) e recirculação de parte do lodo biológico para manter a eficiência do processo de decomposição da matéria orgânica."
      }
    ],
    mnemonics: [
      {
        title: "PRE-PRI-SEC-TER – Níveis do Esgoto",
        text: "Imagine uma escada de 4 degraus: PRElimintar (grade na porta), PRImário (decanta no 1º andar), SECundário (bactérias trabalham no 2º andar), TERciário (limpeza final no terraço). Mnemônico: 'PREciso PRImeiro SECar antes de TERminar'. A cada nível, a água fica mais limpa!"
      }
    ]
  }
);

// ============================================================
// MODULE 3: Manejo de Residuos Solidos
// ============================================================
window.studyModules.push(
  {
    id: "residuos_manejo",
    title: "Manejo de Resíduos Sólidos",
    icon: "🗑️",
    category: "especificos",
    color: "#d97706",
    summary: [
      { emoji: "📚", text: "NBR 10.004 (ABNT): classifica os resíduos sólidos em classes conforme sua periculosidade.", highlight: true },
      { emoji: "☠️", text: "Classe I – PERIGOSOS: apresentam características de inflamabilidade, corrosividade, reatividade, toxicidade ou patogenicidade. Ex: pilhas, solventes, óleo usado.", highlight: true },
      { emoji: "🟢", text: "Classe II – NÃO PERIGOSOS, subdivididos em: IIA (Não Inertes) e IIB (Inertes).", highlight: false },
      { emoji: "🟡", text: "Classe IIA (Não Inertes): podem ter propriedades como biodegradabilidade, combustibilidade ou solubilidade em água. Ex: papel, resíduos de alimentos.", highlight: false },
      { emoji: "🔵", text: "Classe IIB (Inertes): não têm constituintes solubilizados acima dos padrões de potabilidade. Ex: entulho, vidro, alguns plásticos.", highlight: false },
      { emoji: "✅", text: "ATERRO SANITÁRIO: forma ADEQUADA de disposição final. Possui: impermeabilização do solo (manta PEAD), drenagem de chorume (líquidos percolados), drenagem de gases (metano), cobertura diária com terra.", highlight: true },
      { emoji: "⚠️", text: "ATERRO CONTROLADO: minimamente melhor que lixão (faz cobertura), mas SEM impermeabilização completa. Ainda contamina solo e água subterrânea. Não é considerado adequado.", highlight: false },
      { emoji: "❌", text: "LIXÃO (vazadouro): disposição INADEQUADA a céu aberto, sem nenhum controle. PROIBIDO pela PNRS (Lei 12.305/2010). Contamina solo, água e ar.", highlight: true },
      { emoji: "🌱", text: "COMPOSTAGEM: degradação AERÓBIA de matéria orgânica por microrganismos. Produz composto orgânico (adubo) para agricultura. Ideal para resíduos orgânicos.", highlight: false },
      { emoji: "♻️", text: "RECICLAGEM: triagem dos materiais recicláveis, beneficiamento (limpeza, trituração) e reaproveitamento como matéria-prima para novos produtos.", highlight: false },
      { emoji: "🔥", text: "INCINERAÇÃO: queima controlada que reduz o volume em até 90%. Necessita de controle rigoroso de emissões atmosféricas (filtros). Usada para resíduos perigosos e de saúde.", highlight: false },
      { emoji: "🎨", text: "COLETA SELETIVA – Cores dos coletores: AZUL=papel/papelão, VERMELHO=plástico, VERDE=vidro, AMARELO=metal, MARROM=orgânico.", highlight: true },
      { emoji: "🏥", text: "RSS (Resíduos de Serviços de Saúde): tratamento especial obrigatório. Métodos: autoclavagem (vapor sob pressão), micro-ondas, ou incineração. RDC ANVISA 222/2018.", highlight: false },
      { emoji: "📊", text: "Hierarquia da PNRS: 1º Não geração, 2º Redução, 3º Reutilização, 4º Reciclagem, 5º Tratamento, 6º Disposição final ambientalmente adequada.", highlight: true }
    ],
    flashcards: [
      { front: "Segundo a NBR 10.004, como são classificados os resíduos sólidos?", back: "Classe I (Perigosos) e Classe II (Não Perigosos), sendo que Classe II se subdivide em IIA (Não Inertes) e IIB (Inertes)." },
      { front: "Qual a diferença entre Aterro Sanitário e Aterro Controlado?", back: "ATERRO SANITÁRIO: impermeabilização completa do solo, drenagem de chorume e gases, cobertura diária — forma ADEQUADA. ATERRO CONTROLADO: apenas cobre os resíduos, sem impermeabilização completa — ainda contamina solo e água, NÃO é considerado adequado." },
      { front: "Quais as cores padrão da coleta seletiva para papel, plástico e vidro?", back: "AZUL = papel/papelão. VERMELHO = plástico. VERDE = vidro. (AMARELO = metal, MARROM = orgânico, completando o padrão de cores)." },
      { front: "Como deve ser feito o tratamento de Resíduos de Serviços de Saúde (RSS)?", back: "Tratamento especial obrigatório por autoclavagem (vapor sob pressão), micro-ondas ou incineração, conforme a RDC ANVISA 222/2018, antes da disposição final." }
    ],
    quiz: [
      {
        question: "Segundo a NBR 10.004, um resíduo que apresenta características de toxicidade é classificado como:",
        options: ["Classe IIA – Não Inerte", "Classe IIB – Inerte", "Classe I – Perigoso", "Classe III – Especial"],
        correct: 2,
        explanation: "Resíduos com características de inflamabilidade, corrosividade, reatividade, toxicidade ou patogenicidade são Classe I (Perigosos). Não existe Classe III na NBR 10.004."
      },
      {
        question: "É considerada forma ADEQUADA de disposição final de resíduos sólidos:",
        options: ["Lixão a céu aberto", "Aterro controlado", "Aterro sanitário", "Despejo em corpo hídrico"],
        correct: 2,
        explanation: "Somente o ATERRO SANITÁRIO é considerado disposição final adequada, pois possui impermeabilização do solo, drenagem de chorume e gases, e cobertura diária. Lixão é proibido; aterro controlado é insuficiente."
      },
      {
        question: "A degradação AERÓBIA de matéria orgânica por microrganismos, que produz adubo para uso agrícola, é chamada de:",
        options: ["Incineração", "Compostagem", "Reciclagem", "Coleta seletiva"],
        correct: 1,
        explanation: "Compostagem é a decomposição aeróbia (com presença de oxigênio) de resíduos orgânicos por microrganismos, resultando em composto orgânico (adubo)."
      },
      {
        question: "Segundo a NBR 10.004, resíduos como entulho e vidro, que não têm constituintes solubilizados acima dos padrões de potabilidade, são classificados como:",
        options: ["Classe I – Perigosos", "Classe IIA – Não Inertes", "Classe IIB – Inertes", "Classe III – Especiais"],
        correct: 2,
        explanation: "Resíduos Classe IIB (Inertes) não solubilizam constituintes acima dos padrões de potabilidade da água. Entulho e vidro são exemplos clássicos dessa classe."
      }
    ],
    mnemonics: [
      {
        title: "I-CO-RE-TO-PA – Resíduo Classe I (Perigoso)",
        text: "Para lembrar as 5 características que tornam um resíduo PERIGOSO: Inflamabilidade, COrrosividade, REatividade, TOxicidade, PAtogenicidade. Imagine um 'ICORETO PA!' – algo perigoso explodindo! Se tem pelo menos UMA dessas características, é Classe I."
      }
    ]
  }
);

// ============================================================
// MODULE 4: Geoprocessamento
// ============================================================
window.studyModules.push(
  {
    id: "geoprocessamento",
    title: "Geoprocessamento",
    icon: "🗺️",
    category: "especificos",
    color: "#0891b2",
    summary: [
      { emoji: "🌍", text: "Geoprocessamento: conjunto de tecnologias para coleta, processamento, análise e representação de dados GEORREFERENCIADOS (com coordenadas geográficas).", highlight: true },
      { emoji: "💻", text: "SIG (Sistema de Informação Geográfica): software para armazenar, manipular e analisar dados espaciais. Exemplos: QGIS (gratuito/livre) e ArcGIS (proprietário).", highlight: true },
      { emoji: "📍", text: "Dados VETORIAIS: representam feicoes por geometrias. PONTOS (ex: localização de uma nascente), LINHAS (ex: rios, estradas) e POLÍGONOS (ex: limites de UCs, áreas desmatadas).", highlight: false },
      { emoji: "🖼️", text: "Dados RASTER: imagens formadas por PIXELS (células). Cada pixel tem um valor. Ex: imagens de satélite, modelos digitais de elevação (MDE), mapas de temperatura.", highlight: false },
      { emoji: "🛰️", text: "GPS (Global Positioning System): sistema de posicionamento por satélites. Mínimo de 3 satélites para posição 2D (latitude/longitude) e 4 satélites para posição 3D (+ altitude).", highlight: true },
      { emoji: "📡", text: "Sensoriamento Remoto: obtenção de informações sobre objetos/áreas À DISTÂNCIA, sem contato físico. Usa satélites, drones, aviões.", highlight: true },
      { emoji: "🔍", text: "4 tipos de resolução em sensoriamento remoto: ESPACIAL (tamanho do pixel), TEMPORAL (frequência de revisita), ESPECTRAL (nº de bandas) e RADIOMÉTRICA (níveis de cinza por pixel).", highlight: false },
      { emoji: "🌿", text: "NDVI (Índice de Vegetação por Diferença Normalizada): detecta saúde e densidade da vegetação. Usa bandas do vermelho e infravermelho próximo. Valores próximos de 1 = vegetação densa e saudável.", highlight: true },
      { emoji: "🗺️", text: "Cartografia básica: ESCALA (relação entre mapa e realidade – 1:50.000 = cada 1cm no mapa = 500m no terreno), PROJEÇÃO (UTM é a mais usada no Brasil) e DATUM (SIRGAS 2000 é o oficial do Brasil).", highlight: false },
      { emoji: "📊", text: "Escala GRANDE (ex: 1:5.000): mais detalhes, área menor. Escala PEQUENA (ex: 1:1.000.000): menos detalhes, área maior. Lembre: denominador grande = escala pequena!", highlight: true },
      { emoji: "🌲", text: "Aplicações ambientais: monitoramento de desmatamento (PRODES/DETER), mapeamento de Unidades de Conservação, análise de APP, detecção de focos de incêndio, planejamento territorial.", highlight: false },
      { emoji: "🔥", text: "O INPE usa sensoriamento remoto para detectar focos de incêndio (satélites como AQUA e TERRA) e desmatamento na Amazônia (sistemas PRODES e DETER).", highlight: false }
    ],
    flashcards: [
      { front: "O que é um SIG e cite dois exemplos de software.", back: "SIG (Sistema de Informação Geográfica) é um sistema computacional para armazenar, manipular e analisar dados espaciais georreferenciados. Exemplos: QGIS (livre) e ArcGIS (proprietário)." },
      { front: "Qual a diferença entre dados vetoriais e raster?", back: "VETORIAIS: geometrias (pontos, linhas, polígonos) com coordenadas exatas. RASTER: imagens formadas por pixels (células), cada um com um valor numérico." },
      { front: "O que é o NDVI e para que serve?", back: "Índice de Vegetação por Diferença Normalizada: usa bandas do vermelho e infravermelho próximo para medir a saúde/densidade da vegetação. Valores próximos de 1 indicam vegetação densa e saudável." },
      { front: "Qual é o Datum oficial do Brasil usado em cartografia?", back: "SIRGAS 2000. É o sistema de referência geodésico oficial adotado no país para mapeamento e georreferenciamento." }
    ],
    quiz: [
      {
        question: "Em um SIG, rios e estradas são melhor representados por qual tipo de dado vetorial?",
        options: ["Pontos", "Linhas", "Polígonos", "Raster"],
        correct: 1,
        explanation: "Rios e estradas são feições lineares, portanto são representados por LINHAS. Pontos são para localizações específicas (nascentes), polígonos para áreas (UCs). Raster não é dado vetorial."
      },
      {
        question: "Uma imagem de satélite, formada por pixels onde cada célula possui um valor numérico, é um exemplo de dado do tipo:",
        options: ["Vetorial", "Raster", "Tabular", "Topológico"],
        correct: 1,
        explanation: "Dados RASTER são formados por uma matriz de pixels (células), cada um com um valor — típico de imagens de satélite e modelos digitais de elevação."
      },
      {
        question: "Uma escala cartográfica de 1:1.000.000 é considerada uma escala:",
        options: ["Grande, com muitos detalhes", "Pequena, abrangendo área maior com menos detalhes", "Média, equivalente a 1:50.000", "Inválida para mapas ambientais"],
        correct: 1,
        explanation: "Quanto MAIOR o denominador da escala, MENOR (mais 'pequena') é a escala — abrange área maior, com menos detalhes. 1:1.000.000 é uma escala pequena, típica de mapas regionais/nacionais."
      },
      {
        question: "O sistema utilizado pelo INPE para monitorar o desmatamento na Amazônia por sensoriamento remoto é conhecido como:",
        options: ["SIRGAS", "PRODES/DETER", "SNUC", "SISNAMA"],
        correct: 1,
        explanation: "PRODES (monitoramento anual) e DETER (detecção quase em tempo real) são os sistemas do INPE baseados em sensoriamento remoto para monitorar o desmatamento na Amazônia."
      }
    ],
    mnemonics: [
      {
        title: "PLiPo – Vetorial vs RaPi – Raster",
        text: "Dados VETORIAIS são P-Li-Po: Pontos, Linhas, Polígonos (geometrias precisas). Dados RASTER são como uma foto: Ra-Pi = Raster é Pixel (células com valores). Pense: 'PLiPo é Vetor, Pixel é Raster'. Vetorial = vetor matemático (coordenadas). Raster = rastro de imagem (pixels)."
      }
    ]
  }
);

// ============================================================
// MODULE 5: Drenagem Urbana
// ============================================================
window.studyModules.push(
  {
    id: "drenagem",
    title: "Drenagem Urbana",
    icon: "🌊",
    category: "especificos",
    color: "#1d4ed8",
    summary: [
      { emoji: "🌧️", text: "Drenagem urbana: sistema de coleta e condução de ÁGUAS PLUVIAIS (chuva) nas cidades, evitando alagamentos e enchentes.", highlight: true },
      { emoji: "📍", text: "MICRODRENAGEM: sistema LOCAL de coleta. Componentes: sarjetas (canaletas junto ao meio-fio), bocas de lobo (captação), tubulações de ligação, poços de visita e galerias.", highlight: false },
      { emoji: "📏", text: "Dimensionamento da microdrenagem: tempo de retorno (TR) de 2 a 10 anos. Isso significa que o sistema é projetado para suportar chuvas que ocorrem, em média, a cada 2 a 10 anos.", highlight: false },
      { emoji: "🌊", text: "MACRODRENAGEM: grandes obras hidráulicas para rios e córregos urbanos. Canais abertos e fechados, bacias de detenção (piscões), barragens.", highlight: false },
      { emoji: "⏰", text: "Dimensionamento da macrodrenagem: tempo de retorno de 25 a 100 anos. Obras maiores exigem projeto para eventos mais raros e intensos.", highlight: false },
      { emoji: "⚠️", text: "Impacto da urbanização: impermeabilização do solo (asfalto, concreto) → aumento do escoamento superficial → redução da infiltração → enchentes e alagamentos mais frequentes.", highlight: true },
      { emoji: "🌿", text: "DRENAGEM SUSTENTÁVEL (técnicas compensatórias): buscam COMPENSAR os efeitos da impermeabilização, favorecendo a infiltração e a retenção da água no local.", highlight: true },
      { emoji: "🚧", text: "Pavimentos permeáveis: permitem a infiltração da água através da superfície pavimentada (blocos intertravados, asfalto poroso).", highlight: false },
      { emoji: "🌻", text: "Jardins de chuva (rain gardens): depressoes ajardinadas que coletam, filtram e infiltram a água pluvial.", highlight: false },
      { emoji: "🏢", text: "Telhados verdes: cobertura vegetal sobre edifícios que retarda o escoamento e promove evaporação. Também oferece isolamento térmico.", highlight: false },
      { emoji: "🕳️", text: "Trincheiras de infiltração: valas preenchidas com brita que armazenam e infiltram a água pluvial no solo.", highlight: false },
      { emoji: "🏞️", text: "Bacias de retenção: reservatórios que armazenam temporariamente a água da chuva, liberando-a lentamente para o sistema de drenagem.", highlight: false },
      { emoji: "🚨", text: "SISTEMA SEPARADOR ABSOLUTO: esgoto e chuva em tubulações SEPARADAS. É o sistema adotado oficialmente no Brasil.", highlight: true },
      { emoji: "🔄", text: "SISTEMA UNITÁRIO (misto): esgoto + água pluvial na MESMA tubulação. Problema: em dias de chuva forte, sobrecarrega a ETE e causa extravasamento de esgoto.", highlight: true }
    ],
    flashcards: [
      { front: "Qual a diferença entre microdrenagem e macrodrenagem?", back: "MICRODRENAGEM: sistema local (sarjetas, bocas de lobo, galerias), TR 2-10 anos. MACRODRENAGEM: grandes obras (canais, piscões, barragens), TR 25-100 anos." },
      { front: "Quais os componentes da microdrenagem urbana?", back: "Sarjetas (canaletas no meio-fio), bocas de lobo (captação), tubulações de ligação, poços de visita (inspeção/manutenção) e galerias (tubulações principais)." },
      { front: "Qual o tempo de retorno (TR) usado no dimensionamento da MACRODRENAGEM?", back: "De 25 a 100 anos — como são obras maiores e mais caras, são projetadas para suportar eventos de chuva mais raros e intensos que a microdrenagem (TR de 2 a 10 anos)." },
      { front: "Cite 3 técnicas de drenagem sustentável (compensatórias).", back: "Pavimentos permeáveis, jardins de chuva (rain gardens), telhados verdes, trincheiras de infiltração ou bacias de retenção (qualquer 3 dessas)." }
    ],
    quiz: [
      {
        question: "O sistema de drenagem oficialmente adotado no Brasil, onde esgoto e chuva seguem por tubulações separadas, é chamado de:",
        options: [
          "Sistema unitário",
          "Sistema misto",
          "Sistema separador absoluto",
          "Sistema combinado"
        ],
        correct: 2,
        explanation: "O Brasil adota oficialmente o sistema SEPARADOR ABSOLUTO: esgoto em uma rede, água pluvial em outra. Sistema unitário, misto e combinado são sinônimos do sistema onde tudo vai junto."
      },
      {
        question: "O sistema de drenagem em que esgoto e água pluvial correm pela MESMA tubulação, sobrecarregando a ETE em dias de chuva forte, é chamado de:",
        options: ["Sistema separador absoluto", "Sistema unitário (misto)", "Sistema de microdrenagem", "Sistema de macrodrenagem"],
        correct: 1,
        explanation: "O sistema UNITÁRIO (ou misto) conduz esgoto e água pluvial na mesma tubulação, o que pode causar extravasamento de esgoto em dias de chuva intensa — por isso o Brasil adota oficialmente o sistema separador absoluto."
      },
      {
        question: "Pavimentos permeáveis e jardins de chuva são exemplos de:",
        options: ["Macrodrenagem convencional", "Técnicas de drenagem sustentável (compensatórias)", "Sistemas de esgotamento sanitário", "Componentes da microdrenagem tradicional"],
        correct: 1,
        explanation: "São técnicas compensatórias de drenagem sustentável, que buscam favorecer a infiltração e retenção da água no local, compensando os efeitos da impermeabilização urbana."
      },
      {
        question: "A impermeabilização do solo causada pela urbanização (asfalto, concreto) tem como consequência direta:",
        options: ["Aumento da infiltração de água no solo", "Redução do escoamento superficial", "Aumento do escoamento superficial e redução da infiltração", "Nenhum impacto significativo no ciclo hidrológico"],
        correct: 2,
        explanation: "A impermeabilização do solo urbano aumenta o escoamento superficial (a água não infiltra, escoa pela superfície) e reduz a infiltração, tornando enchentes e alagamentos mais frequentes."
      }
    ],
    mnemonics: [
      {
        title: "SaBo-TuPo-Ga – Microdrenagem",
        text: "Componentes da microdrenagem em ordem de fluxo: SArjeta → BOca de lobo → TUbulação de ligação → POço de visita → GAleria."
      }
    ]
  }
);

// ============================================================
// MODULE 6: Especies Exoticas Invasoras
// ============================================================
window.studyModules.push(
  {
    id: "especies_invasoras",
    title: "Espécies Exóticas Invasoras e Viveiros Florestais",
    icon: "🐛",
    category: "especificos",
    color: "#b91c1c",
    summary: [
      { emoji: "🌿", text: "Espécie NATIVA: originária do ecossistema onde é encontrada. Faz parte naturalmente da fauna/flora local.", highlight: false },
      { emoji: "✈️", text: "Espécie EXÓTICA: introduzida FORA da sua área de distribuição natural. Pode ou não causar problemas.", highlight: false },
      { emoji: "⚠️", text: "Espécie EXÓTICA INVASORA: exótica que se reproduz e espalha de forma descontrolada, AMEAÇANDO ecossistemas nativos, habitats e outras espécies.", highlight: true },
      { emoji: "🚨", text: "É a 2ª MAIOR causa de perda de biodiversidade no mundo, ficando atrás apenas da destruição/fragmentação de habitats.", highlight: true },
      { emoji: "🐌", text: "Caramujo-gigante-africano (Achatina fulica): moluscóide introduzido para cultivo alimentar. Hospedeiro de parasitas (meningite eosinofílica). Sem predador natural no Brasil.", highlight: false },
      { emoji: "🌾", text: "Capim-gordura (Melinis minutiflora): gramínea africana que domina áreas de Cerrado, impedindo regeneração de espécies nativas e aumentando risco de incêndios.", highlight: false },
      { emoji: "🌲", text: "Pinus e Eucalyptus: árvores exóticas que invadem áreas de campo e restinga no sul e sudeste do Brasil. Pinus é especialmente problemático pela dispersão de sementes pelo vento.", highlight: false },
      { emoji: "🐗", text: "Javali (Sus scrofa): mamífero europeu que destrói lavouras, degrada solo e ameaça fauna nativa. Permitida a caça controlada (IN IBAMA 03/2013).", highlight: false },
      { emoji: "🐚", text: "Mexilhão-dourado (Limnoperna fortunei): molusco asiático trazido por água de lastro de navios. Obstrói tubulações de usinas hidrelétricas e altera ecossistemas aquáticos.", highlight: false },
      { emoji: "🚢", text: "Formas de introdução: INTENCIONAL (agricultura, silvicultura, paisagismo, pets) e ACIDENTAL (água de lastro de navios, contaminação de sementes, transporte de cargas).", highlight: true },
      { emoji: "🛡️", text: "Manejo: 1º PREVENÇÃO (controle de importação, quarentena), 2º DETECÇÃO PRECOCE + resposta rápida, 3º CONTROLE (mecânico, químico, biológico), 4º ERRADICAÇÃO (quando possível).", highlight: true },
      { emoji: "🌱", text: "VIVEIROS FLORESTAIS: produzem mudas de espécies NATIVAS para restauração ecológica de APPs e Reserva Legal.", highlight: true },
      { emoji: "🌰", text: "Coleta de sementes: deve-se coletar de MATRIZES DIVERSAS (várias árvores-mãe) para garantir variabilidade genética. Respeitar épocas de frutificação de cada espécie.", highlight: false },
      { emoji: "🏡", text: "Tipos de viveiro: a céu aberto (sol pleno, mais rústico) e telado/sombreado (sombrite, para espécies que precisam de sombra na fase inicial).", highlight: false },
      { emoji: "🔄", text: "Etapas do viveiro: COLETA de sementes → BENEFICIAMENTO → SEMEADURA → REPICAGEM (transplante para recipientes maiores) → RUSTIFICAÇÃO (adaptação ao sol pleno) → EXPEDIÇÃO (envio ao campo).", highlight: true },
      { emoji: "🌳", text: "A rustificação é essencial: as mudas são gradualmente expostas a mais sol e menos irrigação para se adaptarem às condições reais do campo antes do plantio.", highlight: false }
    ],
    flashcards: [
      { front: "Qual a diferença entre espécie nativa, exótica e exótica invasora?", back: "NATIVA: originária do ecossistema local. EXÓTICA: introduzida fora da área natural. EXÓTICA INVASORA: exótica que se reproduz descontroladamente e ameaça ecossistemas nativos." },
      { front: "Quais são as 4 etapas do manejo de espécies exóticas invasoras, em ordem de prioridade?", back: "1º Prevenção (controle de importação, quarentena), 2º Detecção precoce + resposta rápida, 3º Controle (mecânico, químico, biológico), 4º Erradicação (quando possível). A prevenção é sempre a opção mais eficaz e barata." },
      { front: "Por que se deve coletar sementes de MATRIZES DIVERSAS em um viveiro florestal?", back: "Para garantir VARIABILIDADE GENÉTICA das mudas produzidas, evitando problemas como endogamia e aumentando a resiliência da vegetação restaurada." },
      { front: "O que é a etapa de RUSTIFICAÇÃO em um viveiro florestal?", back: "É a adaptação gradual das mudas a mais sol e menos irrigação, preparando-as para as condições reais de campo antes do plantio definitivo." }
    ],
    quiz: [
      {
        question: "As espécies exóticas invasoras representam qual posição entre as causas de perda de biodiversidade no mundo?",
        options: ["1ª maior causa", "2ª maior causa", "3ª maior causa", "5ª maior causa"],
        correct: 1,
        explanation: "Espécies exóticas invasoras são a 2ª maior causa de perda de biodiversidade, ficando atrás apenas da destruição e fragmentação de habitats."
      },
      {
        question: "O mexilhão-dourado (Limnoperna fortunei), espécie exótica invasora introduzida por água de lastro de navios, causa principalmente:",
        options: ["Destruição de lavouras", "Obstrução de tubulações de usinas hidrelétricas e alteração de ecossistemas aquáticos", "Incêndios florestais", "Contaminação do ar atmosférico"],
        correct: 1,
        explanation: "O mexilhão-dourado é um molusco asiático que se prolifera em ambientes aquáticos, obstruindo tubulações de usinas e sistemas de captação de água, além de alterar o ecossistema local."
      },
      {
        question: "Assinale a sequência CORRETA de etapas de um viveiro florestal:",
        options: [
          "Repicagem → Coleta → Semeadura → Rustificação → Expedição",
          "Coleta → Beneficiamento → Semeadura → Repicagem → Rustificação → Expedição",
          "Semeadura → Coleta → Rustificação → Repicagem → Expedição",
          "Expedição → Rustificação → Repicagem → Semeadura → Coleta"
        ],
        correct: 1,
        explanation: "A sequência correta é: Coleta de sementes → Beneficiamento → Semeadura → Repicagem (transplante) → Rustificação (adaptação ao sol pleno) → Expedição (envio ao campo)."
      },
      {
        question: "As formas de introdução de espécies exóticas podem ser classificadas como:",
        options: ["Apenas intencionais", "Apenas acidentais", "Intencionais (agricultura, paisagismo) e acidentais (água de lastro, contaminação de cargas)", "Somente por meio de importação legal"],
        correct: 2,
        explanation: "As espécies exóticas podem ser introduzidas de forma INTENCIONAL (agricultura, silvicultura, paisagismo, animais de estimação) ou ACIDENTAL (água de lastro de navios, contaminação de sementes/cargas)."
      }
    ],
    mnemonics: [
      {
        title: "PREDCOE – Manejo de Invasoras",
        text: "Ordem de prioridade no manejo: PREvenção → Detecção precoce → COntrole → Erradicação. Mnemônico: 'PREfiro DEtectar antes de COlocar pra fora (Erradicar)'. A prevenção é SEMPRE a melhor e mais barata opção. Erradicação é o último recurso e raramente é viável."
      }
    ]
  }
);

// ============================================================
// MODULE 7: Reúso e Águas Subterrâneas
// ============================================================
window.studyModules.push({
    id: "saneamento_complementar",
    title: "Reúso de Água e Águas Subterrâneas",
    icon: "🚰",
    category: "especificos",
    color: "#059669",
    summary: [
      { emoji: "🔄", text: "REÚSO DE ÁGUA: Consiste no aproveitamento de águas residuais (esgoto tratado). Pode ser Potável (direto/indireto) ou Não-Potável (indústria, irrigação, lavagem de ruas).", highlight: true },
      { emoji: "🏭", text: "APLICAÇÕES DO REÚSO: Fortemente estimulado para fins urbanos não potáveis (Rega de parques, desobstrução de esgotos, combate a incêndios) e industriais (torres de arrefecimento).", highlight: false },
      { emoji: "🕳️", text: "ÁGUAS SUBTERRÂNEAS (POÇOS): A captação é feita através de poços freáticos (rasos/cacimba) ou poços tubulares profundos (artesianos/semi-artesianos).", highlight: true },
      { emoji: "🛡️", text: "CUIDADOS SANITÁRIOS: Poços rasos estão altamente suscetíveis a contaminação por fossas negras ou lixeiras. O raio de proteção sanitária é vital.", highlight: false },
      { emoji: "📝", text: "INFRAÇÕES ADMINISTRATIVAS: Ações e omissões que violam as regras ambientais. As sanções vão de advertências e multas à demolição de obras, conforme o Decreto 6.514/08.", highlight: true },
      { emoji: "💧", text: "REÚSO POTÁVEL DIRETO: a água de reúso é encaminhada diretamente da ETE avançada para o sistema de abastecimento, sem passar por um corpo hídrico intermediário. Ainda raro no Brasil, exige tratamento terciário rigoroso.", highlight: true },
      { emoji: "🌊", text: "REÚSO POTÁVEL INDIRETO: o efluente tratado é lançado em um corpo hídrico (rio, aquífero) e, posteriormente, captado novamente a jusante para tratamento e abastecimento.", highlight: false },
      { emoji: "🕳️", text: "POÇO FREÁTICO (raso/cacimba): capta água do primeiro lençol freático, mais próximo da superfície. Mais suscetível à contaminação por fontes próximas (fossas, lixões).", highlight: true },
      { emoji: "⛏️", text: "POÇO ARTESIANO: poço tubular profundo que capta água de um aquífero CONFINADO (sob pressão). A água pode jorrar naturalmente até a superfície, sem necessidade de bombeamento.", highlight: true },
      { emoji: "⚙️", text: "POÇO SEMI-ARTESIANO: também capta água de aquífero confinado, mas a pressão não é suficiente para a água jorrar sozinha — é necessário bombeamento para trazê-la à superfície.", highlight: false },
      { emoji: "🛡️", text: "Raio de proteção sanitária: distância mínima de segurança entre um poço e possíveis fontes de contaminação (fossas negras, lixeiras, currais), para evitar contaminação do lençol freático.", highlight: false },
      { emoji: "📋", text: "Decreto Federal nº 6.514/2008: regulamenta as infrações e sanções administrativas ambientais, prevendo penalidades que vão de advertência e multa até embargo de obra/atividade, suspensão de venda e demolição de obra.", highlight: true }
    ],
    flashcards: [
      { front: "O que é um poço artesiano?", back: "É um poço tubular profundo que capta água de um aquífero confinado. A pressão natural faz a água jorrar até à superfície sem necessidade de bomba." },
      { front: "Qual a diferença entre Reúso Direto e Indireto de água?", back: "Direto: a água tratada é encaminhada diretamente da ETE para o local de reutilização. Indireto: a água tratada é lançada num rio/lago (corpo recetor) e captada novamente a jusante." },
      { front: "Qual a diferença entre poço freático e poço artesiano?", back: "POÇO FREÁTICO (raso/cacimba): capta água do primeiro lençol, mais raso e suscetível à contaminação. POÇO ARTESIANO: poço tubular profundo em aquífero confinado, cuja pressão natural pode fazer a água jorrar sem bombeamento." },
      { front: "Quais são as sanções administrativas ambientais previstas no Decreto 6.514/2008?", back: "Advertência, multa simples ou diária, apreensão, embargo de obra ou atividade, suspensão de venda, e demolição de obra, entre outras, aplicadas conforme a gravidade da infração." }
    ],
    quiz: [
      {
        question: "Na gestão do saneamento e recursos hídricos, a água proveniente de ETEs que é utilizada para lavar ruas e irrigar jardins públicos constitui um exemplo de:",
        options: [
          "Reúso potável indireto",
          "Reúso não potável para fins urbanos",
          "Reciclagem primária de rejeitos",
          "Outorga de lançamento"
        ],
        correct: 1,
        explanation: "A utilização de efluentes tratados (esgoto) para lavagem de logradouros ou rega constitui Reúso Não Potável para fins urbanos, reduzindo a pressão sobre a água potável."
      },
      {
        question: "Um poço tubular profundo que capta água de um aquífero confinado, cuja pressão natural faz a água jorrar até a superfície sem necessidade de bomba, é chamado de:",
        options: ["Poço freático", "Poço artesiano", "Cacimba", "Poço semi-artesiano"],
        correct: 1,
        explanation: "O poço ARTESIANO capta água de aquífero confinado sob pressão suficiente para que a água jorre naturalmente. Se a pressão não for suficiente, é chamado de semi-artesiano (exige bombeamento)."
      },
      {
        question: "Qual tipo de poço está mais suscetível à contaminação por fossas negras e lixeiras próximas?",
        options: ["Poço artesiano", "Poço semi-artesiano", "Poço freático (raso/cacimba)", "Nenhum poço está sujeito a contaminação"],
        correct: 2,
        explanation: "O poço freático (raso, tipo cacimba) capta água do primeiro lençol freático, mais próximo da superfície, e por isso está mais exposto à contaminação por fontes próximas."
      },
      {
        question: "A água de reúso lançada em um rio e captada novamente a jusante para tratamento e abastecimento caracteriza:",
        options: ["Reúso potável direto", "Reúso potável indireto", "Reúso não potável", "Descarte final de efluente"],
        correct: 1,
        explanation: "No reúso potável INDIRETO, o efluente tratado é lançado em um corpo hídrico intermediário antes de ser captado novamente para tratamento e abastecimento — diferente do reúso direto, sem esse intermediário."
      },
      {
        question: "Segundo o Decreto nº 6.514/2008, uma sanção administrativa ambiental aplicável a uma infração grave pode incluir:",
        options: ["Apenas advertência verbal", "Embargo de obra/atividade e até demolição", "Somente prisão do infrator", "Nenhuma sanção, apenas orientação"],
        correct: 1,
        explanation: "O Decreto 6.514/2008 prevê um rol de sanções administrativas que vão de advertência e multa até embargo de obra/atividade, suspensão de venda e demolição de obra, conforme a gravidade da infração."
      }
    ],
    mnemonics: [
      { title: "Poços: 'Freático é raso e de risco, Artesiano jorra sozinho'", text: "🕳️ FREÁTICO = raso, perto da superfície, mais fácil de contaminar. ARTESIANO = fundo, aquífero confinado, a água JORRA sozinha pela pressão. Se precisa de bomba, é SEMI-artesiano — 'semi' de 'sem impulso próprio suficiente'." },
      { title: "Reúso: 'Direto não passa por fora, Indireto dá uma volta pelo rio'", text: "🔄 REÚSO DIRETO: da ETE direto pro uso, sem passar por rio/lago. REÚSO INDIRETO: passa por um corpo d'água antes de ser captado de novo. 'INdireto = INtervalo no meio do caminho.'" }
    ]
});