window.studyModules = window.studyModules || [];

// ============================================================
// MODULE 1: Ortografia e Acentuacao
// ============================================================
window.studyModules.push(
  {
    id: "ortografia",
    title: "Ortografia e Acentuação",
    icon: "✏️",
    category: "gerais",
    color: "#6366f1",
    summary: [
      { emoji: "📖", text: "O Novo Acordo Ortográfico (2009) alterou regras de acentuação e uso do hífen no português brasileiro. É fundamental conhecer essas mudanças para não cair em pegadinhas.", highlight: true },
      { emoji: "➖", text: "HÍFEN — Usa-se hífen quando o prefixo termina na MESMA vogal que inicia o segundo elemento: anti-inflamatório, micro-ondas. Quando as vogais são DIFERENTES, junta tudo: autoescola, antiaéreo.", highlight: false },
      { emoji: "➖", text: "HÍFEN com BEM e MAL — 'Bem' quase sempre leva hífen: bem-vindo, bem-estar. 'Mal' só leva hífen antes de vogal, H ou L: mal-estar, mal-humorado. Mas: malcriado, malfeito.", highlight: false },
      { emoji: "⭐", text: "OXITONAS — Acentuam-se as terminadas em A(s), E(s), O(s), EM, ENS: café, cipó, refém, parabéns.", highlight: false },
      { emoji: "⭐", text: "PAROXÍTONAS — Acentuam-se as que NÃO terminam em A(s), E(s), O(s), EM, ENS: fácil, órfão, álbum, tórax, júri. Regra oposta à das oxítonas!", highlight: false },
      { emoji: "⭐", text: "PROPAROXÍTONAS — TODAS são acentuadas, sem exceção: lâmpada, árvore, médico.", highlight: true },
      { emoji: "⚠️", text: "DITONGOS ABERTOS — Em paroxítonas, os ditongos abertos EI e OI PERDERAM o acento: ideia (era idéia), heroico (era heróico), assembleia. Mas em oxítonas mantêm: herói, anéis, chapéu.", highlight: true },
      { emoji: "❌", text: "TREMA foi ABOLIDO! Não se usa mais trema em palavras portuguesas: linguica (não lingüiça), frequente, tranquilo. Só permanece em nomes próprios estrangeiros: Müller.", highlight: false },
      { emoji: "🚨", text: "PEGADINHAS CLÁSSICAS: • PRIVILÉGIO (é proparoxítona, TEM acento!) • GRATUITO (dit. fechado UI, NÃO tem acento — 'gratuíto' não existe!) • RUBRICA (paroxítona terminada em A, sem acento — 'rúbrica' é ERRADO)", highlight: true },
      { emoji: "💡", text: "Palavras que geram dúvida: EXCEPCIONAL (com C antes de C), EXCEÇÃO (com Ç), PARALISAR (com S, não Z), PESQUISA (com S), QUIZ (sem acento).", highlight: false }
    ],
    flashcards: [
      { front: "No Novo Acordo Ortográfico, o que aconteceu com o trema?", back: "O trema foi ABOLIDO em palavras portuguesas. Ex: 'frequente' e 'tranquilo' não levam mais trema. Só permanece em nomes próprios estrangeiros (Müller, Hübner)." },
      { front: "A palavra 'ideia' leva acento agudo?", back: "NÃO. Pelo Novo Acordo, ditongos abertos EI e OI em PAROXÍTONAS perderam o acento. 'Ideia', 'heroico', 'assembleia' não são mais acentuadas." },
      { front: "Quando se usa hífen com o prefixo AUTO-?", back: "Usa-se hífen quando o segundo elemento começa com O (mesma vogal) ou H: auto-observação. Nos demais casos, junta: autoescola, autoanálise, autorretrato (dobra R/S)." },
      { front: "Qual a regra de acentuação das proparoxítonas?", back: "TODAS as proparoxítonas são acentuadas, sem exceção. Ex: lâmpada, árvore, médico, oxítona, paroxítona (elas próprias são proparoxítonas!)." },
      { front: "'Bem-vindo' tem hífen. E 'malcriado'?", back: "NÃO tem hífen. 'BEM' quase sempre usa hífen (bem-vindo, bem-estar). 'MAL' só usa hífen antes de vogal, H ou L (mal-estar, mal-humorado). Antes de consoante, junta: malcriado." },
      { front: "'Gratuito' tem acento? Como se pronuncia?", back: "NÃO tem acento. A sílaba tônica é 'tui' (ditongo fechado, como 'muito'). A pronúncia 'gratuíto' com hiato é INCORRETA." },
      { front: "Oxítonas: quais terminações recebem acento?", back: "Oxítonas terminadas em A(s), E(s), O(s), EM e ENS. Exemplos: café, cipó, refém, parabéns, sofá." },
      { front: "A palavra 'rubrica' tem acento?", back: "NÃO. 'Rubrica' é paroxítona terminada em A — não se acentua. A pronúncia correta é ru-BRI-ca. 'Rúbrica' (proparoxítona) é ERRADO." }
    ],
    quiz: [
      {
        question: "Qual das palavras abaixo está grafada CORRETAMENTE após o Novo Acordo Ortográfico?",
        options: ["Idéia", "Assembleia", "Heróico", "Jibóia"],
        correct: 1,
        explanation: "'Assembleia' está correta. Ditongos abertos EI e OI em paroxítonas perderam o acento no Novo Acordo. As demais formas (idéia, heróico, jibóia) são grafias antigas."
      },
      {
        question: "Assinale a alternativa em que o hífen é usado CORRETAMENTE:",
        options: ["Auto-escola", "Anti-inflamatório", "Contra-regra", "Semi-aberto"],
        correct: 1,
        explanation: "'Anti-inflamatório' está correto: prefixo terminado em I + palavra iniciada em I (vogais iguais = hífen). Auto-escola → autoescola. Contra-regra → contrarregra. Semi-aberto → semiaberto."
      },
      {
        question: "Sobre a palavra 'PRIVILÉGIO', é correto afirmar:",
        options: [
          "É paroxítona e não deveria ter acento",
          "É proparoxítona e por isso é acentuada",
          "Perdeu o acento no Novo Acordo Ortográfico",
          "É oxítona e segue a regra de terminação em O"
        ],
        correct: 1,
        explanation: "'Privilégio' é proparoxítona (pri-vi-LÉ-gi-o), e TODAS as proparoxítonas são acentuadas. Não confundir: a sílaba tônica é 'lé'."
      },
      {
        question: "Qual alternativa apresenta TODAS as palavras corretamente grafadas?",
        options: [
          "Lingüiça, freqüente, cinqüenta",
          "Linguica, frequente, cinquenta",
          "Frequênte, lingüiça, cinquenta",
          "Linguica, freqüente, cinqüenta"
        ],
        correct: 1,
        explanation: "O trema foi abolido pelo Novo Acordo. Todas as palavras se escrevem sem trema: linguica, frequente, cinquenta."
      },
      {
        question: "A pronúncia correta de 'GRATUITO' é:",
        options: [
          "gra-tu-í-to (hiato, com acento na sílaba 'í')",
          "gra-TUI-to (ditongo fechado, sem acento)",
          "GRA-tu-í-to (proparoxítona)",
          "gra-tu-i-TO (oxítona)"
        ],
        correct: 1,
        explanation: "'Gratuito' tem ditongo fechado 'ui' na sílaba tônica: gra-TUI-to. A pronúncia 'gratuíto' com hiato é INCORRETA e não existe acento nessa palavra."
      }
    ],
    mnemonics: [
      {
        title: "Proparoxítonas: TODAS TEM!",
        text: "🎤 Lembre da frase: 'O MÉDICO PÁLIDO trouxe a LÂMPADA à ÁRVORE' — perceba que TODAS essas palavras têm acento. Proparoxítona = acento SEMPRE, sem pensar!"
      },
      {
        title: "Paroxítona: Regra CONTRÁRIA da Oxítona",
        text: "🔄 Oxítona acentua A, E, O, EM, ENS. Paroxítona acentua TUDO que NÃO seja A, E, O, EM, ENS. São regras ESPELHO! Grave: 'Oxítona SIM → Paroxítona NÃO' e vice-versa."
      }
    ]
  }
);

// ============================================================
// MODULE 2: Emprego da Crase
// ============================================================
window.studyModules.push(
  {
    id: "crase",
    title: "Emprego da Crase",
    icon: "📐",
    category: "gerais",
    color: "#8b5cf6",
    summary: [
      { emoji: "🔑", text: "CRASE é a fusão (encontro) de dois 'a': a preposição 'a' + o artigo definido feminino 'a'. O sinal gráfico ` é o acento grave (à). Só ocorre antes de palavras FEMININAS!", highlight: true },
      { emoji: "💡", text: "REGRA PRÁTICA (macete do 'AO'): substitua a palavra feminina por uma masculina. Se aparecer 'AO', use crase! Ex: 'Fui à escola' → 'Fui AO colégio' ✔️. 'Vi a menina' → 'Vi O menino' (sem 'ao') ❌.", highlight: true },
      { emoji: "✅", text: "CRASE OBRIGATÓRIA: • Antes de HORAS: 'Às 14h', 'à meia-noite' • Locuções femininas: 'à medida que', 'à noite', 'à vista', 'à toa', 'às vezes', 'à esquerda' • 'À moda de': 'bife à milanesa', 'chutou à (moda de) Pelé'", highlight: false },
      { emoji: "❌", text: "CRASE PROIBIDA: • Antes de VERBOS: 'Comecei a estudar' • Antes de palavras MASCULINAS: 'Andou a cavalo' • Antes de pronomes PESSOAIS ou de TRATAMENTO: 'Disse a ela', 'Refiro-me a Vossa Excelência' • Entre palavras repetidas: 'cara a cara', 'dia a dia'", highlight: true },
      { emoji: "❓", text: "CRASE FACULTATIVA: • Antes de pronomes possessivos femininos: 'Refiro-me a/à sua proposta' • Após 'até': 'Fui até a/à escola' • Antes de nomes de mulheres: 'Dei o livro a/à Maria'", highlight: false },
      { emoji: "🌍", text: "CRASE ANTES DE LUGARES — Use o 'teste do VOLTAR': 'Vou à Bahia' → 'Voltei DA Bahia' (DA = crase). 'Vou a Curitiba' → 'Voltei DE Curitiba' (DE = sem crase). Se 'voltar DE' = sem crase. Se 'voltar DA' = com crase.", highlight: true },
      { emoji: "⚠️", text: "CUIDADO com 'A' + 'AQUELE/AQUELA': a preposição 'a' se funde com o 'a' inicial: àquele, àquela, àquilo. Ex: 'Refiro-me àquele relatório'.", highlight: false }
    ],
    flashcards: [
      { front: "O que é crase?", back: "Crase é a fusão (encontro) de dois sons de 'a': a preposição 'a' exigida pelo verbo/nome + o artigo definido feminino 'a'. O sinal gráfico é o acento grave (à)." },
      { front: "Qual o macete prático para saber se há crase?", back: "Substitua a palavra feminina por uma masculina. Se aparecer 'AO', há crase. Ex: 'Fui ___ praia' → 'Fui AO parque' → 'Fui À praia'. Se der apenas 'O', não há crase." },
      { front: "Usa-se crase antes de verbos?", back: "NUNCA. Antes de verbos não existe artigo, portanto é impossível haver crase. Ex: 'Comecei a estudar', 'Voltou a chover'. Sempre 'a' sem acento grave." },
      { front: "Como saber se há crase antes de nomes de lugares?", back: "Use o teste do VOLTAR: se 'volto DA (lugar)' = crase (à). Se 'volto DE (lugar)' = sem crase. Ex: 'Voltei DA Bahia' → 'Vou à Bahia'. 'Voltei DE São Paulo' → 'Vou a São Paulo'." },
      { front: "Há crase antes de horas?", back: "SIM, sempre! 'Às 8h', 'às 14h30', 'à meia-noite'. Exceto após 'desde', 'entre', 'para', 'até': 'Das 8h às 18h' (mas 'desde as 8h')." },
      { front: "A crase é obrigatória, proibida ou facultativa antes de pronomes possessivos femininos?", back: "FACULTATIVA. Pode-se dizer: 'Refiro-me a sua proposta' OU 'Refiro-me à sua proposta'. Ambas as formas estão corretas." },
      { front: "Há crase em 'cara a cara' e 'dia a dia'?", back: "NÃO. Em expressões formadas por palavras repetidas, não se usa crase: cara a cara, gota a gota, dia a dia, frente a frente, passo a passo." },
      { front: "O que acontece com 'a' + 'aquele/aquela/aquilo'?", back: "A preposição 'a' se funde com o 'a' inicial do pronome demonstrativo, gerando crase: àquele, àquela, àquilo. Ex: 'Assisti àquele filme' (assistir A + aquele)." }
    ],
    quiz: [
      {
        question: "Em qual frase a crase está empregada CORRETAMENTE?",
        options: [
          "Entreguei o relatório à Vossa Excelência.",
          "O fiscal foi à área de preservação.",
          "Ela começou à trabalhar cedo.",
          "Ficaram frente à frente no debate."
        ],
        correct: 1,
        explanation: "'O fiscal foi à área de preservação' — verbo 'ir' exige preposição 'a' + artigo 'a' antes de 'área' (feminino) = crase. As demais: antes de pronome de tratamento = proibida; antes de verbo = proibida; palavras repetidas = proibida."
      },
      {
        question: "Assinale a alternativa em que a crase é PROIBIDA:",
        options: [
          "O técnico referiu-se à Lei do SNUC.",
          "Ele obedeceu às normas ambientais.",
          "Chegou às 8 horas para a fiscalização.",
          "O relatório foi entregue a ela pessoalmente."
        ],
        correct: 3,
        explanation: "Antes de pronomes pessoais (ela, ele, você) não se usa crase, pois eles não admitem artigo. As demais frases têm crase corretamente aplicada."
      },
      {
        question: "Em 'O fiscal foi ___ pé até a nascente, pois recusou ir ___ cavalo', as lacunas são preenchidas, respectivamente, por:",
        options: ["à / a", "a / à", "a / a", "à / à"],
        correct: 2,
        explanation: "'Pé' e 'cavalo' são substantivos masculinos — não podem receber artigo feminino, logo não há crase em nenhum dos casos. Ambas as lacunas ficam apenas com 'a'."
      },
      {
        question: "Assinale a frase em que a crase é FACULTATIVA:",
        options: [
          "Refiro-me à sua conduta em campo.",
          "Cheguei à escola bem cedo.",
          "Entreguei o ofício à diretora.",
          "Ele caminhou à beira do rio."
        ],
        correct: 0,
        explanation: "Antes de pronome possessivo feminino ('sua conduta'), a crase é FACULTATIVA — pode-se usar ou não o acento grave, ambas as formas corretas."
      }
    ],
    mnemonics: [
      {
        title: "Teste do AO / Teste do VOLTAR",
        text: "🔄 Para lembrar: 'Se eu VOLTO DA, crase há! Se eu VOLTO DE, crase pra quê?' Troque o feminino por masculino: se couber AO, crase no A! Exemplo rápido: 'Fui AO mercado' → 'Fui À feira'."
      }
    ]
  }
);

// ============================================================
// MODULE 3: Interpretacao de Textos
// ============================================================
window.studyModules.push(
  {
    id: "interpretacao",
    title: "Interpretação de Textos",
    icon: "📖",
    category: "gerais",
    color: "#ec4899",
    summary: [
      { emoji: "🔍", text: "COMPREENSÃO x INTERPRETAÇÃO: Compreensão é o que ESTÁ escrito no texto (explícito). Interpretação é o que se pode INFERIR/DEDUZIR do texto (implícito). Cuidado: em provas, 'depreende-se do texto' pede INTERPRETAÇÃO.", highlight: true },
      { emoji: "🎯", text: "IDEIA CENTRAL: Todo texto tem uma tese/ideia principal. Geralmente aparece na introdução ou conclusão. Os parágrafos do desenvolvimento trazem argumentos que sustentam essa ideia.", highlight: false },
      { emoji: "🛠️", text: "ARGUMENTO vs EXEMPLO: Argumento é a razão que sustenta a tese. Exemplo é a ilustração concreta do argumento. Bancas adoram perguntar 'qual trecho é argumento e qual é exemplo'.", highlight: false },
      { emoji: "🔗", text: "COERÊNCIA é a lógica interna do texto (sentido). COESÃO é a ligação linguística entre as partes (conectivos, pronomes, sinônimos). Um texto pode ser coeso sem ser coerente!", highlight: false },
      { emoji: "📝", text: "TIPOS TEXTUAIS: • NARRATIVO: conta fatos, tem personagens, tempo, espaço • DESCRITIVO: detalha características • DISSERTATIVO: defende uma tese com argumentos • INJUNTIVO: dá instruções/ordens (manuais, receitas, leis)", highlight: true },
      { emoji: "📚", text: "GÊNEROS TEXTUAIS comuns em provas: editorial, artigo de opinião, crônica, notícia, carta argumentativa, lei/decreto. Saber reconhecer o gênero ajuda a entender a intenção do autor.", highlight: false },
      { emoji: "💡", text: "DICAS PRÁTICAS PARA A PROVA: • Leia o ENUNCIADO antes do texto (saiba o que procurar) • ELIMINE alternativas com palavras extremas: 'sempre', 'nunca', 'todo', 'nenhum' — bancas evitam absolutos • Alternativa correta costuma ser a mais 'moderada'", highlight: true },
      { emoji: "⚠️", text: "EXTRAPOLAÇÃO: alternativa que vai além do texto. REDUÇÃO: alternativa que pega só um pedacinho e generaliza. CONTRADIÇÃO: alternativa que diz o oposto. Esses são os 3 tipos de distratores mais comuns!", highlight: true }
    ],
    flashcards: [
      { front: "Qual a diferença entre COMPREENSÃO e INTERPRETAÇÃO de texto?", back: "COMPREENSÃO = informação EXPLÍCITA, está escrita no texto. INTERPRETAÇÃO = informação IMPLÍCITA, precisa ser deduzida/inferida a partir do texto." },
      { front: "O que é COERÊNCIA textual?", back: "É a lógica interna do texto, a relação de sentido entre as ideias. Um texto coerente não se contradiz e suas partes fazem sentido juntas." },
      { front: "O que caracteriza um texto DISSERTATIVO?", back: "Defende uma tese (ponto de vista) por meio de argumentos. É o tipo textual mais cobrado em redações de concurso, pois exige capacidade argumentativa." },
      { front: "O que é um argumento de AUTORIDADE?", back: "É a citação de uma fonte reconhecida (especialista, lei, pesquisa) para sustentar uma tese, aumentando a credibilidade do texto." }
    ],
    quiz: [
      {
        question: "Quando uma questão pede o que se 'depreende' do texto, ela quer:",
        options: [
          "Uma cópia literal do texto",
          "Uma inferência a partir do texto",
          "A opinião pessoal do candidato",
          "Um resumo do primeiro parágrafo"
        ],
        correct: 1,
        explanation: "'Depreender' significa inferir, deduzir. A questão pede uma INTERPRETAÇÃO: algo que não está explícito mas pode ser concluído a partir das informações do texto."
      },
      {
        question: "Em um texto dissertativo-argumentativo, o trecho que cita um dado estatístico do IBGE para sustentar a tese é classificado como:",
        options: ["Ideia central", "Argumento de autoridade/dados", "Exemplo narrativo", "Conclusão"],
        correct: 1,
        explanation: "Citar dados de fontes reconhecidas (como o IBGE) é um argumento de autoridade, usado para dar credibilidade e sustentar a tese defendida no texto."
      },
      {
        question: "Uma alternativa de prova que afirma algo que o texto NUNCA mencionou, mas que parece plausível, é um exemplo de distrator por:",
        options: ["Contradição", "Extrapolação", "Redução", "Coesão"],
        correct: 1,
        explanation: "Extrapolação é quando a alternativa vai ALÉM do que o texto diz, trazendo informação plausível mas não sustentada pelo texto."
      },
      {
        question: "'O desmatamento, entretanto, não cessou.' O conectivo 'entretanto' estabelece uma relação de:",
        options: ["Adição", "Conclusão", "Oposição/contraste", "Causa"],
        correct: 2,
        explanation: "'Entretanto' é conjunção adversativa, indicando oposição/contraste entre ideias — equivalente a 'mas', 'porém', 'contudo'."
      }
    ],
    mnemonics: [
      {
        title: "Distratores: ECR (Extrapola, Contradiz, Reduz)",
        text: "🚨 Quando uma alternativa parece errada, classifique: ela EXTRAPOLA (vai além), CONTRADIZ (diz o oposto) ou REDUZ (pega só um pedaço)? Lembre de ECR = 'Erro Comum Recorrente'."
      }
    ]
  }
);

// ============================================================
// MODULE 4: Morfossintaxe
// ============================================================
window.studyModules.push(
  {
    id: "morfossintaxe",
    title: "Morfossintaxe",
    icon: "🔤",
    category: "gerais",
    color: "#f43f5e",
    summary: [
      { emoji: "🧱", text: "CLASSES DE PALAVRAS (10): Substantivo, Adjetivo, Verbo, Advérbio, Preposição, Conjunção, Pronome, Artigo, Numeral e Interjeição. Grave: 'SAVANA PP + CI' (Subst, Adj, Verbo, Adv, Num, Art, Prep, Pron, Conj, Interj).", highlight: true },
      { emoji: "🔹", text: "SUBSTANTIVO: nomeia seres e coisas (mesa, amor, Brasília). ADJETIVO: qualifica o substantivo (árvore ALTA). VERBO: indica ação/estado (correr, ser). ADVÉRBIO: modifica verbo/adjetivo/outro advérbio (muito, ali, ontem).", highlight: false },
      { emoji: "🔹", text: "PREPOSIÇÃO: liga termos (de, em, para, a, com). CONJUNÇÃO: liga orações (e, mas, porque). PRONOME: substitui/acompanha o substantivo (eu, ele, este, meu). ARTIGO: determina o substantivo (o, a, um).", highlight: false },
      { emoji: "🏗️", text: "ESTRUTURA DA ORAÇÃO: SUJEITO (de quem se fala) + PREDICADO (o que se fala do sujeito). O predicado contém o verbo e seus complementos.", highlight: true },
      { emoji: "🔹", text: "COMPLEMENTOS VERBAIS: • OD (Objeto Direto): completa verbo sem preposição. 'Comprei [o livro]' • OI (Objeto Indireto): completa verbo COM preposição. 'Gosto [de música]'", highlight: false },
      { emoji: "🔹", text: "ADJUNTOS: • Adjunto ADNOMINAL: acompanha o substantivo (o GRANDE parque NACIONAL) • Adjunto ADVERBIAL: circunstância do verbo — tempo, lugar, modo (Ontem, fomos ao parque rapidamente).", highlight: false },
      { emoji: "📊", text: "PERÍODO SIMPLES: tem UMA oração (um verbo/locução verbal). PERÍODO COMPOSTO: tem DUAS ou mais orações.", highlight: false },
      { emoji: "🔗", text: "ORAÇÕES SUBORDINADAS (dependem da principal): • SUBSTANTIVAS: funcionam como substantivo (Espero QUE você passe) • ADJETIVAS: funcionam como adjetivo (O parque QUE visitei...) • ADVERBIAIS: funcionam como advérbio (QUANDO cheguei, choveu).", highlight: true },
      { emoji: "🔗", text: "ORAÇÕES COORDENADAS (independentes entre si): • ADITIVAS (e, nem) • ADVERSATIVAS (mas, porém, contudo) • ALTERNATIVAS (ou...ou) • CONCLUSIVAS (portanto, logo) • EXPLICATIVAS (pois [antes do verbo], porque).", highlight: true }
    ],
    flashcards: [
      { front: "Quantas e quais são as classes de palavras?", back: "São 10: Substantivo, Adjetivo, Verbo, Advérbio, Preposição, Conjunção, Pronome, Artigo, Numeral e Interjeição." },
      { front: "Qual a diferença entre Objeto Direto e Objeto Indireto?", back: "Objeto Direto completa o verbo SEM preposição ('Comprei o livro'). Objeto Indireto completa o verbo COM preposição obrigatória ('Gosto DE música')." },
      { front: "O que é uma oração subordinada ADJETIVA?", back: "É a oração que exerce função de adjetivo, caracterizando um substantivo da oração principal. Geralmente iniciada por pronome relativo (que, o qual, cujo). Ex: 'A Lei QUE rege o SNUC é de 2000.'" },
      { front: "O que é adjunto ADNOMINAL e como se diferencia do complemento nominal?", back: "Adjunto adnominal caracteriza um substantivo SEM preposição obrigatória (artigo, adjetivo, pronome, numeral). Complemento nominal completa o sentido de um nome COM preposição obrigatória, tendo valor passivo. Ex: 'respeito ÀS leis' (complemento nominal) vs. 'as leis ambientais' (adjunto adnominal)." }
    ],
    quiz: [
      {
        question: "Na oração 'O guarda-parque entregou o relatório ao diretor', o termo 'ao diretor' é:",
        options: [
          "Objeto direto",
          "Objeto indireto",
          "Adjunto adverbial",
          "Complemento nominal"
        ],
        correct: 1,
        explanation: "'Ao diretor' = a + o diretor — complementa o verbo 'entregar' COM preposição, portanto é Objeto Indireto. O verbo 'entregar' é VTDI (transitivo direto e indireto): entregou [o relatório](OD) [ao diretor](OI)."
      },
      {
        question: "Em 'A área foi desmatada pelos fazendeiros', o termo 'pelos fazendeiros' é classificado como:",
        options: ["Objeto direto", "Agente da passiva", "Sujeito", "Adjunto adnominal"],
        correct: 1,
        explanation: "Na voz passiva, o termo introduzido por 'por' que indica quem pratica a ação é o Agente da Passiva. 'A área foi desmatada' (paciente) 'pelos fazendeiros' (agente)."
      },
      {
        question: "Assinale a oração SUBORDINADA ADVERBIAL CONDICIONAL:",
        options: ["Espero que a fiscalização ocorra.", "O parque que visitamos é lindo.", "Se chover, a trilha será fechada.", "Ele saiu, embora estivesse cansado."],
        correct: 2,
        explanation: "'Se chover' inicia oração subordinada adverbial CONDICIONAL, indicando uma condição para a oração principal ocorrer. A conjunção 'se' é a marca clássica desse tipo."
      },
      {
        question: "Classifique o período: 'O guarda fiscalizou a área e autuou o infrator.'",
        options: ["Período composto por subordinação", "Período simples", "Período composto por coordenação", "Oração sem verbo"],
        correct: 2,
        explanation: "Há duas orações independentes ligadas pela conjunção coordenativa aditiva 'e' ('fiscalizou' e 'autuou'), sem relação de dependência — período composto por COORDENAÇÃO."
      }
    ],
    mnemonics: [
      {
        title: "Coordenadas: A AACE",
        text: "🔗 As 5 coordenadas sindticas: Aditiva (e, nem), Adversativa (mas, porém), Alternativa (ou...ou), Conclusiva (portanto, logo), Explicativa (pois, porque)."
      }
    ]
  }
);

// ============================================================
// MODULE 5: Concordancia e Regencia
// ============================================================
window.studyModules.push(
  {
    id: "concordancia",
    title: "Concordância e Regência",
    icon: "🔗",
    category: "gerais",
    color: "#f97316",
    summary: [
      { emoji: "🔹", text: "CONCORDÂNCIA VERBAL — O verbo concorda com o SUJEITO em número e pessoa. Sujeito composto antes do verbo = verbo no PLURAL: 'O fiscal e o analista FORAM ao campo.'", highlight: false },
      { emoji: "⚠️", text: "PARTÍCULA 'SE': • Com VTD/VTDI (voz passiva sintética): verbo concorda com sujeito paciente: 'Vendem-SE casas' (casas = sujeito) • Com VTI/VI (sujeito indeterminado): verbo fica no SINGULAR: 'Precisa-SE de funcionários' (sem sujeito).", highlight: true },
      { emoji: "🚨", text: "VERBOS IMPESSOAIS (sempre SINGULAR): • HAVER = existir: 'Há muitos problemas' (NUNCA 'Hão') • FAZER (tempo/clima): 'Faz dois anos' (nunca 'Fazem') • EXISTIR concorda normal: 'Existem muitos problemas'.", highlight: true },
      { emoji: "🔹", text: "CONCORDÂNCIA NOMINAL — Adjetivo posposto a DOIS substantivos de gêneros diferentes: pode concordar com o mais próximo OU ir para o masculino plural: 'Salário e gratificação EXTRAS' ou '...EXTRA'.", highlight: false },
      { emoji: "🔑", text: "REGÊNCIA VERBAL — é a preposição exigida pelo verbo: • ASSISTIR a (= ver): 'Assistiu AO jogo' • VISAR a (= almejar): 'Visa AO cargo' • OBEDECER a: 'Obedeceu AO regulamento' • PREFERIR a (sem 'do que'!): 'Prefiro café A chá'", highlight: true },
      { emoji: "🔑", text: "ASPIRAR: • Aspirar (= respirar): VTD, sem preposição: 'Aspirou o ar puro' • Aspirar A (= desejar): VTI, com preposição 'a': 'Aspirava AO cargo público'. O sentido muda com a preposição!", highlight: true },
      { emoji: "🔹", text: "REGÊNCIA NOMINAL — Nomes que exigem preposição: • Acessível A • Compatível COM • Obediência A • Residente EM • Preferência POR • Essências da mata são compatíveis COM o bioma.", highlight: false },
      { emoji: "💡", text: "CASOS CLÁSSICOS: • 'Houveram festas' = ERRADO ('Houve festas') • 'Fazem 5 anos' = ERRADO ('Faz 5 anos') • 'Assistir o filme' = ERRADO ('Assistir AO filme') • 'Prefiro A do que B' = ERRADO ('Prefiro A A B')", highlight: true }
    ],
    flashcards: [
      { front: "Como fica o verbo HAVER no sentido de EXISTIR?", back: "Fica sempre no SINGULAR, pois é impessoal (sem sujeito): 'Há muitos problemas'. NUNCA: 'Hão muitos problemas'. Já EXISTIR concorda normalmente: 'Existem muitos problemas'." },
      { front: "Como concorda o verbo com a partícula apassivadora 'SE'?", back: "Com verbo TD/TDI, o 'se' é apassivador e o verbo concorda com o sujeito paciente (no plural, se o sujeito for plural): 'Alugam-SE casas'. É equivalente a 'Casas são alugadas'." },
      { front: "Qual a regência do verbo VISAR no sentido de 'ter como objetivo'?", back: "VISAR A: exige a preposição 'a'. Ex: 'O projeto visa AO reflorestamento da área.' Sem o sentido de objetivo (mirar/assinar), não exige preposição: 'Visou o alvo', 'Visou o documento'." },
      { front: "'Prefiro trilhas a praias' ou 'Prefiro trilhas do que praias'?", back: "'Prefiro trilhas A praias' é a forma culta correta. O verbo PREFERIR não admite a construção 'do que' — a preposição correta é sempre 'a', ligando os dois termos comparados." }
    ],
    quiz: [
      {
        question: "Assinale a frase com concordância verbal CORRETA:",
        options: [
          "Houveram muitas denúncias de desmatamento.",
          "Fazem cinco anos que o parque foi criado.",
          "Existem diversas espécies ameaçadas na região.",
          "Haviam muitos animais na área de preservação."
        ],
        correct: 2,
        explanation: "'Existem diversas espécies' está correto porque EXISTIR é verbo pessoal e concorda com o sujeito 'espécies'. HAVER (existir) e FAZER (tempo) são impessoais = sempre SINGULAR."
      },
      {
        question: "Assinale a alternativa com REGÊNCIA VERBAL correta:",
        options: ["Assisti o documentário sobre reflorestamento.", "Aspirava ao cargo de fiscal ambiental.", "Prefiro fiscalizar do que multar.", "Obedeceu o regulamento interno."],
        correct: 1,
        explanation: "'Aspirar A' (no sentido de desejar) exige a preposição 'a': 'Aspirava AO cargo'. As demais estão erradas: assistir (ver) exige 'a'; preferir não usa 'do que'; obedecer exige 'a'."
      },
      {
        question: "Em 'Vendem-se mudas nativas na sede da Fundação', a concordância do verbo 'vender' com 'mudas' se justifica porque:",
        options: ["O 'se' é índice de indeterminação do sujeito", "O 'se' é partícula apassivadora e 'mudas' é sujeito paciente", "Trata-se de verbo impessoal", "É erro de concordância"],
        correct: 1,
        explanation: "Com verbo transitivo direto (vender), o 'se' é partícula apassivadora: 'mudas' é o sujeito paciente da oração (equivale a 'Mudas nativas são vendidas'), por isso o verbo vai para o plural."
      },
      {
        question: "Assinale a frase com concordância nominal CORRETA:",
        options: ["Seguem anexos os documentos solicitados.", "Segue anexo os documentos solicitados.", "As crianças ficaram meia assustadas.", "Ela mesmo resolveu o problema."],
        correct: 0,
        explanation: "'Anexo' concorda com o substantivo a que se refere: 'documentos' (masc. plural) → 'anexos'. 'Meio' como advérbio é invariável ('meio assustadas'); 'mesmo/mesma' concorda com o substantivo ('ela mesma')."
      }
    ],
    mnemonics: [
      {
        title: "Impessoais no singular: HAFÉ!",
        text: "☕ HAVER (existir) + Auxiliar de impessoal + FAZER (tempo) = HAFÉ! Sempre SINGULAR."
      }
    ]
  }
);

// ============================================================
// MODULE 6: Raciocinio Logico
// ============================================================
window.studyModules.push(
  {
    id: "logica",
    title: "Raciocínio Lógico",
    icon: "🧠",
    category: "gerais",
    color: "#0ea5e9",
    summary: [
      { emoji: "💬", text: "PROPOSIÇÃO: frase declarativa que pode ser VERDADEIRA (V) ou FALSA (F). Frases interrogativas, exclamativas e imperativas NÃO são proposições.", highlight: false },
      { emoji: "🔗", text: "CONECTIVOS LÓGICOS: • CONJUNÇÃO (E / ∧): V apenas quando AMBAS são V • DISJUNÇÃO (OU / ∨): F apenas quando AMBAS são F • CONDICIONAL (SE...ENTÃO / →): F apenas quando a 1ª é V e a 2ª é F • BICONDICIONAL (SE E SOMENTE SE / ↔): V quando ambas têm o MESMO valor", highlight: true },
      { emoji: "📊", text: "TABELA-VERDADE — CONDICIONAL (P → Q): V→V=V, V→F=F, F→V=V, F→F=V. Macete: a CONDICIONAL só é FALSA quando a 1ª é V e a 2ª é F. 'Vera Fischer é Falsa' (VF=F).", highlight: true },
      { emoji: "❌", text: "NEGAÇÕES IMPORTANTES: • ~(P ∧ Q) = ~P ∨ ~Q (De Morgan: nega ambas e troca E por OU) • ~(P ∨ Q) = ~P ∧ ~Q (nega ambas e troca OU por E) • ~(P → Q) = P ∧ ~Q (mantém a 1ª e nega a 2ª com E)", highlight: true },
      { emoji: "❗", text: "NEGAÇÃO DE QUANTIFICADORES: • Negação de 'TODO A é B' = 'ALGUM A NÃO é B' (existe pelo menos um que não é) • Negação de 'ALGUM A é B' = 'NENHUM A é B' (todo A não é B)", highlight: true },
      { emoji: "🔄", text: "EQUIVALÊNCIAS LÓGICAS: • P → Q ≡ ~Q → ~P (CONTRAPOSITIVA — a mais cobrada!) • P → Q ≡ ~P ∨ Q (condicional vira disjunção)", highlight: true }
    ],
    flashcards: [
      { front: "Quando a CONDICIONAL (P → Q) é FALSA?", back: "A condicional só é FALSA quando P é VERDADEIRA e Q é FALSA. Macete: 'Vera Fischer é Falsa' (V→F = F)." },
      { front: "Como fica a negação de 'Todo servidor é fiscal'?", back: "'Algum servidor não é fiscal' (existe pelo menos um servidor que não é fiscal). A negação de um quantificador universal (TODO) gera um quantificador existencial com negação do predicado." },
      { front: "O que diz a Lei da Contrapositiva?", back: "P → Q é logicamente equivalente a ~Q → ~P. É a equivalência mais cobrada em provas: inverte e nega os dois termos da condicional." },
      { front: "Quando a DISJUNÇÃO (P ∨ Q) é falsa?", back: "Somente quando AMBAS as proposições são falsas. Em qualquer outro caso (uma ou ambas verdadeiras), a disjunção é verdadeira." }
    ],
    quiz: [
      {
        question: "Qual é a negação da proposição 'Se o biólogo fiscaliza, então a multa é aplicada'?",
        options: [
          "Se o biólogo não fiscaliza, então a multa não é aplicada.",
          "O biólogo fiscaliza E a multa NÃO é aplicada.",
          "O biólogo não fiscaliza OU a multa é aplicada.",
          "Se a multa não é aplicada, então o biólogo não fiscaliza."
        ],
        correct: 1,
        explanation: "A negação de P → Q é P ∧ ~Q. Mantém a primeira (fiscaliza), nega a segunda (não é aplicada) e liga com E."
      },
      {
        question: "A negação de 'Algum fiscal notificou o infrator' é:",
        options: ["Todo fiscal notificou o infrator.", "Nenhum fiscal notificou o infrator.", "Algum fiscal não notificou o infrator.", "Todo fiscal não notificou o infrator."],
        correct: 1,
        explanation: "A negação de 'ALGUM A é B' é 'NENHUM A é B'. Se existe pelo menos um fiscal que notificou, negar isso significa que nenhum fiscal notificou."
      },
      {
        question: "Qual proposição é EQUIVALENTE a 'Se o processo é irregular, então será indeferido'?",
        options: ["Se o processo é regular, então será deferido.", "O processo é irregular ou será indeferido.", "Se não for indeferido, então o processo não é irregular.", "O processo não é irregular e será deferido."],
        correct: 2,
        explanation: "Pela contrapositiva, P → Q ≡ ~Q → ~P. 'Se não for indeferido (~Q), então o processo não é irregular (~P)' é a forma equivalente correta."
      },
      {
        question: "Considere P: 'Choveu' e Q: 'A trilha fechou'. Se a condicional P → Q é VERDADEIRA e sabe-se que a trilha NÃO fechou (Q é falsa), pode-se concluir que:",
        options: ["Choveu.", "Não choveu.", "Nada se pode concluir sobre P.", "P e Q são ambas falsas."],
        correct: 1,
        explanation: "Se P → Q é verdadeira e Q é falsa, P necessariamente é falsa (pois V→F seria falso, o que contraria a premissa). Logo, 'não choveu'. É o raciocínio do modus tollens."
      }
    ],
    mnemonics: [
      {
        title: "Vera Fischer é Falsa (V→F = F)",
        text: "🎬 Para lembrar quando a CONDICIONAL é falsa: 'Vera Fischer é Falsa'. V → F = F. É o ÚNICO caso!"
      }
    ]
  }
);

// ============================================================
// MODULE 7: Proporcionalidade e Porcentagem
// ============================================================
window.studyModules.push(
  {
    id: "proporcionalidade",
    title: "Proporcionalidade e Porcentagem",
    icon: "📊",
    category: "gerais",
    color: "#14b8a6",
    summary: [
      { emoji: "📝", text: "REGRA DE TRÊS SIMPLES: envolve 2 grandezas. 1) Monte a tabela com as grandezas. 2) Identifique se são diretamente ou inversamente proporcionais. 3) Se DIRETAS: multiplica em cruz. Se INVERSAS: inverte uma coluna e multiplica.", highlight: true },
      { emoji: "⬆️", text: "GRANDEZAS DIRETAMENTE PROPORCIONAIS: quando uma aumenta, a outra também aumenta na mesma proporção. Ex: mais horas trabalhadas = mais produção. Setas na MESMA direção.", highlight: false },
      { emoji: "⬇️", text: "GRANDEZAS INVERSAMENTE PROPORCIONAIS: quando uma aumenta, a outra diminui. Ex: mais trabalhadores = menos dias para concluir. Setas em direções OPOSTAS.", highlight: false },
      { emoji: "📈", text: "AUMENTOS SUCESSIVOS: use o FATOR MULTIPLICATIVO. Aumento de 20% = multiplica por 1,20. Desconto de 15% = multiplica por 0,85. Fator = (1 + taxa) para aumento, (1 - taxa) para desconto.", highlight: true },
      { emoji: "⚠️", text: "AUMENTOS E DESCONTOS SUCESSIVOS NÃO SE SOMAM! Aumento de 10% seguido de 10% NÃO é 20%. É: 1,10 × 1,10 = 1,21 = aumento de 21%.", highlight: true }
    ],
    flashcards: [
      { front: "Qual o fator multiplicativo para um AUMENTO de 30%?", back: "Multiplica-se por 1,30 (1 + 0,30). Valor final = valor original × 1,30." },
      { front: "Como resolver regra de três COMPOSTA?", back: "Envolve 3 ou mais grandezas. Compare cada grandeza isoladamente com a que contém a incógnita para saber se é direta ou inversa, inverta as colunas inversas, e monte a proporção multiplicando todas de um lado." },
      { front: "Se A e B são inversamente proporcionais, o que ocorre com o produto A×B?", back: "O produto A×B permanece CONSTANTE. Ex: 4 trabalhadores fazem um serviço em 6 dias → 4×6=24; 8 trabalhadores fariam em 3 dias → 8×3=24." },
      { front: "Como calcular um valor sabendo que ele corresponde a 40% de outro?", back: "Multiplique o valor total por 0,40 (ou 40/100). Ex: 40% de R$ 500 = 500 × 0,40 = R$ 200." }
    ],
    quiz: [
      {
        question: "Um produto custava R$ 200,00 e sofreu aumento de 25% seguido de desconto de 20%. O preço final é:",
        options: ["R$ 200,00", "R$ 210,00", "R$ 190,00", "R$ 205,00"],
        correct: 0,
        explanation: "200 × 1,25 = 250 (após aumento). 250 × 0,80 = 200 (após desconto). Preço final = R$ 200,00. Note: +25% e -20% NÃO dão +5%! O fator total: 1,25 × 0,80 = 1,00."
      },
      {
        question: "Se 6 fiscais vistoriam uma área em 8 dias, quantos dias 12 fiscais levariam para vistoriar a MESMA área (mesmo ritmo de trabalho)?",
        options: ["16 dias", "4 dias", "24 dias", "8 dias"],
        correct: 1,
        explanation: "Grandezas inversamente proporcionais: mais fiscais, menos dias. 6×8 = 48 (constante). 48 ÷ 12 = 4 dias."
      },
      {
        question: "Um terreno de 500 hectares tem 60% de área de preservação permanente. Quantos hectares NÃO são de preservação?",
        options: ["300 ha", "200 ha", "60 ha", "440 ha"],
        correct: 1,
        explanation: "60% de 500 = 300 ha de preservação. Os 40% restantes = 500 - 300 = 200 ha não são de preservação."
      },
      {
        question: "Um valor sofreu dois descontos sucessivos de 10% cada. O desconto total, em relação ao valor original, foi de:",
        options: ["20%", "19%", "21%", "18%"],
        correct: 1,
        explanation: "Fator: 0,90 × 0,90 = 0,81, ou seja, restou 81% do valor original. O desconto total foi de 100% - 81% = 19% (e não 20%, pois descontos sucessivos não se somam)."
      }
    ],
    mnemonics: [
      {
        title: "Fator multiplicativo: 'SOBE soma, DESCE subtrai'",
        text: "📈 Aumento de x%: fator = 1 + x/100 (SOMA). Desconto de x%: fator = 1 - x/100 (SUBTRAI)."
      }
    ]
  }
);

// ============================================================
// MODULE 8: Nocoes de Estatistica
// ============================================================
window.studyModules.push(
  {
    id: "estatistica",
    title: "Noções de Estatística",
    icon: "📈",
    category: "gerais",
    color: "#a855f7",
    summary: [
      { emoji: "📊", text: "MÉDIA ARITMÉTICA SIMPLES: soma de todos os valores dividida pela quantidade. Média = (x1 + x2 + ... + xn) / n. Ex: Média de 4, 6, 8 = (4+6+8)/3 = 6.", highlight: false },
      { emoji: "📊", text: "MÉDIA PONDERADA: cada valor tem um PESO. Média = (x1×p1 + x2×p2 + ...) / (p1 + p2 + ...). Ex: Prova 1 (peso 3) = nota 7; Prova 2 (peso 2) = nota 9. Média = (7×3 + 9×2)/(3+2) = 39/5 = 7,8.", highlight: false },
      { emoji: "🎯", text: "MODA (Mo): é o valor que MAIS SE REPETE no conjunto de dados. Ex: {2, 3, 3, 5, 7} → Mo = 3. Pode ter mais de uma moda (bimodal) ou nenhuma (amodal).", highlight: true },
      { emoji: "📏", text: "MEDIANA (Md): é o valor CENTRAL quando os dados estão ORDENADOS. Se n é ímpar, é o valor do meio. Se n é par, é a média dos dois valores centrais. SEMPRE ordene os dados primeiro!", highlight: true },
      { emoji: "📉", text: "VARIÂNCIA: mede o quanto os dados se DISPERSAM em relação à média. Calcula-se a média dos quadrados dos desvios. DESVIO PADRÃO (σ): é a RAIZ QUADRADA da variância. Quanto MAIOR, mais espalhados os dados.", highlight: false },
      { emoji: "💡", text: "CONCEITO-CHAVE: variância e desvio padrão medem DISPERSÃO. Se todos os valores são iguais, variância = 0 e desvio = 0. Em provas de nível médio, geralmente cobram o CONCEITO, não o cálculo pesado.", highlight: true }
    ],
    flashcards: [
      { front: "O que é MODA?", back: "É o valor que MAIS SE REPETE no conjunto de dados. Ex: {5, 3, 5, 8, 5, 8} → Moda = 5. Se há dois valores com mesma frequência máxima = bimodal. Se nenhum se repete = amodal." },
      { front: "Como calcular a média ponderada?", back: "Multiplica-se cada valor pelo seu peso, soma-se os resultados e divide-se pela soma dos pesos: Média = Σ(valor×peso) / Σ(pesos)." },
      { front: "O que significa dizer que um conjunto de dados é 'bimodal'?", back: "Significa que existem DOIS valores com a mesma frequência máxima (os dois valores que mais se repetem, empatados)." },
      { front: "O que mede o Desvio Padrão e como se relaciona com a Variância?", back: "O Desvio Padrão mede a dispersão dos dados em torno da média, na MESMA unidade dos dados originais. É a RAIZ QUADRADA da variância (σ = √variância)." }
    ],
    quiz: [
      {
        question: "A mediana do conjunto {12, 4, 8, 15, 3, 10, 7} é:",
        options: ["7", "8", "8,5", "10"],
        correct: 1,
        explanation: "Primeiro ordene: {3, 4, 7, 8, 10, 12, 15}. n=7 (ímpar), posição central = (7+1)/2 = 4ª posição. O 4º valor é 8. Mediana = 8."
      },
      {
        question: "Em um conjunto de dados onde todos os valores são idênticos, o desvio padrão é:",
        options: ["Igual à média", "Sempre positivo", "Igual a zero", "Impossível de calcular"],
        correct: 2,
        explanation: "Se todos os valores são iguais, não há dispersão em torno da média — logo, variância e desvio padrão são iguais a ZERO."
      },
      {
        question: "Qual é a moda do conjunto {5, 7, 7, 9, 9, 12}?",
        options: ["7", "9", "7 e 9 (bimodal)", "Não há moda"],
        correct: 2,
        explanation: "Os valores 7 e 9 aparecem cada um duas vezes — a maior frequência do conjunto. Como há empate, o conjunto é BIMODAL: moda = 7 e 9."
      },
      {
        question: "As notas de um candidato em duas etapas foram 6 (peso 2) e 9 (peso 3). Qual sua média ponderada?",
        options: ["7,5", "7,8", "7,0", "8,0"],
        correct: 1,
        explanation: "Média = (6×2 + 9×3) / (2+3) = (12+27)/5 = 39/5 = 7,8."
      }
    ],
    mnemonics: [
      {
        title: "MeModiAna: Média, Moda, Mediana",
        text: "📊 Três medidas de tendência central: MÉDIA (soma e divide), MODA (o que mais APARECE — moda = moDa = Da moDa, o mais popular!), MEDIANA (o do MEIO quando ordenado — mediana = meDiana = MEIO). Lembre: Mo = Moda = Mais!"
      }
    ]
  }
);

// ============================================================
// MODULE 9: Semântica, Discurso e Redação
// ============================================================
window.studyModules.push({
    id: "semantica",
    title: "Semântica, Discurso e Redação",
    icon: "🗣️",
    category: "gerais",
    color: "#db2777",
    summary: [
      { emoji: "📖", text: "DENOTAÇÃO E CONOTAÇÃO: Denotação é o sentido literal, do dicionário. Conotação é o sentido figurado, subjetivo (ex: 'ele tem um coração de pedra').", highlight: true },
      { emoji: "🎭", text: "FIGURAS DE LINGUAGEM: Metáfora (comparação implícita), Metonímia (a parte pelo todo - 'li Machado de Assis'), Paradoxo (ideias opostas), Eufemismo (suavização).", highlight: false },
      { emoji: "🗣️", text: "TIPOS DE DISCURSO: Direto (fala exata da personagem com travessão/aspas), Indireto (o narrador conta o que a personagem disse), Indireto Livre (mistura a voz do narrador com a da personagem).", highlight: true },
      { emoji: "🔗", text: "INTERTEXTUALIDADE: É a influência ou relação que um texto estabelece com outro. Paródia (subversão humorística) e Paráfrase (reescrita com outras palavras mantendo a ideia original).", highlight: false },
      { emoji: "✍️", text: "REDAÇÃO E ESTRUTURA: A reescrita de frases exige manter a correção gramatical (concordância/regência) e o sentido original (equivalência semântica).", highlight: true }
    ],
    flashcards: [
      { front: "Qual a diferença entre Denotação e Conotação?", back: "Denotação: sentido Dicionário (real, objetivo). Conotação: sentido Figurado (subjetivo, literário)." },
      { front: "O que é o Discurso Indireto Livre?", back: "É a fusão da voz do narrador com os pensamentos ou falas da personagem, sem o uso de verbos de elocução (disse, falou) nem travessão." },
      { front: "Diferencie Paródia de Paráfrase (Intertextualidade).", back: "Paródia: recriação de um texto com tom crítico, irónico ou humorístico. Paráfrase: reescrita de um texto mantendo a ideia original, apenas trocando as palavras." },
      { front: "O que é EUFEMISMO?", back: "Figura de linguagem que suaviza uma ideia desagradável ou chocante. Ex: dizer 'ele partiu' em vez de 'ele morreu'." }
    ],
    quiz: [
      {
        question: "A frase 'O meu vizinho engoliu sapos a vida toda' é um exemplo de:",
        options: ["Denotação", "Discurso Indireto", "Conotação", "Paráfrase"],
        correct: 2,
        explanation: "A expressão 'engolir sapos' está no sentido figurado, ou seja, conotativo. Significa suportar situações desagradáveis sem reclamar."
      },
      {
        question: "'O Brasil decidiu ampliar suas Unidades de Conservação' emprega uma:",
        options: ["Metonímia (o país pelo governo)", "Metáfora", "Prosopopeia", "Antítese"],
        correct: 0,
        explanation: "'Brasil' está no lugar de 'governo brasileiro' — é uma metonímia clássica, em que se usa o todo (país) pela parte responsável pela decisão (governo)."
      },
      {
        question: "Assinale a alternativa que contém uma METÁFORA:",
        options: ["Ele chorou rios de lágrimas.", "Comprei um carro novo.", "Fui ao mercado ontem.", "Ela mora perto do parque."],
        correct: 0,
        explanation: "'Chorou rios de lágrimas' é uma comparação implícita (sem conectivo 'como') entre o choro e um rio — metáfora clássica."
      },
      {
        question: "No discurso indireto, a frase 'Maria disse: — Eu voltarei amanhã' seria reescrita como:",
        options: ["Maria disse que eu voltarei amanhã.", "Maria disse que voltaria no dia seguinte.", "Maria disse: eu voltarei amanhã.", "Maria voltará amanhã, disse ela."],
        correct: 1,
        explanation: "No discurso indireto, elimina-se o travessão/aspas, ajusta-se pessoa verbal (eu→ela) e as referências temporais (amanhã→no dia seguinte): 'Maria disse que voltaria no dia seguinte.'"
      }
    ],
    mnemonics: [
      { title: "Denotação vs Conotação", text: "D de Denotação = D de Dicionário (sentido real). C de Conotação = C de Conto/Coração (sentido figurado)." }
    ]
});

// ============================================================
// MODULE 10: Raciocínio Sequencial e Espacial
// ============================================================
window.studyModules.push({
    id: "raciocinio_espacial",
    title: "Sequências e Orientação Espacial",
    icon: "🧩",
    category: "gerais",
    color: "#0284c7",
    summary: [
      { emoji: "🔢", text: "SEQUÊNCIAS: Descobrir o padrão (razão) em uma sequência de números, letras ou figuras. Testar sempre PA (soma), PG (multiplicação) ou sequências alternadas.", highlight: true },
      { emoji: "🧭", text: "ORIENTAÇÃO ESPACIAL: Envolve a posição de objetos no espaço (esquerda, direita, norte, sul, rotações em graus). Importante desenhar o esquema na prova.", highlight: false },
      { emoji: "🕒", text: "ORIENTAÇÃO TEMPORAL: Problemas envolvendo calendários, relógios e ciclos. Lembre-se: anos bissextos têm 366 dias; meses alternam entre 30 e 31 dias (exceto Fev).", highlight: false },
      { emoji: "🧠", text: "FORMAÇÃO DE CONCEITOS: Agrupar elementos que partilham a mesma característica lógica e encontrar o 'intruso'.", highlight: true }
    ],
    flashcards: [
      { front: "Como resolver rapidamente questões de orientação temporal (dias da semana)?", back: "Os dias da semana repetem-se a cada 7 dias. Divida o número de dias futuros por 7 e o RESTO da divisão será o número de dias a avançar na semana." },
      { front: "Numa rotação espacial, o que significa girar 90º no sentido horário?", back: "Significa dar 'um quarto de volta' para a direita. Para figuras, o topo passa a apontar para o lado direito." },
      { front: "Numa sequência de figuras que giram 45° a cada passo, quantos passos são necessários para completar uma volta de 360°?", back: "360 ÷ 45 = 8 passos. Após 8 giros de 45°, a figura retorna à posição original." },
      { front: "Como identificar o 'intruso' num grupo de elementos?", back: "Busque o critério comum (cor, forma, categoria, número de lados etc.) que liga a maioria dos elementos; o item que não compartilha esse critério é o intruso." }
    ],
    quiz: [
      {
        question: "Se hoje é Terça-feira, que dia da semana será daqui a 100 dias?",
        options: ["Segunda-feira", "Terça-feira", "Quinta-feira", "Sexta-feira"],
        correct: 2,
        explanation: "100 dividido por 7 = 14 semanas completas, com RESTO 2. Avançando 2 dias a partir de Terça-feira: Quarta, Quinta-feira."
      },
      {
        question: "Na sequência 2, 6, 18, 54, ..., qual é o próximo número?",
        options: ["108", "162", "216", "154"],
        correct: 1,
        explanation: "É uma PG (progressão geométrica) de razão 3: cada termo é multiplicado por 3. 54 × 3 = 162."
      },
      {
        question: "Uma figura foi girada 270° no sentido horário. Isso equivale a girá-la, no sentido anti-horário, em:",
        options: ["90°", "180°", "270°", "360°"],
        correct: 0,
        explanation: "Uma rotação completa é 360°. Girar 270° no sentido horário equivale a girar 360°-270°=90° no sentido anti-horário."
      },
      {
        question: "Se hoje é dia 15 (uma quinta-feira), em que dia da semana cairá o dia 1º do próximo mês (considerando um mês de 30 dias)?",
        options: ["Sexta-feira", "Sábado", "Domingo", "Quarta-feira"],
        correct: 1,
        explanation: "Do dia 15 ao dia 1º do próximo mês são 16 dias à frente. 16 ÷ 7 = 2 semanas e resto 2. Avançando 2 dias a partir de quinta: sexta, sábado."
      }
    ],
    mnemonics: [
      { title: "PG: multiplica sempre pelo mesmo número", text: "🔢 Numa Progressão Geométrica (PG), cada termo é o anterior MULTIPLICADO pela razão constante. Se a sequência 'explode' rápido (dobra, triplica...), desconfie de PG, não de PA (que soma)." },
      { title: "Volta completa = 360°", text: "🧭 Toda rotação completa tem 360°. Para saber o giro equivalente no sentido oposto, subtraia o ângulo de 360°." }
    ]
});