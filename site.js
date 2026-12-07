
/* ===================== CONFIG ===================== */
const CONFIG = {
  whatsapp: "5531920031997",            // número que recebe os pedidos (Brasil)
  email: "polianapillar7@gmail.com",    // cópia dos pedidos via FormSubmit (ativar no primeiro envio)
  agenda15: "",                         // link da Agenda de horários: ligação gratuita de 15 min
  agenda: { alivio:"", acolhimento:"", certeza:"", transformacao:"", abundancia:"" }, // links por caminho
  mostrarValores: false   // preços e validade saem do site (vão para o PDF de políticas)
};

/* ===================== IDIOMA ===================== */
let LANG = "pt";
try { const s = localStorage.getItem("pp-lang"); if (s === "en" || s === "pt") LANG = s; } catch (e) {}
const t = (pt, en) => LANG === "en" ? en : pt;

/* ===================== CONTEÚDO DOS CAMINHOS ===================== */
const PATHS_PT = [
  { id:"alivio", caminho:"Alívio", bg:"#142B57", fg:"#F7F2EA", eng:"lighthouse",
    when:"Quando há algo específico que incomoda e você quer leveza e clareza já na primeira sessão.",
    offers:[
      { name:"Sessão Individual", promise:"Uma hora pode aliviar o peso de anos.", tags:["1 sessão de 1h","Online","Validade 60 dias"], price:"R$500" },
      { name:"Protocolo Alívio", promise:"A liberdade que você busca há anos começa hoje.", tags:["3 sessões de 1h","Semanais ou quinzenais","Validade 2 meses"], price:"R$1.350", pix:"R$1.270 no Pix" }
    ],
    detail:{
      full:"O peso que você carrega há tanto tempo pode ficar mais leve hoje. E, junto com o alívio, você entende o porquê.",
      blocks:[
        ["O que é","Uma sessão individual, de uma hora, online. O trabalho acontece no inconsciente, onde estão os emaranhados que sustentam e perpetuam a situação, e por isso o alívio é sentido já durante o encontro. A cliente sai entendendo o porquê do que estava vivendo."],
        ["Para quem é","Para a mulher que está no limite, cansada de carregar a mesma situação há muito tempo. Algo que tira o sono, causa angústia e se repete por mais que ela tente mudar. Ela já tentou várias coisas e busca alívio imediato. Atende também quem está em tratamento médico, inclusive em uso de medicação, como complemento."],
        ["Protocolo Alívio · como funciona",["Alívio: o primeiro encontro tira o peso e traz entendimento.","Aprofundamento: o segundo encontro vai à raiz do que sustenta o ciclo.","Expansão: o terceiro encontro continua o aprofundamento e instala as permissões e os sentimentos para ela viver de um jeito diferente."]],
        ["A transformação","Ela sai mais leve, com esperança de que é possível sair daquele lugar e com a explicação que faltava. Existe um porquê, e agora ela consegue enxergá-lo."],
        ["O que ela sente","Alívio, clareza, acolhimento e empatia. A sensação de que não está sozinha, de que alguém está com ela respeitando o tempo dela, em um lugar seguro e livre de julgamento, onde pode falar o que quiser."]
      ]},
    q:[
      {id:"q_formato_alivio", label:"Qual formato?", type:"radio", opts:["Sessão Individual (1 sessão)","Protocolo Alívio (3 sessões)","Ainda não sei"]},
      {id:"q_peso", label:"O que mais pesa hoje?", hint:"Conte só o que quiser.", type:"textarea"},
      {id:"q_acomp", label:"Você faz algum acompanhamento médico ou psicológico no momento?", hint:"Opcional. O trabalho pode caminhar em paralelo.", type:"radio", opts:["Sim","Não","Prefiro não dizer"]}
    ]},
  { id:"acolhimento", caminho:"Acolhimento", bg:"#D3E2E2", fg:"#142B57", eng:"turtle",
    when:"Quando você precisa mais de cuidado do que de entendimento, e quer ser acolhida sem ter que explicar ou analisar.",
    offers:[
      { name:"Sessão de Mesa Radiônica", promise:"Deixe que cuidem de você.", tags:["Sessão de 1h","Online","Validade 2 meses"], price:"R$350", pix:"2 sessões R$597" }
    ],
    detail:{
      full:"Uma hora de acolhimento em que você não precisa explicar, resolver nem dar conta de nada. Só receber.",
      blocks:[
        ["O que é","Uma sessão de mesa radiônica em que a cliente recebe. No Alívio, ela participa ativamente e entende o que está por trás da situação. No Acolhimento, ela recebe, sem precisar explicar ou buscar respostas."],
        ["As mesas",["Mesa dos Arcanjos, de Isael Cunha.","Mesa dos Elohim, de Isael Cunha e Hiago de Lucena.","Mesa Egípcia (Estação Radiônica), de Neiva Santos."]],
        ["Como funciona",["Uma conversa inicial, em que ela é ouvida.","A apresentação das mesas e a escolha, feita junto com ela.","O pêndulo direciona os portais a serem abertos.","Ela relaxa enquanto a mesa é ativada no nível etérico, com florais e cristais incluídos, sem receita física.","A energia segue atuando nos dias seguintes.","Ela recebe um relatório do que foi trabalhado."]],
        ["O que ela vive","Permitir-se ser cuidada por uma hora, sem precisar fazer nada. Sair mais leve do que chegou. Ser ouvida de verdade, em um espaço onde pode dizer o que não diz para mais ninguém."]
      ]},
    q:[
      {id:"q_qtd_acolh", label:"Quantas sessões?", type:"radio", opts:["1 sessão","2 sessões","Ainda não sei"]},
      {id:"q_chegando", label:"Como você está chegando?", hint:"Uma palavra ou uma frase já ajuda.", type:"textarea"}
    ]},
  { id:"certeza", caminho:"Certeza", bg:"#E8DBC7", fg:"#142B57", eng:"anchor",
    when:"Quando a dúvida é sobre o rumo: uma transição de carreira, de cidade, de relacionamento, de vida.",
    offers:[
      { name:"Workshop Da Concha à Joia + Encontro de Ancoragem", promise:"O workshop que transforma dúvida em direção.", tags:["Workshop individual de 3h","Encontro de 1h cerca de 15 dias depois","Online"], price:"R$1.597", pix:"R$1.497 no Pix" }
    ],
    detail:{
      full:"Três horas para descobrir o que você quer e seguir com a certeza de que tomou a decisão certa.",
      blocks:[
        ["O que é","Uma experiência individual e online. No workshop, ela percorre o mapa da experiência com dinâmicas e exercícios, enquanto Poliana Pillar faz ajustes emocionais, mentais e energéticos durante o percurso. A direção que surge pode ser mudar ou ajustar a rota dentro do que ela já vive, e não necessariamente sair."],
        ["O que ela leva",["A direção.","A visão de 1, 3 e 5 anos.","A sua frase âncora.","O Encontro de Ancoragem, cerca de 15 dias depois, que firma a escolha com ThetaHealing."]],
        ["Onde se aplica","Carreira, mudança de país ou de cidade, término de relacionamento ou de sociedade, fim ou início de uma fase e um novo projeto de vida."],
        ["Para quem é","Para a mulher que consegue enxergar o incômodo e sabe que as coisas não estão bem, mas não sabe como sair nem para onde ir."],
        ["Kit","O workshop inclui um kit físico. Frete incluso no Brasil; para o exterior, o frete é pago pela cliente, que pode indicar um endereço no Brasil para o recebimento."],
        ["Validade","60 dias para o workshop. Encontro de Ancoragem em até 45 dias após o workshop."]
      ]},
    q:[
      {id:"q_area", label:"Sobre o que é a sua dúvida?", type:"radio", opts:["Carreira","Mudança de país ou cidade","Relacionamento ou sociedade","Fim ou início de uma fase","Novo projeto de vida"]},
      {id:"q_kit", label:"Onde você receberia o kit?", type:"radio", opts:["No Brasil","No exterior"]}
    ]},
  { id:"transformacao", caminho:"Transformação", bg:"#2A4A7F", fg:"#F7F2EA", eng:"nautilus",
    when:"Quando você quer um processo completo, ao longo de oito sessões, para viver a sua máxima potência.",
    offers:[
      { name:"Programa Da Concha à Joia", promise:"A potência que existe em você finalmente pode ser vivida.", tags:["8 sessões de 1h","Semanais ou quinzenais","Validade 4 meses"], price:"R$3.497", pix:"R$3.297 no Pix" }
    ],
    detail:{
      full:"Você sente que existe mais dentro de você. Em oito encontros, essa potência deixa de ser possibilidade e passa a ser a vida que você vive.",
      quote:"Você se torna a mulher que antes só imaginava um dia poder ser.",
      blocks:[
        ["A concha e a joia","A concha são as crenças, os medos, as lealdades invisíveis, os nãos que ela disse para si mesma e os nãos que ouviu dos outros e tomou como verdade. A joia é a sua essência, a sua máxima potência. Cada área da vida guarda uma joia diferente."],
        ["O que ela vive ao longo do Programa","Nos primeiros encontros, ela ganha clareza e separa o que é dela do que não é. Sessão a sessão, ela se fortalece, se conecta com a sua melhor versão e libera crenças, medos e padrões, de forma natural, sem nada forçado. Merecimento, receber e a permissão de prosperar são trabalhados diretamente."],
        ["Onde se aplica","Relacionamento amoroso, carreira, desbloqueio financeiro, negócio próprio, reconexão consigo mesma e a realização de um grande sonho pessoal."],
        ["Personalização","Cada caminho é desenhado olhando para a história, a essência, o momento, o sonho e o objetivo de cada mulher. Duas mulheres com o mesmo sonho podem carregar bloqueios distintos."],
        ["O que ela sente ao final","Leveza, por não carregar mais o peso que a travava. Coragem para tomar as decisões que precisam ser tomadas. Esperança de viver a vida que sonha. Orgulho de si, por ter se escolhido e se permitido."]
      ]},
    q:[
      {id:"q_area_t", label:"Em que área está o seu sonho?", type:"radio", opts:["Relacionamento amoroso","Carreira","Desbloqueio financeiro","Negócio próprio","Reconexão comigo mesma","Um grande sonho pessoal"]},
      {id:"q_freq", label:"Ritmo preferido", type:"radio", opts:["Semanal","Quinzenal","Ainda não sei"]}
    ]},
  { id:"abundancia", caminho:"Abundância Financeira", bg:"#A3C2CF", fg:"#142B57", eng:"map",
    when:"Quando o tema é a sua relação com dinheiro e prosperidade: o melhor caminho é o método Na Frequência do Dinheiro.",
    offers:[
      { name:"Ebook Mente Imbatível na Frequência do Dinheiro", promise:"O ebook que torna a sua mente imbatível para prosperar.", tags:["Ebook digital","No seu tempo"], price:"R$47" },
      { name:"Treinamento Na Frequência do Dinheiro", promise:"O treinamento que coloca você na frequência do dinheiro.", tags:["4 etapas semanais","Gravado","Acesso por 1 ano"], price:"R$397" }
    ],
    detail:{
      full:"Uma mente imbatível transforma a prosperidade que parecia inalcançável em consequência natural do que você constrói.",
      blocks:[
        ["Ebook Mente Imbatível","Um ebook prático para a mulher que já percebeu que o dinheiro não depende só de trabalhar mais. Ele revela as crenças e os medos que, sem que ela perceba, influenciam as suas decisões financeiras, e entrega ferramentas essenciais para começar a transformá-los no dia a dia."],
        ["Os sete pilares da prosperidade","pillars"],
        ["Treinamento Na Frequência do Dinheiro","Um treinamento de um mês que mostra como a frequência do dinheiro, a lei da atração e as leis universais funcionam à luz da física quântica. Com quatro ativações mestras, trabalha o campo de energia, não apenas o mental. As etapas são liberadas a cada sete dias, porque cada ativação precisa de uma semana para ser integrada, e o acesso fica disponível por um ano."],
        ["As quatro etapas",["Semana 1 · Mapeando o campo de energia atual","Semana 2 · Fortalecendo as bases para cocriar o seu sonho","Semana 3 · Destravando o fluxo da abundância","Semana 4 · Ancorar e materializar"]],
        ["Importante","O ebook e o treinamento não ensinam a enriquecer, a investir ou a administrar finanças, e não prometem enriquecimento nem valores específicos. Eles trabalham a mentalidade e o campo energético para que estejam alinhados com as suas ações, a sua direção e as suas escolhas."]
      ]},
    q:[
      {id:"q_prod", label:"O que te interessa?", type:"radio", opts:["Ebook Mente Imbatível","Treinamento Na Frequência do Dinheiro","Quero entender a diferença"]}
    ]}
];
const PILLARS_PT = [["Relação com o Dinheiro","A forma como ela enxerga e sente o dinheiro"],["Autoconfiança Financeira","A confiança na própria capacidade de gerar, administrar e multiplicar"],["Merecimento","A permissão de receber e ser bem paga"],["Prosperidade com Leveza","A liberdade de prosperar sem sacrifício e sem sofrimento"],["Abundância","A certeza de que existe o suficiente, e mais, para ela"],["Riqueza com Valores","A possibilidade de ser rica mantendo quem ela é"],["Expansão","A permissão de crescer além do que já viveu"]];
const TRI_PT = [
  {n:"Primeiro vértice",h:"Realização",p:"O brilho dos olhos. O prazer de viver, de fazer o que faz sentido. Não é só conquista externa. É a sensação de estar presente, inteira e realizada na própria vida."},
  {n:"Segundo vértice",h:"Ganho Financeiro",p:"Ser bem paga pelo que faz. Prosperidade sustentável, com constância e consciência, sem abrir mão de quem se é ou ir contra os próprios valores. Fazer o que ama e prosperar."},
  {n:"Terceiro vértice",h:"Alinhamento",p:"O encontro entre quem a pessoa é de verdade e o que ela deseja. Estar em paz consigo mesma, com seus valores, com Deus e com a vida que quer viver. Sem alinhamento, tudo que se constrói por fora fica instável."}
];
const PATHS_EN = [
  { id:"alivio", caminho:"Relief", bg:"#142B57", fg:"#F7F2EA", eng:"lighthouse",
    when:"When something specific is bothering you and you want lightness and clarity from the very first session.",
    offers:[
      { name:"Individual Session", promise:"One hour can lift the weight of years.", tags:["1 session of 1h","Online","Valid for 60 days"], price:"R$500" },
      { name:"Relief Protocol", promise:"The freedom you've been seeking for years starts today.", tags:["3 sessions of 1h","Weekly or every two weeks","Valid for 2 months"], price:"R$1,350", pix:"R$1,270 via Pix" }
    ],
    detail:{
      full:"The weight you have been carrying for so long can feel lighter today. And along with the relief, you understand why.",
      blocks:[
        ["What it is","A one-hour individual session, online. The work happens in the unconscious, where the tangles that sustain and perpetuate the situation live, which is why relief is felt during the session itself. She leaves understanding why she was living what she was living."],
        ["Who it is for","For the woman at her limit, tired of carrying the same situation for a long time. Something that keeps her up at night, causes anguish and repeats no matter how hard she tries to change it. She has tried many things and is looking for immediate relief. It also supports women in medical treatment, including those on medication, as a complement."],
        ["Relief Protocol · how it works",["Relief: the first session lifts the weight and brings understanding.","Deepening: the second session goes to the root of what sustains the cycle.","Expansion: the third session continues the deepening and installs the permissions and feelings to live differently."]],
        ["The transformation","She leaves lighter, with hope that it is possible to leave that place and with the explanation that was missing. There is a reason, and now she can see it."],
        ["What she feels","Relief, clarity, care and empathy. The feeling that she is not alone, that someone is with her and respects her pace, in a safe space free of judgment, where she can say whatever she wants."]
      ]},
    q:[
      {id:"q_formato_alivio", label:"Which format?", type:"radio", opts:["Individual Session (1 session)","Relief Protocol (3 sessions)","Not sure yet"]},
      {id:"q_peso", label:"What weighs on you most right now?", hint:"Share only what you want.", type:"textarea"},
      {id:"q_acomp", label:"Are you currently in any medical or psychological care?", hint:"Optional. This work can run alongside it.", type:"radio", opts:["Yes","No","Prefer not to say"]}
    ]},
  { id:"acolhimento", caminho:"Embrace", bg:"#D3E2E2", fg:"#142B57", eng:"turtle",
    when:"When you need care more than understanding, and want to be held without having to explain or analyze.",
    offers:[
      { name:"Embrace | Radionic Table Session", promise:"Let someone take care of you.", tags:["1h session","Online","Valid for 2 months"], price:"R$350", pix:"2 sessions R$597" }
    ],
    detail:{
      full:"An hour of care in which you do not have to explain, solve or handle anything. Only receive.",
      blocks:[
        ["What it is","A radionic table session in which she receives. In Relief, she takes an active part and understands what lies behind the situation. In Embrace, she receives, without needing to explain or search for answers."],
        ["The tables",["Mesa dos Arcanjos, by Isael Cunha.","Mesa dos Elohim, by Isael Cunha and Hiago de Lucena.","Mesa Egípcia (Estação Radiônica), by Neiva Santos."]],
        ["How it works",["An opening conversation in which she is heard.","The tables are presented and chosen together with her.","The pendulum guides which portals to open.","She relaxes while the table is activated on the etheric level, with flower essences and crystals included, with no physical prescription.","The energy keeps working in the following days.","She receives a report of what was worked on."]],
        ["What she experiences","Allowing herself to be cared for for an hour, without having to do anything. Leaving lighter than she arrived. Being truly heard, in a space where she can say what she says to no one else."]
      ]},
    q:[
      {id:"q_qtd_acolh", label:"How many sessions?", type:"radio", opts:["1 session","2 sessions","Not sure yet"]},
      {id:"q_chegando", label:"How are you arriving today?", hint:"A word or a sentence already helps.", type:"textarea"}
    ]},
  { id:"certeza", caminho:"Certainty", bg:"#E8DBC7", fg:"#142B57", eng:"anchor",
    when:"When the doubt is about direction: a change of career, city, relationship or life.",
    offers:[
      { name:"From Shell to Jewel Workshop | Anchoring Session", promise:"The workshop that turns doubt into direction.", tags:["3h individual workshop","1h session about 15 days later","Online"], price:"R$1,597", pix:"R$1,497 via Pix" }
    ],
    detail:{
      full:"Three hours to discover what you truly want and move forward with the certainty that you made the right decision.",
      blocks:[
        ["What it is","An individual, online experience. In the workshop, she walks through the map of the experience with exercises, while Poliana Pillar makes emotional, mental and energetic adjustments along the way. The direction that emerges may be to change or to adjust course within the life she already has, not necessarily to leave."],
        ["What she takes with her",["Her direction.","Her 1, 3 and 5 year vision.","Her anchor phrase.","The Anchoring Session, about 15 days later, which sets the choice with ThetaHealing."]],
        ["Where it applies","Career, moving country or city, the end of a relationship or partnership, the end or start of a phase and a new life project."],
        ["Who it is for","For the woman who can see the discomfort and knows things are not right, but does not know how to get out or where to go."],
        ["Kit","The workshop includes a physical kit. Shipping is included in Brazil; for addresses abroad, shipping is paid by the client, who can also name an address in Brazil to receive it."],
        ["Validity","60 days for the workshop. Anchoring Session within 45 days after the workshop."]
      ]},
    q:[
      {id:"q_area", label:"What is your doubt about?", type:"radio", opts:["Career","Moving country or city","Relationship or partnership","The end or start of a phase","A new life project"]},
      {id:"q_kit", label:"Where would you receive the kit?", type:"radio", opts:["In Brazil","Abroad"]}
    ]},
  { id:"transformacao", caminho:"Transformation", bg:"#2A4A7F", fg:"#F7F2EA", eng:"nautilus",
    when:"When you want a complete process, over eight sessions, to live your full power.",
    offers:[
      { name:"From Shell to Jewel Program", promise:"The power within you can finally be lived.", tags:["8 sessions of 1h","Weekly or every two weeks","Valid for 4 months"], price:"R$3,497", pix:"R$3,297 via Pix" }
    ],
    detail:{
      full:"You feel there is more within you. In eight sessions, that power stops being a possibility and becomes the life you live.",
      quote:"You become the woman you once only imagined you could be.",
      blocks:[
        ["The shell and the jewel","The shell is the beliefs, the fears, the invisible loyalties, the noes she said to herself and the noes she heard from others and took as truth. The jewel is her essence, her full power. Each area of life holds a different jewel."],
        ["What she lives through the Program","In the first sessions, she gains clarity and separates what is hers from what is not. Session by session, she grows stronger, connects with her best self and releases beliefs, fears and patterns, naturally, with nothing forced. Deservingness, receiving and the permission to prosper are worked on directly."],
        ["Where it applies","Love and relationships, career, financial unblocking, her own business, reconnecting with herself and fulfilling a great personal dream."],
        ["Personalization","Each path is designed around each woman's story, essence, moment, dream and goal. Two women with the same dream may carry different blocks."],
        ["What she feels at the end","Lightness, from no longer carrying the weight that held her back. Courage to make the decisions that need to be made. Hope of living the life she dreams of. Pride in herself, for choosing herself and allowing herself."]
      ]},
    q:[
      {id:"q_area_t", label:"Which area is your dream in?", type:"radio", opts:["Love and relationships","Career","Financial unblocking","My own business","Reconnecting with myself","A great personal dream"]},
      {id:"q_freq", label:"Preferred rhythm", type:"radio", opts:["Weekly","Every two weeks","Not sure yet"]}
    ]},
  { id:"abundancia", caminho:"Financial Abundance", bg:"#A3C2CF", fg:"#142B57", eng:"map",
    when:"When the theme is your relationship with money and prosperity: the best path is the In the Frequency of Money method.",
    offers:[
      { name:"Unbeatable Mind: In the Frequency of Money (ebook)", promise:"The ebook that makes your mind unbeatable for prosperity.", tags:["Digital ebook","At your own pace"], price:"R$47" },
      { name:"In the Frequency of Money (training)", promise:"The training that brings you into the frequency of money.", tags:["4 weekly stages","Recorded","1 year of access"], price:"R$397" }
    ],
    detail:{
      full:"An unbeatable mind turns the prosperity that once seemed out of reach into a natural consequence of what you build.",
      blocks:[
        ["Unbeatable Mind ebook","A practical ebook for the woman who has realized that money does not depend only on working harder. It reveals the beliefs and fears that, without her noticing, influence her financial decisions, and gives her essential tools to begin transforming them day to day."],
        ["The seven pillars of prosperity","pillars"],
        ["In the Frequency of Money training","A one-month training that shows how the frequency of money, the law of attraction and universal laws work in the light of quantum physics. With four master activations, it works on the energy field, not only the mind. Stages are released every seven days, because each activation needs a week to be integrated, and access stays open for one year."],
        ["The four stages",["Week 1 · Mapping your current energy field","Week 2 · Strengthening the foundations to co-create your dream","Week 3 · Unlocking the flow of abundance","Week 4 · Anchor and materialize"]],
        ["Important","The ebook and the training do not teach how to get rich, invest or manage finances, and they do not promise wealth or specific amounts. They work on mindset and the energy field so they align with your actions, your direction and your choices."]
      ]},
    q:[
      {id:"q_prod", label:"What interests you?", type:"radio", opts:["Unbeatable Mind ebook","In the Frequency of Money training","I want to understand the difference"]}
    ]}
];
const PILLARS_EN = [["Relationship with Money","How she sees and feels money"],["Financial Self-Confidence","Trust in her own ability to earn, manage and multiply"],["Deservingness","Permission to receive and be well paid"],["Prosperity with Ease","Freedom to prosper without sacrifice or suffering"],["Abundance","The certainty that there is enough, and more, for her"],["Wealth with Values","The possibility of being wealthy while staying who she is"],["Expansion","Permission to grow beyond what she has lived"]];
const TRI_EN = [
  {n:"First point",h:"Fulfillment",p:"The sparkle in her eyes. The pleasure of living and doing what makes sense. Not only outer achievement, but the feeling of being present, whole and fulfilled in her own life."},
  {n:"Second point",h:"Financial Gain",p:"Being well paid for what she does. Sustainable prosperity, with consistency and awareness, without giving up who she is or going against her values. Doing what she loves and prospering."},
  {n:"Third point",h:"Alignment",p:"The meeting point between who she truly is and what she wants. Being at peace with herself, her values, God and the life she wants to live. Without alignment, everything built on the outside stays unstable."}
];
const paths = () => LANG === "en" ? PATHS_EN : PATHS_PT;
const pillars = () => LANG === "en" ? PILLARS_EN : PILLARS_PT;
const triData = () => LANG === "en" ? TRI_EN : TRI_PT;
const DUVIDA = () => ({ id:"duvida", caminho:t("Ainda não sei","Not sure yet"), sub:t("Ligação gratuita de 15 minutos","Free 15-minute call") });

const EN = {"Sobre": "About", "Serviços": "Services", "Método": "Method", "Corporativo": "Corporate", "Agende sua sessão": "Book your session", "Você fez tudo certo.": "You did everything right.", "Estudou, construiu, conquistou o que muita gente nem tenta. De fora, ninguém duvida da sua força. Só você sabe o quanto já disse não pra si mesma pra não decepcionar ninguém.": "You studied, built, achieved what many people never even try. From the outside, no one doubts your strength. Only you know how many times you said no to yourself so you wouldn't disappoint anyone.", "Você já começou de novo várias vezes.": "You have started over many times.", "Uma terapia aqui, um curso ali, uma virada de chave que durou um mês e sumiu. Não é falta de vontade.": "A therapy here, a course there, a turning point that lasted a month and faded. It is not a lack of will.", "Se você chegou até aqui, talvez seja porque cansou de ser forte sozinha.": "If you made it this far, maybe you are tired of being strong on your own.", "E está pronta pra se escolher.": "And ready to choose yourself.", "Poliana Pillar · Método Da Concha à Joia": "Poliana Pillar · From Shell to Jewel Method", "O que você procura já está": "What you are looking for is already", "dentro de você.": "within you.", "Conheça os caminhos": "Explore the paths", "Profundidade": "Depth", "Role para subir": "Scroll to rise", "O que falta não é se esforçar mais. Você precisa olhar para o": "What is missing is not more effort. You need to look in the", "lugar certo.": "right place.", "Você já tentou de diversas formas: terapia, cursos, mudança de rotina. E ainda assim o ciclo se repete, junto com a sensação de não estar vivendo a sua máxima potência.": "You have tried in many ways: therapy, courses, a new routine. And still the cycle repeats, along with the feeling that you are not living your full power.", "Você já superou coisas que achava impossíveis. Só falta aquela conquista, a que é só sua, a que ninguém mais vai buscar por você.": "You have overcome things you once thought impossible. What is missing is that one achievement, the one that is only yours, the one no one else will go after for you.", "O problema nunca foi falta de vontade. Foi que você ainda não foi até onde o bloqueio realmente vive. E é exatamente lá que tudo pode mudar.": "The problem was never a lack of will. You simply have not yet gone to where the block really lives. And that is exactly where everything can change.", "Serviços · todos online": "Services · all online", "O que você precisa": "What do you need", "agora?": "right now?", "Cada caminho corresponde a um momento da sua vida. A escolha parte do que você precisa sentir agora.": "Each path matches a moment in your life. The choice starts with what you need to feel right now.", "Quem é Poliana Pillar": "Who is Poliana Pillar", "Ela não ensina apenas o que leu. Ensina o que": "She does not only teach what she has read. She teaches what she has", "viveu e transformou.": "lived and transformed.", "anos dedicados ao desenvolvimento humano": "years dedicated to human development", "+5 mil": "5,000+", "mulheres atendidas": "women supported", "países onde morou": "countries she has lived in", "atendimento online em português e inglês": "online sessions in Portuguese and English", "Poliana Pillar é advogada, terapeuta especialista em padrões inconscientes e criadora do método Da Concha à Joia. Com mais de nove anos dedicados ao desenvolvimento humano e mais de cinco mil mulheres atendidas, construiu uma trajetória que é ela mesma a prova do que ensina.": "Poliana Pillar is a lawyer, a therapist specialized in unconscious patterns and the creator of the From Shell to Jewel method. With more than nine years dedicated to human development and more than five thousand women supported, she has built a path that is itself the proof of what she teaches.", "Aos 21 anos, perdeu três pessoas da família num acidente aéreo. O chão sumiu. E o que veio depois foi uma busca longa por reequilíbrio, que a levou ao yoga, ao autoconhecimento e, anos mais tarde, à terapia quântica. Formada em Direito, advogou por oito anos antes de perceber que o caminho que buscava não estava nos tribunais. A virada veio num dia comum, sentada no carro na porta do fórum, quando chorou de soluçar e disse em voz alta o que já sabia no fundo: aquilo ela não faria mais.": "At 21, she lost three family members in a plane crash. The ground disappeared. What followed was a long search for balance that led her to yoga, to self-knowledge and, years later, to quantum therapy. A law graduate, she practiced for eight years before realizing that the path she was looking for was not in the courtrooms. The turning point came on an ordinary day, sitting in her car outside the courthouse, when she sobbed and said out loud what she already knew deep down: she would not do this anymore.", "O que veio depois foi uma jornada inteira de reconstrução. Abriu uma empresa de yoga, criou marca própria, exportou para fora do Brasil, criou um projeto social em parceria com a prefeitura de sua cidade, morou na Irlanda, na Indonésia, nos Estados Unidos e viajou por dezenas de países. De carreira em carreira, de país em país, ela foi colecionando conhecimento e cultura, descobrindo outras formas de viver e prosperar com estrutura. O segredo não estava fora, estava dentro dela.": "What came next was a whole journey of rebuilding. She opened a yoga company, created her own brand, exported outside Brazil, started a social project in partnership with her city government, lived in Ireland, Indonesia and the United States, and traveled to dozens of countries. From career to career, from country to country, she gathered knowledge and culture, discovering other ways to live and prosper with structure. The secret was not outside. It was within her.", "E foi exatamente isso que Poliana Pillar precisou aprender antes de poder ensinar.": "And that is exactly what Poliana Pillar had to learn before she could teach it.", "Seu diferencial está em ir além do entendimento racional. Enquanto a compreensão consciente identifica o problema, o trabalho de Poliana Pillar dissolve a raiz, acessando os padrões inconscientes que travam a vida mesmo quando há esforço, vontade e autoconhecimento. A mudança não é só entendida. É sentida na sessão. Outros profissionais da área a procuram para serem atendidos, o que diz mais do que qualquer certificação.": "What sets her apart is going beyond rational understanding. While conscious understanding identifies the problem, Poliana Pillar's work dissolves the root, reaching the unconscious patterns that hold life back even when there is effort, will and self-knowledge. The change is not only understood. It is felt in the session. Other professionals in the field come to her for their own sessions, which says more than any certificate.", "“De país em país, de carreira em carreira, descobri que o que eu buscava estava dentro de mim o tempo todo, e que quando você chega lá, a potência que sempre existiu dentro de você finalmente pode ser vivida.”": "“From country to country, from career to career, I discovered that what I was looking for was inside me all along, and that when you get there, the power that always existed within you can finally be lived.”", "Formação e trajetória": "Training and background", "Direito": "Law", "Certificada pelo THINK, instituto fundado por Vianna Stibal": "Certified by THInK, the institute founded by Vianna Stibal", "Mesas Radiônicas": "Radionic tables", "Mesa dos Arcanjos, Mesa dos Elohim e Mesa Egípcia (Estação Radiônica)": "Mesa dos Arcanjos, Mesa dos Elohim and Mesa Egípcia (Estação Radiônica)", "Implementação de NR-1": "NR-1 implementation", "Formação reconhecida pelo MEC": "Training recognized by Brazil's Ministry of Education (MEC)", "Formação internacional pela Yoga Alliance": "International training through Yoga Alliance", "Palestras e mídia": "Talks and media", "Palestrante convidada pelo Núcleo Mulheres do Brasil Sul da Flórida; curso na plataforma Mulheres Positivas, a convite de Fabi Saad; podcasts e jornais": "Guest speaker for Núcleo Mulheres do Brasil Sul da Flórida; course on the Mulheres Positivas platform, at Fabi Saad's invitation; podcasts and newspapers", "Acredito que o que você procura já está": "I believe that what you are looking for is already", "Não como metáfora. Como verdade.": "Not as a metaphor. As truth.", "Existe dentro de cada mulher uma potência que não foi criada por nenhum curso, nenhuma certificação, nenhuma conquista. Ela estava lá antes de qualquer coisa que você precisou provar. Antes de qualquer papel que você aprendeu a desempenhar. Antes de qualquer versão de você que foi construída para sobreviver ao que a vida trouxe.": "Inside every woman there is a power that was not created by any course, any certificate, any achievement. It was there before anything you had to prove. Before any role you learned to play. Before any version of you that was built to survive what life brought.", "Essa potência não some. Ela espera.": "That power does not disappear. It waits.", "Acredito que a vida dói quando você se afasta dos seus sonhos. Quando você corre atrás do que acredita que vai preenchê-la, lá fora, e chega lá e ainda assim sente que falta algo. Quando você entende tudo racionalmente e mesmo assim algo não muda. Quando você começa, para, recomeça, e o ciclo se repete de um jeito que já não dá mais para ignorar.": "I believe life hurts when you drift away from your dreams. When you chase what you believe will fulfill you, out there, and you get there and still feel something is missing. When you understand everything rationally and still something does not change. When you start, stop, start again, and the cycle repeats in a way you can no longer ignore.", "Isso não é fraqueza. É um chamado.": "This is not weakness. It is a calling.", "Acredito que o problema raramente está onde você acha que está. Está mais fundo, mais silencioso, mais antigo. Em comandos que operam antes de qualquer decisão consciente. Em lealdades que você carrega sem saber. Em crenças que constroem muros que você nem vê.": "I believe the problem is rarely where you think it is. It is deeper, quieter, older. In commands that operate before any conscious decision. In loyalties you carry without knowing. In beliefs that build walls you cannot even see.", "E acredito que quando você chega na raiz de verdade, a mudança não precisa ser forçada. Ela acontece. Porque a potência sempre esteve lá. O que faltava era remover o que a encobria.": "And I believe that when you truly reach the root, change does not need to be forced. It happens. Because the power was always there. What was missing was removing what covered it.", "Acredito que você pode ser abundante, realizada e alinhada com quem você é ao mesmo tempo. Que essas coisas não são excludentes. Que você pode amar profundamente e ainda se escolher. Que pode ter sucesso sem se perder. Que pode prosperar sem abrir mão dos seus valores.": "I believe you can be abundant, fulfilled and aligned with who you are, all at once. That these things do not exclude each other. That you can love deeply and still choose yourself. That you can succeed without losing yourself. That you can prosper without giving up your values.", "Acredito que você merece viver a vida como sempre sonhou.": "I believe you deserve to live life the way you always dreamed.", "Não como recompensa, mas como direito.": "Not as a reward, but as a right.", "Acredito que a vida mais bonita está disponível para você, te esperando. E que a coragem de chegar lá não é ausência de medo. É continuar mesmo quando o sonho pesa, mesmo quando você já tentou antes, mesmo quando uma voz diz que talvez não seja para você.": "I believe the most beautiful life is available to you, waiting for you. And that the courage to get there is not the absence of fear. It is continuing even when the dream feels heavy, even when you have tried before, even when a voice says maybe it is not for you.", "Existem lugares dentro de nós que só se revelam quando alguém sabe onde olhar. Este é o meu trabalho. Ir até lá com você. Não na frente. Ao lado.": "There are places within us that only reveal themselves when someone knows where to look. This is my work. To go there with you. Not ahead. Beside you.", "Até que o sonho que sempre existiu dentro de você finalmente possa ser vivido.": "Until the dream that always existed within you can finally be lived.", "Da concha à": "From shell to", "joia.": "jewel.", "Como funciona": "How it works", "O tesouro sempre esteve dentro da": "The treasure was always inside the", "concha.": "shell.", "Assim como a pérola nasce de uma irritação, as dificuldades e dores da vida podem se tornar a maior força de uma mulher. O trabalho não cria nada que não existe. Conduz a pessoa até o que ela sempre foi.": "Just as a pearl is born from an irritation, the difficulties and pains of life can become a woman's greatest strength. The work does not create anything that does not exist. It guides each woman to who she has always been.", "con·cha · substantivo feminino": "shell · noun", "A concha": "The shell", "A casca que se formou ao longo da vida. É feita de padrões, crenças limitantes, medos, proteções, lealdades invisíveis e zonas de conforto que aprisionam. Não é o problema em si. É o que encobre a joia.": "The casing formed over a lifetime. It is made of patterns, limiting beliefs, fears, protections, invisible loyalties and comfort zones that confine. It is not the problem itself. It is what covers the jewel.", "joi·a · substantivo feminino": "jewel · noun", "A joia": "The jewel", "A própria pessoa. Sua essência, sua potência, seu poder pessoal, seu potencial de viver o sonho, o que a fará feliz e realizada. Sempre esteve lá. O trabalho conduz até ela.": "The woman herself. Her essence, her power, her personal strength, her potential to live the dream, what will make her happy and fulfilled. It was always there. The work guides her to it.", "O Triângulo Pillar": "The Pillar Triangle", "Três vértices interdependentes que precisam se sustentar juntos. Quando um está fora, os outros perdem a base.": "Three interdependent points that must hold each other up. When one is off, the others lose their footing.", "Como é uma sessão": "What a session is like", "Você permanece consciente o tempo todo e participa de cada passo.": "You stay conscious the whole time and take part in every step.", "A conversa": "The conversation", "Uma conversa identifica a situação que incomoda e o que você já percebe sobre ela. Já nesse momento é percebido o ponto que deve ser trabalhado.": "A conversation identifies the situation that bothers you and what you already notice about it. Even at this stage, the point to be worked on becomes clear.", "O estado meditativo": "The meditative state", "Por meio de um estado meditativo profundo, o trabalho acessa o nível inconsciente em busca do padrão que sustenta aquela situação.": "Through a deep meditative state, the work reaches the unconscious level to find the pattern that sustains that situation.", "Os ajustes": "The adjustments", "São feitos ajustes para que o padrão seja removido. O campo emocional, energético e mental é realinhado e um novo padrão é estabelecido.": "Adjustments are made so the pattern is removed. The emotional, energetic and mental field is realigned and a new pattern is established.", "A explicação": "The explanation", "Ao final, cada etapa é explicada, para que você entenda o que foi trabalhado.": "At the end, each step is explained so you understand what was worked on.", "Relatos": "Testimonials", "Em breve, nas palavras de": "Coming soon, in the words of", "quem viveu.": "those who lived it.", "Os relatos das clientes estão sendo reunidos com autorização e chegam aqui com as palavras exatas de cada uma, sem reescrever. Assim como a pérola, eles levam o tempo que precisam.": "Client testimonials are being gathered with permission and will appear here in each woman's exact words, never rewritten. Like a pearl, they take the time they need.", "Dúvidas": "Questions", "Antes de dar o": "Before you take the", "próximo passo.": "next step.", "Funciona online?": "Does it work online?", "Em nenhum momento da sessão existe toque. No ThetaHealing, entendemos que a energia não tem barreira de tempo nem de espaço.": "There is no touch at any point in the session. In ThetaHealing, we understand that energy has no barrier of time or space.", "Tem ligação com religião?": "Is it connected to religion?", "O ThetaHealing é uma técnica terapêutica que trabalha a partir do estado de ondas cerebrais theta. Não é uma religião e não tem ligação com espiritismo. Atendo pessoas de diferentes religiões e também quem não segue nenhuma.": "ThetaHealing is a therapeutic technique that works from the theta brainwave state. It is not a religion and has no connection to Spiritism. I work with people of different religions and with those who follow none.", "A mesa radiônica é um protocolo terapêutico energético. Ela acolhe qualquer religiosidade. A sua religiosidade é sempre respeitada.": "The radionic table is an energetic therapeutic protocol. It welcomes any faith. Your beliefs are always respected.", "Vou ter que contar tudo?": "Will I have to tell everything?", "Você fala o que quiser, no seu tempo, em um espaço seguro e sem julgamento. Poliana Pillar não está ali para avaliar a sua história, e sim para ajudar você a entender e liberar, saindo do ciclo repetitivo da dor e do bloqueio.": "You share what you want, in your own time, in a safe space free of judgment. Poliana Pillar is not there to evaluate your story, but to help you understand and release it, leaving the repeating cycle of pain and blockage.", "Já fiz terapia por anos. O que vai ser diferente aqui?": "I have been in therapy for years. What will be different here?", "O trabalho não substitui o que você já fez, ele atua em outro lugar. A terapia conversada trabalha o consciente: você entende, nomeia, faz conexões. Aqui o trabalho acontece no inconsciente, onde estão os padrões repetitivos que comandam suas decisões sem que você perceba.": "This work does not replace what you have already done. It acts somewhere else. Talk therapy works with the conscious mind: you understand, name, make connections. Here the work happens in the unconscious, where the repeating patterns that drive your decisions live without you noticing.", "É por isso que muita gente entende tudo e o ciclo continua se repetindo. Aqui, a mudança não é só entendida: ela é sentida na sessão e passa a fazer parte da rotina do dia a dia. E o trabalho pode caminhar em paralelo ao seu acompanhamento psicológico ou médico.": "That is why so many people understand everything and the cycle keeps repeating. Here, change is not only understood: it is felt in the session and becomes part of daily life. And the work can run alongside your psychological or medical care.", "Qual caminho escolher?": "Which path should I choose?", "A escolha parte do que você precisa sentir agora. Se ficar em dúvida, na conversa inicial Poliana Pillar ajuda a identificar o caminho mais coerente com o que você traz.": "The choice starts with what you need to feel right now. If you are unsure, Poliana Pillar helps you find the path that best fits what you bring in the first conversation.", "Pedir a ligação gratuita de 15 minutos": "Request the free 15-minute call", "Substitui acompanhamento médico ou psicológico?": "Does it replace medical or psychological care?", "Não. Os serviços de Poliana Pillar são terapias integrativas e complementares. Os atendimentos não substituem nenhum tipo de acompanhamento médico, psicológico ou psiquiátrico, e quem está em tratamento deve continuar com ele integralmente.": "No. Poliana Pillar's services are integrative and complementary therapies. Sessions do not replace any kind of medical, psychological or psychiatric care, and anyone in treatment should continue it in full.", "Saúde mental e gestão de riscos psicossociais nas empresas.": "Mental health and psychosocial risk management for companies.", "A frente corporativa fundada por Poliana Pillar atua na implementação da NR-1, unindo formação jurídica, profundidade técnica e visão de negócio.": "The corporate practice founded by Poliana Pillar implements Brazil's NR-1 standard, combining legal training, technical depth and business vision.", "Falar sobre a sua empresa": "Talk about your company", "Implementação da NR-1": "NR-1 implementation", "Identificação e gestão de riscos psicossociais no ambiente de trabalho, com formação reconhecida pelo MEC.": "Identifying and managing psychosocial risks in the workplace, with training recognized by Brazil's Ministry of Education.", "Formação jurídica": "Legal training", "Leitura técnica das obrigações e da documentação exigida pela norma.": "Technical reading of the obligations and documentation the standard requires.", "Visão de negócio": "Business vision", "Experiência à frente de empresa própria e como estrategista de negócios.": "Experience running her own company and as a business strategist.", "Cada mudança real começa com uma decisão simples: a de dar o": "Every real change begins with a simple decision: to take the", "Conte o que você procura.": "Tell us what you are looking for.", "Os atendimentos são online. Os horários são combinados diretamente com Poliana Pillar.": "All sessions are online. Times are arranged directly with Poliana Pillar.", "Você escolhe o caminho": "You choose the path", "Ou pede a ligação gratuita de 15 minutos para escolher junto.": "Or ask for the free 15-minute call to choose together.", "Poliana Pillar retorna": "Poliana Pillar replies", "Pelo canal que você preferir, com os horários disponíveis e a forma de pagamento.": "Through the channel you prefer, with available times and payment details.", "Confirmação": "Confirmation", "O agendamento é feito após a confirmação do pagamento.": "Your session is booked once payment is confirmed.", "A sessão": "The session", "Online, por videochamada, com o link enviado na confirmação.": "Online, by video call, with the link sent on confirmation.", "WhatsApp Brasil": "WhatsApp Brazil", "WhatsApp EUA": "WhatsApp USA", "Qual caminho você procura?": "Which path are you looking for?", "Sobre este caminho": "About this path", "Seus dados": "Your details", "Nome": "Name", "Conte como podemos te chamar.": "Tell us what to call you.", "E-mail": "Email", "Confira o e-mail.": "Check the email address.", "Telefone ou WhatsApp": "Phone or WhatsApp", "com código do país": "with country code", "Informe um número para contato.": "Add a contact number.", "Melhor forma de contato": "Best way to reach you", "Mensagem": "Text message", "Ligação": "Phone call", "Onde você mora": "Where you live", "Brasil": "Brazil", "Estados Unidos": "United States", "Outro país": "Another country", "Melhor período": "Best time of day", "Manhã": "Morning", "Tarde": "Afternoon", "Noite": "Evening", "Tanto faz": "Any time", "Idioma da sessão": "Session language", "Português": "Portuguese", "Inglês": "English", "Ainda em dúvida? Ligação gratuita de 15 minutos.": "Still unsure? Free 15-minute call.", "Poliana Pillar ajuda você a escolher o caminho certo para o seu momento.": "Poliana Pillar helps you choose the right path for where you are now.", "Li e concordo com as": "I have read and agree to the", "Políticas Gerais": "General Policies", "e o": "and the", "Aviso de Responsabilidade": "Disclaimer", "Para enviar, confirme a leitura das políticas.": "To send, confirm you have read the policies.", "Este formulário não é um canal de emergência. Em caso de risco à vida, procure um pronto-atendimento, o SAMU (192) ou o CVV (188).": "This form is not an emergency channel. If a life is at risk, go to an emergency room or call your local emergency number (in Brazil, SAMU 192 or CVV 188; in the US, 911 or 988).", "Enviar pedido": "Send request", "Pedido pronto": "Request ready", "Falta só um toque para chegar até Poliana Pillar.": "One more tap to reach Poliana Pillar.", "Abra o WhatsApp com a mensagem já escrita e toque em enviar. Se preferir, copie o texto abaixo.": "Open WhatsApp with the message already written and tap send. Or copy the text below.", "Abrir no WhatsApp": "Open in WhatsApp", "Copiar mensagem": "Copy message", "Editar pedido": "Edit request", "Terapeuta especialista em padrões inconscientes. Criadora do método Da Concha à Joia. Atendimentos online, em português e inglês.": "Therapist specialized in unconscious patterns. Creator of the From Shell to Jewel method. Online sessions in Portuguese and English.", "Contato": "Contact", "WhatsApp Brasil ·": "WhatsApp Brazil ·", "WhatsApp EUA ·": "WhatsApp USA ·", "Informações": "Information", "PILLAR para empresas": "PILLAR for companies", "Os serviços e produtos de Poliana Pillar são terapias integrativas e complementares, voltadas ao desenvolvimento pessoal, emocional, energético e espiritual. Não são psicoterapia clínica nem tratamento médico e não substituem nenhum tipo de acompanhamento médico, psicológico ou psiquiátrico.": "Poliana Pillar's services and products are integrative and complementary therapies for personal, emotional, energetic and spiritual development. They are not clinical psychotherapy or medical treatment and do not replace any kind of medical, psychological or psychiatric care.", "Os atendimentos não funcionam como serviço de emergência. Se houver risco à vida, busque ajuda imediata em um pronto-atendimento, pelo SAMU (192) ou pelo CVV (188), que oferece apoio emocional gratuito 24 horas por dia.": "Sessions are not an emergency service. If a life is at risk, seek immediate help at an emergency room or through your local emergency number (in Brazil, SAMU 192 or CVV 188, which offers free emotional support 24 hours a day; in the US, 911 or the 988 Lifeline).", "Poliana Pillar · Da Concha à Joia e Triângulo Pillar são criações de Poliana Pillar.": "Poliana Pillar · Da Concha à Joia (From Shell to Jewel) and the Pillar Triangle are creations of Poliana Pillar.", "Investimento": "Investment", "Início": "Home", "Quem sou": "About me", "+9 anos": "9+ years", "dedicados ao desenvolvimento humano": "devoted to human development", "Pular abertura": "Skip intro", "Ver de novo": "Watch again", "Role": "Scroll", "Talvez você se reconheça aqui": "Perhaps you will recognize yourself here", "Você já tentou de": "You have already tried in", "diversas formas.": "so many ways.", "Terapia, cursos, mudança de rotina. E ainda assim o ciclo se repete, junto com a sensação de não estar vivendo a sua máxima potência.": "Therapy, courses, new routines. And still the cycle repeats, along with the feeling that you are not living your full power.", "Onde tudo pode mudar": "Where everything can change", "O problema nunca foi falta de vontade. O bloqueio vive mais fundo, em padrões, crenças e lealdades invisíveis que comandam as suas escolhas antes de qualquer decisão consciente.": "The problem was never a lack of will. The block lives deeper, in patterns, beliefs and invisible loyalties that steer your choices before any conscious decision.", "É lá que o método Da Concha à Joia trabalha. E é exatamente lá que tudo pode mudar.": "That is where the From Shell to Jewel method works. And that is exactly where everything can change.", "Aonde todo o trabalho quer": "Where all the work wants to", "levar você.": "take you.", "O Triângulo Pillar é o alicerce do método Da Concha à Joia.": "The Pillar Triangle is the foundation of the From Shell to Jewel method.", "Tudo é feito para que esses três pontos se encontrem na sua vida.": "Everything is done so that these three points meet in your life.", "O que você precisa sentir": "What do you need to feel", "Quem conduz": "Who guides you", "Poliana": "Poliana", "Pillar": "Pillar", "Advogada e terapeuta, com formação em diversas metodologias nacionais e internacionais. Viveu em quatro países, uma experiência que ampliou sua visão sobre culturas e pessoas e desenvolveu nela um nível raro de tolerância e compreensão: o que é certo pra uma pessoa nem sempre é certo pra outra, e o contrário também é verdade. Essa vivência trouxe": "Lawyer and therapist, trained in many Brazilian and international methods. She has lived in four countries, an experience that widened her view of cultures and people and gave her a rare level of tolerance and understanding: what is right for one person is not always right for another, and the opposite is also true. This brought her", "flexibilidade, empatia": "flexibility, empathy", "e uma capacidade real de acolher histórias muito diferentes da sua própria.": "and a real ability to embrace stories very different from her own.", "O que ela oferece não é uma técnica a mais pra você aprender.": "What she offers is not one more technique for you to learn.", "É uma condução.": "It is guidance.", "Alguém que já percorreu o próprio caminho de reconstrução e sabe, na prática, o que significa remover o que encobre quem você realmente é.": "Someone who has walked her own path of rebuilding and knows, in practice, what it means to remove what covers who you truly are.", "PT · EN": "PT · EN", "Conheça a história completa": "Read the full story", "Você permanece consciente o tempo todo e": "You stay conscious the whole time and", "participa de cada passo.": "take part in every step.", "Nas palavras de quem": "In the words of those who", "viveu.": "lived it.", "Da concha à joia": "From shell to jewel", "procurando por você.": "looking for you.", "Perguntas": "Frequently asked", "frequentes": "questions", "Conversa gratuita de 15 minutos": "Free 15-minute call", "WhatsApp ·": "WhatsApp ·", "Redes": "Social", "@polianapillar": "@polianapillar", "@poliana-pillar": "@poliana-pillar", "O tesouro sempre esteve dentro da concha. Assim como a pérola nasce de uma irritação, as dificuldades e dores da vida podem se tornar a maior força de uma mulher.": "The treasure was always inside the shell. Just as a pearl is born from an irritation, life's difficulties and pain can become a woman's greatest strength.", "O trabalho não cria nada que não existe. Conduz a pessoa até o que ela sempre foi.": "The work creates nothing that does not already exist. It guides a woman to what she has always been.", "Enquanto a compreensão consciente identifica o problema, o método Da Concha à Joia vai até a raiz, acessando os padrões inconscientes que travam a vida mesmo quando há esforço, vontade e autoconhecimento.": "While conscious understanding identifies the problem, the From Shell to Jewel method goes to the root, reaching the unconscious patterns that hold life back even when there is effort, will and self-knowledge.", "São comandos que operam em silêncio, muitas vezes ligados à infância ou a repetições familiares, que desfazem o que a pessoa constrói antes mesmo de ela perceber. A mudança não é só entendida. É sentida na sessão.": "They are commands that work in silence, often tied to childhood or family repetitions, undoing what a person builds before she even notices. The change is not only understood. It is felt in the session.", "Manifesto": "Manifesto", "POLIANA PILLAR": "POLIANA PILLAR", "Realização, Ganho Financeiro e": "Fulfillment, Financial Gain and", "Alinhamento.": "Alignment.", "Os três pontos que o método quer encontrar na sua vida.": "The three points the method wants to bring together in your life.", "Ver o Triângulo Pillar": "See the Pillar Triangle", "Poliana Pillar": "Poliana Pillar", "Advogada, terapeuta e criadora do método": "Lawyer, therapist and creator of the", "Da Concha à Joia.": "From Shell to Jewel method.", "A virada": "The turning point", "Você não muda quando sofre.": "You don't change when you suffer.", "Muda quando cansa de sofrer.": "You change when you're tired of suffering.", "Reconstrução": "Rebuilding", "O diferencial": "What sets her apart", "PUC Minas": "PUC Minas", "ThetaHealing": "ThetaHealing", "Become a CEO": "Become a CEO", "Florida International University": "Florida International University", "Yoga Vinyasa Flow": "Yoga Vinyasa Flow", "Reconhecimento": "Recognition", "Palestras, podcasts e": "Talks, podcasts and", "mídia.": "media.", "Palestrante convidada pelo Núcleo Mulheres do Brasil Sul da Flórida, gravou um curso na plataforma Mulheres Positivas a convite de Fabi Saad e esteve presente em podcasts e jornais. Outros profissionais da área a procuram para serem atendidos.": "Invited speaker at Núcleo Mulheres do Brasil South Florida, she recorded a course on the Mulheres Positivas platform at Fabi Saad's invitation and has appeared on podcasts and in newspapers. Other professionals in the field seek her out for sessions.", "Corporativo · PILLAR": "Corporate · PILLAR", "Saúde mental e gestão de riscos psicossociais": "Mental health and psychosocial risk management", "nas empresas.": "in companies.", "Conte o que você": "Tell us what you are", "procura.": "looking for.", "Escolha o caminho, ou peça a conversa gratuita de 15 minutos para escolher junto com Poliana Pillar.": "Choose your path, or ask for the free 15-minute call to choose together with Poliana Pillar.", "WhatsApp": "WhatsApp", "Instagram": "Instagram"};
const LEGAL = {
  politicas:{t:"Políticas Gerais",h:`
<h4>1. Aceitação</h4><p>Ao contratar qualquer serviço ou produto de Poliana Pillar, a cliente declara ter lido e concordado com estas políticas e com o Aviso de Responsabilidade.</p>
<h4>2. Atendimentos online</h4><p>Os atendimentos são realizados online, por videochamada ou à distância, conforme o serviço. Nos atendimentos por videochamada, o link é enviado após a confirmação do agendamento, e cabe à cliente garantir uma conexão estável e um ambiente reservado. Recomenda-se o uso de fones de ouvido.</p><p>Se a sessão for interrompida por falha técnica da parte de Poliana Pillar, o tempo é reposto ou a sessão é remarcada, sem custo. Falhas de conexão da parte da cliente não estendem o horário da sessão.</p>
<h4>3. Pagamento</h4><p>Os serviços são pagos antecipadamente, via Pix ou cartão de crédito, conforme as condições de cada serviço. Nos serviços com pagamento mensal, o vencimento é até o sexto dia útil de cada mês. Em caso de atraso, novos agendamentos ficam suspensos até a regularização.</p>
<h4>4. Agendamento, remarcação e ausência</h4><p>O agendamento é feito após a confirmação do pagamento, conforme a disponibilidade da agenda. Remarcações e cancelamentos são solicitados pelo WhatsApp oficial. A sessão pode ser remarcada sem custo com pelo menos 24 horas de antecedência. Remarcações solicitadas com menos de 24 horas de antecedência têm um custo de 50% do valor da sessão. A ausência sem aviso faz a sessão ser considerada realizada. Há tolerância de 15 minutos de atraso. A sessão termina no horário previsto. Caso Poliana Pillar precise remarcar, uma nova data é combinada com a cliente, sem prejuízo da sessão.</p>
<h4>5. Validade</h4><p>Cada serviço tem um prazo de validade, informado na sua página. Sessões não realizadas dentro desse prazo não são reembolsadas nem transferidas.</p>
<h4>6. Cancelamento e reembolso</h4><p>Direito de arrependimento: a cliente pode cancelar em até 7 dias após a contratação, com reembolso integral, desde que o serviço ainda não tenha sido iniciado.</p><p>Processos já iniciados: as sessões realizadas não são reembolsadas. Das sessões ainda não realizadas, é reembolsado 50% do valor proporcional a elas.</p><p>Prazo e forma: os reembolsos são feitos pela mesma forma de pagamento utilizada, em até 10 dias úteis após a solicitação.</p><p>Produtos digitais: garantia de 7 dias a partir da compra, conforme a política da plataforma de vendas.</p><p>Acompanhamento mensal: o encerramento deve ser comunicado com 30 dias de antecedência, no mês anterior ao que a cliente deixará de participar.</p>
<h4>7. Envio de materiais físicos</h4><p>Quando o serviço inclui materiais físicos, o envio é feito para o endereço informado pela cliente. Para endereços no Brasil, o frete está incluso. Para endereços no exterior, o frete é pago pela cliente, que também pode indicar um endereço no Brasil para o recebimento, mesmo que não seja o seu.</p>
<h4>8. Contato entre sessões</h4><p>Nos serviços que incluem contato entre as sessões, ele acontece preferencialmente em dias úteis, em horário comercial. Esse contato oferece um suporte breve e não substitui a sessão.</p>
<h4>9. Sigilo e privacidade</h4><p>Tudo o que é compartilhado nos atendimentos é tratado com sigilo. O sigilo só pode ser quebrado nas situações previstas em lei, como risco iminente à vida da cliente ou de terceiros, ou por ordem judicial. Os dados pessoais são utilizados apenas para a prestação do serviço, de acordo com a Lei Geral de Proteção de Dados (LGPD).</p>
<h4>10. Direitos autorais e uso dos materiais</h4><p>Todo o conteúdo produzido por Poliana Pillar, incluindo ebooks, treinamentos, aulas, áudios, exercícios, relatórios e materiais de apoio, é protegido pela Lei de Direitos Autorais (Lei nº 9.610/1998).</p><p>Os métodos e nomes Da Concha à Joia e Triângulo Pillar são criações de Poliana Pillar.</p><p>O acesso aos produtos digitais é pessoal e intransferível. É proibido compartilhar login, senha ou link de acesso, bem como reproduzir, distribuir, revender ou divulgar o conteúdo, total ou parcialmente, sem autorização por escrito.</p><p>É proibido gravar as sessões, em áudio ou vídeo, sem autorização prévia.</p><p>A violação destas regras pode levar ao encerramento do acesso, sem reembolso, além das medidas legais cabíveis.</p><p>As ferramentas de terceiros utilizadas nos atendimentos, como as mesas radiônicas e as ativações, são aplicadas com respeito aos direitos de seus criadores.</p>
<h4>11. Depoimentos</h4><p>Depoimentos de clientes só são publicados com autorização prévia, e a identidade é preservada sempre que a cliente solicitar.</p>
<h4>12. Alterações e legislação</h4><p>Estas políticas podem ser atualizadas. A versão válida é a que estiver publicada no site no momento da contratação. Estas políticas são regidas pela legislação brasileira.</p>`},
  aviso:{t:"Aviso de Responsabilidade",h:`
<p>Ao contratar qualquer serviço ou produto de Poliana Pillar, a cliente declara ter lido e concordado com este Aviso de Responsabilidade e com as Políticas Gerais.</p>
<p>Os serviços e produtos de Poliana Pillar são terapias integrativas e complementares, voltadas ao desenvolvimento pessoal, emocional, energético e espiritual. Não são psicoterapia clínica nem tratamento médico.</p>
<h4>Complemento, nunca substituição</h4><p>Os atendimentos não substituem nenhum tipo de acompanhamento médico, psicológico ou psiquiátrico. Poliana Pillar não realiza diagnósticos médicos, não prescreve e não interfere em tratamentos indicados por profissionais de saúde. Quem está em tratamento deve continuar com ele integralmente, incluindo consultas, exames, terapias e medicamentos, e qualquer mudança deve ser decidida com o profissional de saúde responsável. Diante de sintomas ou sinais físicos, a orientação é procurar atendimento médico.</p>
<h4>Participação</h4><p>A participação nos atendimentos e nos produtos é uma escolha livre e consciente da cliente.</p>
<h4>Resultados</h4><p>Cada pessoa vive o processo de uma forma única. Os resultados dependem da história, do momento e da participação de cada cliente, e não há garantia de resultados específicos. Depoimentos publicados representam experiências individuais.</p>
<h4>Produtos sobre dinheiro e prosperidade</h4><p>Os conteúdos sobre dinheiro e prosperidade trabalham a mentalidade, as emoções e o campo energético em relação ao dinheiro. Não constituem orientação financeira, de investimentos ou de gestão de patrimônio, e não garantem ganhos financeiros de qualquer natureza.</p>
<h4>Decisões e uso das orientações</h4><p>As decisões tomadas a partir dos atendimentos e dos conteúdos, bem como a forma como as orientações são aplicadas, são de responsabilidade única e exclusiva da cliente.</p>
<h4>Situações de emergência</h4><p>Os atendimentos acolhem quem vive momentos de ansiedade e sofrimento emocional, mas não funcionam como serviço de emergência. Se houver risco à vida da cliente ou de outra pessoa, a orientação é buscar ajuda imediata em um pronto-atendimento, pelo SAMU (192) ou pelo CVV (188), que oferece apoio emocional gratuito 24 horas por dia.</p>`}
};

LEGAL.politicas.en="General Policies";LEGAL.aviso.en="Disclaimer";


/* ===================== CARDS DA HOME (texto de Poliana Pillar, Ajustes home, 10/nov) ===================== */
const CARD_PT = {
  alivio:{ head:"Quando algo pesa há muito tempo.", img:"svc-alivio.jpg",
    items:[
      {name:"Sessão Individual", desc:"O trabalho chega ao inconsciente, onde essa situação se recria. Você sente o alívio já no encontro e sai entendendo o porquê.", tags:["1 sessão de 1h","Online"]},
      {name:"Protocolo Alívio", desc:"Três encontros potentes que desmontam um ciclo de dor e deixam, no lugar dele, a leveza de viver de um jeito novo.", tags:["3 sessões de 1h","Semanais ou quinzenais","Online"]}
    ],
    special:["Você permanece consciente o tempo todo","Fala só o que quiser, em um espaço seguro e sem julgamento","Pode caminhar junto com o seu acompanhamento médico ou psicológico"]},
  acolhimento:{ head:"Quando você precisa mais de cuidado do que de respostas. Apenas ser acolhida, sem precisar analisar nada.", img:"svc-acolhimento.jpg",
    items:[
      {name:"Sessão de Mesa Radiônica", desc:"Protocolo terapêutico energético de cuidado profundo com o seu campo de energia, que traz colo, proteção, realinhamento e limpeza.", tags:["1 ou 2 sessões de 1h","Online"]}
    ],
    special:["Três mesas radiônicas à sua escolha: Arcanjos, Elohim e Egípcia","Acolhe qualquer religiosidade","Relatório em PDF do que foi trabalhado, enviado após a sessão"]},
  certeza:{ head:"Quando a dúvida sobre o rumo te impede de seguir.", img:"svc-certeza.jpg",
    items:[
      {name:"Workshop Da Concha à Joia", desc:"Workshop individual, no qual você percorre o mapa Da Concha à Joia enquanto os ajustes emocionais, mentais e energéticos são feitos, até a dúvida dar lugar a uma decisão que nasce de você. Você sai com a direção, a visão de 1, 3 e 5 anos e a sua frase âncora.", tags:["Workshop de 3h","Encontro de Ancoragem 15 dias depois","Online"]}
    ],
    special:["Kit físico enviado para a sua casa","Para carreira, mudança de país, relacionamento ou um novo projeto de vida","A direção pode ser mudar de rota ou ajustar dentro do que você já vive"]},
  transformacao:{ head:"Quando você está pronta para viver a sua máxima potência e realizar seus sonhos.", img:"svc-transformacao.jpg",
    items:[
      {name:"Programa Da Concha à Joia", desc:"Programa personalizado, guiado pelo método Da Concha à Joia, que parte da sua história, do seu momento atual e dos seus sonhos. Sessão a sessão, você se reconecta consigo mesma, fortalece a sua confiança e constrói o caminho para realizar o que deseja.", tags:["8 sessões de 1h","Semanais ou quinzenais","Online"]}
    ],
    special:["A mudança chega à prática: você sente, decide e age de um jeito novo","Guiado pelo Triângulo Pillar: Realização, Ganho Financeiro e Alinhamento","Você se torna a mulher que antes só imaginava um dia poder ser"]},
  abundancia:{ head:"Quando sua relação com o dinheiro e a prosperidade precisa de um novo olhar, conheça o método Na Frequência do Dinheiro.", img:"svc-abundancia.jpg",
    items:[
      {name:"Ebook Mente Imbatível na Frequência do Dinheiro", desc:"A porta de entrada do método Na Frequência do Dinheiro: revela quais das 100 crenças que mais bloqueiam a prosperidade estão conduzindo as suas escolhas hoje.", tags:["Ebook digital","No seu tempo"]},
      {name:"Treinamento Na Frequência do Dinheiro", desc:"O método Na Frequência do Dinheiro por inteiro, que vai além da mente e trabalha o seu campo de energia, para que prosperar deixe de ser luta e passe a ser parte de quem você é.", tags:["4 etapas semanais","Gravado","Acesso por 1 ano"]}
    ],
    special:["Método próprio para você prosperar sem precisar abrir mão de quem você é","Vai à raiz da sua relação emocional e familiar com o dinheiro","Prosperidade trabalhada em quatro níveis: mental, emocional, energético e prático"]}
};
const CARD_EN = {
  alivio:{ head:"When something has weighed on you for a long time.",
    items:[
      {name:"Individual Session", desc:"The work reaches the unconscious, where this situation keeps recreating itself. You feel the relief during the session and leave understanding why.", tags:["1 session of 1h","Online"]},
      {name:"Relief Protocol", desc:"Three powerful sessions that take apart a cycle of pain and leave, in its place, the lightness of living in a new way.", tags:["3 sessions of 1h","Weekly or every two weeks","Online"]}
    ],
    special:["You stay conscious the whole time","You share only what you want, in a safe space free of judgment","It can run alongside your medical or psychological care"]},
  acolhimento:{ head:"When you need care more than answers. Simply to be held, with nothing to analyze.",
    items:[
      {name:"Radionic Table Session", desc:"An energetic therapeutic protocol of deep care for your energy field, bringing comfort, protection, realignment and cleansing.", tags:["1 or 2 sessions of 1h","Online"]}
    ],
    special:["Three radionic tables to choose from: Archangels, Elohim and Egyptian","Welcomes any faith","A PDF report of what was worked on, sent after the session"]},
  certeza:{ head:"When doubt about your direction keeps you from moving forward.",
    items:[
      {name:"From Shell to Jewel Workshop", desc:"An individual workshop in which you walk through the From Shell to Jewel map while emotional, mental and energetic adjustments are made, until doubt gives way to a decision that comes from you. You leave with your direction, your 1, 3 and 5 year vision and your anchor phrase.", tags:["3h workshop","Anchoring Session 15 days later","Online"]}
    ],
    special:["A physical kit sent to your home","For career, moving country, relationships or a new life project","The direction may be a change of course or an adjustment within the life you already have"]},
  transformacao:{ head:"When you are ready to live your full power and make your dreams real.",
    items:[
      {name:"From Shell to Jewel Program", desc:"A personalized program, guided by the From Shell to Jewel method, that starts from your story, your current moment and your dreams. Session by session, you reconnect with yourself, strengthen your confidence and build the path to what you want.", tags:["8 sessions of 1h","Weekly or every two weeks","Online"]}
    ],
    special:["Change reaches daily life: you feel, decide and act in a new way","Guided by the Pillar Triangle: Fulfillment, Financial Gain and Alignment","You become the woman you once only imagined you could be"]},
  abundancia:{ head:"When your relationship with money and prosperity needs a new perspective, meet the In the Frequency of Money method.",
    items:[
      {name:"Unbeatable Mind: In the Frequency of Money (ebook)", desc:"The gateway to the In the Frequency of Money method: it reveals which of the 100 beliefs that most block prosperity are steering your choices today.", tags:["Digital ebook","At your own pace"]},
      {name:"In the Frequency of Money Training", desc:"The complete In the Frequency of Money method, which goes beyond the mind and works on your energy field, so that prospering stops being a struggle and becomes part of who you are.", tags:["4 weekly stages","Recorded","1 year of access"]}
    ],
    special:["A method of her own so you can prosper without giving up who you are","Goes to the root of your emotional and family relationship with money","Prosperity worked on four levels: mental, emotional, energetic and practical"]}
};
const card = id => (LANG === "en" ? CARD_EN : CARD_PT)[id];
const IMG = id => CARD_PT[id].img;

/* Depoimentos: textos que Poliana Pillar já usava no site anterior. Nome e profissão: ela vai enviar. */
const RELATOS = [
  {pt:"Eu achava que o assunto era o peso. Meses tentando, dieta, academia, disciplina, e nada mudava. Depois de uma sessão, sem nenhuma palavra sobre alimentação, alguma coisa se moveu em mim. Nas semanas seguintes, quatro quilos foram embora sem esforço. Hoje eu sei que nunca foi sobre comida. Era sobre o que eu estava segurando.",
   en:"I thought the issue was my weight. Months of trying, diets, the gym, discipline, and nothing changed. After one session, without a single word about food, something shifted in me. Over the following weeks, four kilos left without effort. Today I know it was never about food. It was about what I was holding on to.",
   who:"Cliente", whoEn:"Client", what:"Sessão Individual", whatEn:"Individual Session"},
  {pt:"Eu carregava aquilo fazia anos. Não sabia nem mais explicar direito o que era, só sabia que me incomodava toda vez que eu lembrava. Em 24 horas depois da sessão, resolvi o que não tinha conseguido resolver em todo esse tempo. Não entendo como, só sei que funcionou.",
   en:"I had carried it for years. I couldn't even explain what it was anymore, I only knew it bothered me every time I remembered. Within 24 hours of the session, I resolved what I hadn't managed to resolve in all that time. I don't understand how, I only know it worked.",
   who:"Cliente", whoEn:"Client", what:"Sessão Individual", whatEn:"Individual Session"},
  {pt:"Aquele atendimento de Theta que fizemos, onde você fez algo parecido com um renascimento em relação a minha criança, foi surreal. Foi o melhor atendimento e o mais transformador pra minha vida até hoje.",
   en:"That Theta session we did, where you did something like a rebirth with my inner child, was surreal. It was the best and most transformative session of my life so far.",
   who:"Cliente", whoEn:"Client", what:"Instrutora de ThetaHealing", whatEn:"ThetaHealing instructor"}
];

/* Perguntas frequentes (texto de Poliana Pillar) */
const FAQ_PT = [
  ["Já fiz terapia por anos. O que vai ser diferente aqui?","O trabalho não substitui o que você já fez. Ele atua em outro lugar. A terapia conversada trabalha o consciente: você entende, nomeia, faz conexões. Nas sessões comigo, o trabalho acontece no inconsciente, onde estão os padrões que comandam as suas decisões sem que você perceba. É por isso que muita gente entende tudo e o ciclo continua se repetindo. Aqui, o que muda é sentido já na sessão e aparece nas suas escolhas do dia a dia."],
  ["Esse trabalho está ligado a alguma religião?","Não. São técnicas terapêuticas, não religiões, e não têm ligação com espiritismo. Atendo pessoas de diferentes religiões e também quem não segue nenhuma. A sua fé é respeitada em todo o processo."],
  ["Vou ter que contar tudo?","Não. Você fala o que quiser, no seu tempo, em um espaço seguro e sem julgamento. Eu não estou ali para avaliar a sua história, e sim para conduzir você até a raiz do que se repete e abrir espaço para um jeito novo de viver."],
  ["A sessão online tem o mesmo efeito da presencial?","Sim. Todos os atendimentos são online, por videochamada, e você pode estar no Brasil ou em qualquer outro país. O trabalho não depende de toque nem de estarmos na mesma sala, porque a energia não tem barreira de tempo nem de espaço."],
  ["Substitui acompanhamento médico ou psicológico?","Não. O meu trabalho é uma terapia integrativa e complementar. Ele não substitui nenhum tipo de acompanhamento médico, psicológico ou psiquiátrico, e quem está em tratamento deve continuar com ele integralmente."]
];
const FAQ_EN = [
  ["I've done therapy for years. What will be different here?","This work does not replace what you have already done. It acts somewhere else. Talk therapy works with the conscious mind: you understand, name and make connections. In sessions with me, the work happens in the unconscious, where the patterns that drive your decisions live without you noticing. That is why so many people understand everything and the cycle keeps repeating. Here, the change is felt during the session and shows up in your everyday choices."],
  ["Is this work connected to any religion?","No. These are therapeutic techniques, not religions, and they have no connection to spiritism. I work with people of many faiths and with people who follow none. Your faith is respected throughout the process."],
  ["Will I have to tell everything?","No. You share what you want, at your own pace, in a safe space free of judgment. I am not there to evaluate your story, but to guide you to the root of what keeps repeating and open space for a new way of living."],
  ["Does an online session have the same effect as in person?","Yes. All sessions are online, by video call, and you can be in Brazil or anywhere else in the world. The work does not depend on touch or on being in the same room, because energy has no barrier of time or space."],
  ["Does it replace medical or psychological care?","No. My work is an integrative, complementary therapy. It does not replace any kind of medical, psychological or psychiatric care, and anyone in treatment should continue it in full."]
];

/* ===================== HELPERS ===================== */
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wa = text=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const noValid = arr => arr.filter(x=>!/^Valid/i.test(x));
function toast(m){const el=$("#toast");if(!el)return;el.textContent=m;el.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("on"),2400)}
async function copy(text){try{await navigator.clipboard.writeText(text);toast(t("Copiado","Copied"))}catch(e){const r=document.createRange();const el=$("#summary");r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r);toast(t("Texto selecionado. Use copiar do seu aparelho.","Text selected. Use your device's copy."))}}
$$(".yr").forEach(e=>e.textContent=new Date().getFullYear());
const HOOKS=[];

/* ===================== TRADUÇÃO DA PÁGINA ===================== */
const TEXT_NODES = [];
(function collect(){
  const skip = new Set(["SCRIPT","STYLE"]);
  const roots = $$("body > header, body > main, body > footer, #toast, .wa-float");
  const dynamic = el => el.closest && el.closest("[data-dyn],#dlg,#summary");
  roots.forEach(root=>{
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){
      const p=n.parentElement; if(!p||skip.has(p.tagName)||dynamic(p))return NodeFilter.FILTER_REJECT;
      const k=n.nodeValue.replace(/\s+/g," ").trim(); return EN[k]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
    let n; while((n=w.nextNode())){const raw=n.nodeValue;const k=raw.replace(/\s+/g," ").trim();
      const lead=raw.match(/^\s*/)[0], trail=raw.match(/\s*$/)[0]; TEXT_NODES.push({n,pt:raw,en:lead+EN[k]+trail});}
  });
})();
const ATTRS = [["#burger","aria-label","Abrir menu","Open menu"],["#waFloat","aria-label","Conversar com Poliana Pillar no WhatsApp","Chat with Poliana Pillar on WhatsApp"],["#tel","placeholder","+55 31 9...","+1 305 ..."],["#dlgX","aria-label","Fechar","Close"],["#skip","aria-label","Pular a abertura","Skip the intro"]];
function applyLang(){
  document.documentElement.lang = LANG==="en"?"en":"pt-BR";
  TEXT_NODES.forEach(o=>{o.n.nodeValue = LANG==="en"?o.en:o.pt});
  ATTRS.forEach(([sel,a,pt,en])=>{const el=$(sel);if(el)el.setAttribute(a,LANG==="en"?en:pt)});
  $$(".lang-btn").forEach(b=>b.setAttribute("aria-pressed", b.dataset.lang===LANG));
  const wf=$("#waFloat"); if(wf) wf.href = wa(t("Olá, Poliana Pillar! Vim pelo site e gostaria de saber mais.","Hi Poliana Pillar! I found you through your website and would like to know more."));
  $$("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa==="corp"?t("Olá, Poliana Pillar! Vim pelo site e gostaria de conversar sobre a NR-1 na minha empresa.","Hi Poliana Pillar! I found you through your website and would like to talk about NR-1 at my company."):t("Olá, Poliana Pillar! Vim pelo site e gostaria de agendar a conversa gratuita de 15 minutos.","Hi Poliana Pillar! I found you through your website and would like to book the free 15-minute call."));a.target="_blank";a.rel="noopener"});
  HOOKS.forEach(f=>f());
}
function setLang(l){LANG=l;try{localStorage.setItem("pp-lang",l)}catch(e){};applyLang()}
document.addEventListener("click",e=>{const b=e.target.closest(".lang-btn");if(b)setLang(b.dataset.lang)});

/* ===================== NAV ===================== */
const nav=$("#nav"), links=$("#navLinks"), burger=$("#burger");
burger.addEventListener("click",()=>{const o=links.classList.toggle("open");nav.classList.toggle("menu-open",o);burger.setAttribute("aria-expanded",o)});
links.addEventListener("click",e=>{if(e.target.closest("a")){links.classList.remove("open");nav.classList.remove("menu-open");burger.setAttribute("aria-expanded",false)}});
const heroEl=$("#topo");
function navState(){nav.classList.toggle("solid", !heroEl || heroEl.getBoundingClientRect().bottom<90)}
addEventListener("scroll",navState,{passive:true});navState();

/* ===================== HERO EM VÍDEO ===================== */
if(heroEl){
  const v=$("#heroVideo"), beats=$$(".beat:not(.beat-final)",heroEl), fin=$(".beat-final",heroEl), skip=$("#skip"), again=$("#again");
  const END=7.8;
  function show(tm){
    beats.forEach(b=>{const i=+b.dataset.in,o=+b.dataset.out;let a=0;
      if(tm>=i&&tm<=o)a=Math.min(1,(tm-i)/.7,(o-tm)/.7);
      b.style.opacity=Math.max(0,a);b.style.visibility=a<=0?"hidden":"visible";b.style.transform=`translateY(calc(-50% + ${(1-a)*14}px))`});
    const done=tm>=END; heroEl.classList.toggle("ended",done); if(done&&!v.paused){v.pause()}
  }
  function finish(){heroEl.classList.add("ended");beats.forEach(b=>{b.style.opacity=0;b.style.visibility="hidden"});try{v.pause();v.currentTime=END}catch(e){}}
  function play(){heroEl.classList.remove("ended");try{v.currentTime=0;v.playbackRate=.8}catch(e){}const p=v.play();if(p&&p.catch)p.catch(()=>finish())}
  if(reduce){finish()}
  else{
    v.addEventListener("timeupdate",()=>show(v.currentTime));
    v.addEventListener("ended",()=>heroEl.classList.add("ended"));
    let raf;const loop=()=>{show(v.currentTime);raf=requestAnimationFrame(loop)};v.addEventListener("play",()=>{cancelAnimationFrame(raf);loop()});v.addEventListener("pause",()=>cancelAnimationFrame(raf));
    v.playbackRate=.8;const p=v.play(); if(p&&p.catch)p.catch(()=>finish());
    setTimeout(()=>{if(v.paused&&v.currentTime<.1)finish()},2500);
  }
  skip.addEventListener("click",finish); again.addEventListener("click",play);
}

/* ===================== CAMINHOS (home) ===================== */
const chooser=$("#chooser"), pathView=$("#pathView");
let current=0;
if(chooser){
  function buildChips(){chooser.innerHTML="";paths().forEach((p,i)=>{const b=document.createElement("button");b.className="chip";b.type="button";b.textContent=p.caminho;b.setAttribute("aria-pressed",i===current);b.addEventListener("click",()=>showPath(i));chooser.appendChild(b)})}
  function showPath(i,quiet){
    current=i;const p=paths()[i], c=card(p.id);
    $$(".chip",chooser).forEach((x,k)=>x.setAttribute("aria-pressed",k===i));
    pathView.innerHTML=`
    <article class="svc${quiet?"":" path-anim"}" style="--tone:${p.bg};--on:${p.fg}">
      <figure class="svc-photo"><img src="${IMG(p.id)}" alt="" loading="lazy"><figcaption><span class="label">${t("Caminho","Path")}</span><b>${esc(p.caminho)}</b></figcaption></figure>
      <div class="svc-body">
        <h3 class="svc-head">${esc(c.head)}</h3>
        <div class="svc-items">${c.items.map(o=>`<div class="svc-item"><p class="name">${esc(o.name)}</p><p class="desc">${esc(o.desc)}</p><div class="meta">${o.tags.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div></div>`).join("")}</div>
        <div class="svc-special"><p class="label">${t("O que torna especial","What makes it special")}</p><ul>${c.special.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="path-actions">
          <button class="btn btn-mar" type="button" data-more="${i}">${t("Saiba mais","Learn more")}</button>
          <a class="btn btn-line" href="agendar.html?c=${p.id}">${t("Quero este caminho","I want this path")}</a>
        </div>
      </div>
    </article>`;
  }
  pathView.addEventListener("click",e=>{const m=e.target.closest("[data-more]");if(m)openDetail(+m.dataset.more)});
  HOOKS.push(()=>{buildChips();showPath(current,true)});
  CARD_IMGS_PRELOAD: for(const k in CARD_PT){const im=new Image();im.src=CARD_PT[k].img}
}

/* ===================== DIALOG ===================== */
const dlg=$("#dlg");
function blockHTML([h,v]){let body;
  if(v==="pillars") body=`<div class="pillars">${pillars().map(([a,b])=>`<div><b>${esc(a)}</b>${esc(b)}</div>`).join("")}</div>`;
  else if(Array.isArray(v)) body=`<ul>${v.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  else body=`<p>${esc(v)}</p>`;
  return `<div><h4>${esc(h)}</h4>${body}</div>`}
function openDetail(i){const p=paths()[i];
  $("#dlgL").textContent=t("Caminho · ","Path · ")+p.caminho;$("#dlgT").textContent=card(p.id).items.map(o=>o.name).join(" · ");
  $("#dlgB").innerHTML=`<p class="quote">${esc(p.detail.full)}</p>${p.detail.quote?`<p style="color:var(--ouro);font-family:var(--display);font-size:20px">${esc(p.detail.quote)}</p>`:""}${p.detail.blocks.filter(b=>!/^Valid/i.test(b[0])).map(blockHTML).join("")}
  <div><h4>${t("Como se preparar","How to prepare")}</h4><p>${t("Os atendimentos acontecem por videochamada. Garanta uma conexão estável e um ambiente reservado. Recomenda-se o uso de fones de ouvido.","Sessions take place by video call. Make sure you have a stable connection and a private space. Headphones are recommended.")}</p></div>
  <div><h4>${t("Valores e condições","Prices and terms")}</h4><p>${t("Valores, formas de pagamento e validade de cada serviço são enviados junto com as políticas, na conversa com Poliana Pillar.","Prices, payment options and validity for each service are shared together with the policies, in your conversation with Poliana Pillar.")}</p></div>
  <div class="dlg-foot"><a class="btn btn-mar" href="agendar.html?c=${p.id}">${t("Quero este caminho","I want this path")}</a><a class="btn btn-line" href="${wa(t("Olá, Poliana Pillar! Tenho uma dúvida sobre o caminho ","Hi Poliana Pillar! I have a question about the path ")+p.caminho+".")}" target="_blank" rel="noopener">${t("Tirar dúvida no WhatsApp","Ask on WhatsApp")}</a></div>`;
  dlg.showModal();$("#dlgB").scrollTop=0}
function openLegal(k){const L=LEGAL[k];$("#dlgL").textContent="Poliana Pillar";$("#dlgT").textContent=LANG==="en"?L.en:L.t;
  $("#dlgB").innerHTML=(LANG==="en"?`<p class="quote" style="font-size:18px">The official version of this text is in Portuguese and is governed by Brazilian law. It appears below in full.</p>`:"")+`<div class="legal-text">${L.h}</div>`;dlg.showModal()}
$("#dlgX").addEventListener("click",()=>dlg.close());
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
document.addEventListener("click",e=>{const l=e.target.closest("[data-legal]");if(l){e.preventDefault();openLegal(l.dataset.legal)}});

/* ===================== TRIÂNGULO ===================== */
const triTabs=$("#triTabs"); let curTri=0;
if(triTabs){
  const vs=$$(".tri-svg .v");
  window.tri=function(i){curTri=i;const d=triData()[i];$("#triN").textContent=d.n;$("#triH").textContent=d.h;$("#triP").textContent=d.p;vs.forEach((v,k)=>{v.classList.toggle("on",k===i);v.setAttribute("aria-label",triData()[k].h);v.querySelector("text").textContent=triData()[k].h});$$(".chip",triTabs).forEach((c,k)=>c.setAttribute("aria-pressed",k===i))}
  function buildTri(){triTabs.innerHTML="";triData().forEach((d,i)=>{const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=d.h;b.addEventListener("click",()=>tri(i));triTabs.appendChild(b)})}
  vs.forEach(v=>{const i=+v.dataset.i;v.addEventListener("click",()=>tri(i));v.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tri(i)}})});
  HOOKS.push(()=>{buildTri();tri(curTri)});
}

/* ===================== RELATOS + DÚVIDAS ===================== */
const relEl=$("#relatos-list");
if(relEl) HOOKS.push(()=>{relEl.innerHTML=RELATOS.map(r=>`<figure class="rel"><span class="rel-q" aria-hidden="true">“</span><blockquote>${esc(LANG==="en"?r.en:r.pt)}</blockquote><figcaption><b>${esc(LANG==="en"?r.whoEn:r.who)}</b><span>${esc(LANG==="en"?r.whatEn:r.what)}</span></figcaption></figure>`).join("")});
const faqEl=$("#faq-list");
if(faqEl) HOOKS.push(()=>{const open=$$("details",faqEl).map(d=>d.open);faqEl.innerHTML=(LANG==="en"?FAQ_EN:FAQ_PT).map(([q,a],i)=>`<details${open[i]?" open":""}><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join("")});

/* ===================== FORMULÁRIO (agendar.html) ===================== */
const book=$("#book");
if(book){
  const svcOpts=$("#svcOpts"), svcDetail=$("#svcDetail"), specific=$("#specific"), specificFs=$("#specificFs");
  function buildSvcOpts(){const sel=(document.querySelector('input[name="servico"]:checked')||{}).value;svcOpts.innerHTML="";
    [...paths(),DUVIDA()].forEach(p=>{const d=document.createElement("div");d.className="svc-opt";
    const sub=p.sub||card(p.id).items.map(o=>o.name).join(" · ");
    d.innerHTML=`<input type="radio" name="servico" id="svc_${p.id}" value="${p.id}"${sel===p.id?" checked":""}><label for="svc_${p.id}"><b>${esc(p.caminho)}</b><span>${esc(sub)}</span></label>`;svcOpts.appendChild(d)})}
  const getPath=id=>paths().find(p=>p.id===id);
  function qHTML(q){
    if(q.type==="textarea") return `<div class="f full"><label for="${q.id}">${esc(q.label)}${q.hint?` <span class="hint">${esc(q.hint)}</span>`:""}</label><textarea id="${q.id}" name="${q.id}" data-q="${esc(q.label)}"></textarea></div>`;
    return `<div class="f full"><span class="lbl">${esc(q.label)}${q.hint?` <span class="hint">${esc(q.hint)}</span>`:""}</span><div class="radios" data-q="${esc(q.label)}">${q.opts.map((o,k)=>`<label><input type="radio" name="${q.id}" id="${q.id}_${k}" value="${esc(o)}"> ${esc(o)}</label>`).join("")}</div></div>`;
  }
  function renderSvc(id){
    const p=getPath(id);
    if(id==="duvida"){svcDetail.hidden=false;svcDetail.innerHTML=`<div><b>${t("Ligação gratuita de 15 minutos.","Free 15-minute call.")}</b> ${t("Uma conversa rápida para Poliana Pillar entender o seu momento e indicar o caminho mais coerente com o que você traz.","A short conversation so Poliana Pillar can understand your moment and suggest the path that fits best.")}</div>`;
      specificFs.hidden=false;$("#specificLegend").textContent=t("Sobre você","About you");
      specific.innerHTML=qHTML({id:"q_momento",label:t("O que te trouxe até aqui?","What brought you here?"),hint:t("Opcional. Uma frase já ajuda.","Optional. A sentence already helps."),type:"textarea"});$("#ligacao").checked=true;return}
    if(!p){svcDetail.hidden=true;specificFs.hidden=true;return}
    const c=card(p.id);
    svcDetail.hidden=false;
    svcDetail.innerHTML=`<div><b>${esc(c.head)}</b></div>
     ${c.items.map(o=>`<div class="row"><b>${esc(o.name)}</b><span>${esc(o.desc)} <em>${esc(o.tags.join(" · "))}</em></span></div>`).join("")}
     <div class="row"><b>${t("Como se preparar","How to prepare")}</b><span>${t("Conexão estável, ambiente reservado e fones de ouvido.","A stable connection, a private space and headphones.")}</span></div>
     <div><button type="button" class="copy-btn" data-more-form="${paths().indexOf(p)}">${t("Ver todos os detalhes","See all details")}</button></div>`;
    specificFs.hidden=false;$("#specificLegend").textContent=t("Sobre ","About ")+p.caminho;
    const keep={};$$("[data-q]",specific).forEach(q=>{if(q.tagName==="TEXTAREA")keep[q.id]=q.value});
    specific.innerHTML=p.q.map(qHTML).join("");
    Object.entries(keep).forEach(([k,v])=>{const el=document.getElementById(k);if(el)el.value=v});
  }
  svcOpts.addEventListener("change",e=>{if(e.target.name==="servico"){renderSvc(e.target.value);if(e.target.value!=="duvida")$("#ligacao").checked=false}});
  svcDetail.addEventListener("click",e=>{const b=e.target.closest("[data-more-form]");if(b)openDetail(+b.dataset.moreForm)});
  function showErr(el,on){const e=el.parentElement.querySelector(".err");if(e)e.hidden=!on;el.setAttribute("aria-invalid",on)}
  book.addEventListener("submit",e=>{
    e.preventDefault();
    const f=e.target; let ok=true;
    const nome=$("#nome"), email=$("#email"), tel=$("#tel");
    showErr(nome,!nome.value.trim()); if(!nome.value.trim())ok=false;
    const em=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()); showErr(email,!em); if(!em)ok=false;
    const tv=tel.value.replace(/\D/g,"").length>=8; showErr(tel,!tv); if(!tv)ok=false;
    const ac=$("#aceite").checked; $("#aceiteErr").hidden=ac; if(!ac)ok=false;
    if(!ok){const first=f.querySelector('[aria-invalid="true"]')||$("#aceite");first.focus();toast(t("Confira os campos destacados.","Check the highlighted fields."));return}
    const sv=(f.querySelector('input[name="servico"]:checked')||{}).value;
    const p=getPath(sv);
    const caminho = sv==="duvida" ? t("Ainda não sei (ligação gratuita de 15 min)","Not sure yet (free 15-minute call)") : p ? `${p.caminho} · ${card(p.id).items.map(o=>o.name).join(" / ")}` : t("Não escolhido","Not chosen");
    const opt = el => el ? el.closest("label").textContent.trim() : "";
    const lines=[t("Olá, Poliana Pillar! Vim pelo site.","Hi Poliana Pillar! I found you through your website."),"",`${t("Caminho","Path")}: ${caminho}`];
    $$("[data-q]",specific).forEach(q=>{let v="";if(q.tagName==="TEXTAREA")v=q.value.trim();else{const c=q.querySelector("input:checked");v=c?c.value:""}if(v)lines.push(`${q.dataset.q} ${v}`)});
    if($("#ligacao").checked && sv!=="duvida") lines.push(t("Gostaria da ligação gratuita de 15 minutos.","I would like the free 15-minute call."));
    lines.push("",`${t("Nome","Name")}: ${nome.value.trim()}`,`E-mail: ${email.value.trim()}`,`${t("Telefone","Phone")}: ${tel.value.trim()}`,
      `${t("Melhor contato","Best way to reach me")}: ${opt(f.querySelector('input[name="contato"]:checked'))}`,`${t("Onde moro","Where I live")}: ${$("#pais").selectedOptions[0].textContent}`,`${t("Melhor período","Best time")}: ${$("#periodo").selectedOptions[0].textContent}`,`${t("Idioma da sessão","Session language")}: ${$("#idioma").selectedOptions[0].textContent}`);
    const text=lines.join("\n");
    $("#summary").textContent=text;
    $("#waSend").href=wa(text);
    $("#doneMsg").textContent=t("Abra o WhatsApp com a mensagem já escrita e toque em enviar. Se preferir, copie o texto abaixo.","Open WhatsApp with the message already written and tap send. Or copy the text below.");
    if(CONFIG.email){
      fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONFIG.email)}`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
        body:JSON.stringify({_subject:`Novo pedido pelo site · ${caminho}`,_template:"box",_captcha:"false",mensagem:text,email:email.value.trim(),nome:nome.value.trim()})})
        .then(r=>{if(r.ok)$("#doneMsg").textContent=t("Uma cópia do pedido também foi enviada para Poliana Pillar por e-mail. Para agilizar, abra o WhatsApp com a mensagem pronta e toque em enviar.","A copy of your request was also emailed to Poliana Pillar. To speed things up, open WhatsApp with the message ready and tap send.")}).catch(()=>{});
    }
    const cal=$("#calWrap"); const link=(sv==="duvida"||$("#ligacao").checked)?CONFIG.agenda15:(CONFIG.agenda[sv]||"");
    if(link){cal.hidden=false;cal.innerHTML=`<a class="btn btn-line" href="${esc(link)}" target="_blank" rel="noopener">${t("Escolher um horário na agenda","Pick a time on the calendar")}</a>`}else cal.hidden=true;
    f.hidden=true;$("#done").hidden=false;$("#done").focus();
    $("#agendar").scrollIntoView({behavior:reduce?"auto":"smooth"});
  });
  $("#copySum").addEventListener("click",()=>copy($("#summary").textContent));
  $("#again").addEventListener("click",()=>{book.hidden=false;$("#done").hidden=true});
  HOOKS.push(()=>{buildSvcOpts();const sel=document.querySelector('input[name="servico"]:checked');if(sel)renderSvc(sel.value)});
  const want=new URLSearchParams(location.search).get("c");
  if(want) HOOKS.push(()=>{if(!document.querySelector('input[name="servico"]:checked')){const r=$("#svc_"+want);if(r){r.checked=true;renderSvc(want)}}});
  addEventListener("scroll",()=>{const fr=$("#formWrap").getBoundingClientRect();$("#waFloat").classList.toggle("hide",fr.top<innerHeight*.6&&fr.bottom>0)},{passive:true});
}

/* ===================== MOVIMENTO ===================== */
if(!reduce && "IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -10% 0px"});
  $$(".rv").forEach(el=>io.observe(el));
}else $$(".rv").forEach(el=>el.classList.add("in"));

/* bolhas subindo no fundo do mar (bloco "procurando por você") */
const bub=$("#bubbles");
if(bub && !reduce){
  const cx=bub.getContext("2d");let W,H,B=[],run=false;
  const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=bub.width=bub.clientWidth*d;H=bub.height=bub.clientHeight*d};
  const mk=y=>({x:Math.random()*W,y:y??H+Math.random()*H*.3,r:(Math.random()*2.2+.6)*(W/1200+.5),s:Math.random()*.6+.25,w:Math.random()*6.28,a:Math.random()*.5+.25});
  size();for(let i=0;i<90;i++)B.push(mk(Math.random()*H));
  addEventListener("resize",size);
  function frame(){if(!run)return;cx.clearRect(0,0,W,H);
    for(const b of B){b.y-=b.s*(H/700);b.w+=.02;const x=b.x+Math.sin(b.w)*6;
      cx.beginPath();cx.arc(x,b.y,b.r,0,6.283);cx.fillStyle=`rgba(230,242,248,${b.a})`;cx.fill();
      if(b.y<-10)Object.assign(b,mk())}
    requestAnimationFrame(frame)}
  new IntersectionObserver(es=>{const on=es[0].isIntersecting;if(on&&!run){run=true;frame()}else if(!on)run=false}).observe(bub);
}

applyLang();
