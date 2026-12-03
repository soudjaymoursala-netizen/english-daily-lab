/* Dialogues supplémentaires (lot 4), même format que data-dialogues.js. */
window.EN_DIALOGUES = (window.EN_DIALOGUES || []).concat([
  {
    id: "change-control", lvl: "C1", dom: "cqv", title: "Réunion du comité des changements",
    ctx: "Le responsable informatique (A) présente une mise à jour du logiciel de chromatographie. Vous (B) représentez la validation.",
    names: ["Paul, informatique", "Vous"],
    lines: [
      ["A", "The vendor has released a patch that fixes a security vulnerability. We'd like to install it next week.", "Le fournisseur a publié un correctif qui corrige une faille de sécurité. Nous aimerions l'installer la semaine prochaine."],
      ["B", "Does the patch touch any GxP functionality, like calculations or the audit trail?", "Le correctif touche-t-il des fonctions GxP, comme les calculs ou la piste d'audit ?"],
      ["A", "According to the release notes, it only affects the login module.", "D'après les notes de version, il ne concerne que le module de connexion."],
      ["B", "Then I'd suggest a targeted regression test on login, access rights and electronic signatures.", "Alors je propose un test de non-régression ciblé sur la connexion, les droits d'accès et les signatures électroniques."],
      ["A", "That sounds reasonable. How long would that take?", "Ça paraît raisonnable. Combien de temps faudrait-il ?"],
      ["B", "Two days, including the test report. We'll also need a rollback plan in case something goes wrong.", "Deux jours, rapport de test compris. Il nous faudra aussi un plan de retour arrière en cas de problème."],
      ["A", "We can restore the previous version from the backup within an hour.", "Nous pouvons restaurer la version précédente depuis la sauvegarde en moins d'une heure."],
      ["B", "Great. Let's document that in the change request and get QA's approval before Friday.", "Parfait. Documentons cela dans la demande de changement et obtenons l'approbation de l'AQ avant vendredi."]
    ],
    qs: [
      ["Pourquoi installer le correctif ?", ["Pour ajouter une fonction", "Pour corriger une faille de sécurité", "Pour changer les calculs", "Pour remplacer le serveur"], 1],
      ["Que propose la validation ?", ["Une revalidation complète", "Aucun test", "Un test de non-régression ciblé", "Un audit du fournisseur"], 2],
      ["En combien de temps peut-on revenir à l'ancienne version ?", ["Moins d'une heure", "Deux jours", "Une semaine", "Ce n'est pas possible"], 0]
    ]
  },
  {
    id: "inspection-interview", lvl: "C1", dom: "pharma", title: "Questions d'un inspecteur",
    ctx: "Un inspecteur (A) vous interroge (B) sur une déviation pendant une inspection.",
    names: ["Inspecteur", "Vous"],
    lines: [
      ["A", "I see this deviation was opened in March but closed only in August. Why did it take so long?", "Je vois que cette déviation a été ouverte en mars mais fermée seulement en août. Pourquoi cela a-t-il pris autant de temps ?"],
      ["B", "The investigation required external testing, and the laboratory needed six weeks to send the results.", "L'investigation nécessitait des analyses externes, et le laboratoire a mis six semaines à envoyer les résultats."],
      ["A", "Was the extension justified and approved?", "La prolongation a-t-elle été justifiée et approuvée ?"],
      ["B", "Yes. Each extension was documented with a rationale and approved by the QA manager. I can show you the records.", "Oui. Chaque prolongation a été documentée avec une justification et approuvée par le responsable AQ. Je peux vous montrer les enregistrements."],
      ["A", "Please do. And what was the root cause in the end?", "Je vous en prie. Et quelle a été la cause racine finalement ?"],
      ["B", "A gasket supplied with the wrong material. It was not compatible with the cleaning agent.", "Un joint fourni dans le mauvais matériau. Il n'était pas compatible avec l'agent de nettoyage."],
      ["A", "How do you make sure it won't happen again?", "Comment vous assurez-vous que cela ne se reproduira pas ?"],
      ["B", "We added a material certificate check at goods receipt and trained the warehouse team. The CAPA was verified as effective in October.", "Nous avons ajouté un contrôle du certificat matière à la réception et formé l'équipe du magasin. L'efficacité de la CAPA a été vérifiée en octobre."]
    ],
    qs: [
      ["Pourquoi la déviation a-t-elle duré si longtemps ?", ["Personne ne s'en occupait", "Il fallait des analyses externes", "L'inspecteur l'a demandé", "Le site était fermé"], 1],
      ["Quelle était la cause racine ?", ["Une erreur de formation", "Un joint dans le mauvais matériau", "Un problème de nettoyage manuel", "Un défaut de logiciel"], 1],
      ["Quand l'efficacité de la CAPA a-t-elle été vérifiée ?", ["En mars", "En août", "En octobre", "Pas encore"], 2]
    ]
  },
  {
    id: "walkdown", lvl: "B2", dom: "eng", title: "Inspection terrain d'une nouvelle installation",
    ctx: "Le chef de chantier (A) vous fait visiter (B) une nouvelle boucle d'eau purifiée avant la qualification.",
    names: ["Mike, chef de chantier", "Vous"],
    lines: [
      ["A", "So this is the new purified water loop. Installation finished on Friday.", "Voici la nouvelle boucle d'eau purifiée. L'installation s'est terminée vendredi."],
      ["B", "It looks good. Are the as-built drawings ready?", "Ça a l'air bien. Les plans de récolement sont prêts ?"],
      ["A", "Almost. We still have to add the last two valves.", "Presque. Il nous reste à ajouter les deux dernières vannes."],
      ["B", "I notice this pipe isn't sloped. Water could stay in it.", "Je remarque que ce tuyau n'est pas en pente. L'eau pourrait y stagner."],
      ["A", "Good catch. I'll add it to the punch list.", "Bien vu. Je l'ajoute à la liste de réserves."],
      ["B", "And what about the weld documentation?", "Et la documentation des soudures ?"],
      ["A", "All welds were inspected with a camera. The reports are in the turnover package.", "Toutes les soudures ont été inspectées à la caméra. Les rapports sont dans le dossier de remise."],
      ["B", "Perfect. Once the punch list is closed, we can start the IQ.", "Parfait. Dès que la liste de réserves sera levée, nous pourrons commencer la QI."]
    ],
    qs: [
      ["Qu'est-ce qui n'est pas encore terminé sur les plans ?", ["Les soudures", "Les deux dernières vannes", "La pente des tuyaux", "Le nom de la boucle"], 1],
      ["Quel problème remarquez-vous ?", ["Une fuite", "Un tuyau sans pente", "Une vanne cassée", "Une soudure manquante"], 1],
      ["Quand pourra commencer la QI ?", ["Vendredi", "Tout de suite", "Après la levée des réserves", "Après l'audit"], 2]
    ]
  },
  {
    id: "vendor-kickoff", lvl: "B2", dom: "cqv", title: "Lancement d'un projet avec un éditeur",
    ctx: "La cheffe de projet de l'éditeur (A) lance l'installation d'un nouveau logiciel. Vous (B) êtes responsable de la validation.",
    names: ["Julia, éditeur", "Vous"],
    lines: [
      ["A", "Welcome, everyone. Today we'd like to agree on the project plan and the responsibilities.", "Bienvenue à tous. Aujourd'hui, nous aimerions nous mettre d'accord sur le plan de projet et les responsabilités."],
      ["B", "Thanks. From our side, the key point is that we can reuse your testing documentation.", "Merci. De notre côté, le point clé est de pouvoir réutiliser votre documentation de test."],
      ["A", "Of course. We provide a validation package with the functional specification and test scripts.", "Bien sûr. Nous fournissons un dossier de validation avec la spécification fonctionnelle et les scripts de test."],
      ["B", "Great. We'll audit your quality system first, to decide how much we can rely on it.", "Très bien. Nous auditerons d'abord votre système qualité, pour décider jusqu'où nous pouvons nous appuyer dessus."],
      ["A", "No problem. Could we schedule the audit for early next month?", "Pas de problème. Pourrions-nous programmer l'audit en début de mois prochain ?"],
      ["B", "That works. In the meantime, we'll finalise the user requirements.", "Ça nous va. En attendant, nous finaliserons les exigences utilisateur."],
      ["A", "Perfect. We'll need them to configure the system anyway.", "Parfait. De toute façon, nous en aurons besoin pour configurer le système."],
      ["B", "I'll send the first draft by Friday.", "J'enverrai la première version d'ici vendredi."]
    ],
    qs: [
      ["Que souhaitez-vous réutiliser ?", ["Le serveur de l'éditeur", "La documentation de test de l'éditeur", "Un ancien logiciel", "Le budget"], 1],
      ["Pourquoi auditer l'éditeur ?", ["Pour négocier le prix", "Pour décider jusqu'où se fier à son système qualité", "Parce que l'inspecteur l'exige ce mois-ci", "Pour former l'équipe"], 1],
      ["Qu'enverrez-vous d'ici vendredi ?", ["Le rapport d'audit", "La première version des exigences utilisateur", "Le contrat", "Les scripts de test"], 1]
    ]
  },
  {
    id: "doctor", lvl: "B1", dom: "gen", title: "Chez le médecin",
    ctx: "Vous (B) êtes à l'étranger et consultez un médecin (A).",
    names: ["Médecin", "Vous"],
    lines: [
      ["A", "Good morning. What seems to be the problem?", "Bonjour. Qu'est-ce qui ne va pas ?"],
      ["B", "I've had a sore throat and a high temperature since Tuesday.", "J'ai mal à la gorge et beaucoup de fièvre depuis mardi."],
      ["A", "I see. Are you taking any medication at the moment?", "Je vois. Prenez-vous des médicaments en ce moment ?"],
      ["B", "Just some paracetamol, but it doesn't help much.", "Juste du paracétamol, mais ça n'aide pas beaucoup."],
      ["A", "Let me have a look. Open your mouth, please… It's a throat infection.", "Laissez-moi regarder. Ouvrez la bouche, s'il vous plaît… C'est une angine."],
      ["B", "Do I need antibiotics?", "J'ai besoin d'antibiotiques ?"],
      ["A", "Yes. Take one tablet three times a day for a week, after meals.", "Oui. Prenez un comprimé trois fois par jour pendant une semaine, après les repas."],
      ["B", "Thank you. Can I still fly home on Sunday?", "Merci. Est-ce que je peux quand même rentrer en avion dimanche ?"]
    ],
    qs: [
      ["Depuis quand êtes-vous malade ?", ["Depuis hier", "Depuis mardi", "Depuis une semaine", "Depuis dimanche"], 1],
      ["Quel est le diagnostic ?", ["Une grippe", "Une angine", "Une allergie", "Une otite"], 1],
      ["Comment prendre le traitement ?", ["Une fois par jour", "Deux comprimés le matin", "Trois fois par jour après les repas", "Seulement en cas de fièvre"], 2]
    ]
  },
  {
    id: "car-rental", lvl: "B1", dom: "travel", title: "Louer une voiture",
    ctx: "Vous (B) arrivez au comptoir de location (A) à l'aéroport.",
    names: ["Agent de location", "Vous"],
    lines: [
      ["A", "Hello, do you have a reservation?", "Bonjour, vous avez une réservation ?"],
      ["B", "Yes, it's under the name Moursala, for three days.", "Oui, au nom de Moursala, pour trois jours."],
      ["A", "Here it is. A compact car. Would you like to add full insurance?", "La voici. Une petite voiture. Souhaitez-vous ajouter l'assurance tous risques ?"],
      ["B", "How much does it cost?", "Combien ça coûte ?"],
      ["A", "Fifteen euros a day. Without it, the deposit is one thousand euros.", "Quinze euros par jour. Sans elle, la caution est de mille euros."],
      ["B", "OK, I'll take the insurance. Do I need to return the car with a full tank?", "D'accord, je prends l'assurance. Dois-je rendre la voiture avec le plein ?"],
      ["A", "Yes, please, or we'll charge you for the fuel. The car is in bay twelve.", "Oui, s'il vous plaît, sinon nous vous facturerons le carburant. La voiture est à l'emplacement douze."],
      ["B", "Great, thank you.", "Parfait, merci."]
    ],
    qs: [
      ["Pour combien de jours louez-vous ?", ["Deux", "Trois", "Quinze", "Douze"], 1],
      ["Combien coûte l'assurance ?", ["Quinze euros par jour", "Mille euros", "Cinquante euros", "Elle est gratuite"], 0],
      ["Que faut-il faire en rendant la voiture ?", ["La laver", "Faire le plein", "Payer la caution", "Appeler l'agence"], 1]
    ]
  },
  {
    id: "performance-review", lvl: "B2", dom: "pro", title: "Entretien annuel",
    ctx: "Votre responsable (A) fait votre entretien annuel avec vous (B).",
    names: ["Claire, responsable", "Vous"],
    lines: [
      ["A", "Overall, it's been a strong year. The qualification of the new line was delivered on time.", "Dans l'ensemble, c'est une très bonne année. La qualification de la nouvelle ligne a été livrée à temps."],
      ["B", "Thanks. It was a real team effort, especially during the last month.", "Merci. C'était vraiment un travail d'équipe, surtout le dernier mois."],
      ["A", "One area to work on is delegation. You sometimes take on too much yourself.", "Un point à travailler, c'est la délégation. Vous prenez parfois trop de choses sur vous."],
      ["B", "That's fair. I'll try to involve the junior engineers more.", "C'est juste. J'essaierai d'impliquer davantage les ingénieurs juniors."],
      ["A", "Good. What would you like to achieve next year?", "Bien. Qu'aimeriez-vous accomplir l'année prochaine ?"],
      ["B", "I'd like to lead a computer system validation project from start to finish.", "J'aimerais piloter un projet de validation de système informatisé du début à la fin."],
      ["A", "That's a good goal. The LIMS upgrade could be a perfect opportunity.", "C'est un bon objectif. La mise à jour du LIMS pourrait être une occasion parfaite."],
      ["B", "Great. I'd also like to improve my English, since the vendor is based in the US.", "Très bien. J'aimerais aussi améliorer mon anglais, puisque l'éditeur est aux États-Unis."]
    ],
    qs: [
      ["Quel point devez-vous améliorer ?", ["La ponctualité", "La délégation", "La rédaction", "La communication avec le client"], 1],
      ["Quel est votre objectif pour l'an prochain ?", ["Changer de service", "Piloter un projet de validation informatique", "Devenir manager", "Partir aux États-Unis"], 1],
      ["Pourquoi voulez-vous améliorer votre anglais ?", ["Pour une promotion", "Parce que l'éditeur est aux États-Unis", "Pour un voyage", "Pour un examen"], 1]
    ]
  },
  {
    id: "team-tension", lvl: "C1", dom: "pro", title: "Désaccord sur un planning",
    ctx: "Le chef de production (A) veut démarrer une ligne plus tôt. Vous (B) êtes responsable de la qualification.",
    names: ["Tom, production", "Vous"],
    lines: [
      ["A", "Honestly, I don't see why we can't start production on Monday. The line is running perfectly.", "Franchement, je ne vois pas pourquoi on ne peut pas démarrer la production lundi. La ligne tourne parfaitement."],
      ["B", "I understand the pressure, but the PQ isn't finished. We still have two runs to complete.", "Je comprends la pression, mais la QP n'est pas terminée. Il nous reste deux essais à réaliser."],
      ["A", "Can't we do them in parallel with commercial batches?", "On ne peut pas les faire en parallèle des lots commerciaux ?"],
      ["B", "Not without QA approval, and they'd have to accept the risk of releasing batches from an unqualified line.", "Pas sans l'accord de l'AQ, et elle devrait accepter le risque de libérer des lots d'une ligne non qualifiée."],
      ["A", "So what do you suggest? We're losing money every day.", "Alors que proposez-vous ? On perd de l'argent chaque jour."],
      ["B", "If we run the remaining PQ batches over the weekend, we could hand over the line on Wednesday.", "Si nous faisons les essais de QP restants ce week-end, nous pourrions vous remettre la ligne mercredi."],
      ["A", "Wednesday… I could live with that, if it's guaranteed.", "Mercredi… je pourrais m'en accommoder, si c'est garanti."],
      ["B", "I can't guarantee the results, but I'll keep you posted after each run.", "Je ne peux pas garantir les résultats, mais je vous tiendrai au courant après chaque essai."]
    ],
    qs: [
      ["Pourquoi ne peut-on pas démarrer lundi ?", ["La ligne est en panne", "La QP n'est pas terminée", "Il manque du personnel", "L'AQ est absente"], 1],
      ["Que proposez-vous ?", ["Démarrer lundi quand même", "Faire les essais restants ce week-end", "Annuler la qualification", "Attendre un mois"], 1],
      ["Que ne pouvez-vous pas garantir ?", ["La date de mercredi", "Les résultats des essais", "L'accord de l'AQ", "Le travail du week-end"], 1]
    ]
  }
]);
