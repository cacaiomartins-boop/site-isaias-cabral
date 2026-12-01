// Todos os textos, dados e links do site ficam aqui. Para editar, não precisa mexer nos componentes.
// Itens marcados com TODO ainda precisam ser confirmados com o Isaías.

export const clinic = {
  name: "Isaías Cabral",
  fullName: "Isaías Cabral da Silva Júnior",
  firstName: "Isaías",
  role: "Psicólogo",
  registry: "CRP 05/45655", // o logo dele diz CRP-05/45655; no Doctoralia aparece CRP RJ 45655
  registryUrl: "https://cadastro.cfp.org.br/",
  approach: "Orientação psicanalítica",
  startedYear: 2013, // clínica particular desde 2013 (Doctoralia)

  // TODO: confirmar que (21) 98399-4616 é WhatsApp (número que aparece no Doctoralia)
  whatsapp: "5521983994616",
  whatsappLabel: "(21) 98399-4616",

  doctoraliaUrl: "https://www.doctoralia.com.br/perfil/isaias-cabral-da-silva-junior",
  instagram: "", // TODO: ele disse que tem Instagram, falta o @
  siteUrl: "", // TODO: preencher quando o domínio estiver definido (canonical, JSON-LD e og:url)

  // TODO: o Doctoralia mostra 5 endereços presenciais sem revelar a rua (e o link dele fala em
  // Saquarema, enquanto o perfil mostra Duque de Caxias). Confirmar cidades e endereços.
  presencial: {
    region: "Rio de Janeiro (RJ)",
    address: "", // vazio = o site diz "endereço informado ao agendar"
  },

  rating: { value: "5,0", count: 32 },
  emergency: "Em situação de emergência, ligue 188 (CVV) ou 192 (SAMU).",
};

export const waLink = (text: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;

export const msg = {
  header: "Olá, Isaías! Vim pelo site e gostaria de agendar uma conversa.",
  geral: "Olá, Isaías! Vim pelo site e gostaria de agendar um horário para terapia.",
  online: "Olá, Isaías! Vim pelo site e gostaria de saber como funciona a terapia online.",
  presencial: "Olá, Isaías! Vim pelo site e gostaria de saber sobre o atendimento presencial.",
  duvida: "Olá, Isaías! Vim pelo site e tenho uma dúvida antes de agendar:",
  espelho: "Olá, Isaías! Vim pelo site, me reconheci em algumas das frases e gostaria de conversar.",
  sobre: "Olá, Isaías! Vim pelo site e gostaria de agendar minha primeira consulta.",
  tema: (t: string) =>
    `Olá, Isaías! Vim pelo site e me identifiquei com o tema "${t}". Gostaria de agendar um horário.`,
};

export const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Como posso ajudar", href: "#temas" },
  { label: "Sobre", href: "#sobre" },
  { label: "Como funciona", href: "#processo" },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Dúvidas", href: "#duvidas" },
];

export const hero = {
  eyebrow: ["Psicólogo clínico", "Orientação psicanalítica", "Adultos e adolescentes"],
  title: ["Um espaço seguro", "para você *se escutar.*"],
  sub: "Psicoterapia com escuta atenta, sem julgamentos e sem pressa. Online para todo o Brasil e presencial no Rio de Janeiro.",
  cue: "Role para conhecer",
};

export const mirror = {
  title: "Talvez você se reconheça *em algumas destas frases.*",
  lines: [
    "Você pensa demais e, mesmo cansado(a), a cabeça não desliga.",
    "Sente que repete as mesmas histórias, em relações diferentes.",
    "Há uma tristeza ou um vazio que você ainda não sabe nomear.",
    "Você cuida de todo mundo e quase nunca encontra espaço para si.",
    "Algo mudou na sua vida e você ainda não achou o chão.",
    "Quer se conhecer melhor, mas não sabe por onde começar.",
  ],
  closing:
    "Se alguma dessas frases soou familiar, isso não é fraqueza. É um bom ponto de partida para uma conversa.",
  cta: "Quero conversar sobre isso",
};

export const manifesto = {
  text: "Cada pessoa carrega uma história que *ainda está tentando ser dita.* A escuta é o primeiro passo para ela encontrar as próprias palavras.",
  quote:
    "Como uma árvore: quanto mais fundo a gente chega nas raízes, mais livre fica o crescimento.",
  values: ["Escutar", "Acolher", "Compreender", "Transformar"],
};

export type Theme = { title: string; label: string; text: string; tag: string };

export const themes: Theme[] = [
  {
    label: "Ansiedade e pânico",
    title: "Quando a cabeça acelera e o corpo *não acompanha.*",
    text: "Preocupação constante, aperto no peito, medo de que algo ruim aconteça, ataques de pânico, fobias.",
    tag: "Ansiedade e pânico",
  },
  {
    label: "Tristeza e depressão",
    title: "Quando tudo parece *pesado e sem cor.*",
    text: "Tristeza profunda e prolongada, falta de energia, perda de interesse, oscilações de humor.",
    tag: "Tristeza e depressão",
  },
  {
    label: "Relacionamentos",
    title: "Quando as relações *repetem as mesmas dores.*",
    text: "Conflitos no casal ou na família, dependência afetiva, relacionamentos abusivos, dificuldade de se vincular.",
    tag: "Relacionamentos",
  },
  {
    label: "Abandono afetivo",
    title: "Quando ficou um *vazio de cuidado* que ainda pesa.",
    text: "Marcas de rejeição, abandono e carência afetiva, e o medo de ser deixado(a) que acompanha a vida adulta.",
    tag: "Abandono afetivo",
  },
  {
    label: "Autoestima e autoconhecimento",
    title: "Quando você quer *se conhecer de verdade.*",
    text: "Insegurança, timidez, dificuldade de decidir, necessidade de entender quem você é e o que deseja.",
    tag: "Autoestima e autoconhecimento",
  },
  {
    label: "Luto e perdas",
    title: "Quando alguém ou algo *importante se foi.*",
    text: "Perdas de pessoas, de relações, de fases da vida. Um lugar para viver o luto no seu tempo.",
    tag: "Luto e perdas",
  },
  {
    label: "Estresse e trabalho",
    title: "Quando o trabalho *esgota o que você tem.*",
    text: "Estresse, burnout, cansaço, insatisfação profissional, procrastinação e dificuldade de organização.",
    tag: "Estresse e trabalho",
  },
  {
    label: "Alimentação e corpo",
    title: "Quando a comida e o corpo *viram campo de batalha.*",
    text: "Compulsão alimentar, transtornos alimentares, distorção da imagem corporal, sintomas psicossomáticos.",
    tag: "Alimentação e corpo",
  },
  {
    label: "Trauma",
    title: "Quando o passado *ainda invade o presente.*",
    text: "Experiências difíceis, estresse pós-traumático, pesadelos, sensação de estar sempre em alerta.",
    tag: "Trauma",
  },
  {
    label: "Adolescentes (a partir de 12 anos)",
    title: "Quando crescer *parece confuso* demais.",
    text: "Dificuldades escolares, bullying, mudanças de humor, conflitos em casa e o desafio de se descobrir.",
    tag: "Adolescentes",
  },
];

export const alsoTreat = [
  "TDAH e atenção",
  "TOC",
  "Transtorno bipolar",
  "Fobia social",
  "Timidez",
  "Insegurança",
  "Ansiedade em provas e concursos",
  "Sono e pesadelos",
  "Dependência emocional",
  "Dependência química",
  "Burnout",
  "Dificuldade de decisão",
];

export const about = {
  title: "Prazer, *eu sou o Isaías.*",
  quote: "Acredito em um espaço seguro, livre de julgamentos, onde a empatia e o interesse genuíno pela sua história são a chave.",
  paragraphs: [
    "Sou psicólogo clínico e atendo em consultório particular desde 2013. São mais de uma década de escuta, em que aprendi que ninguém muda por pressão. Muda quando se sente acolhido o bastante para olhar para si.",
    "Trabalho com orientação psicanalítica: damos atenção ao que você sente, ao que se repete na sua vida e ao que ainda não encontrou palavras. Não existe fórmula pronta, o caminho é construído com você, no seu ritmo.",
    "Atendo adultos e adolescentes a partir de 12 anos, online e presencialmente. Minha formação é em Psicologia pela Universidade Gama Filho, e sigo estudando de forma contínua, porque cuidar de pessoas exige estar sempre aprendendo.",
  ],
  facts: [
    { label: "Formação", value: "Psicologia, Universidade Gama Filho (2013)" },
    { label: "Experiência", value: "Clínica particular desde 2013, clínica Vidal Saúde (2019) e psicologia escolar (2019 a 2020)" },
    { label: "Abordagem", value: "Orientação psicanalítica, psicoterapia individual" },
    { label: "Registro", value: "CRP 05/45655" },
  ],
  courses: [
    { year: "2026", items: ["Perda e luto", "Paciente borderline", "Narcisismo e psicopatologias contemporâneas", "Terapia de casal e família: configurações vinculares", "TDAH, depressão, TOC e pânico: problemas químicos ou emocionais", "Inveja e gratidão"] },
    { year: "2020", items: ["Capacitação em Dependência Química (PUC)"] },
    { year: "2014", items: ["História da Loucura (HUPE/UERJ)"] },
    { year: "2011", items: ["XIV Jornada de Psicanálise da Sociedade de Psicanálise da Cidade do Rio de Janeiro"] },
  ],
};

export const process = {
  title: "Começar pode ser *mais simples do que parece.*",
  sub: "Sem burocracia e sem compromisso. Você dá o primeiro passo com uma mensagem e decide, a cada etapa, se quer continuar.",
  steps: [
    { n: "01", title: "Uma mensagem", text: "Você me chama no WhatsApp, conta rapidamente o que procura e combinamos dia, horário e formato: online ou presencial." },
    { n: "02", title: "A primeira consulta", text: "Uma conversa para nos conhecermos. Sem pressa e sem julgamentos: você fala no seu tempo e eu escuto." },
    { n: "03", title: "Um caminho sob medida", text: "Juntos, entendemos o que traz você até aqui e como o trabalho pode ajudar. Não há fórmula pronta." },
    { n: "04", title: "Sessões regulares", text: "Encontros com a frequência que combinarmos, em um espaço de sigilo e respeito, para você seguir no seu ritmo." },
  ],
  closing: "Você decide, a cada passo, se e como quer seguir.",
};

export const care = {
  title: "Presencial, *ou onde você estiver.*",
  online: {
    title: "Terapia online",
    text: "Sessões por videochamada, com a mesma escuta e o mesmo sigilo do consultório. Atendo pessoas de todo o Brasil.",
    items: [
      "Videochamada por plataforma segura",
      "Basta um lugar reservado e fones de ouvido",
      "Atendimento para todo o Brasil, conforme as normas do conselho",
    ],
  },
  presencial: {
    title: "Consultório presencial",
    text: "Atendimento presencial com hora marcada, no Rio de Janeiro. O endereço e o melhor horário são combinados ao agendar.",
  },
  payment: {
    title: "Pagamento",
    items: ["Pix", "Depósito bancário", "Recibo para pedir reembolso ao seu plano (a cobertura varia)"],
    note: "Os valores são informados de forma reservada pelo WhatsApp.",
  },
  audience: ["Adultos", "Adolescentes a partir de 12 anos"],
};

export const reviews = [
  { who: "W. V.", text: "Foi a primeira vez que busquei ajuda de um psicólogo e a consulta me surpreendeu positivamente! O Dr. Isaías é muito atencioso, demonstra uma escuta ativa, acolhedora e muita disponibilidade para compreender o que compartilhamos." },
  { who: "M. E.", text: "Ótimo profissional! Muito competente, humano e dedicado. Faz um atendimento acolhedor, transmite segurança e realmente se importa com seus pacientes." },
  { who: "R. M.", text: "Excelente psicólogo: atencioso, acolhedor e muito humano. Sempre me senti ouvida com respeito e atenção durante as sessões. O ambiente é seguro e confortável para conversar." },
  { who: "L. S.", text: "No primeiro atendimento, consegui abordar questões difíceis de maneira leve e natural. Sua postura atenciosa e acolhedora faz toda a diferença, passando segurança e criando um espaço onde posso me sentir compreendida e respeitada." },
  { who: "M. A.", text: "Desde que iniciei o processo terapêutico, me senti super confortável e tranquilo. O Isaías é muito atencioso e vem me ajudando sessão após sessão a me entender melhor." },
  { who: "I. G.", text: "Ele foi pontual, atencioso e demonstra domínio da área. A consulta online foi tranquila e atendeu minha expectativa. Recomendo para quem busca um acompanhamento sério e profissional." },
  { who: "C.", text: "Profissional muito atencioso, empático, escutando seus pacientes sem qualquer julgamento, demonstrando muita ética." },
  { who: "L.", text: "Fui acolhido com cuidado e profissionalismo, e saí da consulta me sentindo realmente melhor. Obrigado pelo trabalho impecável." },
  { who: "S. L.", text: "Excelente profissional! Sempre muito atencioso e aplicado." },
];

export const faq = [
  {
    q: "Como é a primeira consulta?",
    a: "É uma conversa para nos conhecermos. Você conta o que o trouxe até aqui, no seu tempo, e eu escuto. Ao final, combinamos juntos como seguir. Não é preciso ter nada preparado.",
  },
  {
    q: "A terapia online funciona?",
    a: "Funciona, sim. A sessão acontece por videochamada, com a mesma escuta e o mesmo sigilo do consultório. Só é preciso um lugar reservado, uma boa conexão e, de preferência, fones de ouvido.",
  },
  {
    q: "O que é a orientação psicanalítica?",
    a: "É uma forma de escuta que dá atenção ao que você sente, ao que se repete na sua história e ao que ainda não encontrou palavras. Em vez de receitas prontas, o trabalho busca que você compreenda a si mesmo(a) e faça escolhas com mais liberdade.",
  },
  {
    q: "Tudo o que eu falar fica em sigilo?",
    a: "Sim. O sigilo é um princípio ético da profissão: o que é dito na sessão fica na sessão. Meu registro profissional (CRP 05/45655) pode ser conferido no cadastro do conselho.",
  },
  {
    q: "Quanto custa e como pago?",
    a: "Os valores são informados de forma reservada pelo WhatsApp. O pagamento pode ser feito por Pix ou depósito bancário, e emito recibo para você pedir reembolso ao seu plano de saúde, conforme a cobertura dele.",
  },
  {
    q: "Com que frequência são as sessões e quanto tempo dura o processo?",
    a: "A frequência é combinada com você, de acordo com o que faz sentido para o seu momento. Já o tempo do processo é diferente para cada pessoa, por isso não existe prazo fixo nem promessa de resultado.",
  },
  {
    q: "Você atende adolescentes?",
    a: "Sim, a partir de 12 anos. O trabalho com adolescentes respeita a privacidade deles e conta, quando necessário, com a participação da família.",
  },
  {
    q: "Preciso estar em crise para procurar terapia?",
    a: "De jeito nenhum. Muita gente começa porque quer se conhecer melhor ou sente que algo está fora do lugar. Mas, se você estiver em sofrimento intenso agora, procure ajuda imediata: ligue 188 (CVV) ou 192 (SAMU).",
  },
];

export const footer = {
  tagline: "Mais escuta. *Mais clareza. Mais você.*",
  disclaimer:
    "As avaliações são trechos de opiniões públicas no Doctoralia; para preservar o sigilo, mostramos apenas as iniciais.",
};
