/* Grammaire par thème, conjugaison et verbes irréguliers.
   EN_GRAM_TOPICS : fiches de cours + exercices.
     q  : QCM  [phrase avec ___, [options], index bonne réponse, explication FR]
     cj : à écrire [phrase avec ___, "indice (verbe à conjuguer)", [réponses acceptées], explication FR]
   EN_IRREG : [base, prétérit, participe passé, traduction FR, niveau] */
window.EN_GRAM_TOPICS = [
  {
    id: "present", lvl: "A2", title: "Présent simple ou présent continu",
    lesson: [
      "Présent simple : habitudes, vérités générales, horaires. I work in QA. Water boils at 100 °C.",
      "Présent continu (be + -ing) : action en cours maintenant ou situation temporaire. I'm reviewing the protocol right now.",
      "Verbes d'état (know, believe, want, need, belong, seem) : presque jamais en -ing. On dit I know, pas I'm knowing.",
      "À la 3e personne du singulier, on ajoute -s : she checks, it works. À la négation : he doesn't check (sans -s sur le verbe)."
    ],
    ex: [["She usually checks the logbook every morning.", "Elle vérifie le registre tous les matins, en général."], ["We're running the cleaning validation this week.", "Nous faisons la validation de nettoyage cette semaine."]],
    q: [
      ["The line ___ twelve thousand vials per hour.", ["fills", "is filling", "fill", "filling"], 0, "Capacité habituelle, vérité générale : présent simple, avec -s à la 3e personne."],
      ["Be quiet, the auditor ___ to the QA manager.", ["talks", "is talking", "talk", "has talk"], 1, "Action en cours au moment où l'on parle : présent continu."],
      ["I ___ what you mean, but the SOP says otherwise.", ["am knowing", "know", "knows", "am know"], 1, "Know est un verbe d'état : pas de forme en -ing."],
      ["He ___ usually work on Fridays.", ["don't", "doesn't", "isn't", "not"], 1, "Négation au présent simple, 3e personne : doesn't + base verbale."],
      ["This month we ___ from home because of the renovation.", ["work", "are working", "works", "worked"], 1, "Situation temporaire : présent continu."]
    ],
    cj: [
      ["Our site ___ about two hundred people.", "employ", ["employs"], "Vérité générale, 3e personne : employs."],
      ["Look, the alarm ___ again.", "flash", ["is flashing", "'s flashing"], "Action en cours : is flashing."],
      ["She ___ coffee in the morning.", "not / drink", ["doesn't drink", "does not drink"], "Négation, 3e personne : doesn't drink."],
      ["She ___ from home today because of the strike.", "work", ["is working", "'s working"], "Situation temporaire, aujourd'hui : is working."]
    ]
  },
  {
    id: "past", lvl: "A2", title: "Prétérit simple ou continu",
    lesson: [
      "Prétérit simple : action terminée à un moment précis du passé. We released the batch yesterday.",
      "Prétérit continu (was/were + -ing) : action en cours dans le passé, souvent interrompue. I was writing the report when the power went off.",
      "Mots typiques du prétérit simple : yesterday, last week, in 2019, ago, when (moment précis).",
      "Les verbes irréguliers ont leur propre prétérit : go → went, write → wrote. Voir la liste des verbes irréguliers."
    ],
    ex: [["We installed the new autoclave last month.", "Nous avons installé le nouvel autoclave le mois dernier."], ["I was checking the temperature when the alarm went off.", "Je vérifiais la température quand l'alarme s'est déclenchée."]],
    q: [
      ["The inspectors ___ on Monday and left on Thursday.", ["arrived", "were arriving", "have arrived", "arrive"], 0, "Actions terminées, moment précis : prétérit simple."],
      ["While we ___ the pump, the supervisor called.", ["inspected", "were inspecting", "inspect", "have inspected"], 1, "Action longue interrompue : prétérit continu."],
      ["I ___ the email two hours ago.", ["sent", "have sent", "was sending", "send"], 0, "Ago = moment précis du passé : prétérit simple."],
      ["What ___ you doing at 10 a.m. yesterday?", ["did", "were", "was", "are"], 1, "Action en cours à une heure précise du passé : were + -ing."],
      ["She ___ the meeting because she was ill.", ["didn't attend", "wasn't attend", "didn't attended", "not attended"], 0, "Négation au prétérit : didn't + base verbale (jamais didn't attended)."]
    ],
    cj: [
      ["We ___ the deviation last Friday.", "close", ["closed"], "Prétérit régulier : closed."],
      ["She ___ the report in one afternoon.", "write", ["wrote"], "Write est irrégulier : wrote."],
      ["They ___ lunch when I arrived.", "have", ["were having"], "Action en cours interrompue : were having."],
      ["I ___ the protocol, I'm sorry.", "not / read", ["didn't read", "did not read"], "Négation au prétérit : didn't read."]
    ]
  },
  {
    id: "perfect", lvl: "B1", title: "Present perfect ou prétérit",
    lesson: [
      "Present perfect (have/has + participe passé) : lien entre passé et présent, sans moment précis. I've finished the IQ. (c'est fait, ça compte maintenant)",
      "Prétérit : moment précis et terminé. I finished the IQ yesterday.",
      "Avec for et since pour une durée qui continue jusqu'à maintenant : I've worked here for five years / since 2019. Le français dit « je travaille ici depuis », l'anglais dit « I have worked ».",
      "Mots typiques du present perfect : already, yet, just, ever, never, so far, this week (pas encore finie)."
    ],
    ex: [["I've worked in validation since 2018.", "Je travaille dans la validation depuis 2018."], ["Have you ever been audited by the FDA?", "Avez-vous déjà été inspecté par la FDA ?"]],
    q: [
      ["I ___ here for six years.", ["work", "am working", "have worked", "worked"], 2, "Durée jusqu'à maintenant avec for : present perfect, pas le présent comme en français."],
      ["We ___ the protocol last week.", ["have approved", "approved", "approve", "had approve"], 1, "Last week = moment précis terminé : prétérit."],
      ["Has the QA team ___ the report yet?", ["sign", "signed", "signing", "signs"], 1, "Present perfect : has + participe passé (signed)."],
      ["She has ___ left, you just missed her.", ["yet", "just", "since", "ago"], 1, "Just = il y a un instant, avec le present perfect."],
      ["How long ___ you known the supplier?", ["do", "are", "have", "did"], 2, "Durée jusqu'à maintenant : How long have you known…"],
      ["I've never ___ to Boston.", ["went", "go", "been", "gone to"], 2, "Expérience : have been (to) = être allé et revenu."]
    ],
    cj: [
      ["We ___ three deviations so far this month.", "raise", ["have raised", "'ve raised"], "So far : present perfect."],
      ["She ___ in Lyon since 2015.", "live", ["has lived", "'s lived", "has been living"], "Since + durée qui continue : present perfect."],
      ["I ___ the SOP yet.", "not / read", ["haven't read", "have not read"], "Négation + yet : haven't read."],
      ["They ___ the audit in March.", "finish", ["finished"], "In March = moment précis : prétérit."]
    ]
  },
  {
    id: "future", lvl: "B1", title: "Le futur : will, going to, présent continu",
    lesson: [
      "Will : décision prise sur le moment, promesse, prévision. I'll send it now. It will probably rain.",
      "Be going to : intention déjà décidée ou prévision fondée sur un signe présent. We're going to replace the pump. Look at the clouds, it's going to rain.",
      "Présent continu : rendez-vous ou plan organisé. I'm meeting the supplier on Tuesday.",
      "Présent simple : horaires officiels. The train leaves at 7:15.",
      "Après when, as soon as, before, until, if : présent, jamais will. I'll call you when I arrive."
    ],
    ex: [["I'll check it and get back to you.", "Je vérifie et je reviens vers vous."], ["We're going to upgrade the software next year.", "Nous allons mettre à jour le logiciel l'an prochain."]],
    q: [
      ["The phone is ringing. — OK, I ___ get it.", ["am going to", "will", "am", "would"], 1, "Décision prise sur le moment : will."],
      ["I'll call you as soon as the results ___.", ["will arrive", "arrive", "arrived", "are arriving to"], 1, "Après as soon as : présent, pas will."],
      ["We ___ the new line in June, it's all planned.", ["start", "are going to start", "will starting", "starts"], 1, "Intention déjà décidée : be going to."],
      ["My flight ___ at 6:40 tomorrow.", ["leaves", "will leaving", "is leave", "leave"], 0, "Horaire officiel : présent simple."],
      ["I ___ the auditor at the airport on Monday.", ["meet", "am meeting", "will meeting", "meeting"], 1, "Rendez-vous organisé : présent continu."]
    ],
    cj: [
      ["Don't worry, I ___ the file before noon.", "send", ["will send", "'ll send"], "Promesse : will send."],
      ["We'll start when everybody ___.", "arrive", ["arrives"], "Après when : présent (arrives)."],
      ["Look at that leak! The tank ___ overflow.", "go", ["is going to", "'s going to"], "Signe présent : is going to."]
    ]
  },
  {
    id: "cond1", lvl: "B1", title: "Conditionnels 0, 1 et 2",
    lesson: [
      "Type 0 (toujours vrai) : If + présent, présent. If you heat water to 100 °C, it boils.",
      "Type 1 (possible, réel) : If + présent, will + verbe. If the test fails, we'll open a deviation. Jamais will après if.",
      "Type 2 (imaginaire ou peu probable maintenant) : If + prétérit, would + verbe. If I had more time, I would learn Spanish.",
      "Au type 2, on dit souvent If I were (même avec I/he/she) : If I were you, I'd escalate it.",
      "Unless = if… not. We won't release the batch unless QA approves it."
    ],
    ex: [["If the temperature goes above 8 °C, the alarm will sound.", "Si la température dépasse 8 °C, l'alarme sonnera."], ["If I were you, I would call the supplier.", "À votre place, j'appellerais le fournisseur."]],
    q: [
      ["If the batch ___ the test, we'll release it.", ["will pass", "passes", "passed", "would pass"], 1, "Type 1 : if + présent, jamais will après if."],
      ["If I ___ the budget, I would buy a new isolator.", ["have", "had", "would have", "will have"], 1, "Type 2 : if + prétérit."],
      ["If I ___ you, I'd ask for a second quote.", ["am", "was been", "were", "be"], 2, "If I were you : forme figée du conseil."],
      ["We won't sign ___ they change the terms.", ["if", "unless", "when", "except"], 1, "Unless = sauf si."],
      ["If you mix these two products, they ___.", ["react", "would react", "reacted", "will reacting"], 0, "Type 0, vérité générale : présent, présent."]
    ],
    cj: [
      ["If it rains, we ___ the visit.", "cancel", ["will cancel", "'ll cancel"], "Type 1 : will + base."],
      ["If we ___ more staff, we would finish earlier.", "have", ["had"], "Type 2 : prétérit après if."],
      ["She would accept the job if they ___ her more.", "pay", ["paid"], "Type 2 : paid."]
    ]
  },
  {
    id: "cond3", lvl: "B2", title: "Conditionnel 3 et conditionnel mixte",
    lesson: [
      "Type 3 (passé imaginaire, regret) : If + had + participe passé, would have + participe passé. If we had calibrated the probe, we would have detected the drift.",
      "Mixte : condition passée, conséquence présente. If I had studied medicine, I would be a doctor now.",
      "À l'oral : would have devient would've (« woodov »), had devient 'd. If I'd known, I would've told you.",
      "Could have / might have à la place de would have : possibilité. We could have avoided the delay."
    ],
    ex: [["If we had checked the filter, we would have avoided the deviation.", "Si nous avions vérifié le filtre, nous aurions évité la déviation."], ["If I'd known, I would've called you.", "Si j'avais su, je vous aurais appelé."]],
    q: [
      ["If they ___ the alarm, they would have stopped the line.", ["heard", "had heard", "would hear", "have heard"], 1, "Type 3 : if + had + participe passé."],
      ["If we had ordered earlier, we ___ the parts now.", ["would have", "would have had", "had", "will have"], 0, "Mixte : passé → conséquence présente (now) : would + base."],
      ["I would have helped you if you ___ me.", ["asked", "had asked", "would ask", "have asked"], 1, "Type 3 : had asked."],
      ["We ___ avoided the recall with better controls.", ["could have", "could", "can have", "should"], 0, "Possibilité dans le passé : could have + participe passé."]
    ],
    cj: [
      ["If you had told me, I ___ you.", "help", ["would have helped", "would've helped"], "Type 3 : would have helped."],
      ["If she ___ the train, she would be here now.", "not / miss", ["hadn't missed", "had not missed"], "Mixte : condition passée négative, hadn't missed."]
    ]
  },
  {
    id: "passive", lvl: "B2", title: "La voix passive",
    lesson: [
      "Passif = be (au bon temps) + participe passé. Très courant en anglais technique et réglementaire.",
      "The batch is released by QA. (présent) The batch was released yesterday. (prétérit) The batch has been released. (present perfect) The batch will be released. (futur)",
      "Avec un modal : must be signed, should be reviewed, can be cleaned.",
      "Le français utilise souvent « on » : on a modifié la procédure = the procedure has been changed."
    ],
    ex: [["All deviations must be investigated within thirty days.", "Toutes les déviations doivent être investiguées sous trente jours."], ["The equipment was qualified last year.", "L'équipement a été qualifié l'an dernier."]],
    q: [
      ["The report ___ by the QA manager yesterday.", ["signed", "was signed", "has signed", "is signing"], 1, "Passif au prétérit : was signed."],
      ["All changes must ___ in the logbook.", ["record", "be recorded", "recorded", "being recorded"], 1, "Modal + passif : must be recorded."],
      ["The software ___ since January.", ["has been used", "is used", "was using", "uses"], 0, "Since : present perfect au passif, has been used."],
      ["The filters ___ every six months.", ["replace", "are replaced", "are replacing", "replaced"], 1, "Habitude au passif : are replaced."],
      ["A new SOP ___ next week.", ["will issue", "will be issued", "is issue", "issues"], 1, "Futur passif : will be issued."]
    ],
    cj: [
      ["The samples ___ to the lab this morning.", "send", ["were sent"], "Passif prétérit : were sent."],
      ["The protocol ___ by QA, so we can start.", "approve (present perfect passif)", ["has been approved", "'s been approved"], "Present perfect passif : has been approved."],
      ["Gloves must ___ at all times.", "wear", ["be worn"], "Modal + passif : be worn (wear, wore, worn)."]
    ]
  },
  {
    id: "reported", lvl: "B2", title: "Le discours indirect",
    lesson: [
      "On recule les temps après un verbe au passé : « I am tired » → She said (that) she was tired.",
      "Présent → prétérit, present perfect et prétérit → past perfect, will → would, can → could.",
      "Say / tell : tell est suivi de la personne. He told me that… / He said that… (jamais said me).",
      "Questions indirectes : ordre sujet + verbe, sans do. He asked where the lab was. (pas where was the lab)",
      "Ordres : tell/ask someone to do. She asked me to send the file."
    ],
    ex: [["He said that the batch would be ready on Monday.", "Il a dit que le lot serait prêt lundi."], ["She asked me where the meeting room was.", "Elle m'a demandé où était la salle de réunion."]],
    q: [
      ["She ___ me that the test had failed.", ["said", "told", "spoke", "asked"], 1, "Tell + personne : she told me."],
      ["He asked me where ___.", ["was the lab", "the lab was", "is the lab", "did the lab be"], 1, "Question indirecte : sujet + verbe (the lab was)."],
      ["\"I will call you.\" → He said he ___ call me.", ["will", "would", "can", "is"], 1, "Will devient would."],
      ["The manager asked us ___ the meeting room.", ["leave", "to leave", "leaving", "that we leave"], 1, "Demande indirecte : ask someone to do."],
      ["\"We have finished.\" → They said they ___.", ["finished", "have finished", "had finished", "were finishing"], 2, "Present perfect devient past perfect."]
    ],
    cj: [
      ["\"I am busy.\" → She said she ___ busy.", "be", ["was"], "Présent → prétérit : was."],
      ["\"Can you help?\" → He asked if I ___ help.", "can", ["could"], "Can → could."]
    ]
  },
  {
    id: "modals", lvl: "B2", title: "Les modaux : obligation, conseil, déduction",
    lesson: [
      "Obligation : must (règle, avis personnel), have to (obligation extérieure). Absence d'obligation : don't have to. Interdiction : mustn't.",
      "Conseil : should / ought to. You should update the SOP.",
      "Déduction au présent : must (quasi sûr), might/may/could (possible), can't (impossible). The lights are off, they must have left.",
      "Déduction au passé : must have / might have / can't have + participe passé. He can't have seen the email, he was on holiday.",
      "Reproche ou regret : should have + participe passé. We should have tested it earlier."
    ],
    ex: [["You don't have to come, it's optional.", "Vous n'êtes pas obligé de venir, c'est facultatif."], ["She must have forgotten the meeting.", "Elle a dû oublier la réunion."]],
    q: [
      ["You ___ wear jewellery in the cleanroom. It's forbidden.", ["don't have to", "mustn't", "needn't", "shouldn't to"], 1, "Interdiction : mustn't. Don't have to = pas obligé."],
      ["It's optional, you ___ attend.", ["mustn't", "don't have to", "can't", "shouldn't"], 1, "Absence d'obligation : don't have to."],
      ["He's not answering. He ___ be in a meeting.", ["must", "can't", "should", "has to"], 0, "Déduction quasi certaine : must."],
      ["She ___ have sent it, the server was down all day.", ["must", "can't", "should", "might"], 1, "Impossibilité dans le passé : can't have."],
      ["We ___ have checked the calibration before the run.", ["should", "must", "would", "can"], 0, "Regret, reproche : should have + participe passé."]
    ],
    cj: [
      ["You look tired. You ___ go home.", "conseil", ["should", "ought to"], "Conseil : should (ou ought to)."],
      ["The door is open. Someone ___ it.", "déduction : open (passé)", ["must have opened"], "Déduction passée quasi sûre : must have opened."]
    ]
  },
  {
    id: "gerund", lvl: "B2", title: "Gérondif (-ing) ou infinitif (to)",
    lesson: [
      "+ -ing : enjoy, avoid, finish, mind, suggest, consider, keep, look forward to, be used to. I look forward to hearing from you.",
      "+ to : want, decide, plan, hope, agree, refuse, manage, need, would like. We decided to postpone the audit.",
      "Après une préposition : toujours -ing. Before starting, after leaving, instead of waiting.",
      "Changement de sens : stop doing (arrêter de faire) / stop to do (s'arrêter pour faire). Remember doing (se souvenir d'avoir fait) / remember to do (penser à faire)."
    ],
    ex: [["I look forward to hearing from you.", "Dans l'attente de votre réponse."], ["Remember to sign the logbook.", "Pensez à signer le registre."]],
    q: [
      ["We look forward to ___ you in Lyon.", ["see", "seeing", "to see", "seen"], 1, "Look forward to + -ing (to est ici une préposition)."],
      ["They decided ___ the project.", ["postponing", "to postpone", "postpone", "postponed"], 1, "Decide + to."],
      ["Would you mind ___ the window?", ["to close", "closing", "close", "closed"], 1, "Mind + -ing."],
      ["Please remember ___ the door when you leave.", ["locking", "to lock", "lock", "locked"], 1, "Remember to = penser à faire (avant)."],
      ["He avoided ___ the question.", ["to answer", "answering", "answer", "answered"], 1, "Avoid + -ing."],
      ["Before ___ the line, check the clearance.", ["start", "to start", "starting", "started"], 2, "Après une préposition : -ing."]
    ],
    cj: [
      ["I suggest ___ the supplier directly.", "call", ["calling"], "Suggest + -ing."],
      ["She managed ___ the issue in one day.", "fix", ["to fix"], "Manage + to."]
    ]
  },
  {
    id: "relative", lvl: "B1", title: "Les relatives : who, which, that, whose, where",
    lesson: [
      "Who : personnes. The engineer who wrote the protocol.",
      "Which : choses. The pump which failed. That peut remplacer who ou which dans les relatives essentielles.",
      "Whose : dont (possession). The supplier whose delivery was late.",
      "Where : lieu. The room where we store the samples.",
      "Avec des virgules (information en plus), jamais that : My manager, who is French, approved it."
    ],
    ex: [["The supplier whose shipment was late called this morning.", "Le fournisseur dont la livraison était en retard a appelé ce matin."], ["This is the room where we keep the reference standards.", "Voici la salle où nous gardons les étalons de référence."]],
    q: [
      ["The technician ___ fixed the pump is new.", ["which", "who", "whose", "where"], 1, "Personne : who."],
      ["That's the company ___ CEO resigned.", ["who", "which", "whose", "that"], 2, "Possession (dont le PDG) : whose."],
      ["The warehouse ___ we store raw materials is full.", ["which", "where", "who", "whose"], 1, "Lieu : where."],
      ["Our site, ___ opened in 1998, has 300 staff.", ["that", "which", "who", "where"], 1, "Avec virgules : which, jamais that."]
    ],
    cj: [
      ["The report ___ you sent me is incomplete.", "relatif (chose)", ["which", "that"], "Chose : which ou that."],
      ["She's the auditor ___ found the gap.", "relatif (personne)", ["who", "that"], "Personne : who ou that."]
    ]
  },
  {
    id: "articles", lvl: "B1", title: "Les articles : a, an, the ou rien",
    lesson: [
      "Pas d'article pour parler en général au pluriel ou des indénombrables : Engineers like data. Quality matters. (le français dit « les ingénieurs », « la qualité »)",
      "The : chose précise ou déjà connue. The engineers in my team. The quality of this batch.",
      "A / an : un parmi d'autres, première mention. An is used before a vowel sound: an hour, an SOP, a user.",
      "Pas d'article : noms de pays (France), langues, repas, at work, by email. Mais the United States, the UK."
    ],
    ex: [["Safety is our first priority.", "La sécurité est notre première priorité."], ["I sent you an email about the meeting.", "Je vous ai envoyé un e-mail à propos de la réunion."]],
    q: [
      ["___ quality is everyone's responsibility.", ["The", "A", "—", "An"], 2, "Notion générale : pas d'article."],
      ["Can you send me ___ SOP for cleaning?", ["a", "an", "the", "—"], 2, "SOP précise et connue : the. (Pour une SOP quelconque : an SOP, car on prononce « èss »)"],
      ["It took ___ hour to fix.", ["a", "an", "the", "—"], 1, "Hour commence par un son voyelle : an hour."],
      ["She works in ___ United States.", ["—", "a", "the", "an"], 2, "The United States, the UK : avec the."],
      ["I usually go to work by ___ train.", ["the", "a", "—", "an"], 2, "By + moyen de transport : pas d'article."]
    ],
    cj: []
  },
  {
    id: "prepositions", lvl: "A2", title: "Prépositions de temps et de lieu",
    lesson: [
      "At : heure, moment précis, lieu précis. At 9 a.m., at night, at the weekend (UK), at the airport.",
      "On : jours et dates. On Monday, on 3 May, on time (à l'heure).",
      "In : mois, années, saisons, durées, espaces fermés. In June, in 2024, in two weeks, in the lab, in time (à temps).",
      "For : durée (for three hours). Since : point de départ (since Monday). During : pendant (during the audit).",
      "By : au plus tard. Send it by Friday. Until : jusqu'à (continu). I'll be here until six."
    ],
    ex: [["Please send the report by Friday.", "Merci d'envoyer le rapport d'ici vendredi."], ["The audit starts on Monday at nine.", "L'audit commence lundi à neuf heures."]],
    q: [
      ["The meeting is ___ Tuesday.", ["in", "at", "on", "by"], 2, "Jour : on."],
      ["I need the results ___ Friday at the latest.", ["until", "by", "since", "for"], 1, "Au plus tard : by."],
      ["She's been here ___ 8 a.m.", ["for", "since", "from", "at"], 1, "Point de départ : since."],
      ["We'll be in Boston ___ two weeks.", ["since", "for", "during", "by"], 1, "Durée : for."],
      ["The plant closes ___ August.", ["on", "at", "in", "by"], 2, "Mois : in."]
    ],
    cj: []
  },
  {
    id: "usedto", lvl: "B2", title: "Used to, be used to, get used to",
    lesson: [
      "Used to + base : habitude passée terminée. I used to smoke. (je fumais avant)",
      "Be used to + -ing : être habitué à. I'm used to working night shifts.",
      "Get used to + -ing : s'habituer à. You'll get used to wearing the gown.",
      "Question et négation : Did you use to…? I didn't use to… (sans d)."
    ],
    ex: [["We used to print every record.", "Avant, on imprimait chaque enregistrement."], ["I'm used to working in English.", "J'ai l'habitude de travailler en anglais."]],
    q: [
      ["I ___ work in Paris, but now I live in Lyon.", ["used to", "am used to", "use to", "get used to"], 0, "Habitude passée terminée : used to + base."],
      ["She's used to ___ early.", ["get up", "getting up", "got up", "gets up"], 1, "Be used to + -ing."],
      ["Did you ___ travel a lot?", ["used to", "use to", "using to", "uses to"], 1, "Question : did you use to (sans d)."],
      ["It took me months to get used to ___ on the left.", ["drive", "driving", "drove", "drives"], 1, "Get used to + -ing."]
    ],
    cj: [
      ["I ___ like coffee, but now I love it.", "not / used to", ["didn't use to", "did not use to"], "Négation : didn't use to."]
    ]
  },
  {
    id: "wish", lvl: "C1", title: "Wish, if only, I'd rather",
    lesson: [
      "Regret sur le présent : wish + prétérit. I wish I had more time. (j'aimerais avoir)",
      "Regret sur le passé : wish + past perfect. I wish I had studied harder. (j'aurais aimé)",
      "Agacement, souhait que quelqu'un change : wish + would. I wish he would stop interrupting.",
      "If only = version plus forte de wish. I'd rather you + prétérit : I'd rather you didn't share it."
    ],
    ex: [["I wish I had known about the change earlier.", "J'aurais aimé être au courant du changement plus tôt."], ["I'd rather you sent it today.", "Je préférerais que vous l'envoyiez aujourd'hui."]],
    q: [
      ["I wish I ___ more time to study.", ["have", "had", "would have", "will have"], 1, "Regret présent : wish + prétérit."],
      ["I wish I ___ that email. It caused problems.", ["didn't send", "hadn't sent", "wouldn't send", "don't send"], 1, "Regret passé : wish + past perfect."],
      ["I wish they ___ stop changing the requirements.", ["will", "would", "had", "did"], 1, "Agacement : wish + would."],
      ["I'd rather you ___ this to anyone.", ["don't mention", "didn't mention", "not mention", "won't mention"], 1, "I'd rather you + prétérit."]
    ],
    cj: [
      ["If only I ___ the deadline!", "not / miss", ["hadn't missed", "had not missed"], "Regret passé : hadn't missed."]
    ]
  },
  {
    id: "inversion", lvl: "C1", title: "Inversion et structures emphatiques",
    lesson: [
      "Après un adverbe négatif en tête de phrase, on inverse comme une question : Never have I seen such a clean site. Not only did they fail, they also hid it.",
      "Autres déclencheurs : rarely, seldom, hardly… when, no sooner… than, under no circumstances, only then.",
      "Conditionnel soutenu sans if : Had I known (= if I had known), Should you need help (= if you need), Were it not for…",
      "Phrases clivées pour insister : What we need is more data. It was the supplier who made the mistake."
    ],
    ex: [["Under no circumstances should the door be left open.", "En aucun cas la porte ne doit rester ouverte."], ["Should you have any questions, please contact me.", "Si vous avez des questions, n'hésitez pas à me contacter."]],
    q: [
      ["Never ___ such a well-organised audit.", ["I have seen", "have I seen", "I saw", "did I saw"], 1, "Never en tête : inversion have I seen."],
      ["___ you need anything, just let me know.", ["Should", "Would", "If would", "Had"], 0, "Should you need = if you need (soutenu)."],
      ["___ I known, I would have told you.", ["If", "Had", "Have", "Would"], 1, "Had I known = if I had known."],
      ["Not only ___ late, but they also sent the wrong parts.", ["they were", "were they", "they are", "did they were"], 1, "Not only en tête : inversion were they."],
      ["___ we need is a clear timeline.", ["That", "Which", "What", "It"], 2, "Phrase clivée : What we need is…"]
    ],
    cj: []
  },
  {
    id: "causative", lvl: "C1", title: "Faire faire : have / get something done",
    lesson: [
      "Have something done : faire faire par quelqu'un (souvent un service). We had the HVAC serviced last week.",
      "Get something done : même sens, plus courant à l'oral. I need to get my laptop fixed.",
      "Have someone do something : We had the vendor repeat the test. Get someone to do something : I got IT to reset my password.",
      "Make someone do : obliger. They made us redo the whole validation."
    ],
    ex: [["We had the balances calibrated by an external lab.", "Nous avons fait étalonner les balances par un laboratoire externe."], ["I'll get IT to reset your access.", "Je vais demander à l'informatique de réinitialiser votre accès."]],
    q: [
      ["We're having the cleanroom ___ next month.", ["requalify", "requalified", "requalifying", "to requalify"], 1, "Have something + participe passé."],
      ["I got the technician ___ the pump.", ["check", "to check", "checked", "checking"], 1, "Get someone to do."],
      ["The auditor made us ___ the whole section.", ["to rewrite", "rewrite", "rewriting", "rewritten"], 1, "Make someone + base verbale (sans to)."]
    ],
    cj: [
      ["I need to get my car ___.", "repair", ["repaired"], "Get something + participe passé."]
    ]
  }
];

window.EN_IRREG = [
  ["be", "was / were", "been", "être", "A2"], ["have", "had", "had", "avoir", "A2"], ["do", "did", "done", "faire", "A2"],
  ["go", "went", "gone", "aller", "A2"], ["get", "got", "got (US: gotten)", "obtenir, devenir", "A2"], ["make", "made", "made", "fabriquer, faire", "A2"],
  ["say", "said", "said", "dire", "A2"], ["tell", "told", "told", "raconter, dire à", "A2"], ["see", "saw", "seen", "voir", "A2"],
  ["come", "came", "come", "venir", "A2"], ["take", "took", "taken", "prendre", "A2"], ["give", "gave", "given", "donner", "A2"],
  ["know", "knew", "known", "savoir, connaître", "A2"], ["think", "thought", "thought", "penser", "A2"], ["find", "found", "found", "trouver", "A2"],
  ["write", "wrote", "written", "écrire", "A2"], ["read", "read", "read", "lire (prétérit prononcé « red »)", "A2"], ["speak", "spoke", "spoken", "parler", "A2"],
  ["buy", "bought", "bought", "acheter", "A2"], ["pay", "paid", "paid", "payer", "A2"], ["send", "sent", "sent", "envoyer", "A2"],
  ["leave", "left", "left", "partir, laisser", "A2"], ["meet", "met", "met", "rencontrer", "A2"], ["put", "put", "put", "mettre", "A2"],
  ["run", "ran", "run", "courir, faire tourner", "A2"], ["sit", "sat", "sat", "s'asseoir", "A2"], ["stand", "stood", "stood", "être debout", "A2"],
  ["eat", "ate", "eaten", "manger", "A2"], ["drink", "drank", "drunk", "boire", "A2"], ["sleep", "slept", "slept", "dormir", "A2"],
  ["begin", "began", "begun", "commencer", "B1"], ["break", "broke", "broken", "casser, tomber en panne", "B1"], ["bring", "brought", "brought", "apporter", "B1"],
  ["build", "built", "built", "construire", "B1"], ["choose", "chose", "chosen", "choisir", "B1"], ["drive", "drove", "driven", "conduire", "B1"],
  ["fall", "fell", "fallen", "tomber", "B1"], ["feel", "felt", "felt", "ressentir", "B1"], ["fly", "flew", "flown", "voler (avion)", "B1"],
  ["forget", "forgot", "forgotten", "oublier", "B1"], ["grow", "grew", "grown", "grandir, croître", "B1"], ["hold", "held", "held", "tenir", "B1"],
  ["keep", "kept", "kept", "garder", "B1"], ["lead", "led", "led", "mener, diriger", "B1"], ["learn", "learnt / learned", "learnt / learned", "apprendre", "B1"],
  ["lose", "lost", "lost", "perdre", "B1"], ["mean", "meant", "meant", "signifier", "B1"], ["set", "set", "set", "régler, fixer", "B1"],
  ["show", "showed", "shown", "montrer", "B1"], ["shut", "shut", "shut", "fermer", "B1"], ["spend", "spent", "spent", "dépenser, passer (du temps)", "B1"],
  ["understand", "understood", "understood", "comprendre", "B1"], ["wear", "wore", "worn", "porter (vêtement)", "B1"], ["win", "won", "won", "gagner", "B1"],
  ["throw", "threw", "thrown", "lancer, jeter", "B1"], ["teach", "taught", "taught", "enseigner", "B1"], ["catch", "caught", "caught", "attraper", "B1"],
  ["rise", "rose", "risen", "monter, augmenter", "B2"], ["arise", "arose", "arisen", "survenir", "B2"], ["bear", "bore", "borne", "supporter, porter", "B2"],
  ["bend", "bent", "bent", "plier, courber", "B2"], ["bind", "bound", "bound", "lier, relier", "B2"], ["bleed", "bled", "bled", "saigner, purger (circuit)", "B2"],
  ["breed", "bred", "bred", "élever, engendrer", "B2"], ["deal", "dealt", "dealt", "traiter, gérer", "B2"], ["draw", "drew", "drawn", "dessiner, tirer", "B2"],
  ["feed", "fed", "fed", "alimenter, nourrir", "B2"], ["forbid", "forbade", "forbidden", "interdire", "B2"], ["freeze", "froze", "frozen", "geler, congeler", "B2"],
  ["hang", "hung", "hung", "suspendre", "B2"], ["hide", "hid", "hidden", "cacher", "B2"], ["lay", "laid", "laid", "poser", "B2"],
  ["lie", "lay", "lain", "être allongé", "B2"], ["light", "lit", "lit", "allumer", "B2"], ["mislead", "misled", "misled", "induire en erreur", "B2"],
  ["overcome", "overcame", "overcome", "surmonter", "B2"], ["seek", "sought", "sought", "chercher", "B2"], ["shake", "shook", "shaken", "secouer", "B2"],
  ["shine", "shone", "shone", "briller", "B2"], ["shrink", "shrank", "shrunk", "rétrécir", "B2"], ["sink", "sank", "sunk", "couler", "B2"],
  ["spread", "spread", "spread", "répandre, étaler", "B2"], ["steal", "stole", "stolen", "voler (dérober)", "B2"], ["stick", "stuck", "stuck", "coller, rester bloqué", "B2"],
  ["strike", "struck", "struck", "frapper", "B2"], ["swear", "swore", "sworn", "jurer", "B2"], ["tear", "tore", "torn", "déchirer", "B2"],
  ["undergo", "underwent", "undergone", "subir", "B2"], ["undertake", "undertook", "undertaken", "entreprendre", "B2"], ["withdraw", "withdrew", "withdrawn", "retirer", "B2"],
  ["forecast", "forecast", "forecast", "prévoir", "C1"], ["foresee", "foresaw", "foreseen", "prévoir, anticiper", "C1"], ["outgrow", "outgrew", "outgrown", "devenir trop grand pour", "C1"],
  ["override", "overrode", "overridden", "outrepasser, forcer", "C1"], ["oversee", "oversaw", "overseen", "superviser", "C1"], ["uphold", "upheld", "upheld", "maintenir, confirmer", "C1"],
  ["withhold", "withheld", "withheld", "retenir, refuser de donner", "C1"], ["slide", "slid", "slid", "glisser", "C1"], ["sweep", "swept", "swept", "balayer", "C1"],
  ["weave", "wove", "woven", "tisser", "C1"], ["wind", "wound", "wound", "enrouler, remonter", "C1"], ["tread", "trod", "trodden", "marcher sur", "C1"]
];
