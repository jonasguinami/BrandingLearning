
/* ==========================================================
   LANDING BRANDING
   ACADEMIA DE CONTEUDO
   JAVASCRIPT VANILLA
========================================================== */

(() => {
  "use strict";

  /* ========================================================
     01. CONFIGURACAO CENTRAL

     Login de demonstracao
     Nome livre limitado a 18 caracteres
     Senha unica vip23
     Progresso salvo localmente

     Esta implementacao nao substitui autenticacao real.
  ======================================================== */

  const CONFIG = Object.freeze({
    password: "vip23",

    maxNameLength: 18,
    minNameLength: 2,

    dockDragThreshold: 7,
    dockSwipeThreshold: 28,

    storage: {
      theme: "landing-branding-theme",
      session: "lb-academy-session-v1",
      name: "lb-academy-name-v1",
      progressPrefix: "lb-academy-progress-v1:"
    },

    sections: [
      "inicio",
      "duelo",
      "algoritmos",
      "diagnostico",
      "simulado",
      "fixacao",
      "resultado"
    ],

    lessonIds: [
      "format",
      "aida",
      "scan",
      "data",
      "intent",
      "brand"
    ],

    xp: {
      lesson: 35,
      micro: 30,
      quiz: 45,
      flash: 10,
      daily: 5
    }
  });

  /* ========================================================
     02. CONTEUDO EDUCATIVO
  ======================================================== */

  const AIDA = [
    {
      letter: "A",
      name: "Atenção",
      title: "Seu post está sendo ignorado?",
      subtitle:
        "Uma capa que comunica um problema imediatamente.",
      description:
        "Interrompa a rolagem com uma pergunta ou constatação específica que o público reconhece."
    },
    {
      letter: "I",
      name: "Interesse",
      title: "Talvez o problema seja a mensagem.",
      subtitle:
        "Mostre a causa e mantenha a curiosidade.",
      description:
        "Amplie o contexto e mostre por que o problema merece atenção. Crie progressão para o slide seguinte."
    },
    {
      letter: "D",
      name: "Desejo",
      title: "Uma estrutura pode mudar isso.",
      subtitle:
        "Demonstre um ganho real para o público.",
      description:
        "Explique o mecanismo e apresente o benefício concreto. Use evidência quando houver."
    },
    {
      letter: "A",
      name: "Ação",
      title: "Aplique estas 3 mudanças.",
      subtitle:
        "Transforme a leitura em uma próxima ação.",
      description:
        "Finalize com uma ação clara. Pode ser salvar o conteúdo, testar a técnica ou conhecer um material relacionado."
    }
  ];

  const PLATFORMS = {
    instagram: {
      kicker: "PLATAFORMA / 01",
      title: "Instagram",

      intro:
        "No Instagram, diferentes superfícies têm objetivos distintos. Reels favorecem descoberta. Carrosséis organizam aprendizado. Stories aprofundam relacionamento.",

      insights: [
        {
          label: "01 / DISTRIBUIÇÃO",
          title: "Sinais relevantes",
          text:
            "Tempo médio assistido, curtidas por alcance e envios por alcance são indicadores importantes. Compare também salvamentos quando o objetivo for conteúdo educativo."
        },
        {
          label: "02 / ESTRUTURA",
          title: "Formato aplicável",
          text:
            "Comece com uma promessa específica. Use progressão visual nos carrosséis e uma mensagem principal por peça. Os primeiros segundos precisam estabelecer contexto."
        },
        {
          label: "03 / ERRO",
          title: "O que prejudica",
          text:
            "Introdução longa, informação genérica e baixa clareza. Hashtags não compensam uma mensagem que o público abandona rapidamente."
        }
      ],

      quiz: {
        question:
          "Um carrossel teve muitos salvamentos e poucos compartilhamentos. Qual análise faz mais sentido?",

        options: [
          "Declarar que o conteúdo fracassou",
          "Analisar a utilidade do conteúdo e testar formas de torná-lo compartilhável",
          "Aumentar o número de hashtags",
          "Ignorar os dados e repetir a publicação"
        ],

        correct: 1,

        explanation:
          "Salvamentos podem indicar utilidade. Compartilhamentos revelam outra forma de interesse. Compare os dois indicadores dentro do objetivo do conteúdo."
      }
    },

    tiktok: {
      kicker: "PLATAFORMA / 02",
      title: "TikTok",

      intro:
        "A recomendação considera comportamento individual. Tempo assistido, vídeos concluídos, interações e contexto do conteúdo ajudam a orientar a distribuição.",

      insights: [
        {
          label: "01 / DISTRIBUIÇÃO",
          title: "Sinais relevantes",
          text:
            "Observe conclusão, tempo de visualização, compartilhamentos e vídeos ignorados. Nenhum indicador deve ser interpretado isoladamente."
        },
        {
          label: "02 / ESTRUTURA",
          title: "Formato aplicável",
          text:
            "Use linguagem nativa, problema identificado logo no início e demonstração rápida. Palavras-chave faladas e escritas podem ajudar a contextualizar a busca."
        },
        {
          label: "03 / ERRO",
          title: "O que prejudica",
          text:
            "Vídeos excessivamente introdutórios e publicidade sem adaptação ao contexto. Produção profissional não é um problema quando a comunicação continua natural."
        }
      ],

      quiz: {
        question:
          "Um vídeo tem muitas reproduções mas baixa conclusão. Qual teste é mais apropriado?",

        options: [
          "Adicionar uma introdução mais longa",
          "Trocar somente a imagem de perfil",
          "Rever ritmo, clareza do começo e entrega da promessa",
          "Publicar o mesmo vídeo sem analisar a retenção"
        ],

        correct: 2,

        explanation:
          "Baixa conclusão sugere investigar a relação entre duração, ritmo e expectativa criada. Teste uma abertura mais direta e uma entrega objetiva."
      }
    },

    youtube: {
      kicker: "PLATAFORMA / 03",
      title: "YouTube Shorts",

      intro:
        "Shorts permite descobrir conteúdos rapidamente. O YouTube Studio apresenta métricas para observar quem decidiu assistir e quem passou para outro vídeo.",

      insights: [
        {
          label: "01 / DISTRIBUIÇÃO",
          title: "Sinais relevantes",
          text:
            "Observe a proporção entre escolher assistir e deslizar, além da duração média e do percentual médio assistido. Essas medidas revelam comportamentos diferentes."
        },
        {
          label: "02 / ESTRUTURA",
          title: "Formato aplicável",
          text:
            "Mostre o tema imediatamente. Entregue uma ideia clara e conecte o Short a conteúdos mais aprofundados quando a proposta justificar."
        },
        {
          label: "03 / ERRO",
          title: "O que prejudica",
          text:
            "Abrir com vinheta longa, demorar a apresentar a ideia e acelerar cortes sem melhorar a compreensão do público."
        }
      ],

      quiz: {
        question:
          "No YouTube Shorts, muitas pessoas deslizam antes de assistir. O que revisar primeiro?",

        options: [
          "O primeiro enquadramento e a clareza do tema",
          "A quantidade de vídeos longos antigos",
          "A cor do avatar do canal",
          "A ordem alfabética das playlists"
        ],

        correct: 0,

        explanation:
          "A métrica de escolha entre assistir e deslizar ajuda a avaliar o poder de parada. Revise o início do vídeo antes de alterar elementos sem relação direta."
      }
    },

    professional: {
      kicker: "PLATAFORMA / 04",
      title: "LinkedIn e Threads",

      intro:
        "No LinkedIn, relevância profissional, histórico de interesse e interações importam. No Threads, conteúdo e conversas são recomendados por mecanismos próprios. Não existe uma fórmula única para as duas redes.",

      insights: [
        {
          label: "01 / DISTRIBUIÇÃO",
          title: "Sinais relevantes",
          text:
            "No LinkedIn, sinais como cliques, tempo de permanência e interações contribuem para modelos de relevância. No Threads, observe respostas, compartilhamentos e aderência ao tema."
        },
        {
          label: "02 / ESTRUTURA",
          title: "Formato aplicável",
          text:
            "Comece com uma tese específica. Desenvolva um argumento sustentado por exemplos e use estrutura numerada quando ela facilitar a leitura."
        },
        {
          label: "03 / ERRO",
          title: "O que prejudica",
          text:
            "Opiniões sem fundamento e engajamento artificial. Textos relevantes precisam entregar contexto e valor, não apenas provocar reações."
        }
      ],

      quiz: {
        question:
          "Você quer construir autoridade profissional com um post sobre um projeto. Qual estrutura é mais sólida?",

        options: [
          "Uma frase motivacional sem contexto",
          "Uma polêmica que não se conecta ao projeto",
          "Uma sequência de hashtags genéricas",
          "Uma tese clara, o problema real, a execução e os aprendizados"
        ],

        correct: 3,

        explanation:
          "Relatos estruturados e fundamentados são mais úteis ao público profissional. A clareza do raciocínio importa mais que provocar comentários sem conteúdo."
      }
    }
  };

  const DIAGNOSES = {
    skip: {
      title:
        "A abertura não estabeleceu valor rápido.",

      cause:
        "Uma hipótese é que o início não interrompeu o padrão de rolagem nem deixou claro o assunto. O espectador pode ter saído antes de entender a promessa.",

      action:
        "Teste os 4 ganchos. Visual com mudança de enquadramento. Verbal com afirmação específica. Textual com a dor em tela. Sonoro com início claro e compatível com o contexto. Combine elementos sem sobrecarregar a mensagem.",

      caution:
        "Compare a retenção do início entre vídeos de duração e público semelhantes. Não atribua toda saída apenas ao gancho."
    },

    shares: {
      title:
        "O conteúdo gerou identificação.",

      cause:
        "O público pode ter considerado a mensagem relevante para outras pessoas sem perceber motivo suficiente para acompanhar a conta.",

      action:
        "Explore novos ângulos do mesmo tema e conecte os próximos posts a uma linha editorial. Revise a bio e explique de forma objetiva que tipo de conteúdo o perfil entrega.",

      caution:
        "Compartilhamentos e crescimento de seguidores representam comportamentos diferentes. Avalie ambos ao longo de uma sequência de publicações."
    },

    conversion: {
      title:
        "A atenção pode não estar conectada à oferta.",

      cause:
        "O alcance pode estar chegando a pessoas sem intenção comercial. Outra possibilidade é uma chamada para ação desconexa ou pouco clara.",

      action:
        "Revise a promessa do post, o público alcançado e o CTA. Confirme se a oferta e o próximo passo correspondem à expectativa criada pelo conteúdo.",

      caution:
        "A análise completa depende de dados de clique, origem dos contatos e conversão. Alcance alto sozinho não permite identificar a causa."
    },

    saves: {
      title:
        "O conteúdo provavelmente entregou utilidade.",

      cause:
        "Salvamentos podem indicar material que o público deseja consultar depois. Uma quantidade menor de curtidas não elimina esse valor.",

      action:
        "Teste novas publicações no mesmo formato. Use exemplos mais práticos e finalize com uma ação coerente, como revisar o conteúdo em uma próxima execução.",

      caution:
        "A interpretação depende da distribuição, da audiência e do objetivo. Avalie taxas em relação ao alcance e não apenas números absolutos."
    }
  };

  const CHECKPOINTS = {
    views: {
      title:
        "Comece pelo poder de parada.",

      text:
        "Revise os primeiros segundos e compare tipos de abertura. O módulo de diagnóstico mostra como investigar retenção inicial e os quatro ganchos.",

      target: "#diagnostico"
    },

    sales: {
      title:
        "Conecte o conteúdo à intenção.",

      text:
        "Um grande alcance não garante demanda. Reveja o duelo entre vaidade e intenção e depois investigue o caminho até a ação comercial.",

      target: "#lesson-intent"
    },

    visual: {
      title:
        "Construa um sistema visual.",

      text:
        "Reconhecimento depende de consistência e diferenciação. Compare um template genérico com uma identidade visual estruturada na sexta lição.",

      target: "#lesson-brand"
    },

    ideas: {
      title:
        "Use estruturas antes de buscar inspiração.",

      text:
        "Comece pelos quatro estágios de AIDA. Essa sequência ajuda a organizar temas e transformar assuntos em carrosséis com direção.",

      target: "#lesson-aida"
    }
  };

  const QUIZ = [
    {
      question:
        "Uma marca quer ocupar mais altura no feed de imagens do Instagram. Qual formato é uma opção adequada?",

      options: [
        "Somente 1:1 em 1080 × 1080",
        "Vertical 3:4 em 1080 × 1440",
        "Formato horizontal 16:9 obrigatoriamente",
        "Qualquer formato garante a mesma ocupação"
      ],

      correct: 1,

      explanation:
        "O 3:4 ocupa mais altura visual do que o quadrado com a mesma largura. Isso não garante maior alcance e não deve ser confundido com o formato de Reels."
    },

    {
      question:
        "Seu carrossel apresenta uma informação interessante na capa mas não conduz o leitor até o final. Qual melhoria é mais coerente?",

      options: [
        "Organizar a sequência em Atenção, Interesse, Desejo e Ação",
        "Repetir a mesma capa em todos os slides",
        "Inserir mais informação sem hierarquia",
        "Eliminar o objetivo da publicação"
      ],

      correct: 0,

      explanation:
        "AIDA organiza uma progressão. A capa atrai, o desenvolvimento sustenta o interesse, o valor gera desejo e o final indica uma ação."
    },

    {
      question:
        "Uma capa curta funciona centralizada, mas um carrossel informativo está difícil de ler. O que você deveria testar?",

      options: [
        "Centralizar todo o conteúdo com o mesmo tamanho",
        "Remover os títulos de cada slide",
        "Usar somente uma cor em todos os textos",
        "Criar hierarquia e um percurso de leitura como o padrão em Z"
      ],

      correct: 3,

      explanation:
        "Centralizar funciona em certas composições. Quando existem várias informações, uma hierarquia clara pode melhorar a leitura. O padrão em Z é uma hipótese de design a testar."
    },

    {
      question:
        "A equipe afirma que o conteúdo melhorou porque recebeu mais curtidas. Qual atitude produz uma análise mais confiável?",

      options: [
        "Tomar a conclusão como definitiva",
        "Excluir todas as publicações anteriores",
        "Consultar Insights e comparar alcance, retenção, salvamentos e compartilhamentos",
        "Alterar o logotipo sem analisar dados"
      ],

      correct: 2,

      explanation:
        "Consulte os Insights e compare publicações com objetivos semelhantes. Curtidas são um sinal útil, mas não explicam sozinhas o comportamento da audiência."
    },

    {
      question:
        "Dois posts alcançaram o mesmo público. Um recebeu elogios genéricos e o outro gerou contatos qualificados. Qual conclusão é mais apropriada?",

      options: [
        "A quantidade de comentários é o único indicador",
        "O segundo mostrou um sinal comercial mais direto",
        "O primeiro necessariamente produziu mais receita",
        "Os dois provaram exatamente o mesmo resultado"
      ],

      correct: 1,

      explanation:
        "Contatos qualificados indicam oportunidade comercial mais diretamente que elogios genéricos. Ainda será preciso medir fechamento e receita para avaliar resultado."
    },

    {
      question:
        "Seu vídeo está sendo pulado antes de completar 3 segundos. Qual mudança testar primeiro?",

      options: [
        "Aplicar abertura visual, verbal, textual ou sonora com uma promessa clara",
        "Aumentar a duração da vinheta",
        "Inserir mais informações somente no final",
        "Mudar a foto de perfil e manter a abertura"
      ],

      correct: 0,

      explanation:
        "O teste inicial deve investigar o poder de parada. Uma abertura contextualizada e relevante ajuda o público a compreender rapidamente por que assistir."
    }
  ];

  const FLASHCARDS = [
    {
      question:
        "Por que usar uma imagem em 3:4 no feed?",

      answer:
        "Para ocupar mais altura visual quando o formato for adequado. O tamanho não garante distribuição."
    },

    {
      question:
        "O que significa AIDA?",

      answer:
        "Atenção, Interesse, Desejo e Ação. Uma sequência para organizar mensagens."
    },

    {
      question:
        "Quando usar centralização ou leitura em Z?",

      answer:
        "Centralize quando a composição curta pedir foco. Teste o percurso em Z para organizar informações distribuídas."
    },

    {
      question:
        "Onde buscar evidências de performance?",

      answer:
        "Nos Insights e nos painéis analíticos. Compare métricas alinhadas ao objetivo de cada publicação."
    },

    {
      question:
        "Qual a diferença entre vaidade e intenção?",

      answer:
        "Alcance e elogios mostram atenção. Leads qualificados e vendas revelam sinais comerciais mais diretos."
    },

    {
      question:
        "O que faz uma identidade visual ser reconhecível?",

      answer:
        "Consistência de tipografia, composição, cores, hierarquia e linguagem própria."
    }
  ];

  const DAILY_TASKS = [
    "O primeiro enquadramento ou a primeira linha apresenta uma mensagem clara.",
    "A composição possui hierarquia visual e texto legível no celular.",
    "A legenda oferece contexto e utiliza palavras-chave relevantes.",
    "O conteúdo apresenta uma ação principal coerente com o objetivo.",
    "Revisei o arquivo, a proporção, a capa e a qualidade antes de publicar."
  ];

  /* ========================================================
     03. UTILITARIOS
  ======================================================== */

  const $ = (selector, root = document) => {
    return root.querySelector(selector);
  };

  const $$ = (selector, root = document) => {
    return Array.from(
      root.querySelectorAll(selector)
    );
  };

  const clamp = (value, minimum, maximum) => {
    return Math.min(
      Math.max(value, minimum),
      maximum
    );
  };

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  function scrollBehavior() {
    return reducedMotion.matches
      ? "auto"
      : "smooth";
  }

  function storageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.warn(
        "Armazenamento local indisponível."
      );
      return false;
    }
  }

  function storageRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(
        "Não foi possível limpar o armazenamento."
      );
    }
  }

  function element(tag, className = "", content) {
    const node = document.createElement(tag);

    if (className) {
      node.className = className;
    }

    if (content !== undefined) {
      node.textContent = content;
    }

    return node;
  }

  function icon(name, className = "icon") {
    const svg = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );

    svg.setAttribute(
      "class",
      className
    );

    svg.setAttribute(
      "aria-hidden",
      "true"
    );

    const use = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "use"
    );

    use.setAttribute(
      "href",
      `#i-${name}`
    );

    svg.appendChild(use);

    return svg;
  }

  function setContrast(node, good, text) {
    node.classList.toggle(
      "is-good",
      good
    );

    node.classList.toggle(
      "is-bad",
      !good
    );

    node.replaceChildren(
      icon(good ? "check" : "x"),
      document.createTextNode(text)
    );
  }

  function setSelectedButton(
    buttons,
    current,
    attribute
  ) {
    buttons.forEach((button) => {
      const selected =
        button.dataset[attribute] === current;

      button.classList.toggle(
        "is-active",
        selected
      );

      button.setAttribute(
        "aria-pressed",
        String(selected)
      );
    });
  }

  /* ========================================================
     04. ESTADO DA APLICACAO
  ======================================================== */

  let authenticated = false;

  let studentName = "";

  let flashIndex = 0;

  let activePlatform = "instagram";

  let state = createInitialState();

  let refreshNavigation = () => {};

  let refreshDock = () => {};

  let navigateToSection = () => {};

  let navigateToTarget = () => {};

  const loginGate = $("#loginGate");
  const appRoot = $("#appRoot");
  const loginForm = $("#loginForm");
  const loginName = $("#loginName");
  const loginPassword = $("#loginPassword");
  const loginError = $("#loginError");

  function createInitialState() {
    return {
      lessons: {},

      micro: {},

      quiz: {
        answers: [],
        index: 0,
        best: 0,
        last: null,
        completed: false
      },

      flashSeen: [],

      daily: {}
    };
  }

  /* ========================================================
     05. PROGRESSO INDIVIDUAL

     Mantem as chaves utilizadas nas versoes anteriores.
  ======================================================== */

  function progressKey() {
    const normalized = studentName
      .trim()
      .toLocaleLowerCase("pt-BR");

    return (
      CONFIG.storage.progressPrefix +
      encodeURIComponent(normalized)
    );
  }

  function loadProgress() {
    state = createInitialState();

    const raw = storageGet(
      progressKey()
    );

    if (!raw) return;

    try {
      const parsed = JSON.parse(raw);

      if (
        !parsed ||
        typeof parsed !== "object" ||
        Array.isArray(parsed)
      ) {
        return;
      }

      if (
        parsed.lessons &&
        typeof parsed.lessons === "object"
      ) {
        CONFIG.lessonIds.forEach((id) => {
          state.lessons[id] =
            parsed.lessons[id] === true;
        });
      }

      if (
        parsed.micro &&
        typeof parsed.micro === "object"
      ) {
        Object.keys(PLATFORMS).forEach((id) => {
          const entry = parsed.micro[id];

          if (
            entry &&
            Number.isInteger(entry.choice) &&
            entry.choice >= 0 &&
            entry.choice <
              PLATFORMS[id].quiz.options.length
          ) {
            state.micro[id] = {
              choice: entry.choice
            };
          }
        });
      }

      if (
        parsed.quiz &&
        typeof parsed.quiz === "object"
      ) {
        const previous = parsed.quiz;

        const incoming = Array.isArray(
          previous.answers
        )
          ? previous.answers.slice(
              0,
              QUIZ.length
            )
          : [];

        const validAnswers = [];

        for (
          let index = 0;
          index < incoming.length;
          index++
        ) {
          const choice = incoming[index];

          if (
            !Number.isInteger(choice) ||
            choice < 0 ||
            choice >= QUIZ[index].options.length
          ) {
            break;
          }

          validAnswers.push(choice);
        }

        state.quiz.answers = validAnswers;

        const desiredIndex =
          Number.isInteger(previous.index)
            ? previous.index
            : validAnswers.length;

        state.quiz.index = clamp(
          desiredIndex,
          0,
          Math.min(
            validAnswers.length,
            QUIZ.length
          )
        );

        state.quiz.best = clamp(
          Number.isInteger(previous.best)
            ? previous.best
            : 0,
          0,
          QUIZ.length
        );

        state.quiz.last =
          Number.isInteger(previous.last)
            ? clamp(
                previous.last,
                0,
                QUIZ.length
              )
            : null;

        state.quiz.completed =
          previous.completed === true;

        if (
          state.quiz.completed &&
          state.quiz.answers.length === QUIZ.length
        ) {
          state.quiz.index = QUIZ.length;
        }
      }

      if (Array.isArray(parsed.flashSeen)) {
        state.flashSeen = [
          ...new Set(
            parsed.flashSeen.filter((index) => {
              return (
                Number.isInteger(index) &&
                index >= 0 &&
                index < FLASHCARDS.length
              );
            })
          )
        ];
      }

      if (
        parsed.daily &&
        typeof parsed.daily === "object"
      ) {
        DAILY_TASKS.forEach((_, index) => {
          state.daily[index] =
            parsed.daily[index] === true;
        });
      }
    } catch (error) {
      state = createInitialState();
    }
  }

  function saveProgress() {
    if (!studentName) return;

    storageSet(
      progressKey(),
      JSON.stringify(state)
    );
  }

  /* ========================================================
     06. GAMIFICACAO
  ======================================================== */

  function completedLessons() {
    return CONFIG.lessonIds.filter((id) => {
      return state.lessons[id] === true;
    }).length;
  }

  function answeredMicroQuizzes() {
    return Object.keys(PLATFORMS).filter((id) => {
      return state.micro[id] !== undefined;
    }).length;
  }

  function correctMicroQuizzes() {
    return Object.keys(PLATFORMS).filter((id) => {
      const entry = state.micro[id];

      return (
        entry !== undefined &&
        entry.choice === PLATFORMS[id].quiz.correct
      );
    }).length;
  }

  function checkedDailyTasks() {
    return DAILY_TASKS.filter((_, index) => {
      return state.daily[index] === true;
    }).length;
  }

  function calculateScore(answers) {
    return QUIZ.reduce(
      (score, question, index) => {
        return score +
          (
            answers[index] === question.correct
              ? 1
              : 0
          );
      },
      0
    );
  }

  function calculateStats() {
    const lessons = completedLessons();

    const microAnswered =
      answeredMicroQuizzes();

    const microCorrect =
      correctMicroQuizzes();

    const daily =
      checkedDailyTasks();

    const flash =
      state.flashSeen.length;

    const quizSteps = state.quiz.completed
      ? QUIZ.length
      : state.quiz.answers.length;

    const done =
      lessons +
      microAnswered +
      quizSteps +
      flash +
      daily;

    const total =
      CONFIG.lessonIds.length +
      Object.keys(PLATFORMS).length +
      QUIZ.length +
      FLASHCARDS.length +
      DAILY_TASKS.length;

    const percentage = Math.round(
      (done / total) * 100
    );

    const xp =
      lessons * CONFIG.xp.lesson +
      microCorrect * CONFIG.xp.micro +
      state.quiz.best * CONFIG.xp.quiz +
      flash * CONFIG.xp.flash +
      daily * CONFIG.xp.daily;

    return {
      lessons,
      microAnswered,
      microCorrect,
      daily,
      flash,
      done,
      total,
      percentage,
      xp,
      best: state.quiz.best
    };
  }

  function refreshStats() {
    const stats = calculateStats();

    $("#progressValue").textContent =
      `${stats.percentage}%`;

    $("#xpValue").replaceChildren(
      document.createTextNode(
        `${stats.xp} `
      ),
      element("small", "", "XP")
    );

    $("#correctValue").replaceChildren(
      document.createTextNode(
        String(stats.best)
      ),
      element("small", "", "/6")
    );

    $("#progressFill").style.transform =
      `scaleX(${stats.done / stats.total})`;

    $("#learningProgress").setAttribute(
      "aria-valuenow",
      String(stats.percentage)
    );

    $("#learningProgress").setAttribute(
      "aria-valuetext",
      `${stats.done} de ${stats.total} atividades registradas`
    );

    $("#progressDetail").textContent =
      `${stats.done} de ${stats.total} atividades registradas`;

    $("#lessonCount").textContent =
      `${stats.lessons}/6`;

    $("#summaryLessons").textContent =
      `${stats.lessons}/6`;

    $("#summaryScore").textContent =
      `${stats.best}/6`;

    $("#summaryXp").textContent =
      String(stats.xp);

    $("#summaryProgress").textContent =
      `${stats.percentage}%`;

    $("#dailyCount").textContent =
      `${stats.daily}/5`;

    $("#flashVisited").textContent =
      `${stats.flash}/6 revisados`;

    CONFIG.lessonIds.forEach((id) => {
      const done =
        state.lessons[id] === true;

      const status = $(
        `[data-lesson-status="${id}"]`
      );

      const button = $(
        `[data-complete="${id}"]`
      );

      if (status) {
        status.textContent = done
          ? "CONCLUÍDA"
          : "NÃO CONCLUÍDA";

        status.classList.toggle(
          "is-complete",
          done
        );
      }

      if (button) {
        button.classList.toggle(
          "is-done",
          done
        );

        const label = $("span", button);

        if (label) {
          label.textContent = done
            ? "Desmarcar conclusão"
            : "Entendi essa regra";
        }
      }
    });
  }

  function commitProgress() {
    saveProgress();
    refreshStats();
  }

  /* ========================================================
     07. LOGIN
  ======================================================== */

  function normalizeName(value) {
    return String(value)
      .trim()
      .slice(0, CONFIG.maxNameLength);
  }

  function updateStudentName(name) {
    $$(".student-name").forEach((node) => {
      node.textContent = name;
    });

    $("#headerName").textContent = name;
  }

  function clearLoginError() {
    loginError.textContent = "";
    loginError.hidden = true;

    [loginName, loginPassword].forEach((input) => {
      input.classList.remove(
        "is-invalid",
        "shake"
      );
    });
  }

  function showLoginError(message, input) {
    loginError.textContent = message;
    loginError.hidden = false;

    if (!input) return;

    input.classList.remove("shake");

    void input.offsetWidth;

    input.classList.add(
      "is-invalid",
      "shake"
    );

    input.focus();
  }

  function closeDialogs() {
    $$("dialog[open]").forEach((dialog) => {
      dialog.close();
    });

    document.body.classList.remove(
      "modal-open"
    );
  }

  function forceVisibleHero() {
    $$(".hero-section .reveal").forEach((node) => {
      const rect = node.getBoundingClientRect();

      const visible =
        rect.bottom > 0 &&
        rect.top < window.innerHeight;

      if (visible) {
        node.classList.add(
          "is-visible"
        );
      }
    });
  }

  function openAcademy(name) {
    studentName = normalizeName(name);

    authenticated = true;

    loadProgress();

    updateStudentName(studentName);

    renderAllLearning();

    document.body.classList.remove(
      "is-locked"
    );

    appRoot.inert = false;

    loginGate.hidden = true;

    clearLoginError();

    /* REQUISITO CRITICO
       Recalibracao do dock apos liberar o login. */

    requestAnimationFrame(() => {
      forceVisibleHero();

      refreshDock();

      refreshNavigation();
    });
  }

  function logout() {
    authenticated = false;

    studentName = "";

    storageRemove(CONFIG.storage.session);
    storageRemove(CONFIG.storage.name);

    closeDialogs();

    document.body.classList.add(
      "is-locked"
    );

    appRoot.inert = true;

    loginGate.hidden = false;

    loginForm.reset();

    clearLoginError();

    loginPassword.type = "password";

    const toggle = $("#passwordToggle");

    toggle.setAttribute(
      "aria-pressed",
      "false"
    );

    toggle.setAttribute(
      "aria-label",
      "Mostrar senha"
    );

    $("use", toggle).setAttribute(
      "href",
      "#i-eye"
    );

    window.scrollTo({
      top: 0,
      behavior: "auto"
    });

    requestAnimationFrame(() => {
      loginName.focus();
    });
  }

  function setupLogin() {
    loginForm.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();

        clearLoginError();

        const name = normalizeName(
          loginName.value
        );

        const password =
          loginPassword.value.trim();

        if (
          name.length <
          CONFIG.minNameLength
        ) {
          showLoginError(
            "Informe um nome com pelo menos 2 caracteres.",
            loginName
          );

          return;
        }

        if (password !== CONFIG.password) {
          showLoginError(
            "Senha de acesso incorreta.",
            loginPassword
          );

          return;
        }

        storageSet(
          CONFIG.storage.name,
          name
        );

        storageSet(
          CONFIG.storage.session,
          "1"
        );

        openAcademy(name);
      }
    );

    [loginName, loginPassword].forEach((input) => {
      input.addEventListener(
        "input",
        clearLoginError
      );
    });

    const toggle = $("#passwordToggle");

    toggle.addEventListener(
      "click",
      () => {
        const visible =
          loginPassword.type === "password";

        loginPassword.type = visible
          ? "text"
          : "password";

        toggle.setAttribute(
          "aria-pressed",
          String(visible)
        );

        toggle.setAttribute(
          "aria-label",
          visible
            ? "Ocultar senha"
            : "Mostrar senha"
        );

        $("use", toggle).setAttribute(
          "href",
          visible
            ? "#i-eye-off"
            : "#i-eye"
        );
      }
    );

    $("#logoutBtn").addEventListener(
      "click",
      logout
    );

    loginGate.addEventListener(
      "keydown",
      (event) => {
        if (
          authenticated ||
          event.key !== "Tab"
        ) {
          return;
        }

        const controls = $$(
          "input, button:not([disabled])",
          loginGate
        );

        const first = controls[0];

        const last =
          controls[controls.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    );

    const savedName = normalizeName(
      storageGet(CONFIG.storage.name) || ""
    );

    const savedSession = storageGet(
      CONFIG.storage.session
    );

    if (
      savedSession === "1" &&
      savedName.length >= CONFIG.minNameLength
    ) {
      openAcademy(savedName);
    } else {
      document.body.classList.add(
        "is-locked"
      );

      appRoot.inert = true;

      loginGate.hidden = false;

      requestAnimationFrame(() => {
        loginName.focus();
      });
    }
  }

  /* ========================================================
     08. TEMA
  ======================================================== */

  function setupTheme() {
    const root = document.documentElement;

    const toggle = $("#themeToggle");

    const meta = $(
      'meta[name="theme-color"]'
    );

    function applyTheme(
      theme,
      persist = false
    ) {
      const next =
        theme === "light"
          ? "light"
          : "dark";

      root.dataset.theme = next;

      const light = next === "light";

      toggle.setAttribute(
        "aria-pressed",
        String(light)
      );

      toggle.setAttribute(
        "aria-label",
        light
          ? "Ativar tema escuro"
          : "Ativar tema claro"
      );

      toggle.title = light
        ? "Ativar tema escuro"
        : "Ativar tema claro";

      if (meta) {
        meta.content = light
          ? "#FFFFFF"
          : "#09090B";
      }

      if (persist) {
        storageSet(
          CONFIG.storage.theme,
          next
        );
      }
    }

    applyTheme(
      storageGet(CONFIG.storage.theme)
    );

    toggle.addEventListener(
      "click",
      () => {
        const next =
          root.dataset.theme === "dark"
            ? "light"
            : "dark";

        applyTheme(next, true);

        requestAnimationFrame(
          refreshDock
        );
      }
    );
  }

  /* ========================================================
     09. IMAGEM DO HERO
  ======================================================== */

  function setupHeroImage() {
    const image = $(".hero-img");

    if (!image) return;

    function updateImage() {
      image.classList.toggle(
        "is-missing",
        image.complete &&
          image.naturalWidth === 0
      );
    }

    image.addEventListener(
      "load",
      updateImage
    );

    image.addEventListener(
      "error",
      updateImage
    );

    updateImage();
  }

  /* ========================================================
     10. SIMULADOR DE FORMATO
  ======================================================== */

  function setupFormatDemo() {
    const buttons = $$("[data-format]");

    function applyFormat(mode) {
      const good = mode === "portrait";

      setSelectedButton(
        buttons,
        mode,
        "format"
      );

      const post = $("#feedPost");

      post.classList.toggle(
        "square",
        !good
      );

      post.classList.toggle(
        "portrait",
        good
      );

      $("#feedRatio").textContent = good
        ? "3:4 / 1080 × 1440"
        : "1:1 / 1080 × 1080";

      setContrast(
        $("#formatStatus"),
        good,
        good
          ? "MAIS ÁREA VISUAL"
          : "MENOS ÁREA VISUAL"
      );

      $("#formatTitle").textContent = good
        ? "O post ocupa mais altura."
        : "O post termina mais cedo.";

      $("#formatDescription").textContent = good
        ? "O formato 3:4 estende a peça verticalmente e deixa menos conteúdo seguinte visível."
        : "A proporção 1:1 deixa mais conteúdo seguinte visível no mesmo espaço do feed.";
    }

    buttons.forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          applyFormat(
            button.dataset.format
          );
        }
      );
    });

    applyFormat("square");
  }

  /* ========================================================
     11. AIDA
  ======================================================== */

  function setupAidaDemo() {
    const modeButtons = $$(
      "[data-aida-mode]"
    );

    const stepButtons = $$(
      "[data-aida-step]"
    );

    let mode = "loose";
    let currentStep = 0;

    function render() {
      const good = mode === "aida";

      setSelectedButton(
        modeButtons,
        mode,
        "aidaMode"
      );

      stepButtons.forEach((button, index) => {
        const selected =
          good && index === currentStep;

        button.classList.toggle(
          "is-active",
          selected
        );

        button.setAttribute(
          "aria-pressed",
          String(selected)
        );
      });

      $(".aida-preview").classList.toggle(
        "is-structured",
        good
      );

      setContrast(
        $("#aidaStatus"),
        good,
        good
          ? "SEQUÊNCIA ESTRUTURADA"
          : "NARRATIVA SOLTA"
      );

      if (!good) {
        $("#aidaSlideNum").textContent =
          "SLIDE SEM DIREÇÃO";

        $("#aidaPreviewTitle").textContent =
          "Conheça nossa marca.";

        $("#aidaPreviewSubtitle").textContent =
          "Uma informação sem uma próxima etapa.";

        $("#aidaStepTitle").textContent =
          "Sem progressão lógica";

        $("#aidaStepText").textContent =
          "O leitor não recebe uma razão clara para passar ao próximo slide.";

        return;
      }

      const data = AIDA[currentStep];

      $("#aidaSlideNum").textContent =
        `SLIDE ${currentStep + 1} / ${data.name.toUpperCase()}`;

      $("#aidaPreviewTitle").textContent =
        data.title;

      $("#aidaPreviewSubtitle").textContent =
        data.subtitle;

      $("#aidaStepTitle").textContent =
        `${data.letter} / ${data.name}`;

      $("#aidaStepText").textContent =
        data.description;
    }

    modeButtons.forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          mode = button.dataset.aidaMode;

          render();
        }
      );
    });

    stepButtons.forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          mode = "aida";

          currentStep = Number(
            button.dataset.aidaStep
          );

          render();
        }
      );
    });

    render();
  }

  /* ========================================================
     12. LEITURA EM Z
  ======================================================== */

  function setupScanDemo() {
    const buttons = $$("[data-scan]");

    function apply(mode) {
      const good = mode === "z";

      setSelectedButton(
        buttons,
        mode,
        "scan"
      );

      $("#scanBoard").classList.toggle(
        "is-z",
        good
      );

      setContrast(
        $("#scanStatus"),
        good,
        good
          ? "HIERARQUIA DIRECIONADA"
          : "HIERARQUIA FRACA"
      );

      $("#scanDescription").textContent = good
        ? "Os quatro pontos sugerem um percurso. A organização aproxima gancho, prova, benefício e próxima ação."
        : "Tudo disputa a mesma posição. O conteúdo não indica uma sequência de leitura.";
    }

    buttons.forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          apply(
            button.dataset.scan
          );
        }
      );
    });

    apply("center");
  }

  /* ========================================================
     13. INSIGHTS
  ======================================================== */

  function setupInsightsDemo() {
    const buttons = $$(
      "[data-data-mode]"
    );

    function apply(mode) {
      const good = mode === "insights";

      setSelectedButton(
        buttons,
        mode,
        "dataMode"
      );

      $("#insightsPreview").classList.toggle(
        "is-insights",
        good
      );

      $("#insightsLabel").textContent = good
        ? "INTERPRETAÇÃO DE MÉTRICAS"
        : "AVALIAÇÃO SEM MÉTRICAS";

      $("#insightsDescription").textContent = good
        ? "Compare alcance, retenção, salvamentos e compartilhamentos com o objetivo da publicação."
        : "Parece que esse conteúdo funcionou porque recebeu curtidas.";
    }

    buttons.forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          apply(
            button.dataset.dataMode
          );
        }
      );
    });

    const tipButton = $("#insightsTipBtn");

    const tip = $("#insightsTip");

    const label = $("#insightsTipLabel");

    tipButton.addEventListener(
      "click",
      () => {
        const opening = tip.hidden;

        tip.hidden = !opening;

        tipButton.setAttribute(
          "aria-expanded",
          String(opening)
        );

        label.textContent = opening
          ? "Ocultar caminho dos dados"
          : "Revelar caminho dos dados";

        requestAnimationFrame(() => {
          refreshNavigation();
        });
      }
    );

    apply("guess");
  }

  /* ========================================================
     14. COMENTARIOS
  ======================================================== */

  function setupIntentDemo() {
    const buttons = $$("[data-intent]");

    function apply(mode) {
      const good = mode === "purchase";

      setSelectedButton(
        buttons,
        mode,
        "intent"
      );

      $("#commentText").textContent = good
        ? "Vocês fazem esse serviço para uma loja? Quero saber como funciona."
        : "Ficou lindo. Parabéns pelo vídeo!";

      setContrast(
        $("#commentStatus"),
        good,
        good
          ? "SINAL DE INTENÇÃO DE COMPRA"
          : "ENGAJAMENTO SEM INTENÇÃO CLARA"
      );

      $("#commentAnalysis").textContent = good
        ? "A pergunta demonstra interesse específico. O próximo passo é qualificar a necessidade e verificar se o serviço é adequado."
        : "Um elogio sinaliza percepção positiva, mas sozinho não demonstra intenção comercial.";
    }

    buttons.forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          apply(
            button.dataset.intent
          );
        }
      );
    });

    apply("vanity");
  }

  /* ========================================================
     15. IDENTIDADE VISUAL
  ======================================================== */

  function setupBrandDemo() {
    const buttons = $$("[data-brand]");

    function apply(mode) {
      const good = mode === "original";

      setSelectedButton(
        buttons,
        mode,
        "brand"
      );

      $("#brandCompare").classList.toggle(
        "is-original",
        good
      );

      $("#brandLabel").textContent = good
        ? "LANDING BRANDING / DESIGN"
        : "SOCIAL MEDIA POST";

      $("#brandHeadline").textContent = good
        ? "DESIGN COM\nDIREÇÃO."
        : "SUPER\nNOVIDADE!";

      $("#brandHeadline").style.whiteSpace =
        "pre-line";

      $("#brandSubtitle").textContent = good
        ? "Cada escolha visual comunica uma intenção."
        : "Confira nossas novidades e aproveite.";

      $("#brandFooter").textContent = good
        ? "ESTRATÉGIA / IDENTIDADE"
        : "SUA MARCA AQUI";

      setContrast(
        $("#brandStatus"),
        good,
        good
          ? "IDENTIDADE MAIS DISTINTIVA"
          : "BAIXA DISTINÇÃO VISUAL"
      );

      $("#brandAnalysis").textContent = good
        ? "Tipografia, hierarquia e contraste seguem uma direção consistente. Isso contribui para reconhecimento de marca ao longo do tempo."
        : "Uma composição genérica, sem hierarquia própria ou linguagem reconhecível, pode se misturar às demais publicações.";
    }

    buttons.forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          apply(
            button.dataset.brand
          );
        }
      );
    });

    apply("generic");
  }

  /* ========================================================
     16. CONCLUSAO DAS LICOES
  ======================================================== */

  function setupLessons() {
    $$("[data-complete]").forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          if (!authenticated) return;

          const id =
            button.dataset.complete;

          if (
            !CONFIG.lessonIds.includes(id)
          ) {
            return;
          }

          state.lessons[id] =
            state.lessons[id] !== true;

          commitProgress();
        }
      );
    });
  }

  /* ========================================================
     17. CHECKPOINT
  ======================================================== */

  function setupCheckpoint() {
    $$("[data-symptom]").forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          const id =
            button.dataset.symptom;

          const data = CHECKPOINTS[id];

          if (!data) return;

          $$("[data-symptom]").forEach((item) => {
            item.classList.toggle(
              "is-selected",
              item === button
            );
          });

          $("#checkpointTitle").textContent =
            data.title;

          $("#checkpointText").textContent =
            data.text;

          $("#checkpointLink").href =
            data.target;

          $("#checkpointAnswer").hidden =
            false;

          requestAnimationFrame(() => {
            refreshNavigation();
          });
        }
      );
    });
  }

  /* ========================================================
     18. COMPONENTES DE RESPOSTA
  ======================================================== */

  function createAnswerOption(
    label,
    index,
    onChoose
  ) {
    const button = element(
      "button",
      "answer-option"
    );

    button.type = "button";

    const letter = element(
      "span",
      "option-letter",
      "ABCD"[index]
    );

    const text = element(
      "span",
      "",
      label
    );

    button.append(
      letter,
      text
    );

    button.addEventListener(
      "click",
      () => {
        onChoose(index);
      }
    );

    return button;
  }

  function createFeedback(
    correct,
    title,
    description,
    extraClass = ""
  ) {
    const feedback = element(
      "div",
      `answer-feedback ${extraClass} ${
        correct
          ? "is-correct"
          : "is-wrong"
      }`
    );

    feedback.setAttribute(
      "role",
      "status"
    );

    const heading = element("strong");

    heading.append(
      icon(
        correct ? "check" : "x"
      ),
      document.createTextNode(title)
    );

    feedback.append(
      heading,
      element("p", "", description)
    );

    return feedback;
  }

  /* ========================================================
     19. PLATAFORMAS E MICROQUIZZES
  ======================================================== */

  function renderMicroQuiz(id) {
    const data = PLATFORMS[id].quiz;

    const existing = state.micro[id];

    $("#microQuestion").textContent =
      data.question;

    const options = $("#microOptions");

    options.replaceChildren();

    data.options.forEach((label, index) => {
      const button = createAnswerOption(
        label,
        index,
        (choice) => {
          if (
            state.micro[id] !== undefined
          ) {
            return;
          }

          state.micro[id] = {
            choice
          };

          commitProgress();

          renderMicroQuiz(id);
        }
      );

      if (existing !== undefined) {
        button.disabled = true;

        button.classList.toggle(
          "is-correct",
          index === data.correct
        );

        button.classList.toggle(
          "is-wrong",
          index === existing.choice &&
            index !== data.correct
        );
      }

      options.appendChild(button);
    });

    const feedback = $("#microFeedback");

    if (existing === undefined) {
      feedback.hidden = true;
      feedback.replaceChildren();
      return;
    }

    const correct =
      existing.choice === data.correct;

    const content = createFeedback(
      correct,
      correct
        ? "Resposta correta. +30 XP"
        : "Resposta incorreta.",
      data.explanation
    );

    feedback.className =
      content.className;

    feedback.hidden = false;

    feedback.replaceChildren(
      ...Array.from(
        content.childNodes
      )
    );
  }

  function renderPlatform(id) {
    const data = PLATFORMS[id];

    if (!data) return;

    activePlatform = id;

    const tabs = $$(".tab-btn");

    tabs.forEach((tab) => {
      const active =
        tab.dataset.platform === id;

      tab.classList.toggle(
        "is-active",
        active
      );

      tab.setAttribute(
        "aria-selected",
        String(active)
      );

      tab.tabIndex = active ? 0 : -1;
    });

    $("#platformPanel").setAttribute(
      "aria-labelledby",
      `tab-${id}`
    );

    $("#platformKicker").textContent =
      data.kicker;

    $("#platformTitle").textContent =
      data.title;

    $("#platformIntro").textContent =
      data.intro;

    const grid = $("#platformInsights");

    grid.replaceChildren();

    data.insights.forEach((insight) => {
      const card = element(
        "article",
        "platform-insight"
      );

      card.append(
        element(
          "span",
          "",
          insight.label
        ),
        element(
          "h4",
          "",
          insight.title
        ),
        element(
          "p",
          "",
          insight.text
        )
      );

      grid.appendChild(card);
    });

    renderMicroQuiz(id);

    requestAnimationFrame(() => {
      refreshNavigation();
    });
  }

  function setupPlatforms() {
    const tabs = $$(".tab-btn");

    tabs.forEach((tab, index) => {
      tab.addEventListener(
        "click",
        () => {
          renderPlatform(
            tab.dataset.platform
          );
        }
      );

      tab.addEventListener(
        "keydown",
        (event) => {
          let next = null;

          if (event.key === "ArrowRight") {
            next = (
              index + 1
            ) % tabs.length;
          }

          if (event.key === "ArrowLeft") {
            next = (
              index - 1 + tabs.length
            ) % tabs.length;
          }

          if (event.key === "Home") {
            next = 0;
          }

          if (event.key === "End") {
            next = tabs.length - 1;
          }

          if (next === null) return;

          event.preventDefault();

          const target = tabs[next];

          renderPlatform(
            target.dataset.platform
          );

          target.focus();

          target.scrollIntoView({
            behavior: "auto",
            block: "nearest",
            inline: "nearest"
          });
        }
      );
    });
  }

  /* ========================================================
     20. DIAGNOSTICADOR
  ======================================================== */

  function renderDiagnosis(id) {
    const data = DIAGNOSES[id];

    if (!data) return;

    $$("[data-diagnosis]").forEach((button) => {
      button.classList.toggle(
        "is-active",
        button.dataset.diagnosis === id
      );
    });

    $("#diagnosisTitle").textContent =
      data.title;

    $("#diagnosisCause").textContent =
      data.cause;

    $("#diagnosisAction").textContent =
      data.action;

    $("#diagnosisCaution").textContent =
      data.caution;
  }

  function setupDiagnosis() {
    $$("[data-diagnosis]").forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          renderDiagnosis(
            button.dataset.diagnosis
          );
        }
      );
    });

    renderDiagnosis("skip");
  }

  /* ========================================================
     21. COPIAR GANCHOS
  ======================================================== */

  async function copyText(text) {
    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {
      await navigator.clipboard.writeText(
        text
      );

      return;
    }

    const textarea = element("textarea");

    textarea.value = text;

    textarea.style.position =
      "fixed";

    textarea.style.opacity =
      "0";

    document.body.appendChild(textarea);

    textarea.focus();
    textarea.select();

    let success = false;

    try {
      success = document.execCommand(
        "copy"
      );
    } finally {
      textarea.remove();
    }

    if (!success) {
      throw new Error(
        "Falha ao copiar."
      );
    }
  }

  function setupCopyButtons() {
    $$(".copy-btn").forEach((button) => {
      let timer = null;

      button.addEventListener(
        "click",
        async () => {
          const card = button.closest(
            ".hook-card"
          );

          const value = $(
            ".hook-text",
            card
          )?.textContent.trim();

          if (!value) return;

          const label = $("span", button);

          const use = $("use", button);

          if (timer !== null) {
            clearTimeout(timer);
          }

          try {
            await copyText(value);

            button.classList.add(
              "is-copied"
            );

            label.textContent =
              "Copiado";

            use.setAttribute(
              "href",
              "#i-check"
            );
          } catch (error) {
            button.classList.remove(
              "is-copied"
            );

            label.textContent =
              "Não copiado";

            use.setAttribute(
              "href",
              "#i-copy"
            );
          }

          timer = window.setTimeout(
            () => {
              button.classList.remove(
                "is-copied"
              );

              label.textContent =
                "Copiar";

              use.setAttribute(
                "href",
                "#i-copy"
              );
            },
            1700
          );
        }
      );
    });
  }

  /* ========================================================
     22. SIMULADO
  ======================================================== */

  function classification(score) {
    if (score <= 2) {
      return {
        title: "Iniciante",

        message:
          "Você já identificou alguns conceitos. Revise os duelos visuais e refaça o simulado para consolidar a aplicação."
      };
    }

    if (score <= 4) {
      return {
        title: "Estrategista",

        message:
          "Você demonstra compreensão da lógica de conteúdo. Continue praticando interpretação de dados e decisões visuais."
      };
    }

    return {
      title: "Operador de Growth",

      message:
        "Você aplicou bem os principais conceitos. O próximo desafio é testar hipóteses com dados reais e manter consistência."
    };
  }

  function finishQuiz() {
    if (
      state.quiz.answers.length !==
      QUIZ.length
    ) {
      return;
    }

    const score = calculateScore(
      state.quiz.answers
    );

    state.quiz.last = score;

    state.quiz.best = Math.max(
      state.quiz.best,
      score
    );

    state.quiz.completed = true;

    state.quiz.index = QUIZ.length;

    commitProgress();

    renderQuiz();
  }

  function restartQuiz() {
    state.quiz.answers = [];

    state.quiz.index = 0;

    /* Melhor nota permanece registrada.
       A pontuacao nao pode ser duplicada. */

    commitProgress();

    renderQuiz();
  }

  function chooseQuizAnswer(choice) {
    const index = state.quiz.index;

    if (
      index < 0 ||
      index >= QUIZ.length ||
      state.quiz.answers[index] !== undefined
    ) {
      return;
    }

    state.quiz.answers[index] = choice;

    commitProgress();

    renderQuiz();
  }

  function renderQuizResult() {
    const content = $("#quizContent");

    content.replaceChildren();

    const score =
      state.quiz.last === null
        ? calculateScore(
            state.quiz.answers
          )
        : state.quiz.last;

    const grade = classification(
      score
    );

    const wrapper = element(
      "div",
      "quiz-result"
    );

    const kicker = element(
      "span",
      "eyebrow-label",
      "RESULTADO DO SIMULADO"
    );

    const scoreElement = element(
      "strong",
      "quiz-score",
      `${score}/6`
    );

    const title = element(
      "h3",
      "",
      grade.title
    );

    const description = element(
      "p",
      "",
      grade.message
    );

    const retry = element(
      "button",
      "btn btn-primary"
    );

    retry.type = "button";

    retry.append(
      icon("refresh"),
      document.createTextNode(
        "Refazer simulado"
      )
    );

    retry.addEventListener(
      "click",
      restartQuiz
    );

    wrapper.append(
      kicker,
      scoreElement,
      title,
      description,
      retry
    );

    content.appendChild(wrapper);

    $("#quizPosition").textContent =
      "RESULTADO / 06";

    $("#quizFill").style.transform =
      "scaleX(1)";
  }

  function renderQuiz() {
    const current =
      state.quiz.index;

    if (current >= QUIZ.length) {
      renderQuizResult();
      return;
    }

    const data = QUIZ[current];

    const selected =
      state.quiz.answers[current];

    const answered =
      selected !== undefined;

    $("#quizPosition").textContent =
      `QUESTÃO ${String(
        current + 1
      ).padStart(2, "0")} / 06`;

    const progress = (
      current + (answered ? 1 : 0)
    ) / QUIZ.length;

    $("#quizFill").style.transform =
      `scaleX(${progress})`;

    const content = $("#quizContent");

    content.replaceChildren();

    const title = element(
      "h3",
      "",
      data.question
    );

    const options = element(
      "div",
      "quiz-options"
    );

    data.options.forEach((label, index) => {
      const button = createAnswerOption(
        label,
        index,
        chooseQuizAnswer
      );

      button.classList.add(
        "quiz-option"
      );

      if (answered) {
        button.disabled = true;

        button.classList.toggle(
          "is-correct",
          index === data.correct
        );

        button.classList.toggle(
          "is-wrong",
          index === selected &&
            selected !== data.correct
        );
      }

      options.appendChild(button);
    });

    content.append(
      title,
      options
    );

    if (!answered) {
      return;
    }

    const correct =
      selected === data.correct;

    const feedback = createFeedback(
      correct,

      correct
        ? "Resposta correta."
        : "Resposta incorreta.",

      data.explanation,

      "quiz-feedback"
    );

    const next = element(
      "button",
      "btn btn-primary quiz-next"
    );

    next.type = "button";

    next.append(
      document.createTextNode(
        current === QUIZ.length - 1
          ? "Ver resultado"
          : "Próxima questão"
      ),
      icon("arrow")
    );

    next.addEventListener(
      "click",
      () => {
        if (
          current === QUIZ.length - 1
        ) {
          finishQuiz();
        } else {
          state.quiz.index =
            current + 1;

          commitProgress();

          renderQuiz();
        }
      }
    );

    content.append(
      feedback,
      next
    );
  }

  /* ========================================================
     23. FLASHCARDS
  ======================================================== */

  function renderFlashcard() {
    const data =
      FLASHCARDS[flashIndex];

    const number = String(
      flashIndex + 1
    ).padStart(2, "0");

    $("#flashCount").textContent =
      `${number} / 06`;

    $("#flashQuestion").textContent =
      data.question;

    $("#flashAnswer").textContent =
      data.answer;

    const card = $("#flashcard");

    card.classList.remove(
      "is-flipped"
    );

    card.setAttribute(
      "aria-pressed",
      "false"
    );

    card.setAttribute(
      "aria-label",
      `Virar cartão ${flashIndex + 1}. ${data.question}`
    );
  }

  function flipFlashcard() {
    const card = $("#flashcard");

    const flipped =
      !card.classList.contains(
        "is-flipped"
      );

    card.classList.toggle(
      "is-flipped",
      flipped
    );

    card.setAttribute(
      "aria-pressed",
      String(flipped)
    );

    card.setAttribute(
      "aria-label",

      flipped
        ? `Voltar à pergunta. ${FLASHCARDS[flashIndex].answer}`
        : `Revelar resposta. ${FLASHCARDS[flashIndex].question}`
    );

    if (
      flipped &&
      !state.flashSeen.includes(
        flashIndex
      )
    ) {
      state.flashSeen.push(
        flashIndex
      );

      commitProgress();
    }
  }

  function setupFlashcards() {
    $("#flashcard").addEventListener(
      "click",
      flipFlashcard
    );

    $("#flashPrev").addEventListener(
      "click",
      () => {
        flashIndex = (
          flashIndex - 1 + FLASHCARDS.length
        ) % FLASHCARDS.length;

        renderFlashcard();
      }
    );

    $("#flashNext").addEventListener(
      "click",
      () => {
        flashIndex = (
          flashIndex + 1
        ) % FLASHCARDS.length;

        renderFlashcard();
      }
    );
  }

  /* ========================================================
     24. CHECKLIST DIARIO
  ======================================================== */

  function renderDailyChecklist() {
    const container = $("#dailyChecklist");

    container.replaceChildren();

    DAILY_TASKS.forEach((text, index) => {
      const label = element(
        "label",
        "check-item"
      );

      const input = element("input");

      input.type = "checkbox";

      input.dataset.daily =
        String(index);

      input.checked =
        state.daily[index] === true;

      const box = element(
        "span",
        "check-box"
      );

      box.setAttribute(
        "aria-hidden",
        "true"
      );

      box.appendChild(
        icon("check")
      );

      const caption = element(
        "span",
        "check-text",
        text
      );

      label.append(
        input,
        box,
        caption
      );

      container.appendChild(
        label
      );
    });
  }

  function setupDailyChecklist() {
    $("#dailyChecklist").addEventListener(
      "change",
      (event) => {
        const input = event.target;

        if (
          !(input instanceof HTMLInputElement) ||
          input.dataset.daily === undefined
        ) {
          return;
        }

        const index = Number(
          input.dataset.daily
        );

        if (
          !Number.isInteger(index) ||
          index < 0 ||
          index >= DAILY_TASKS.length
        ) {
          return;
        }

        state.daily[index] =
          input.checked;

        commitProgress();
      }
    );

    $("#dailyReset").addEventListener(
      "click",
      () => {
        state.daily = {};

        renderDailyChecklist();

        commitProgress();
      }
    );
  }

  /* ========================================================
     25. RESET DE PROGRESSO
  ======================================================== */

  function setupProgressReset() {
    $("#resetProgress").addEventListener(
      "click",
      () => {
        const confirmed = window.confirm(
          "Deseja apagar o progresso deste aluno? Essa ação não poderá ser desfeita."
        );

        if (!confirmed) return;

        storageRemove(
          progressKey()
        );

        state = createInitialState();

        flashIndex = 0;

        activePlatform = "instagram";

        renderAllLearning();
      }
    );
  }

  /* ========================================================
     26. RENDERIZACAO GERAL
  ======================================================== */

  function renderAllLearning() {
    refreshStats();

    renderPlatform(
      activePlatform
    );

    renderQuiz();

    renderFlashcard();

    renderDailyChecklist();
  }

  /* ========================================================
     27. FADE BIDIRECIONAL

     Observer permanece ativo.
     Nenhum unobserve apos aparecer.
     O giro 3D dos flashcards nao recebe reveal.
  ======================================================== */

  function setupReveal() {
    if (
      reducedMotion.matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = $$(".reveal");

    if (!targets.length) return;

    document.documentElement.classList.add(
      "js-reveal"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "is-visible",
            entry.isIntersecting
          );
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    targets.forEach((target) => {
      observer.observe(target);
    });

    requestAnimationFrame(
      forceVisibleHero
    );
  }

  /* ========================================================
     28. NOVA ARQUITETURA DO DOCK

     Elementos reais
       #dock
       #dock-track
       #dock-indicator
       .dock__item[data-target]

     Estrategia
       PointerEvents
       setPointerCapture imediato
       Preview por movimento
       is-preview no item mais proximo
       Indicador acompanha o ponteiro
       Snap por menor distancia ao centro
       ScrollSpy
       Trava durante scroll programatico
       Recalibracao apos login

     N = 7 secoes
  ======================================================== */

  function setupNavigation() {
    const progress = $("#scrollProgress");

    const dock = $("#dock");

    const track = $("#dock-track");

    const indicator = $("#dock-indicator");

    const buttons = $$(
      ".dock__item",
      track
    );

    const headerLinks = $$(
      ".header-link"
    );

    const sections = buttons.map((button) => {
      const id = button.dataset.target;

      return document.getElementById(id);
    });

    const count = buttons.length;

    if (
      !dock ||
      !track ||
      !indicator ||
      count !== CONFIG.sections.length ||
      sections.some((section) => !section)
    ) {
      console.error(
        "A estrutura do dock não corresponde às seções principais."
      );

      return;
    }

    /* ----------------------------------------------------
       A. ESTADO DO DOCK
    ---------------------------------------------------- */

    let activeIndex = 0;

    let previewIndex = null;

    let pointer = null;

    let previewFrame = null;

    let scrollFrame = null;

    let navigationLock = null;

    let navigationTimer = null;

    let navigationToken = 0;

    let suppressClickUntil = 0;

    let trackRect = null;

    let indicatorWidth = 0;

    let geometry = [];

    let sectionPositions = [];

    /* ----------------------------------------------------
       B. MEDICAO REAL DOS BOTOES

       offsetLeft e offsetWidth sao a referencia.

       O tamanho e recalculado no login e resize.
    ---------------------------------------------------- */

    function measureDock() {
      const width = track.clientWidth;

      if (!width) {
        return false;
      }

      trackRect =
        track.getBoundingClientRect();

      geometry = buttons.map((button) => {
        const left = button.offsetLeft;

        const width = button.offsetWidth;

        return {
          left,
          width,
          center: left + width / 2
        };
      });

      if (
        geometry.length !== count ||
        geometry.some((item) => item.width <= 0)
      ) {
        return false;
      }

      return true;
    }

    function measureSections() {
      sectionPositions = sections.map((section) => {
        return (
          section.getBoundingClientRect().top +
          window.scrollY
        );
      });
    }

    /* ----------------------------------------------------
       C. GEOMETRIA DO INDICADOR

       Define o tamanho usando a largura real do botao.
       Move sempre com translate3d em pixels.
    ---------------------------------------------------- */

    function moveIndicatorTo(
      left,
      width
    ) {
      if (
        !Number.isFinite(left) ||
        !Number.isFinite(width) ||
        width <= 0
      ) {
        return;
      }

      indicatorWidth = width;

      indicator.style.width =
        `${width}px`;

      indicator.style.transform =
        `translate3d(${left}px, 0, 0)`;
    }

    function alignIndicator(index) {
      const item = geometry[index];

      if (!item) return;

      moveIndicatorTo(
        item.left,
        item.width
      );
    }

    /* ----------------------------------------------------
       D. CLASSES DE ATIVO

       O estado ativo e utilizado pelo ScrollSpy.
       Durante o arraste, o preview e independente.
    ---------------------------------------------------- */

    function paintActive(index) {
      const id =
        buttons[index]?.dataset.target;

      if (!id) return;

      buttons.forEach((button, buttonIndex) => {
        const selected =
          buttonIndex === index;

        button.classList.toggle(
          "is-active",
          selected
        );

        if (selected) {
          button.setAttribute(
            "aria-current",
            "page"
          );
        } else {
          button.removeAttribute(
            "aria-current"
          );
        }
      });

      headerLinks.forEach((link) => {
        const selected =
          link.getAttribute("href") === `#${id}`;

        link.classList.toggle(
          "is-active",
          selected
        );

        if (selected) {
          link.setAttribute(
            "aria-current",
            "location"
          );
        } else {
          link.removeAttribute(
            "aria-current"
          );
        }
      });
    }

    function clearPreview() {
      previewIndex = null;

      buttons.forEach((button) => {
        button.classList.remove(
          "is-preview"
        );
      });
    }

    function paintPreview(index) {
      const next = clamp(
        index,
        0,
        count - 1
      );

      if (previewIndex === next) {
        return;
      }

      previewIndex = next;

      buttons.forEach((button, buttonIndex) => {
        button.classList.toggle(
          "is-preview",
          buttonIndex === next
        );
      });
    }

    function setActive(
      index,
      force = false
    ) {
      const next = clamp(
        index,
        0,
        count - 1
      );

      if (
        activeIndex === next &&
        !force
      ) {
        return;
      }

      activeIndex = next;

      paintActive(next);

      if (!pointer?.dragging) {
        alignIndicator(next);
      }
    }

    /* ----------------------------------------------------
       E. REFRESH DO DOCK

       Chamada apos login
       Chamada no resize
       Chamada apos mudancas de layout
       Chamada apos carregamento de fontes

       Evita offsetWidth igual a zero apos ocultacao.
    ---------------------------------------------------- */

    function performRefreshDock() {
      if (!measureDock()) {
        return;
      }

      measureSections();

      if (pointer?.dragging) {
        drawPointerPreview(
          pointer.lastX
        );
      } else {
        alignIndicator(
          navigationLock !== null
            ? navigationLock.index
            : activeIndex
        );
      }

      scheduleScrollFrame();
    }

    refreshDock = performRefreshDock;

    /* ----------------------------------------------------
       F. SNAP POR DISTANCIA MAIS PROXIMA

       Identifica qual centro de botao esta mais perto
       da coordenada horizontal do ponteiro.
    ---------------------------------------------------- */

    function nearestIndex(clientX) {
      if (!trackRect || !geometry.length) {
        return activeIndex;
      }

      const localX =
        clientX - trackRect.left;

      let nearest = 0;

      let shortestDistance = Infinity;

      geometry.forEach((item, index) => {
        const distance = Math.abs(
          localX - item.center
        );

        if (distance < shortestDistance) {
          shortestDistance = distance;
          nearest = index;
        }
      });

      return nearest;
    }

    /* ----------------------------------------------------
       G. PREVIEW CONTINUO

       O indicador acompanha o dedo ou mouse.
       O item mais proximo recebe is-preview.

       Nenhuma leitura de layout ocorre no pointermove.
    ---------------------------------------------------- */

    function drawPointerPreview(clientX) {
      if (
        !pointer?.dragging ||
        !trackRect ||
        !geometry.length
      ) {
        return;
      }

      const next = nearestIndex(
        clientX
      );

      const target = geometry[next];

      if (!target) return;

      const width =
        target.width || indicatorWidth;

      const first = geometry[0];

      const last = geometry[count - 1];

      const desiredLeft =
        clientX -
        trackRect.left -
        width / 2;

      const boundedLeft = clamp(
        desiredLeft,
        first.left,
        last.left + last.width - width
      );

      moveIndicatorTo(
        boundedLeft,
        width
      );

      paintPreview(next);
    }

    function schedulePointerPreview() {
      if (previewFrame !== null) {
        return;
      }

      previewFrame = requestAnimationFrame(() => {
        previewFrame = null;

        if (!pointer?.dragging) {
          return;
        }

        drawPointerPreview(
          pointer.lastX
        );
      });
    }

    function cancelPointerPreview() {
      if (previewFrame !== null) {
        cancelAnimationFrame(
          previewFrame
        );

        previewFrame = null;
      }
    }

    /* ----------------------------------------------------
       H. IDENTIFICACAO DA SECAO POR SCROLL

       O ScrollSpy so assume o controle quando nao
       existe gesto ativo nem navegacao programatica.
    ---------------------------------------------------- */

    function findActiveSection() {
      const maximum = Math.max(
        0,
        document.documentElement.scrollHeight -
          window.innerHeight
      );

      if (
        maximum - window.scrollY <= 8
      ) {
        return count - 1;
      }

      const reference =
        window.scrollY +
        Math.min(
          window.innerHeight * 0.36,
          360
        );

      let result = 0;

      sectionPositions.forEach((top, index) => {
        if (top <= reference) {
          result = index;
        }
      });

      return result;
    }

    /* ----------------------------------------------------
       I. SCROLL PROGRESS COM RAF

       Atualiza a barra superior em todos os casos.
       Nao move a bolha durante drag ou scroll programado.
    ---------------------------------------------------- */

    function updateScrollFrame() {
      scrollFrame = null;

      const maximum = Math.max(
        0,
        document.documentElement.scrollHeight -
          window.innerHeight
      );

      const ratio = maximum > 0
        ? clamp(
            window.scrollY / maximum,
            0,
            1
          )
        : 0;

      progress.style.transform =
        `scaleX(${ratio})`;

      if (!authenticated) {
        return;
      }

      if (pointer !== null) {
        return;
      }

      if (navigationLock !== null) {
        return;
      }

      setActive(
        findActiveSection()
      );
    }

    function scheduleScrollFrame() {
      if (scrollFrame !== null) {
        return;
      }

      scrollFrame = requestAnimationFrame(
        updateScrollFrame
      );
    }

    /* ----------------------------------------------------
       J. TRAVA DE NAVEGACAO PROGRAMATICA

       Durante scrollIntoView smooth:
       - indicador permanece na secao de destino
       - ScrollSpy fica temporariamente suspenso
       - barra de progresso superior continua atualizando

       A trava e liberada pelo scrollend ou fallback.
    ---------------------------------------------------- */

    function destinationScrollTop(target) {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight -
          window.innerHeight
      );

      const offset = parseFloat(
        getComputedStyle(
          document.documentElement
        ).scrollPaddingTop
      ) || 0;

      const documentTop =
        target.getBoundingClientRect().top +
        window.scrollY;

      return clamp(
        documentTop - offset,
        0,
        maxScroll
      );
    }

    function clearNavigationTimer() {
      if (navigationTimer !== null) {
        clearTimeout(
          navigationTimer
        );

        navigationTimer = null;
      }
    }

    function unlockNavigation(
      expectedToken = null
    ) {
      if (
        navigationLock === null
      ) {
        return;
      }

      if (
        expectedToken !== null &&
        expectedToken !== navigationLock.token
      ) {
        return;
      }

      clearNavigationTimer();

      navigationLock = null;

      measureSections();

      if (!pointer) {
        setActive(
          findActiveSection(),
          true
        );
      }

      scheduleScrollFrame();
    }

    function maybeUnlockOnScrollEnd() {
      if (
        navigationLock === null ||
        pointer !== null
      ) {
        return;
      }

      const target =
        sections[navigationLock.index];

      if (!target) {
        unlockNavigation();
        return;
      }

      const expected =
        destinationScrollTop(target);

      const distance = Math.abs(
        window.scrollY - expected
      );

      if (distance <= 9) {
        unlockNavigation(
          navigationLock.token
        );
      }
    }

    function cancelProgrammaticNavigation() {
      if (navigationLock === null) {
        return;
      }

      unlockNavigation();
    }

    /* ----------------------------------------------------
       K. NAVEGACAO A UMA SECAO PRINCIPAL
    ---------------------------------------------------- */

    function navigateToSectionIndex(index) {
      if (!authenticated) return;

      const next = clamp(
        index,
        0,
        count - 1
      );

      const target = sections[next];

      if (!target) return;

      clearNavigationTimer();

      navigationToken += 1;

      const token = navigationToken;

      navigationLock = {
        token,
        index: next
      };

      clearPreview();

      setActive(next, true);

      target.scrollIntoView({
        behavior: scrollBehavior(),
        block: "start"
      });

      try {
        history.replaceState(
          null,
          "",
          `#${target.id}`
        );
      } catch (error) {
        /* Navegacao continua normalmente. */
      }

      /* Fallback evita trava permanente. */

      navigationTimer = window.setTimeout(
        () => {
          unlockNavigation(token);
        },
        reducedMotion.matches
          ? 120
          : 1800
      );

      scheduleScrollFrame();
    }

    navigateToSection = navigateToSectionIndex;

    /* ----------------------------------------------------
       L. NAVEGACAO PARA ELEMENTOS INTERNOS

       Preserva os atalhos do checkpoint.
    ---------------------------------------------------- */

    function goToTarget(id) {
      if (!authenticated) return;

      const target =
        document.getElementById(id);

      if (!target) return;

      const sectionIndex =
        sections.findIndex((section) => {
          return (
            section === target ||
            section.contains(target)
          );
        });

      if (sectionIndex < 0) {
        target.scrollIntoView({
          behavior: scrollBehavior(),
          block: "start"
        });

        return;
      }

      clearNavigationTimer();

      navigationToken += 1;

      const token = navigationToken;

      navigationLock = {
        token,
        index: sectionIndex
      };

      clearPreview();

      setActive(
        sectionIndex,
        true
      );

      target.scrollIntoView({
        behavior: scrollBehavior(),
        block: "start"
      });

      try {
        history.replaceState(
          null,
          "",
          `#${id}`
        );
      } catch (error) {
        /* Navegacao continua normalmente. */
      }

      navigationTimer = window.setTimeout(
        () => {
          unlockNavigation(token);
        },
        reducedMotion.matches
          ? 120
          : 1800
      );

      scheduleScrollFrame();
    }

    navigateToTarget = goToTarget;

    /* ----------------------------------------------------
       M. LINKS INTERNOS DO SITE

       A toolbar superior e os atalhos seguem funcionando.
    ---------------------------------------------------- */

    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener(
        "click",
        (event) => {
          const hash =
            link.getAttribute("href");

          if (
            !hash ||
            hash.length < 2
          ) {
            return;
          }

          const id = hash.slice(1);

          const target =
            document.getElementById(id);

          if (!target) return;

          event.preventDefault();

          const index =
            CONFIG.sections.indexOf(id);

          if (index >= 0) {
            navigateToSectionIndex(index);
          } else {
            goToTarget(id);
          }
        }
      );
    });

    /* ----------------------------------------------------
       N. LIMPAR GESTO

       Tambem protege contra capturas interrompidas.
    ---------------------------------------------------- */

    function resetGestureVisual() {
      cancelPointerPreview();

      dock.classList.remove(
        "is-dragging"
      );

      clearPreview();
    }

    function abortGesture() {
      if (pointer === null) {
        return;
      }

      const id = pointer.id;

      pointer = null;

      resetGestureVisual();

      if (
        dock.hasPointerCapture(id)
      ) {
        try {
          dock.releasePointerCapture(id);
        } catch (error) {
          /* Captura ja liberada. */
        }
      }

      if (
        navigationLock !== null
      ) {
        alignIndicator(
          navigationLock.index
        );
      } else {
        setActive(
          activeIndex,
          true
        );
      }
    }

    /* ----------------------------------------------------
       O. POINTERDOWN

       setPointerCapture e chamado imediatamente.

       Assim o gesto continua chegando ao dock mesmo
       quando o ponteiro sai dos limites da capsula.
    ---------------------------------------------------- */

    dock.addEventListener(
      "pointerdown",
      (event) => {
        if (!authenticated) {
          return;
        }

        if (
          event.pointerType === "mouse" &&
          event.button !== 0
        ) {
          return;
        }

        if (
          pointer !== null ||
          !event.isPrimary
        ) {
          return;
        }

        if (!measureDock()) {
          return;
        }

        const clickedButton =
          event.target instanceof Element
            ? event.target.closest(
                ".dock__item"
              )
            : null;

        const clickedIndex =
          clickedButton
            ? buttons.indexOf(clickedButton)
            : nearestIndex(event.clientX);

        pointer = {
          id: event.pointerId,

          type: event.pointerType,

          startX: event.clientX,
          startY: event.clientY,

          lastX: event.clientX,
          lastY: event.clientY,

          startIndex: activeIndex,

          pressedIndex:
            clickedIndex >= 0
              ? clickedIndex
              : activeIndex,

          dragging: false
        };

        try {
          dock.setPointerCapture(
            event.pointerId
          );
        } catch (error) {
          /* Gesto ainda pode funcionar dentro do dock. */
        }
      }
    );

    /* ----------------------------------------------------
       P. POINTERMOVE

       Depois do deslocamento minimo horizontal:
       - ativa is-preview
       - move o indicador com o ponteiro
       - nao move a pagina
       - nao executa navegacao ate pointerup
    ---------------------------------------------------- */

    dock.addEventListener(
      "pointermove",
      (event) => {
        if (
          pointer === null ||
          event.pointerId !== pointer.id
        ) {
          return;
        }

        pointer.lastX = event.clientX;
        pointer.lastY = event.clientY;

        const dx =
          event.clientX - pointer.startX;

        const dy =
          event.clientY - pointer.startY;

        const horizontal =
          Math.abs(dx);

        const vertical =
          Math.abs(dy);

        const horizontalDominant =
          horizontal > vertical * 1.1;

        if (
          !pointer.dragging &&
          horizontal >= CONFIG.dockDragThreshold &&
          horizontalDominant
        ) {
          pointer.dragging = true;

          dock.classList.add(
            "is-dragging"
          );

          cancelProgrammaticNavigation();
        }

        if (!pointer.dragging) {
          return;
        }

        if (event.cancelable) {
          event.preventDefault();
        }

        schedulePointerPreview();
      }
    );

    /* ----------------------------------------------------
       Q. POINTERUP

       Regras:
       1. Toque sem arraste seleciona o botao pressionado
       2. Arraste usa distancia ao centro mais proximo
       3. Swipe curto de 28px avanca ou retrocede
       4. Clique sintetico posterior nao duplica navegacao
    ---------------------------------------------------- */

    dock.addEventListener(
      "pointerup",
      (event) => {
        if (
          pointer === null ||
          event.pointerId !== pointer.id
        ) {
          return;
        }

        const gesture = pointer;

        const dx =
          event.clientX - gesture.startX;

        const dy =
          event.clientY - gesture.startY;

        const horizontal =
          Math.abs(dx);

        const vertical =
          Math.abs(dy);

        const horizontalDominant =
          horizontal > vertical * 1.1;

        const wasDragging =
          gesture.dragging;

        pointer = null;

        resetGestureVisual();

        if (
          dock.hasPointerCapture(
            event.pointerId
          )
        ) {
          try {
            dock.releasePointerCapture(
              event.pointerId
            );
          } catch (error) {
            /* Captura ja liberada. */
          }
        }

        /* Evita o click sintetico apos o pointerup.
           Ativacao por teclado continua permitida. */

        suppressClickUntil =
          performance.now() + 550;

        if (!wasDragging) {
          navigateToSectionIndex(
            gesture.pressedIndex
          );

          return;
        }

        if (!horizontalDominant) {
          setActive(
            activeIndex,
            true
          );

          return;
        }

        /* SNAP PELO CENTRO MAIS PROXIMO */

        let targetIndex = nearestIndex(
          event.clientX
        );

        /* SWIPE CURTO
           Se o dedo moveu ao menos 28px mas terminou
           dentro do mesmo slot, avanca um slot. */

        if (
          targetIndex === gesture.pressedIndex &&
          horizontal >= CONFIG.dockSwipeThreshold
        ) {
          targetIndex = clamp(
            gesture.startIndex +
              (dx < 0 ? 1 : -1),
            0,
            count - 1
          );
        }

        navigateToSectionIndex(
          targetIndex
        );
      }
    );

    /* ----------------------------------------------------
       R. POINTERCANCEL E LOSTPOINTERCAPTURE
    ---------------------------------------------------- */

    dock.addEventListener(
      "pointercancel",
      abortGesture
    );

    dock.addEventListener(
      "lostpointercapture",
      () => {
        if (pointer !== null) {
          abortGesture();
        }
      }
    );

    window.addEventListener(
      "blur",
      abortGesture
    );

    /* ----------------------------------------------------
       S. CLICK DE TECLADO

       O ponteiro navega no pointerup.
       Enter e Espaco em botoes geram click com detail = 0.

       Somente esses clicks precisam ser tratados aqui.
    ---------------------------------------------------- */

    dock.addEventListener(
      "click",
      (event) => {
        const target =
          event.target instanceof Element
            ? event.target
            : event.target.parentElement;

        const button =
          target?.closest(".dock__item");

        if (!button) {
          return;
        }

        if (
          event.detail !== 0 &&
          performance.now() < suppressClickUntil
        ) {
          event.preventDefault();
          event.stopImmediatePropagation();
          return;
        }

        if (event.detail !== 0) {
          return;
        }

        const index =
          buttons.indexOf(button);

        if (index >= 0) {
          navigateToSectionIndex(index);
        }
      },
      true
    );

    /* ----------------------------------------------------
       T. SCROLL NORMAL
    ---------------------------------------------------- */

    window.addEventListener(
      "scroll",
      scheduleScrollFrame,
      { passive: true }
    );

    /* ----------------------------------------------------
       U. SCROLLEND

       Libera o ScrollSpy quando o destino programado
       realmente foi alcancado.
    ---------------------------------------------------- */

    if ("onscrollend" in window) {
      window.addEventListener(
        "scrollend",
        maybeUnlockOnScrollEnd,
        { passive: true }
      );
    }

    /* ----------------------------------------------------
       V. INTERRUPCOES DO SCROLL PROGRAMATICO

       Se o aluno rolar manualmente a pagina durante
       a navegacao suave, o ScrollSpy recupera o controle.
    ---------------------------------------------------- */

    window.addEventListener(
      "wheel",
      cancelProgrammaticNavigation,
      { passive: true }
    );

    window.addEventListener(
      "touchstart",
      (event) => {
        if (
          !dock.contains(event.target)
        ) {
          cancelProgrammaticNavigation();
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "keydown",
      (event) => {
        const scrollKeys = [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " "
        ];

        if (
          !scrollKeys.includes(event.key)
        ) {
          return;
        }

        const target = event.target;

        if (
          target instanceof Element &&
          target.closest(
            "input, textarea, select, button, [contenteditable]"
          )
        ) {
          return;
        }

        cancelProgrammaticNavigation();
      }
    );

    /* ----------------------------------------------------
       W. REDIMENSIONAMENTO

       Recalcula offsetLeft e offsetWidth reais.
    ---------------------------------------------------- */

    window.addEventListener(
      "resize",
      () => {
        measureSections();

        refreshDock();
      },
      { passive: true }
    );

    if ("ResizeObserver" in window) {
      const sectionObserver =
        new ResizeObserver(() => {
          requestAnimationFrame(() => {
            measureSections();

            scheduleScrollFrame();
          });
        });

      sections.forEach((section) => {
        sectionObserver.observe(section);
      });

      const dockObserver =
        new ResizeObserver(() => {
          requestAnimationFrame(
            refreshDock
          );
        });

      dockObserver.observe(track);
    }

    /* ----------------------------------------------------
       X. FONTES
    ---------------------------------------------------- */

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        measureSections();

        refreshDock();
      });
    }

    /* ----------------------------------------------------
       Y. CARREGAMENTO COMPLETO
    ---------------------------------------------------- */

    window.addEventListener(
      "load",
      () => {
        measureSections();

        refreshDock();
      },
      { once: true }
    );

    /* ----------------------------------------------------
       Z. FUNCOES PUBLICAS INTERNAS

       Disponiveis para os outros modulos do aplicativo
       por meio das referencias no fechamento principal.
    ---------------------------------------------------- */

    refreshNavigation = () => {
      measureSections();

      scheduleScrollFrame();
    };

    /* Inicializacao antes do login.
       Um segundo refresh ocorre em openAcademy. */

    measureSections();

    measureDock();

    setActive(
      0,
      true
    );

    scheduleScrollFrame();
  }

  /* ========================================================
     29. MODAIS LEGAIS
  ======================================================== */

  function setupModals() {
    const dialogs = $$(".legal-modal");

    function syncModalState() {
      const open = dialogs.some((dialog) => {
        return dialog.open;
      });

      document.body.classList.toggle(
        "modal-open",
        open
      );
    }

    $$("[data-modal]").forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          if (!authenticated) return;

          const dialog =
            document.getElementById(
              button.dataset.modal
            );

          if (
            !(dialog instanceof HTMLDialogElement) ||
            dialog.open
          ) {
            return;
          }

          dialog.showModal();

          syncModalState();
        }
      );
    });

    $$("[data-close]").forEach((button) => {
      button.addEventListener(
        "click",
        () => {
          button.closest(
            "dialog"
          )?.close();
        }
      );
    });

    dialogs.forEach((dialog) => {
      dialog.addEventListener(
        "close",
        syncModalState
      );

      dialog.addEventListener(
        "click",
        (event) => {
          const rect =
            dialog.getBoundingClientRect();

          const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

          if (outside) {
            dialog.close();
          }
        }
      );
    });
  }

  /* ========================================================
     30. INICIALIZACAO
  ======================================================== */

  function initialize() {
    $("#year").textContent = String(
      new Date().getFullYear()
    );

    setupTheme();

    setupHeroImage();

    setupFormatDemo();

    setupAidaDemo();

    setupScanDemo();

    setupInsightsDemo();

    setupIntentDemo();

    setupBrandDemo();

    setupLessons();

    setupCheckpoint();

    setupPlatforms();

    setupDiagnosis();

    setupCopyButtons();

    setupFlashcards();

    setupDailyChecklist();

    setupProgressReset();

    setupReveal();

    setupNavigation();

    setupModals();

    setupLogin();
  }

  initialize();

})();
