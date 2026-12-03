/* Contenu de la mini-certification (format inspiré du TOEIC, plus court) et des séries Lecture, Écriture, Expression orale.
   EN_READ  : textes courts (e-mails, notes, procédures) + questions [question, [options], index bonne réponse, explication].
   EN_QR    : question-réponse à l'oral [question entendue, [3 réponses écrites], index, niveau, explication].
   EN_WRITE : tâches d'écriture avec consignes, points à couvrir et modèle de réponse.
   EN_SPEAK : tâches orales : lire à voix haute, répondre à une question, donner son avis (avec modèle). */
window.EN_READ = [
  {
    id: "r-meeting", lvl: "B1", type: "E-mail", title: "Réunion déplacée",
    text: "From: Laura Chen\nTo: Project team\nSubject: Thursday meeting moved\n\nHi all,\n\nThe project review planned for Thursday at 10 a.m. has been moved to Friday at 2 p.m., because the client cannot join on Thursday. The meeting will take place in Room B instead of the usual room, which is being repainted. Please bring the updated schedule and your list of open actions. If you cannot attend, send me a short status update by Thursday evening.\n\nThanks,\nLaura",
    qs: [
      ["Why has the meeting been moved?", ["The room is being repainted.", "The client is not available on Thursday.", "Laura is on holiday.", "The schedule is not ready."], 1, "« because the client cannot join on Thursday » : le client ne peut pas venir jeudi."],
      ["When will the meeting take place?", ["Thursday at 10 a.m.", "Thursday evening", "Friday at 2 p.m.", "Friday at 10 a.m."], 2, "« moved to Friday at 2 p.m. »"],
      ["What should participants bring?", ["The client contract", "The updated schedule and their open actions", "A status report for the client", "Their laptops only"], 1, "« bring the updated schedule and your list of open actions »"],
      ["What should people who cannot attend do?", ["Call the client", "Book Room B", "Send a short status update", "Reschedule the meeting"], 2, "« send me a short status update by Thursday evening »"]
    ]
  },
  {
    id: "r-cleanroom", lvl: "B1", type: "Note de service", title: "Accès à la salle propre",
    text: "NOTICE – Cleanroom access\n\nFrom Monday 3 June, access to the Grade B cleanroom will only be possible with the new badge. Old badges will no longer open the airlock door. New badges can be collected from the security desk between 8 a.m. and 4 p.m. Please bring a photo ID. Operators who have not completed the updated gowning training will not receive a badge until the training is recorded in the system.\n\nQuality Assurance",
    qs: [
      ["What changes on 3 June?", ["The cleanroom closes.", "A new badge is required to enter the cleanroom.", "The airlock door is replaced.", "The security desk moves."], 1, "Seul le nouveau badge permettra l'accès."],
      ["Where can staff get the new badge?", ["From Quality Assurance", "At the airlock", "At the security desk", "From their manager"], 2, "« collected from the security desk »"],
      ["What must staff bring?", ["Their old badge", "A training certificate", "A photo ID", "A signed form"], 2, "« Please bring a photo ID. »"],
      ["Who will not get a badge immediately?", ["Operators without the updated gowning training", "Visitors", "Staff who arrive after 4 p.m.", "Quality Assurance staff"], 0, "La formation à l'habillage doit être enregistrée avant de recevoir le badge."]
    ]
  },
  {
    id: "r-sop-clean", lvl: "B2", type: "Procédure (SOP)", title: "Nettoyage d'un équipement",
    text: "SOP-EQ-014 – Cleaning of the granulator\n\n5.1 Before cleaning, make sure the equipment is switched off and locked out.\n5.2 Remove all product residues with a dry brush. Do not use compressed air, as it spreads powder in the room.\n5.3 Wash the bowl and the impeller with purified water at 60 °C, then rinse twice.\n5.4 Inspect all surfaces visually. If residues remain, repeat step 5.3.\n5.5 Record the cleaning in the equipment logbook and attach the 'Clean' status label. The cleaning is valid for 72 hours; after that, the equipment must be cleaned again before use.",
    qs: [
      ["Why must compressed air not be used?", ["It damages the impeller.", "It spreads powder in the room.", "It is too expensive.", "It leaves water marks."], 1, "« as it spreads powder in the room »"],
      ["What should the operator do if residues remain after inspection?", ["Use compressed air", "Call maintenance", "Repeat the washing step", "Record a deviation"], 2, "« If residues remain, repeat step 5.3. »"],
      ["How long is the cleaning valid?", ["24 hours", "48 hours", "60 hours", "72 hours"], 3, "« valid for 72 hours »"],
      ["What is the first step of the procedure?", ["Brushing the residues", "Switching off and locking out the equipment", "Washing with purified water", "Filling in the logbook"], 1, "5.1 : arrêter et consigner l'équipement (lock-out)."]
    ]
  },
  {
    id: "r-supplier", lvl: "B2", type: "E-mail", title: "Retard fournisseur",
    text: "Subject: Delay – order PO-58821 (microcrystalline cellulose)\n\nDear Mr Martin,\n\nWe regret to inform you that your order will be shipped on 21 March instead of 14 March. One of our production lines was shut down for unplanned maintenance, and we are now working through a backlog. To limit the impact, we can deliver 40% of the quantity on the original date by express transport, at no extra cost to you. The remaining 60% would follow on 21 March. Could you let us know by Friday whether this partial delivery suits you?\n\nKind regards,\nNadia Rossi, Customer Service",
    qs: [
      ["What caused the delay?", ["A transport strike", "A quality problem with the material", "Unplanned maintenance on a production line", "A mistake in the order"], 2, "« shut down for unplanned maintenance »"],
      ["What does the supplier offer?", ["A discount on the order", "A partial delivery on the original date", "A different material", "To cancel the order"], 1, "40 % livrés à la date prévue, en express."],
      ["Who pays for the express transport?", ["The customer", "The supplier", "The carrier", "It is shared"], 1, "« at no extra cost to you » : le fournisseur paie."],
      ["The word 'backlog' is closest in meaning to:", ["a quality defect", "a list of work waiting to be done", "a transport problem", "a safety stock"], 1, "A backlog = du travail en retard qui s'accumule."]
    ]
  },
  {
    id: "r-travel", lvl: "B1", type: "Message de voyage", title: "Votre vol et votre hôtel",
    text: "Your trip to Basel – booking confirmation\n\nFlight LX 645 leaves Paris CDG on 12 May at 7:45 a.m. Please arrive at the airport at least 90 minutes before departure. Your hotel, the Rhine View, is a ten-minute walk from the congress centre. Check-in is from 3 p.m., but you can leave your luggage at reception in the morning. Breakfast is included. Free public transport tickets are available at the reception desk for the length of your stay.",
    qs: [
      ["What time should the traveller arrive at the airport at the latest?", ["6:15 a.m.", "6:45 a.m.", "7:15 a.m.", "7:45 a.m."], 0, "90 minutes avant 7 h 45 = 6 h 15."],
      ["How far is the hotel from the congress centre?", ["Ten minutes by bus", "Ten minutes on foot", "Thirty minutes by train", "Next door"], 1, "« a ten-minute walk »"],
      ["What can the traveller do before 3 p.m.?", ["Check in", "Leave luggage at reception", "Have lunch for free", "Get a room upgrade"], 1, "On peut déposer ses bagages le matin."],
      ["What is free at the hotel?", ["Dinner", "Airport transfer", "Public transport tickets", "Parking"], 2, "« Free public transport tickets »"]
    ]
  },
  {
    id: "r-remote", lvl: "B2", type: "Article", title: "Le télétravail",
    text: "Since 2020, many companies have adopted hybrid working, with employees spending two or three days a week at home. A recent survey of 2,000 office workers found that 68% felt more productive at home, mainly because they were interrupted less often. However, 41% said they found it harder to learn from colleagues, and younger employees were the most likely to feel isolated. Several firms are now asking teams to agree on 'anchor days', when everyone comes to the office, so that meetings, training and informal conversations can happen face to face.",
    qs: [
      ["Why did most workers feel more productive at home?", ["They worked longer hours.", "They were interrupted less.", "They had better equipment.", "They had fewer meetings."], 1, "« mainly because they were interrupted less often »"],
      ["Which group felt the most isolated?", ["Managers", "Older employees", "Younger employees", "Part-time staff"], 2, "« younger employees were the most likely to feel isolated »"],
      ["What are 'anchor days'?", ["Days off", "Days when the whole team is in the office", "Days for working from home", "Training days online"], 1, "Jours où tout le monde vient au bureau."],
      ["What percentage found it harder to learn from colleagues?", ["68%", "41%", "20%", "2%"], 1, "41 %."]
    ]
  },
  {
    id: "r-audittrail", lvl: "C1", type: "Mémo qualité", title: "Revue des audit trails",
    text: "MEMO – Audit trail review for GxP computerised systems\n\nFollowing the last inspection, audit trail review will no longer be performed only at batch release. System owners must now define, in a risk-based approach, which audit trail entries are critical and how often they are reviewed. For high-risk systems such as chromatography data systems, a review of changes to results, integrations and user rights is expected before results are reported. Reviews must be documented, and any unexplained change must be escalated as a potential data integrity deviation. Training on the new procedure is mandatory for all reviewers before 30 September.",
    qs: [
      ["What was the situation before this memo?", ["Audit trails were never reviewed.", "Audit trails were reviewed only at batch release.", "Inspectors reviewed the audit trails.", "Reviews were done once a year."], 1, "« will no longer be performed only at batch release »"],
      ["Who decides which entries are critical?", ["The inspectors", "The QA director", "The system owners", "The IT department"], 2, "« System owners must now define… »"],
      ["When should high-risk systems be reviewed?", ["Before results are reported", "After each inspection", "Once a month", "At the end of the project"], 0, "« before results are reported »"],
      ["What must happen to an unexplained change?", ["It must be deleted.", "It must be escalated as a potential deviation.", "It must be reported to the inspector.", "It can be ignored if minor."], 1, "« escalated as a potential data integrity deviation »"]
    ]
  },
  {
    id: "r-change", lvl: "C1", type: "E-mail", title: "Contrôle des changements",
    text: "Subject: CC-2024-117 – LIMS upgrade to version 8.2\n\nHi Marc,\n\nI've reviewed the impact assessment for the LIMS upgrade. Overall it looks solid, but two points need addressing before the change can be approved. First, the assessment states that no revalidation is needed for the stability module, yet the release notes mention a modified calculation for shelf-life trending. That clearly warrants at least targeted regression testing. Second, the rollback plan assumes a database restore within four hours, which hasn't been demonstrated. Could you either run a restore test or justify the figure? Once these are covered, I'm happy to sign off.\n\nBest,\nElena (QA CSV)",
    qs: [
      ["What is Elena's overall opinion of the impact assessment?", ["It must be rewritten completely.", "It is generally good but incomplete.", "It is perfect.", "It is out of scope."], 1, "« Overall it looks solid, but two points need addressing »"],
      ["Why does Elena question the stability module conclusion?", ["The module is no longer used.", "A calculation has been modified in the new version.", "The vendor refused to test it.", "It was not in the scope of the upgrade."], 1, "Les notes de version mentionnent un calcul modifié."],
      ["What does 'warrants' mean in the e-mail?", ["guarantees", "justifies or requires", "prevents", "replaces"], 1, "« That clearly warrants testing » = cela justifie des tests."],
      ["What does Elena ask about the rollback plan?", ["To remove it", "To shorten it to two hours", "To prove or justify the four-hour restore", "To ask the vendor"], 2, "« run a restore test or justify the figure »"]
    ]
  },
  {
    id: "r-shutdown", lvl: "B2", type: "Avis technique", title: "Arrêt pour maintenance",
    text: "PLANNED SHUTDOWN – Building 4 utilities\n\nThe purified water loop and the HVAC system of Building 4 will be shut down from Saturday 6 a.m. to Sunday 8 p.m. for the annual preventive maintenance. During this period, no production or cleaning activities may take place in the building. After restart, the water loop will be sanitised and sampled; production can only resume once QC has released the water results, which usually takes 24 hours. Engineering will issue a short report confirming that all maintenance tasks were completed.",
    qs: [
      ["Why will the utilities be shut down?", ["For an inspection", "For annual preventive maintenance", "Because of a breakdown", "To save energy"], 1, "« annual preventive maintenance »"],
      ["What is forbidden during the shutdown?", ["Entering the building", "Production and cleaning in the building", "Sampling the water", "Writing reports"], 1, "« no production or cleaning activities »"],
      ["When can production restart?", ["Sunday at 8 p.m.", "Saturday evening", "After QC releases the water results", "When Engineering issues the report"], 2, "Après la libération des résultats d'eau par le CQ."],
      ["Who will confirm that the maintenance tasks were completed?", ["QC", "Production", "Engineering", "HVAC supplier"], 2, "« Engineering will issue a short report »"]
    ]
  },
  {
    id: "r-alcoa", lvl: "C1", type: "Article", title: "Intégrité des données",
    text: "Regulators increasingly cite data integrity failures in warning letters. The ALCOA+ principles summarise what is expected: data must be attributable, legible, contemporaneous, original and accurate, as well as complete, consistent, enduring and available. In practice, many findings stem not from fraud but from weak controls: shared log-ins, analysts able to delete raw data, or results printed and the electronic record discarded. Experts argue that technology alone cannot solve the problem; a culture in which staff feel safe to report errors is just as essential.",
    qs: [
      ["According to the article, where do many findings come from?", ["Deliberate fraud", "Weak controls", "Regulators' mistakes", "Old equipment"], 1, "« not from fraud but from weak controls »"],
      ["Which of these is given as an example of a weak control?", ["Electronic signatures", "Shared log-ins", "Regular audits", "Backups"], 1, "Les identifiants partagés."],
      ["What does 'contemporaneous' mean?", ["Recorded at the time the activity happens", "Modern", "Stored permanently", "Approved by QA"], 0, "Enregistré au moment de l'action."],
      ["What do experts say besides technology?", ["More inspections are needed.", "A culture where staff can report errors safely is essential.", "Paper records are safer.", "Fraud must be punished more."], 1, "La culture de l'erreur déclarée sans crainte est essentielle."]
    ]
  },
  {
    id: "r-training", lvl: "B1", type: "E-mail", title: "Formation obligatoire",
    text: "Hello everyone,\n\nThe annual GMP refresher training is now available on the learning platform. It takes about 45 minutes and must be completed by 15 October. At the end there is a short quiz; you need 80% to pass. If you fail, you can try again after 24 hours. Managers will receive a list of people who have not finished the course on 16 October.\n\nThe Training Team",
    qs: [
      ["How long is the training?", ["About 15 minutes", "About 45 minutes", "About 80 minutes", "One day"], 1, "« about 45 minutes »"],
      ["What score is needed to pass?", ["45%", "50%", "80%", "100%"], 2, "« you need 80% to pass »"],
      ["What happens if someone fails the quiz?", ["They must call the trainer.", "They can try again after 24 hours.", "They lose their badge.", "They must take a classroom course."], 1, "Nouvel essai après 24 heures."],
      ["What will managers receive on 16 October?", ["The quiz results of everyone", "A new training plan", "A list of people who have not completed it", "A certificate"], 2, "La liste de ceux qui n'ont pas terminé."]
    ]
  },
  {
    id: "r-calib", lvl: "B2", type: "Rapport", title: "Étalonnage hors tolérance",
    text: "Calibration report – Temperature probe TT-305\n\nDuring the scheduled six-month calibration, probe TT-305 read 1.8 °C higher than the reference at 121 °C. The acceptance limit is ±0.5 °C, so the probe was found out of tolerance. It was adjusted and re-tested successfully. Because TT-305 controls the autoclave sterilisation cycle, Quality must assess the impact on all cycles run since the last successful calibration in January. A deviation has been opened and the affected batches are on hold pending the investigation.",
    qs: [
      ["What was the problem with the probe?", ["It was broken.", "It read 1.8 °C too high.", "It read 0.5 °C too low.", "It was not calibrated in January."], 1, "1,8 °C au-dessus de la référence."],
      ["What is the acceptance limit?", ["±0.5 °C", "±1.8 °C", "±1 °C", "121 °C"], 0, "« The acceptance limit is ±0.5 °C »"],
      ["Why is an impact assessment needed?", ["The probe is new.", "The probe controls the sterilisation cycle.", "The reference was wrong.", "The calibration was late."], 1, "La sonde pilote le cycle de stérilisation de l'autoclave."],
      ["What is the status of the affected batches?", ["Released", "Rejected", "On hold", "Reprocessed"], 2, "« on hold pending the investigation »"]
    ]
  }
];

window.EN_QR = [
  ["Where is the meeting room for the audit?", ["It's at ten o'clock.", "On the second floor, next to QA.", "Yes, I'll meet him there."], 1, "B1", "« Where » demande un lieu."],
  ["When will the new line be qualified?", ["By the end of next month.", "In Building 3.", "The engineering team."], 0, "B1", "« When » demande un moment."],
  ["Who approved the change request?", ["Last Tuesday.", "The quality manager did.", "It was approved quickly."], 1, "B1", "« Who » demande une personne."],
  ["Would you like some coffee before we start?", ["Yes, I started yesterday.", "No thanks, I've just had one.", "It's a coffee machine."], 1, "B1", "Une proposition polie : on accepte ou on refuse."],
  ["Why was the batch put on hold?", ["Because a deviation is still open.", "Hold on a minute.", "About two thousand units."], 0, "B1", "« Why » demande une raison (because…)."],
  ["How long does the cleaning take?", ["It's quite clean.", "About two hours.", "Twice a week."], 1, "B1", "« How long » demande une durée. Piège : « How often » = twice a week."],
  ["How often is the probe calibrated?", ["Every six months.", "For three hours.", "Since January."], 0, "B1", "« How often » demande une fréquence."],
  ["Did you send the report to the client?", ["Yes, this morning.", "The client is in Paris.", "It's a long report."], 0, "B1", "Question fermée : oui ou non, avec une précision."],
  ["Can you help me with the protocol?", ["Sure, what do you need?", "It was helpful.", "The protocol is approved."], 0, "B1", "Une demande d'aide : on accepte."],
  ["Which supplier did you choose?", ["The cheaper one, from Italy.", "Yes, I chose it.", "Next Monday."], 0, "B1", "« Which » demande un choix parmi plusieurs."],
  ["Is the cleanroom available tomorrow?", ["No, it's booked for maintenance.", "It's very clean.", "Tomorrow is Friday."], 0, "B1", "Réponse oui/non avec la raison."],
  ["How much does the new software cost?", ["About fifteen thousand euros a year.", "Very much, thank you.", "It costs time."], 0, "B1", "« How much » demande un prix."],
  ["Shouldn't we inform QA first?", ["Yes, you're right, let's call them.", "QA is on the first floor.", "First, I informed them."], 0, "B2", "Question négative = suggestion : on approuve ou on refuse."],
  ["The validation report is due on Friday, isn't it?", ["Yes, but I asked for an extension.", "It's a good report.", "Friday is fine for lunch."], 0, "B2", "Question-tag : on confirme ou on corrige."],
  ["Why don't we review the risk assessment together?", ["Good idea, how about this afternoon?", "Because it's not finished.", "I reviewed it twice."], 0, "B2", "« Why don't we » = une suggestion, pas une vraie question sur la raison."],
  ["Have you finished the IQ protocol or are you still working on it?", ["I'm still on the last section.", "Yes, I have.", "It's an IQ protocol."], 0, "B2", "Question à choix : on choisit l'une des options. « Yes » n'a pas de sens."],
  ["Who's going to present the results to the steering committee?", ["Probably Mark, since he ran the tests.", "The results are good.", "On Thursday afternoon."], 0, "B2", "« Who » : une personne, ici avec la raison."],
  ["I can't find the calibration certificate.", ["It should be in the equipment logbook.", "The calibration was fine.", "I can't either, it's raining."], 0, "B2", "Une affirmation qui appelle une aide."],
  ["Do you know where the deviation forms are kept?", ["In the blue folder in the QA office.", "Yes, I know him.", "They are kept for ten years."], 0, "B2", "Question indirecte : on donne le lieu."],
  ["How did the inspection go?", ["Quite well, only two minor observations.", "It went to Lyon.", "By train."], 0, "B2", "« How did it go » demande comment ça s'est passé."],
  ["Would you mind closing the door?", ["Not at all.", "Yes, I mind the door.", "It's closed on Sundays."], 0, "B2", "« Would you mind » : « Not at all » = je veux bien."],
  ["Let's postpone the meeting until the data is available.", ["That makes sense.", "The data is in the post.", "Until five o'clock."], 0, "B2", "Une proposition : on approuve."],
  ["When is the auditor arriving, do you know?", ["Her train gets in at nine.", "She's an auditor.", "Yes, I do it."], 0, "B2", "Question indirecte sur un moment."],
  ["Isn't the temperature a bit high?", ["Yes, but it's still within the limits.", "It's very high, the building.", "The temperature was taken."], 0, "B2", "Question négative : confirmation nuancée."],
  ["What's the root cause of the leak?", ["A worn gasket on the pump.", "It leaked yesterday.", "In the utility room."], 0, "B2", "« What's the root cause » demande une cause."],
  ["Should I print the protocol or send it electronically?", ["Electronically is fine, we sign in the system.", "Yes, you should.", "It's a long protocol."], 0, "B2", "Choix entre deux options."],
  ["I'm afraid the vendor won't make the deadline.", ["Then we'd better plan for a delay.", "Don't be afraid of vendors.", "The deadline is in the contract."], 0, "C1", "Réaction logique à une mauvaise nouvelle."],
  ["Wasn't the change supposed to be implemented last week?", ["It was, but QA asked for more testing.", "Yes, it's a change.", "Last week was busy."], 0, "C1", "On confirme et on explique le retard."],
  ["Do you happen to know whether the URS has been signed off?", ["As far as I know, it's still under review.", "I happen to know him.", "The URS is a document."], 0, "C1", "« Do you happen to know » = question indirecte polie."],
  ["How come the results weren't reported on time?", ["The system was down for most of Tuesday.", "They came by e-mail.", "On time is important."], 0, "C1", "« How come » = pourquoi (familier)."],
  ["Who'd be best placed to lead the investigation?", ["I'd suggest Anna; she knows the process inside out.", "It's in the best place.", "The investigation is led."], 0, "C1", "« Best placed » = le plus qualifié."],
  ["You've reviewed the audit trail, haven't you?", ["Not yet, I'll do it first thing tomorrow.", "The trail is long.", "Yes, it's an audit."], 0, "C1", "Question-tag : on répond sur l'action."],
  ["I wonder if we could bring the go-live forward.", ["Only if the PQ finishes early.", "It's forward.", "I wonder too, it's a nice day."], 0, "C1", "« Bring forward » = avancer une date."],
  ["What's holding up the approval?", ["We're still waiting for the risk assessment.", "It's held in the system.", "The approval was given."], 0, "C1", "« Holding up » = qui bloque, retarde."],
  ["Hadn't we agreed to freeze the configuration?", ["We had, but a critical bug forced a change.", "It's freezing in here.", "We agree."], 0, "C1", "Question négative au plus-que-parfait : on explique."],
  ["Is it worth revalidating the whole system?", ["I doubt it; a targeted regression test should do.", "It's worth a lot of money.", "The system is valid."], 0, "C1", "« Is it worth » demande si cela vaut la peine."],
  ["Where do things stand with the supplier audit?", ["The report's drafted; we're waiting on their CAPA plan.", "They stand in the lobby.", "Things are on the table."], 0, "C2", "« Where do things stand » = où en est-on ?"],
  ["Any chance you could cover for me at the review?", ["Sure, just send me your notes.", "There's a chance of rain.", "The review covers everything."], 0, "C2", "« Cover for me » = me remplacer."],
  ["Shall we take this offline?", ["Good idea, let's talk after the call.", "The system is offline.", "Yes, take it."], 0, "C2", "« Take this offline » = en parler à part, après la réunion."],
  ["Are we on track to hit the milestone?", ["Broadly, though testing is a couple of days behind.", "The track is long.", "We hit it hard."], 0, "C2", "« On track » = dans les temps."]
];

window.EN_WRITE = [
  {
    id: "w-reschedule", lvl: "B1", type: "E-mail",
    prompt: "Votre collègue Tom vous a invité à une réunion jeudi à 14 h. Vous ne pouvez pas venir. Écrivez-lui un e-mail (50 à 100 mots).",
    points: ["Remerciez-le pour l'invitation", "Expliquez pourquoi vous ne pouvez pas venir", "Proposez un autre moment"],
    model: "Hi Tom,\n\nThanks for the invitation to Thursday's meeting. Unfortunately, I can't attend at 2 p.m. because I have a supplier audit that afternoon. Would Friday morning work for you instead? I'm free from 9 to 11. If that's not possible, could you send me the main points after the meeting?\n\nBest regards,\nMoursala"
  },
  {
    id: "w-delay", lvl: "B2", type: "E-mail",
    prompt: "Vous êtes responsable d'un projet de qualification. Le rapport d'OQ sera livré avec une semaine de retard. Écrivez au client (80 à 120 mots).",
    points: ["Annoncez le retard et la nouvelle date", "Donnez la raison", "Indiquez ce que vous faites pour limiter l'impact", "Proposez un échange"],
    model: "Dear Ms Weber,\n\nI'm writing to let you know that the OQ report for the filling line will be delivered on 18 April instead of 11 April. During testing, we identified an alarm that did not trigger as specified, and the supplier is currently correcting the software. To limit the impact, we will continue the remaining tests in parallel and share a draft of the report as soon as the retest is complete. I apologise for the inconvenience. Would you be available for a short call on Wednesday to discuss the updated schedule?\n\nKind regards,\nMoursala"
  },
  {
    id: "w-complaint", lvl: "B2", type: "E-mail",
    prompt: "Vous avez reçu une livraison de pièces détachées incomplète (2 filtres manquants sur 10). Écrivez au fournisseur (80 à 120 mots).",
    points: ["Donnez la référence de la commande", "Décrivez le problème précisément", "Dites ce que vous attendez et pour quand"],
    model: "Dear Sir or Madam,\n\nI am writing about order PO-44718, which we received yesterday. The delivery note lists ten HEPA filters, but only eight were in the box. As these filters are needed for a planned maintenance shutdown next Monday, could you please send the two missing filters by express delivery by Friday at the latest? Please also confirm the tracking number once they have been shipped.\n\nThank you in advance for your prompt reply.\n\nKind regards,\nMoursala"
  },
  {
    id: "w-hotel", lvl: "B1", type: "E-mail",
    prompt: "Vous allez à un congrès à Bâle. Écrivez à l'hôtel pour réserver une chambre (50 à 100 mots).",
    points: ["Dates d'arrivée et de départ", "Type de chambre", "Une question (petit-déjeuner, parking ou navette)"],
    model: "Dear Sir or Madam,\n\nI would like to book a single room from 12 to 14 May for a congress in Basel. I will arrive in the evening of the 12th, at around 8 p.m. Could you tell me whether breakfast is included in the price? I would also like to know if there is a shuttle to the congress centre.\n\nThank you in advance.\n\nBest regards,\nMoursala"
  },
  {
    id: "w-opinion-remote", lvl: "B2", type: "Avis argumenté",
    prompt: "Question : « Le télétravail est-il une bonne chose pour les ingénieurs ? » Donnez votre avis avec deux arguments et un exemple (100 à 150 mots).",
    points: ["Une opinion claire dès le début", "Deux arguments reliés par des connecteurs", "Un exemple concret", "Une conclusion"],
    model: "In my opinion, remote work is a good thing for engineers, as long as it is not full-time. First, writing documents such as protocols or reports requires concentration, and working from home reduces interruptions. For example, I can review a validation report much faster on a quiet day at home. Second, it saves commuting time, which improves our work-life balance. However, many tasks, like site walkdowns, tests and audits, can only be done on site, and informal conversations with colleagues help us solve problems quickly. Therefore, I believe the best solution is a hybrid model, with two days at home and three days on site."
  },
  {
    id: "w-deviation", lvl: "C1", type: "Résumé technique",
    prompt: "Rédigez en anglais le résumé d'une déviation : pendant un cycle d'autoclave, la température est descendue à 119,5 °C pendant 40 secondes (limite 121 °C). Le lot est bloqué. Décrivez le fait, l'impact potentiel et les premières actions (100 à 150 mots).",
    points: ["Les faits : quoi, quand, où, valeurs", "L'impact potentiel sur le produit", "Les actions immédiates", "Un ton factuel, sans conclusion hâtive"],
    model: "On 4 March, during sterilisation cycle 2231 on autoclave AC-02, the chamber temperature dropped to 119.5 °C for 40 seconds, below the minimum of 121 °C defined in the validated cycle. The alarm was triggered and the operator informed the supervisor immediately. The load contained filling components for batch 24C118, which has been placed on hold. The potential impact is insufficient sterility assurance of the components. As immediate actions, the autoclave has been taken out of service, the cycle data and audit trail have been secured, and maintenance has been asked to inspect the steam supply. The root cause investigation and the product impact assessment are ongoing, and the batch will remain on hold until they are completed."
  },
  {
    id: "w-opinion-ai", lvl: "C1", type: "Avis argumenté",
    prompt: "Question : « L'intelligence artificielle peut-elle remplacer les validateurs ? » Donnez un avis nuancé (120 à 180 mots).",
    points: ["Une thèse nuancée", "Des arguments pour et contre", "Des connecteurs variés (however, whereas, therefore…)", "Une conclusion personnelle"],
    model: "Artificial intelligence is already changing the way validation work is done, but I doubt it will replace validation engineers. On the one hand, AI tools can draft test scripts, compare requirements with specifications and spot inconsistencies in documents far faster than a person. This could free engineers from repetitive tasks. On the other hand, validation is ultimately about judgement and accountability. Someone has to decide which risks are acceptable, justify those decisions to inspectors and take responsibility for them. Moreover, AI systems themselves need to be validated, which creates new work rather than removing it. Therefore, I believe the role will evolve: engineers will spend less time writing and more time reviewing, challenging and assessing risk. Those who learn to use these tools wisely will be more valuable, not less."
  },
  {
    id: "w-thanks", lvl: "B1", type: "E-mail",
    prompt: "Un collègue d'un autre site vous a aidé à résoudre un problème sur un équipement. Écrivez-lui pour le remercier (50 à 90 mots).",
    points: ["Remerciez-le", "Dites ce que son aide a permis", "Proposez de l'aider à votre tour"],
    model: "Hi Daniel,\n\nI just wanted to thank you for your help with the capping machine last week. Thanks to your advice on the torque settings, we fixed the problem in one day and the line was back in production on Friday. It saved us a lot of time. If you ever need help with qualification documents, don't hesitate to contact me.\n\nBest regards,\nMoursala"
  }
];

window.EN_SPEAK = [
  { id: "s-read-1", kind: "read", lvl: "B1", prep: 30, time: 45, text: "Welcome to the site induction. Before entering the production area, please put on your safety shoes, a lab coat and safety glasses. Mobile phones must stay in your locker. If you hear the alarm, leave the building by the nearest exit and go to the assembly point in the car park." },
  { id: "s-read-2", kind: "read", lvl: "B2", prep: 30, time: 45, text: "The purpose of this protocol is to verify that the filling machine operates as specified across its full operating range. Tests will cover speed, fill volume accuracy, alarms and interlocks. Any deviation from the acceptance criteria will be documented, investigated and resolved before the qualification can be approved." },
  { id: "s-read-3", kind: "read", lvl: "B2", prep: 30, time: 45, text: "Thank you for calling the technical support line. Our offices are open from Monday to Friday, eight thirty to six. If your call concerns an urgent equipment breakdown, please press one. For questions about an existing order, press two. To speak to a member of our team, please stay on the line." },
  { id: "s-read-4", kind: "read", lvl: "C1", prep: 30, time: 50, text: "Data integrity is not merely a technical requirement; it is the foundation of trust between manufacturers, regulators and patients. Every result we report must be attributable, accurate and complete. When a record is changed, the reason must be clear, and the original value must remain visible in the audit trail." },
  { id: "s-ans-1", kind: "answer", lvl: "B1", prep: 15, time: 30, text: "Can you describe your job in a few sentences?", model: "I'm a validation engineer in the pharmaceutical industry. I qualify equipment and validate computerised systems. In practice, I write protocols, run tests on site and write reports. I also work with production, quality and engineering teams." },
  { id: "s-ans-2", kind: "answer", lvl: "B1", prep: 15, time: 30, text: "How do you usually get to work, and how long does it take?", model: "I usually drive to work. It takes about thirty minutes in the morning, but sometimes longer when there's traffic. When the weather is nice, I sometimes take the train, which is more relaxing." },
  { id: "s-ans-3", kind: "answer", lvl: "B2", prep: 15, time: 40, text: "Tell me about a problem you solved at work recently.", model: "Recently, a temperature mapping test failed because one corner of a cold room was too warm. I analysed the data with the engineering team and we found that a pallet was blocking the air flow. We changed the storage plan, repeated the test and it passed. We also updated the procedure to avoid the problem in the future." },
  { id: "s-ans-4", kind: "answer", lvl: "B2", prep: 15, time: 40, text: "What would you say to a new colleague on their first day?", model: "First, I'd welcome them and introduce them to the team. Then I'd explain how we organise our work and where to find the main procedures. I'd tell them not to hesitate to ask questions, because everybody had to learn at the beginning. Finally, I'd invite them to lunch with the team." },
  { id: "s-ans-5", kind: "answer", lvl: "B2", prep: 15, time: 40, text: "Your project is late. How do you explain it to your manager?", model: "I would explain the situation honestly and early. I'd say that we are about one week behind because the supplier delivered the software late. Then I'd present a recovery plan, for example running some tests in parallel, and give a realistic new date. I'd also say what support I need to keep to that date." },
  { id: "s-ans-6", kind: "answer", lvl: "C1", prep: 15, time: 45, text: "An inspector asks you why this test was not repeated after a failure. What do you answer?", model: "I would first acknowledge the question and explain the context. The test failed because of a wrong parameter in the test script, not because of the system. This was documented in a test incident, the script was corrected and the impact was assessed. Then I would show the evidence: the incident record, the justification and the approval by Quality." },
  { id: "s-op-1", kind: "opinion", lvl: "B2", prep: 20, time: 45, text: "Some people think that it is better to work for a big company than for a small one. What do you think? Give reasons.", model: "Personally, I think both have advantages, but I prefer big companies at this stage of my career. They offer structured training, clear procedures and the chance to work on large, international projects. On the other hand, small companies give you more responsibility and you see the impact of your work faster. So, it really depends on what you want to learn." },
  { id: "s-op-2", kind: "opinion", lvl: "B2", prep: 20, time: 45, text: "Do you think meetings are a waste of time? Why or why not?", model: "I don't think meetings are a waste of time in general, but many of them are badly organised. A good meeting has a clear agenda, the right people and ends with decisions and actions. When that's the case, it saves time. However, if a meeting is only for sharing information, an e-mail is often enough." },
  { id: "s-op-3", kind: "opinion", lvl: "C1", prep: 20, time: 50, text: "Should companies require all their employees to speak English? Give your opinion.", model: "I think it depends on the role. For anyone working in an international environment, English is essential, because documents, suppliers and inspectors often use it. However, requiring it from everybody could exclude excellent operators whose job does not involve English. A better approach would be to offer training and make English a requirement only where it is genuinely needed." },
  { id: "s-op-4", kind: "opinion", lvl: "C1", prep: 20, time: 50, text: "Is it better to learn from mistakes or to avoid them through careful planning?", model: "Ideally, we should do both. In a regulated industry, careful planning is essential, because some mistakes can affect patients. Nevertheless, mistakes will always happen, and what matters is how we respond. A culture where people report errors openly and analyse root causes is what really prevents them from happening again." }
];
