const STORAGE_KEY = "jornada-com-deus-v1";

const ageTracks = [
  {
    min: 2,
    max: 3,
    key: "toddlers",
    name: "Artista",
    motivation: "segurança",
    method: "histórias, música, cores e movimento",
    tone: "curto, afetuoso e guiado por um adulto",
  },
  {
    min: 4,
    max: 6,
    key: "early",
    name: "Cientista",
    motivation: "diversão",
    method: "desenhos, faz de conta, memorização e passos simples",
    tone: "narrativo, concreto e participativo",
  },
  {
    min: 7,
    max: 9,
    key: "middle",
    name: "Engenheiro",
    motivation: "aceitação",
    method: "desafios, mapas, jogos e perguntas práticas",
    tone: "afirmador, com pequenas missões",
  },
  {
    min: 10,
    max: 12,
    key: "preteen",
    name: "Filósofo",
    motivation: "pertencimento",
    method: "investigação, estudo bíblico e temas teológicos",
    tone: "respeitoso, profundo e sem subestimar",
  },
  {
    min: 13,
    max: 15,
    key: "teen",
    name: "Mobilizador",
    motivation: "liberdade",
    method: "projetos, escolhas, serviço e convicções pessoais",
    tone: "maduro, missionário e orientado a decisões",
  },
];

const weeklyPlan = [
  {
    theme: "Deus criou e cuida",
    reference: "Gênesis 1:31",
    memory: "Deus viu que sua criação era boa.",
    morning: {
      title: "Olhar com maravilhamento",
      base: "Hoje começamos lembrando que o mundo não é acaso: Deus fez, viu, cuidou e chamou de bom.",
      questions: ["O que Deus criou que você mais gosta?", "Como você pode cuidar bem de algo que Deus fez?", "O que isso mostra sobre quem Deus é?"],
      activity: "Escolha uma coisa criada por Deus, desenhe ou descreva, e agradeça por ela em voz alta.",
    },
    lunch: {
      title: "Versículo do meio do dia",
      base: "Faça uma pausa curta e repita a frase de memória com calma.",
      questions: ["Qual palavra do versículo você quer guardar agora?"],
      activity: "Respire fundo, diga obrigado a Deus e volte para o dia com atenção.",
    },
    night: {
      title: "Gratidão antes de dormir",
      base: "À noite, olhamos para o dia e procuramos sinais do cuidado de Deus.",
      questions: ["Onde você percebeu algo bom hoje?", "Teve algo difícil que você quer contar a Deus?", "Como podemos descansar confiando nele?"],
      activity: "Diga três agradecimentos e uma coisa que você quer entregar a Deus.",
    },
  },
  {
    theme: "Jesus me chama para perto",
    reference: "Marcos 10:14",
    memory: "Jesus acolhe as crianças e as chama para perto.",
    morning: {
      title: "Começar perto de Jesus",
      base: "Jesus não empurra as crianças para longe. Ele chama, escuta e abençoa.",
      questions: ["O que você gostaria de contar para Jesus hoje?", "Como sabemos que Jesus se importa com crianças?", "Quem você pode acolher também?"],
      activity: "Faça uma oração curta começando com: Jesus, hoje eu quero te contar...",
    },
    lunch: {
      title: "Uma frase para lembrar",
      base: "No meio do dia, lembre que você pode falar com Jesus de verdade.",
      questions: ["O que você quer pedir a Jesus agora?"],
      activity: "Ore em uma frase, sem pressa.",
    },
    night: {
      title: "Revisar com Jesus",
      base: "Jesus continua perto quando o dia termina.",
      questions: ["Em que momento você precisou de ajuda?", "Você lembrou de falar com Jesus?", "Como pode tentar de novo amanhã?"],
      activity: "Conte a Jesus uma alegria, uma tristeza e um pedido.",
    },
  },
  {
    theme: "Amar a Deus e ao próximo",
    reference: "Mateus 22:37-39",
    memory: "Jesus nos ensina a amar a Deus e ao próximo.",
    morning: {
      title: "Receber uma missão de amor",
      base: "A fé aparece no jeito como amamos Deus e tratamos as pessoas.",
      questions: ["Quem estará perto de você hoje?", "Como você pode mostrar amor por essa pessoa?", "O que atrapalha amar bem?"],
      activity: "Escolha uma missão pequena: ajudar, ouvir, dividir ou pedir perdão.",
    },
    lunch: {
      title: "Pausa da missão",
      base: "Pare e veja como está sua missão de amor hoje.",
      questions: ["Você já conseguiu amar alguém de modo prático?"],
      activity: "Faça uma pequena gentileza antes do fim do dia.",
    },
    night: {
      title: "Celebrar e ajustar",
      base: "A noite é um bom momento para celebrar o que deu certo e pedir ajuda para o que foi difícil.",
      questions: ["Onde você amou bem?", "Onde foi difícil?", "Com quem você precisa conversar amanhã?"],
      activity: "Ore por uma pessoa pelo nome.",
    },
  },
  {
    theme: "Confiar quando sinto medo",
    reference: "Salmo 56:3",
    memory: "Quando tenho medo, posso confiar em Deus.",
    morning: {
      title: "Nomear o medo",
      base: "A Bíblia não finge que o medo não existe. Ela nos chama a levar o medo a Deus.",
      questions: ["Existe algo que preocupa você hoje?", "O que Deus sabe sobre isso?", "Quem pode ajudar você?"],
      activity: "Abra as mãos, fale seu medo para Deus e depois feche as mãos lembrando que ele cuida de você.",
    },
    lunch: {
      title: "Coragem no meio do dia",
      base: "Volte ao versículo e lembre que confiança pode começar pequena.",
      questions: ["Qual passo corajoso você pode dar agora?"],
      activity: "Diga: Deus está comigo neste passo.",
    },
    night: {
      title: "Descansar com confiança",
      base: "Antes de dormir, entregamos de novo aquilo que tentou roubar nossa paz.",
      questions: ["O que ficou mais leve hoje?", "O que ainda precisa de oração?", "Como Deus mostrou cuidado?"],
      activity: "Faça uma oração simples: Deus, eu entrego isto a ti.",
    },
  },
  {
    theme: "Escutar e obedecer",
    reference: "Tiago 1:22",
    memory: "A Palavra de Deus é para ouvir e praticar.",
    morning: {
      title: "Ouvir com atenção",
      base: "Aprender a Bíblia envolve a pergunta: o que Deus quer formar em mim?",
      questions: ["O que este texto me mostra sobre Deus?", "O que ele me mostra sobre mim?", "Que prática combina com isso hoje?"],
      activity: "Escolha uma atitude para praticar antes da noite.",
    },
    lunch: {
      title: "Checagem rápida",
      base: "No meio do dia, volte para a prática escolhida.",
      questions: ["Qual parte já foi fácil ou difícil?"],
      activity: "Dê mais uma chance para obedecer com alegria.",
    },
    night: {
      title: "Aprender com o dia",
      base: "Obediência cresce com treino, arrependimento e recomeço.",
      questions: ["O que você conseguiu praticar?", "Onde precisa pedir perdão?", "O que quer tentar amanhã?"],
      activity: "Termine com uma oração de gratidão e recomeço.",
    },
  },
  {
    theme: "Pertencer ao povo de Deus",
    reference: "1 Pedro 2:9",
    memory: "Deus forma um povo para anunciar sua bondade.",
    morning: {
      title: "Eu não caminho sozinho",
      base: "A fé é pessoal, mas não é solitária. Deus nos coloca em família, igreja e missão.",
      questions: ["Quem ajuda você a seguir Jesus?", "Como você pode fortalecer alguém hoje?", "Onde você percebe que pertence?"],
      activity: "Envie ou fale uma palavra de encorajamento para alguém.",
    },
    lunch: {
      title: "Lembrar do povo",
      base: "Pense em alguém da família ou da igreja e ore por essa pessoa.",
      questions: ["Quem precisa de encorajamento hoje?"],
      activity: "Ore pelo nome dessa pessoa.",
    },
    night: {
      title: "Dar graças pela comunidade",
      base: "Ao fim do dia, agradeça pelas pessoas que Deus usa para cuidar de você.",
      questions: ["Quem cuidou de você hoje?", "Quem você cuidou?", "Como podemos servir juntos?"],
      activity: "Combine uma pequena ajuda para amanhã.",
    },
  },
  {
    theme: "Viver com propósito",
    reference: "Colossenses 3:23",
    memory: "Tudo pode ser feito para Deus, com dedicação.",
    morning: {
      title: "Começar com propósito",
      base: "A vida com Deus aparece nas pequenas tarefas: estudar, brincar, ajudar e escolher o que é bom.",
      questions: ["Qual tarefa importante você tem hoje?", "Como fazer isso para Deus muda sua atitude?", "Que escolha exige sabedoria?"],
      activity: "Escolha uma tarefa e faça com capricho como presente para Deus.",
    },
    lunch: {
      title: "Relembrar o foco",
      base: "No meio do dia, ajuste a intenção do coração.",
      questions: ["Sua tarefa está sendo feita com dedicação?"],
      activity: "Recomece uma tarefa com atenção e alegria.",
    },
    night: {
      title: "Fechar o ciclo",
      base: "Propósito não é perfeição. É caminhar com Deus no que ele colocou diante de nós.",
      questions: ["O que você fez com dedicação?", "Onde se distraiu?", "Que propósito quer carregar amanhã?"],
      activity: "Marque uma vitória do dia e agradeça.",
    },
  },
];

const contextualPlans = {
  toddlers: [
    lesson("Deus cuida de mim", "Salmo 23:1", "Deus cuida de mim como um bom pastor.", "segurança", "receber cuidado", "sentir medo ou ficar cansado", "Diga uma coisa que deixou você seguro hoje."),
    lesson("Obedecer com alegria", "Efésios 6:1", "Obedecer aos pais também é uma forma de amar a Deus.", "família", "obedecer", "ouvir papai e mamãe", "Pratique responder com uma frase mansa quando for chamado."),
    lesson("Jesus escuta crianças", "Marcos 10:14", "Jesus recebe as crianças com amor.", "oração", "falar com Jesus", "contar alegrias e tristezas", "Faça uma oração de uma frase com um adulto."),
  ],
  early: [
    lesson("Falar a verdade", "Provérbios 12:22", "Deus se alegra quando escolhemos a verdade.", "caráter", "verdade", "mentira pequena, culpa e coragem", "Conte uma verdade com calma, mesmo se for difícil."),
    lesson("Tratar irmãos e amigos com bondade", "Efésios 4:32", "Quem recebeu bondade de Deus aprende a repartir bondade.", "relacionamentos", "bondade", "briga por brinquedo, ciúme e perdão", "Escolha uma pessoa de casa para ajudar sem ela pedir."),
    lesson("Aprender com atenção", "Colossenses 3:23", "Estudar e fazer tarefas também pode honrar a Deus.", "escola", "dedicação", "preguiça, pressa e capricho", "Faça uma tarefa pequena com capricho e mostre para um adulto."),
    lesson("Quando eu erro", "1 João 1:9", "Deus nos chama a confessar, receber perdão e recomeçar.", "recomeço", "arrependimento", "birra, desobediência e pedido de perdão", "Peça perdão a Deus e a alguém, se precisar."),
  ],
  middle: [
    lesson("Responder com respeito", "Provérbios 15:1", "Uma resposta branda pode mudar o clima de uma conversa.", "família", "domínio próprio", "responder aos pais, irritação e tom de voz", "Treine uma resposta respeitosa para quando receber uma ordem."),
    lesson("Coragem na escola", "Daniel 1:8", "Fidelidade aparece em escolhas pequenas, mesmo quando outros riem.", "escola", "coragem", "colegas, pressão do grupo e vergonha da fé", "Escolha uma atitude cristã para praticar hoje na escola."),
    lesson("Pertencer sem copiar tudo", "Romanos 12:2", "Jesus forma nossa mente para discernir o que é bom.", "identidade", "discernimento", "modas, piadas, vídeos e hábitos que afastam de Cristo", "Converse com um adulto sobre uma influência que você percebeu hoje."),
    lesson("Servir na igreja", "1 Pedro 4:10", "Deus dá dons para servir pessoas reais.", "igreja", "serviço", "culto, classe, amigos e participação", "Pense em uma forma simples de ajudar na igreja esta semana."),
  ],
  preteen: [
    lesson("Quem sou eu em Cristo?", "Efésios 2:10", "Sua identidade começa no que Deus diz, não só no que os outros acham.", "identidade", "pertencimento", "comparação, aparência e necessidade de aprovação", "Escreva uma frase verdadeira sobre quem você é diante de Deus."),
    lesson("Meu corpo está mudando", "Salmo 139:14", "Mudanças do corpo pedem gratidão, cuidado, pudor e conversa honesta.", "crescimento", "sabedoria", "puberdade, vergonha, curiosidade e respeito", "Anote uma pergunta para conversar com pai, mãe ou responsável cristão."),
    lesson("Pais, limites e liberdade", "Lucas 2:51-52", "Jesus cresceu em sabedoria enquanto honrava sua casa.", "família", "maturidade", "regras, celular, horários, obediência e confiança", "Escolha uma regra de casa para obedecer sem discutir hoje."),
    lesson("Pressão cultural e fé", "1 Tessalonicenses 5:21-22", "O cristão aprende a examinar tudo e reter o que é bom.", "discernimento", "convicção", "conteúdos, amizades, linguagem e práticas contrárias a Cristo", "Avalie um conteúdo que você consome: ele aproxima ou afasta de Jesus?"),
    lesson("Amizade e pertencimento", "Provérbios 13:20", "Amigos moldam desejos, palavras e coragem.", "relacionamentos", "amizade sábia", "grupo da escola, igreja e medo de ficar de fora", "Ore por um amigo e pense se essa amizade ajuda sua fé."),
  ],
  teen: [
    lesson("Liberdade com responsabilidade", "Gálatas 5:13", "Liberdade cristã não é fazer tudo, mas amar e servir melhor.", "decisões", "responsabilidade", "autonomia, limites dos pais e escolhas digitais", "Escolha uma liberdade que precisa ser usada com mais maturidade."),
    lesson("Sexualidade, corpo e santidade", "1 Coríntios 6:19-20", "O corpo pertence a Deus e deve ser cuidado com honra.", "santidade", "pureza", "desejos, namoro, imagens, conversas e limites", "Defina um limite prático que proteja seu coração e seu corpo."),
    lesson("Fé em ambiente contrário", "Daniel 3:17-18", "Convicção cristã permanece quando a cultura pede adoração a outros valores.", "cultura", "fidelidade", "pressão social, ideologias, status e práticas contra Cristo", "Identifique uma pressão desta semana e como responder com firmeza e mansidão."),
    lesson("Honrar pai e mãe sem infantilidade", "Êxodo 20:12", "Maturidade aparece quando respeito e diálogo caminham juntos.", "família", "honra", "responder, negociar limites e assumir consequências", "Antes de discordar, repita o que seu pai ou mãe pediu para mostrar que entendeu."),
    lesson("Excelência na escola", "Provérbios 22:29", "Estudo é mordomia: Deus se importa com diligência, honestidade e esforço.", "escola", "diligência", "notas, cola, preguiça, comparação e futuro", "Escolha uma matéria para melhorar com um plano pequeno hoje."),
    lesson("Igreja não é plateia", "Hebreus 10:24-25", "Pertencer à igreja inclui presença, serviço, amizade e encorajamento.", "igreja", "compromisso", "culto, ministério, amigos e cansaço espiritual", "Procure alguém da igreja para encorajar ou servir nesta semana."),
  ],
};

function lesson(theme, reference, memory, focus, virtue, dailyTension, action) {
  return {
    theme,
    reference,
    memory,
    focus,
    dailyTension,
    morning: {
      title: `Começar o dia com ${virtue}`,
      base: `Hoje a Palavra conversa com uma situação real: ${dailyTension}. A pergunta não é só o que o texto diz, mas que tipo de pessoa Deus está formando.`,
      questions: [
        "O que este texto mostra sobre Deus?",
        `Onde ${dailyTension} aparece na sua rotina?`,
        "Que escolha obediente você pode fazer hoje?",
      ],
      activity: action,
    },
    lunch: {
      title: "Pausa para lembrar",
      base: "No meio do dia, volte ao versículo sem transformar isso em uma aula longa.",
      questions: ["Qual palavra ou ideia do versículo ajuda você agora?"],
      activity: "Ore em uma frase e volte para o dia com uma decisão simples.",
    },
    night: {
      title: "Revisar o coração",
      base: "Antes de dormir, olhe para o dia com honestidade: gratidão, arrependimento e recomeço.",
      questions: [
        "Onde você praticou essa verdade hoje?",
        "Onde foi difícil obedecer?",
        "O que precisa conversar com Deus ou com alguém amanhã?",
      ],
      activity: "Faça uma oração curta: agradeça, confesse e peça ajuda para recomeçar.",
    },
  };
}

const momentLabels = {
  morning: { label: "Manhã", time: "5-8 min", icon: "☀", xp: 20 },
  lunch: { label: "Almoço", time: "1-2 min", icon: "✦", xp: 10 },
  night: { label: "Noite", time: "5-8 min", icon: "☾", xp: 20 },
};

const form = document.querySelector("#profileForm");
const loginScreen = document.querySelector("#loginScreen");
const journeyScreen = document.querySelector("#journeyScreen");
const pathSteps = document.querySelector("#pathSteps");
const momentCard = document.querySelector("#momentCard");
const profileTitle = document.querySelector("#profileTitle");
const profileSubmit = document.querySelector("#profileSubmit");
const formMessage = document.querySelector("#formMessage");
const forgotButton = document.querySelector("#forgotButton");
const signupOnlyFields = document.querySelectorAll(".signup-only input");
const settingsButton = document.querySelector("#settingsButton");
const logoutButton = document.querySelector("#logoutButton");
const settingsModal = document.querySelector("#settingsModal");
const settingsForm = document.querySelector("#settingsForm");
const closeSettingsButton = document.querySelector("#closeSettingsButton");
const cancelSettingsButton = document.querySelector("#cancelSettingsButton");
const settingsMessage = document.querySelector("#settingsMessage");
const avatarInput = document.querySelector("#avatarInput");
const avatarPreview = document.querySelector("#avatarPreview");
const avatarInitials = document.querySelector("#avatarInitials");

let state = loadState();
let activeMoment = "morning";

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

function saveState(nextState) {
  state = nextState;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function displayName() {
  return state.nickname?.trim() || state.childName;
}

function initialsFor(name) {
  return String(name || "JD")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "JD";
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function currentPlan(track, churchYears) {
  const start = new Date("2026-05-06T00:00:00");
  const now = new Date();
  const dayIndex = Math.max(0, Math.floor((now - start) / 86400000));
  const yearOffset = Math.max(0, now.getFullYear() - 2026) * 11;
  const maturityOffset = churchYears >= 3 ? 5 : churchYears >= 1 ? 2 : 0;
  const pool = contextualPlans[track.key] || weeklyPlan;

  return pool[(dayIndex + yearOffset + maturityOffset + track.min) % pool.length];
}

function trackForAge(age) {
  return ageTracks.find((track) => age >= track.min && age <= track.max) || ageTracks[ageTracks.length - 1];
}

function profileProgress() {
  const key = todayKey();
  if (!state.progress) state.progress = {};
  if (!state.progress[key]) state.progress[key] = {};
  return state.progress[key];
}

function xpTotal() {
  return Object.values(state.progress || {}).reduce((total, day) => {
    return total + Object.entries(day).reduce((dayTotal, [moment, done]) => {
      return done ? dayTotal + momentLabels[moment].xp : dayTotal;
    }, 0);
  }, 0);
}

function renderApp() {
  if (!state || state.loggedOut) {
    loginScreen.classList.remove("hidden");
    journeyScreen.classList.add("hidden");
    renderLoginMode();
    return;
  }

  loginScreen.classList.add("hidden");
  journeyScreen.classList.remove("hidden");

  const track = trackForAge(Number(state.age));
  const churchYears = Number(state.churchYears || 0);
  const plan = currentPlan(track, churchYears);

  document.querySelector("#greeting").textContent = `Olá, ${displayName()}`;
  document.querySelector("#journeyTitle").textContent = "Sua trilha de hoje";
  document.querySelector("#streakCount").textContent = `${Object.keys(state.progress || {}).length || 1} dias`;
  document.querySelector("#xpCount").textContent = `${xpTotal()} XP`;
  document.querySelector("#stageName").textContent = "3 momentos";
  document.querySelector("#themeTitle").textContent = plan.theme;
  document.querySelector("#motivationBadge").textContent = "Missão do dia";

  renderSteps(plan);
  renderMoment(plan, activeMoment, track);
}

function renderLoginMode() {
  const returning = Boolean(state?.loggedOut);
  profileTitle.textContent = returning ? "Entrar novamente" : "Entrar na jornada";
  profileSubmit.textContent = returning ? "Entrar" : "Começar";
  forgotButton.classList.toggle("hidden", !returning);
  formMessage.textContent = "";

  document.querySelector(".signup-only").classList.toggle("hidden", returning);
  signupOnlyFields.forEach((input) => {
    input.required = !returning;
  });

  if (returning) {
    document.querySelector("#username").value = state.username || "";
    document.querySelector("#password").value = "";
    document.querySelector("#password").autocomplete = "current-password";
  } else {
    document.querySelector("#password").autocomplete = "new-password";
  }
}

function renderSteps(plan) {
  const progress = profileProgress();
  pathSteps.innerHTML = "";

  Object.keys(momentLabels).forEach((moment) => {
    const meta = momentLabels[moment];
    const button = document.createElement("button");
    button.className = `step-button ${activeMoment === moment ? "active" : ""} ${progress[moment] ? "done" : ""}`;
    button.type = "button";
    button.innerHTML = `
      <span class="step-icon">${progress[moment] ? "✓" : meta.icon}</span>
      <span class="step-title">${meta.label}</span>
      <span class="step-time">${plan[moment].title} · ${meta.time}</span>
    `;
    button.addEventListener("click", () => {
      activeMoment = moment;
      renderApp();
    });
    pathSteps.appendChild(button);
  });
}

function renderMoment(plan, moment, track) {
  const entry = plan[moment];
  const meta = momentLabels[moment];
  const progress = profileProgress();
  const questionSet = adaptQuestions(entry.questions, track);
  const done = Boolean(progress[moment]);

  momentCard.innerHTML = `
    <article>
      <p class="eyebrow">${meta.label} · ${meta.time}</p>
      <h2>${entry.title}</h2>
      <p class="reference">${plan.reference}</p>
      <p><strong>Foco do dia:</strong> ${plan.dailyTension || plan.focus || "fé no cotidiano"}.</p>
      <p>${entry.base}</p>
      <p><strong>Frase para guardar:</strong> ${plan.memory}</p>
      <ul class="prompt-list">
        ${questionSet.map((question) => `<li>${question}</li>`).join("")}
      </ul>
      <textarea class="reflection" id="reflection" placeholder="Anote uma resposta, desenho em palavras ou oração curta...">${escapeHtml(state.notes?.[todayKey()]?.[moment] || "")}</textarea>
      <div class="actions-row">
        <button class="primary-action" id="completeButton" type="button">${done ? "Concluído" : `Concluir +${meta.xp} XP`}</button>
        <button class="secondary-action" id="saveNoteButton" type="button">Salvar anotação</button>
      </div>
    </article>
    <aside class="activity-box">
      <h3>Missão prática</h3>
      <p>${adaptActivity(entry.activity, track)}</p>
    </aside>
  `;

  document.querySelector("#completeButton").addEventListener("click", () => completeMoment(moment));
  document.querySelector("#saveNoteButton").addEventListener("click", () => saveNote(moment));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function adaptQuestions(questions, track) {
  if (track.max <= 3) {
    return questions.slice(0, 2).map((question) => question.replace("Como", "Mostre ou diga como"));
  }

  if (track.min >= 10) {
    return [...questions, "Que escolha concreta esse texto pede de você hoje?"];
  }

  return questions;
}

function adaptActivity(activity, track) {
  if (track.max <= 3) return `${activity} Pode ser com gestos, música ou desenho feito junto.`;
  if (track.max <= 6) return `${activity} Use cores ou encenação rápida.`;
  if (track.max <= 9) return `${activity} Transforme em uma missão e marque quando terminar.`;
  return `${activity} Depois explique com suas próprias palavras por que isso importa.`;
}

function completeMoment(moment) {
  const progress = profileProgress();
  progress[moment] = true;
  saveNote(moment, false);
  saveState({ ...state, progress: { ...state.progress, [todayKey()]: progress } });
  renderApp();
}

function saveNote(moment, rerender = true) {
  const reflection = document.querySelector("#reflection");
  const day = todayKey();
  const notes = state.notes || {};
  const dayNotes = notes[day] || {};
  saveState({ ...state, notes: { ...notes, [day]: { ...dayNotes, [moment]: reflection.value } } });
  if (rerender) renderApp();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);

  if (state?.loggedOut) {
    const username = String(formData.get("username")).trim();
    const password = String(formData.get("password"));

    if (username === state.username && password === state.password) {
      saveState({ ...state, loggedOut: false });
      form.reset();
      renderApp();
      return;
    }

    formMessage.textContent = "Login ou senha não conferem. Use a recuperação se precisar.";
    return;
  }

  saveState({
    childName: String(formData.get("childName")).trim(),
    nickname: "",
    age: Number(formData.get("childAge")),
    churchYears: Number(formData.get("churchYears")),
    username: String(formData.get("username")).trim(),
    password: String(formData.get("password")),
    recoveryWord: "",
    avatar: "",
    loggedOut: false,
    progress: {},
    notes: {},
    createdAt: new Date().toISOString(),
  });
  renderApp();
});

forgotButton.addEventListener("click", () => {
  if (!state?.loggedOut) return;

  const name = prompt("Digite o nome cadastrado:");
  const age = prompt("Digite a idade cadastrada:");
  const recovery = state.recoveryWord ? prompt("Digite a palavra de recuperação:") : "";
  const nameMatches = String(name || "").trim().toLowerCase() === String(state.childName || "").trim().toLowerCase();
  const ageMatches = Number(age) === Number(state.age);
  const recoveryMatches = !state.recoveryWord || String(recovery || "").trim().toLowerCase() === String(state.recoveryWord).trim().toLowerCase();

  if (!nameMatches || !ageMatches || !recoveryMatches) {
    formMessage.textContent = "Não consegui confirmar os dados para recuperar a senha.";
    return;
  }

  const newPassword = prompt("Digite uma nova senha simples:");
  if (!newPassword || newPassword.length < 3) {
    formMessage.textContent = "A nova senha precisa ter pelo menos 3 caracteres.";
    return;
  }

  saveState({ ...state, password: newPassword, loggedOut: false });
  form.reset();
  renderApp();
});

logoutButton.addEventListener("click", () => {
  if (!state.password) {
    openSettings();
    settingsMessage.textContent = "Defina uma senha antes de sair desta conta.";
    return;
  }

  saveState({ ...state, loggedOut: true });
  form.reset();
  renderApp();
});

settingsButton.addEventListener("click", openSettings);
closeSettingsButton.addEventListener("click", closeSettings);
cancelSettingsButton.addEventListener("click", closeSettings);

settingsModal.addEventListener("click", (event) => {
  if (event.target === settingsModal) closeSettings();
});

settingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(settingsForm);
  const nextPassword = String(formData.get("settingsPassword"));

  saveState({
    ...state,
    childName: String(formData.get("settingsName")).trim(),
    nickname: String(formData.get("settingsNickname")).trim(),
    age: Number(formData.get("settingsAge")),
    churchYears: Number(formData.get("settingsChurchYears")),
    username: String(formData.get("settingsUsername")).trim(),
    password: nextPassword ? nextPassword : state.password,
    recoveryWord: String(formData.get("settingsRecovery")).trim(),
  });

  settingsMessage.textContent = "Configurações salvas.";
  setTimeout(() => {
    closeSettings();
    renderApp();
  }, 400);
});

avatarInput.addEventListener("change", () => {
  const file = avatarInput.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    saveState({ ...state, avatar: String(reader.result) });
    renderAvatar();
  });
  reader.readAsDataURL(file);
});

function openSettings() {
  document.querySelector("#settingsName").value = state.childName || "";
  document.querySelector("#settingsNickname").value = state.nickname || "";
  document.querySelector("#settingsAge").value = state.age || "";
  document.querySelector("#settingsChurchYears").value = state.churchYears ?? 0;
  document.querySelector("#settingsUsername").value = state.username || "";
  document.querySelector("#settingsPassword").value = "";
  document.querySelector("#settingsPassword").required = !state.password;
  document.querySelector("#settingsRecovery").value = state.recoveryWord || "";
  settingsMessage.textContent = "";
  renderAvatar();
  settingsModal.classList.remove("hidden");
  settingsModal.setAttribute("aria-hidden", "false");
}

function closeSettings() {
  settingsModal.classList.add("hidden");
  settingsModal.setAttribute("aria-hidden", "true");
}

function renderAvatar() {
  avatarInitials.textContent = initialsFor(displayName());
  if (state.avatar) {
    avatarPreview.src = state.avatar;
    avatarPreview.classList.remove("hidden");
  } else {
    avatarPreview.removeAttribute("src");
    avatarPreview.classList.add("hidden");
  }
}

renderApp();
