const syllabusData = {
    gerais: [
        { id: "g1", title: "Ortografia e acentuação", completed: false },
        { id: "g2", title: "Emprego do sinal indicativo de crase", completed: false },
        { id: "g3", title: "Compreensão e interpretação de textos", completed: false },
        { id: "g4", title: "Morfossintaxe e Estrutura de palavras", completed: false },
        { id: "g5", title: "Concordância e regência (nominal e verbal)", completed: false },
        { id: "g6", title: "Raciocínio Lógico (Estrutura lógica, dedução)", completed: false },
        { id: "g7", title: "Proporcionalidade e porcentagem", completed: false },
        { id: "g8", title: "Noções de Estatística (tendência central, dispersão)", completed: false },
        { id: "g9", title: "Semântica, Discurso e Redação", completed: false },
        { id: "g10", title: "Raciocínio Sequencial e Espacial", completed: false }
    ],
    especificos: [
        { id: "e1", title: "Lei nº 6.938/1981 (Política Nacional do Meio Ambiente)", completed: false },
        { id: "e2", title: "Lei nº 15.190/2025 (Licenciamento Ambiental)", completed: false },
        { id: "e3", title: "Lei nº 9.985/2000 (SNUC - Sistema Nacional de UCs)", completed: false },
        { id: "e4", title: "Lei nº 12.651/2012 (Código Florestal)", completed: false },
        { id: "e5", title: "Lei nº 12.305/2010 (Política Nac. Resíduos Sólidos)", completed: false },
        { id: "e6", title: "Saneamento Ambiental e Qualidade da Água (Lei 11.445/07)", completed: false },
        { id: "e7", title: "Tratamento de Água e Esgoto (Resoluções CONAMA)", completed: false },
        { id: "e8", title: "Manejo e destino de resíduos sólidos (aterros, compostagem)", completed: false },
        { id: "e9", title: "Geoprocessamento básico e leitura de mapas", completed: false },
        { id: "e10", title: "Drenagem urbana (macro e microdrenagem)", completed: false },
        { id: "e11", title: "Espécies exóticas invasoras e viveiros", completed: false },
        { id: "e12", title: "Lei de Crimes Ambientais (Lei 9.605/98)", completed: false },
        { id: "e13", title: "Educação Ambiental e Recursos Hídricos", completed: false },
        { id: "e14", title: "Resoluções CONAMA (01/86 e afins)", completed: false },
        { id: "e15", title: "Saneamento: Reúso e Águas Subterrâneas", completed: false }
    ]
};

const scheduleData = [
    { 
        week: 1, 
        theme: "Bases Ambientais e Português", 
        tasks: [
            "Estudar Ortografia e Crase", 
            "Ler Lei nº 6.938/1981 (PNMA)", 
            "Fazer 15 questões de português"
        ] 
    },
    { 
        week: 2, 
        theme: "Unidades de Conservação", 
        tasks: [
            "Treinar Interpretação de Textos", 
            "Estudar Lei nº 9.985/2000 (SNUC)", 
            "Revisar os princípios da PNMA"
        ] 
    },
    { 
        week: 3, 
        theme: "Saneamento e Lógica", 
        tasks: [
            "Regra de Três, Proporcionalidade e Porcentagem", 
            "Saneamento Básico (Lei 11.445/07)", 
            "Exercícios de raciocínio lógico"
        ] 
    },
    { 
        week: 4, 
        theme: "Código Florestal e Redação", 
        tasks: [
            "Ler Lei 12.651/2012 (Código Florestal)", 
            "Escrever 1ª Redação (Tema: Desafios do Saneamento)", 
            "Revisar o SNUC"
        ] 
    },
    { 
        week: 5, 
        theme: "Resíduos Sólidos e Estatística", 
        tasks: [
            "Estatística: Média, Moda, Mediana", 
            "Lei 12.305/2010 (PNRS)", 
            "Praticar gráficos e tabelas"
        ] 
    },
    { 
        week: 6, 
        theme: "Geoprocessamento e Gramática", 
        tasks: [
            "Morfossintaxe, Concordância e Regência", 
            "Noções de Geoprocessamento, GPS e Mapas", 
            "Revisão sobre Resíduos Sólidos"
        ] 
    },
    { 
        week: 7, 
        theme: "Água e Drenagem", 
        tasks: [
            "Sistemas de Tratamento de água e esgoto", 
            "Drenagem urbana (macro e microdrenagem)", 
            "Escrever 2ª Redação (Tema: Lixo Urbano)"
        ] 
    },
    { 
        week: 8, 
        theme: "Espécies e Licenciamento", 
        tasks: [
            "Espécies exóticas invasoras e gestão de viveiros", 
            "Lei 15.190/2025 (Licenciamento Ambiental)", 
            "Bateria de 30 questões de Conhecimentos Específicos"
        ] 
    },
    { 
        week: 9, 
        theme: "Revisão Geral e Simulados", 
        tasks: [
            "Fazer Simulado 1 Completo (50 questões)", 
            "Corrigir e revisar erros do simulado", 
            "Escrever 3ª Redação (Tema: Prevenção a Incêndios Florestais)"
        ] 
    },
    { 
        week: 10, 
        theme: "Reta Final", 
        tasks: [
            "Fazer Simulado 2 Completo (50 questões)", 
            "Revisão de Legislação e prazos (leitura seca)", 
            "Descanso e preparação mental para a prova"
        ] 
    }
];

const essayTopics = [
    { title: "Os desafios do saneamento básico e seus impactos na saúde pública paulista." },
    { title: "A importância do Sistema Nacional de Unidades de Conservação (SNUC) para a preservação da biodiversidade." },
    { title: "Gestão de resíduos sólidos em áreas urbanas: o papel da sociedade e do Estado." },
    { title: "O uso de geotecnologias na prevenção e combate a incêndios florestais." },
    { title: "Espécies exóticas invasoras: ameaças aos ecossistemas nativos e formas de controle." }
];

// ============================================================
// MODO RELÂMPAGO — Cronograma de revisão total em 1 dia
// (Os IDs em "modules" apontam para window.studyModules)
// ============================================================
const lightningSchedule = [
    { time: "08:00 – 08:35", type: "gerais", title: "Bloco A — Português Base", modules: ["ortografia", "crase", "interpretacao"] },
    { time: "08:35 – 08:45", type: "pausa", title: "Pausa curta", modules: [] },
    { time: "08:45 – 09:20", type: "gerais", title: "Bloco B — Português Avançado", modules: ["morfossintaxe", "concordancia", "semantica"] },
    { time: "09:20 – 09:30", type: "pausa", title: "Pausa curta", modules: [] },
    { time: "09:30 – 10:10", type: "gerais", title: "Bloco C — Lógica e Matemática", modules: ["logica", "proporcionalidade", "estatistica", "raciocinio_espacial"] },
    { time: "10:10 – 10:25", type: "pausa", title: "Pausa longa (café)", modules: [] },
    { time: "10:25 – 11:00", type: "especificos", title: "Bloco D — Legislação Base I", modules: ["pnma", "snuc"] },
    { time: "11:00 – 11:35", type: "especificos", title: "Bloco E — Legislação Base II", modules: ["codigo_florestal", "licenciamento"] },
    { time: "11:35 – 11:45", type: "pausa", title: "Pausa curta", modules: [] },
    { time: "11:45 – 12:25", type: "especificos", title: "Bloco F — Legislação Complementar", modules: ["pnrs", "saneamento", "crimes_ambientais", "politicas_conama"] },
    { time: "12:25 – 13:25", type: "pausa", title: "Almoço + descanso real (sem tela)", modules: [] },
    { time: "13:25 – 14:00", type: "especificos", title: "Bloco G — Saneamento Técnico I", modules: ["tratamento_agua", "tratamento_esgoto"] },
    { time: "14:00 – 14:10", type: "pausa", title: "Pausa curta", modules: [] },
    { time: "14:10 – 14:45", type: "especificos", title: "Bloco H — Saneamento Técnico II", modules: ["residuos_manejo", "drenagem"] },
    { time: "14:45 – 15:00", type: "pausa", title: "Pausa longa", modules: [] },
    { time: "15:00 – 15:40", type: "especificos", title: "Bloco I — Campo e Geoprocessamento", modules: ["geoprocessamento", "especies_invasoras", "saneamento_complementar"] },
    { time: "15:40 – 15:55", type: "pausa", title: "Pausa mental — alongue, beba água", modules: [] },
    { time: "15:55 – 17:00", type: "simulado", title: "🎯 SIMULADO RELÂMPAGO GERAL (todas as matérias)", modules: [] },
    { time: "17:00 – 17:25", type: "revisao", title: "Correção do simulado — revisar SÓ o que errou", modules: [] },
    { time: "17:25 – 17:50", type: "revisao", title: "Releitura da Cola Definitiva (ultra-resumo)", modules: [] },
    { time: "17:50 – 18:10", type: "revisao", title: "Revisão de todos os mnemônicos", modules: [] },
    { time: "18:10 em diante", type: "descanso", title: "Encerrar. Nada de conteúdo novo — alongar, desligar telas e dormir cedo.", modules: [] }
];

// Dicas e truques agrupados por momento (véspera, técnica de prova, memorização, dia da prova)
const lightningTips = [
    {
        icon: "🌙",
        title: "Véspera da prova (29/08)",
        tips: [
            "Zero conteúdo novo. Hoje é só revisão leve da Cola Definitiva e dos mnemônicos — nada de abrir assunto que você nunca viu.",
            "Refaça o Simulado Relâmpago 1x, só para manter o cérebro \"ligado\" no formato de prova, sem cobrar nota.",
            "Separe hoje à noite: documento oficial com foto, caneta esferográfica preta, comprovante de inscrição e o endereço exato do local de prova.",
            "Durma pelo menos 7–8h. Sono ruim derruba memória e atenção mais do que qualquer hora extra de estudo.",
            "Evite maratonar Reels/TikTok à noite — a rolagem contínua deixa a mente agitada e prejudica o sono."
        ]
    },
    {
        icon: "🎯",
        title: "Técnicas para a prova objetiva",
        tips: [
            "Leia o comando da questão duas vezes antes das alternativas — grande parte do erro é interpretação, não falta de conteúdo.",
            "Desconfie de alternativas com palavras absolutas: \"sempre\", \"nunca\", \"exclusivamente\", \"em qualquer hipótese\" costumam estar erradas em Direito e Legislação.",
            "Elimine primeiro as alternativas absurdas. Restando 2, compare palavra por palavra — a diferença geralmente está em um detalhe técnico (prazo, órgão competente, tipo de UC etc.).",
            "Faça 2 rodadas: 1ª rodada só responde o que sabe de cara; 2ª rodada volta nas marcadas com dúvida. Isso evita travar o tempo em uma questão só.",
            "Gestão de tempo: divida o tempo total pelo nº de questões e dê no máximo ~2 min por questão na 1ª rodada. Sobrou tempo? Use na 2ª rodada.",
            "Confira no edital completo se há desconto por erro (pontuação negativa). Se não houver, NUNCA deixe questão em branco — chute com base na eliminação.",
            "Em questões de Legislação/CONAMA, o examinador adora trocar números (prazos, percentuais, categorias) — releia com atenção redobrada os valores citados."
        ]
    },
    {
        icon: "🧠",
        title: "Memorização relâmpago (técnicas de estudo acelerado)",
        tips: [
            "Recall ativo > releitura passiva: feche o resumo e tente recitar em voz alta o que lembra antes de checar. Isso fixa muito mais que reler 5x.",
            "Técnica Feynman: explique o tópico como se estivesse ensinando para alguém leigo. Se travar, é sinal de que precisa reforçar aquele ponto.",
            "Use os mnemônicos da plataforma como \"gancho\" — eles existem justamente para recuperar rápido a informação na hora da prova.",
            "A cada 90 minutos de estudo, faça um teste rápido (flashcards ou quiz) do que acabou de ver — a revisão logo após aprender é o que mais retém.",
            "Estude por blocos temáticos (como no cronograma do dia) em vez de pular entre assuntos aleatórios — o cérebro associa melhor conteúdo agrupado.",
            "Grife mentalmente (ou em voz alta) os números e siglas: prazos, percentuais, categorias de UC, classes de resíduos — são o alvo preferido das bancas."
        ]
    },
    {
        icon: "📅",
        title: "Dia da prova — 30/08/2026, período da TARDE, São Paulo/SP",
        tips: [
            "Cargo Técnico (Curso Técnico de Nível Médio) faz prova no período da TARDE — confirme o horário exato e o endereço no seu cartão de confirmação de inscrição.",
            "Chegue com folga (pelo menos 1h de antecedência) — trânsito e fila de identificação em concursos grandes podem atrasar.",
              "Leve documento oficial com foto (original), caneta esferográfica de tinta preta e o comprovante de inscrição — confira a lista completa de itens permitidos/proibidos no edital.",
            "Faça uma refeição leve antes da prova — nada pesado que dê sono, nada tão de leve que dê fome no meio da prova.",
            "Nos primeiros minutos, faça uma \"varredura relâmpago\": passe os olhos em todas as questões, responda primeiro as que domina, para render moral e não perder tempo travando em uma difícil logo no início.",
            "Respire. Faltam poucos dias, mas você revisou o edital inteiro — confie no que treinou aqui na plataforma."
        ]
    }
];