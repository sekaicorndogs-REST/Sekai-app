# Sekai Corndogs — contexte projet

## 🧠 PROTOCOLE DE MÉMOIRE — À LIRE ET APPLIQUER À CHAQUE SESSION

Je ne me souviens de rien d'une session à l'autre. **Seuls ce fichier et la base
survivent.** Une conversation n'est pas un enregistrement : tout ce qui n'est pas écrit
est définitivement perdu. Un projet entier (l'intégration API Uber Eats / EasyOrder) a
déjà disparu comme ça.

**Au démarrage de chaque session, dans cet ordre :**
1. Lire ce fichier en entier.
2. `SELECT * FROM journal ORDER BY date DESC LIMIT 30;` — le journal de bord.
3. `SELECT * FROM actions_conversion; SELECT * FROM propositions_menu;` avant toute
   proposition, pour ne pas refaire un travail déjà fait.

**Pendant la session, écrire IMMÉDIATEMENT, sans attendre la fin :**

| Ce qui est dit | Où l'écrire |
|---|---|
| Un chiffre vérifié, une règle métier, une décision tranchée | `CLAUDE.md`, dans sa section |
| Une idée, un projet évoqué, une question ouverte, du contexte | table `journal` |
| Une correction d'un chiffre que ce fichier portait | `CLAUDE.md`, **et dire ce qui était faux** |
| Le CA annoncé le soir | table `ca_jour_declare` |

🔴 **Ne jamais finir une session sans avoir écrit.** Si le gérant dit quelque chose que
ce fichier ne contient pas — même en passant, même sans le demander — l'écrire. Le coût
d'une note inutile est nul ; le coût d'une information perdue est un projet entier.

🔴 **Le journal est append-only.** Ne jamais supprimer ni réécrire une ligne : on y ajoute
une correction datée. Même règle pour les dettes (voir « Dettes supprimées » plus bas).

**Quand le gérant dit « note ça » ou « retiens ça » :** écrire tout de suite, puis
confirmer où c'est écrit.


Ce fichier est lu automatiquement au démarrage de chaque session Claude Code.
Il contient le contexte métier durable. **À mettre à jour dès qu'une donnée change.**

## L'app

- **Adresse de production : https://project-ynxry.vercel.app** (confirmée par le gérant
  le 10/09/2026). ⚠️ Il existe aussi un projet Vercel **`sekai-corndogs`** qui n'est PAS
  celui que l'équipe utilise. Toujours vérifier que c'est bien `project-ynxry` qui reçoit
  les déploiements avant de conclure qu'une mise à jour est en ligne.
- Déploiement automatique à chaque push sur `main`. Le site n'est joignable ni depuis
  l'environnement Claude (proxy sortant bloqué) ni depuis le compte Vercel des outils MCP :
  **pour savoir quelle version tourne, demander au gérant la ligne « Version » affichée en
  bas de l'onglet Profil.** Elle porte la date et l'heure du build.
- Front : React + Vite, un seul gros fichier `vitejs-vite-4btbmycn (1)/src/App.tsx`
- Données : Supabase, projet `ldpxgfgcnlzktaymtnwd`, accès via MCP Supabase
- L'app lit tout depuis la base via l'API REST Supabase. Les catégories de menu sont
  **dérivées dynamiquement** des données (`App.tsx` ~ligne 4969 pour le simulateur,
  ~ligne 5243 pour l'analyse) : ajouter une catégorie en base suffit, aucun code à toucher.

## Le commerce

- Corndogs coréens, Rue Neuve à Bruxelles (rue commerçante, très fort flux piéton)
- **Un seul point de vente**, plus des events ponctuels.
  ⚠️ **Rue de l'Enseignement était un SECOND restaurant, FERMÉ LE 13/12/2025** (date
  donnée par le gérant le 09/12/2026) : *« il n'était plus viable »*. ⚠️ Ce fichier n'a
  longtemps porté que « confirmé par le gérant le 19/09/2026 », qui était la date de la
  **conversation**, pas de la fermeture.
  🔴 **Et la structure est l'inverse de ce qu'on croyait : c'est CHERRY FOOD, reprise
  EN PERTE en 2024 pour récupérer l'emplacement, qui exploite le restaurant restant**
  (Rue de Malines 50). Monab portait Rue de l'Enseignement. C'est pourquoi la fiche
  281.20 de Cherry Food 2025 ne porte que 890,51 € d'avantages de toute nature et
  **aucune rémunération périodique** : une société en perte ne paie pas son dirigeant.
  La rémunération des gérants venait de Monab jusqu'en 2026, puis a été **transférée
  sur Cherry Food** (annulations rétroactives SD Worx datées du 25/11/2026). C'est pourquoi un deuxième compte EasyOrder
  porte ce nom. Il n'envoie donc plus de commandes, et **aucun chiffre de ce fichier ne le
  concerne** — CA, saisonnalité, charges et seuil de rentabilité ne portent que sur Rue
  Neuve. Ne pas chercher à réconcilier les deux comptes, et ne pas rouvrir le segment
  « deuxième point de vente » : il a déjà été essayé et il a échoué. Les entrées « Event 1 » et
  « Event 2 » de `RESTAURANTS` sont des **kits de stock pour charger la camionnette**,
  pas des boutiques : leurs quantités vides sont normales, ce ne sont pas des alertes.
- CA moyen **1 046 €/jour** — **902 € bornes** + le hors-bornes,
  moyenne des douze mois de `saisonnalite`.
  Soit **~31 816 €/mois** et **~381 795 €/an**.
  ⚠️ **Recalculé le 30/11/2026** après le passage de NOVEMBRE en 2026. Les valeurs
  précédentes — 1 040 € et 893 € — portaient encore novembre 2025.
  ✅ **11 des 12 mois sont désormais mesurés en 2026.** Seul **décembre** porte encore
  2025 ; il passera au bilan du 31/12.
  ⚠️ **Le hors-bornes n'est plus uniforme** : trois mois sont **mesurés** sur le relevé
  quotidien — **septembre 124 €, octobre 130 €, novembre 120 €** — les neuf autres
  portent toujours **150 € estimés**. Moyenne annuelle pondérée : **144 €**.
  🔴 **Les trois mesures convergent autour de 120-130 €, donc les 150 € du paramètre
  sont TROP HAUTS.** `parametres.ca_hors_bornes` reste à 150 : ne pas le baisser sans
  décision du gérant, mais le savoir avant de s'en servir pour une projection.
  ⚠️ Août est désormais celui de **2026** (complet, chargé le 31/08), pas 2025.
  ✅ **L'année est complète depuis le 11/08/2026** : septembre 2025 a été chargé
  (1 978 commandes, 25 073 €, 836 €/jour). Il n'y a plus aucun mois estimé dans
  `saisonnalite`, et les douze valeurs concordent avec `ventes` à l'euro près.
  Elles portent sur les seuls jours d'ouverture (mars est sur 30 jours, le 15/03/2026
  étant le dernier et unique jour sans vente de l'historique).
- **Seuil de rentabilité : 824 €/jour** = (22 908,71 € de charges + 1 814 € de dettes) / 30.
  🔴 **Recalculé en base le 15/12/2026. Ce qui était faux :** ce fichier portait
  **863 €/jour** et **24 067 € de charges** (et, plus bas, 856 € et 23 871 €, deux valeurs
  encore différentes). `finances_charges` totalise **22 908,71 €** sur 16 lignes, Vercel
  compris (23 €/mois, ajouté le 15/12). Les mensualités de dettes sont à **1 814 €**.
  Historique des valeurs successives : 922 → 895 → 863 → 856 → **824 €/jour**.
  ⚠️ **Toujours vérifier ce chiffre en base avant de s'en servir** — il a été faux
  quatre fois de suite dans ce fichier. La formule de l'app est
  `(totalChargesFixes + totalMensualites) / 30` (`finances.ts` l.80).

### CA moyen par jour de semaine (année complète, aux bornes)

| Jour | CA bornes | Commandes | Ticket |
|---|---|---|---|
| Dimanche | 531 € | 39 | 13,42 € |
| Lundi | 881 € | 71 | 12,32 € |
| Mardi | 784 € | 65 | 11,98 € |
| Mercredi | 900 € | 73 | 12,43 € |
| Jeudi | 718 € | 60 | 11,98 € |
| Vendredi | 912 € | 75 | 12,14 € |
| **Samedi** | **1 414 €** | 107 | 13,19 € |

Le samedi pèse 23 % de la semaine, le dimanche 8,7 %. Le dimanche a le meilleur
ticket mais deux fois moins de flux à l'heure — il reste rentable à ouvrir en
raisonnement marginal (les charges fixes tombent de toute façon).

### Le jeudi — élucidé le 12/08/2026, sujet clos

**Ce n'est pas une anomalie, c'est un creux de flux piéton.** Il est présent
**tous les mois sans exception** sur les douze mesurés, donc structurel et permanent.
Il n'est apparu à aucune date : ne pas chercher d'événement déclencheur.

| Mois | Mer | **Jeu** | Ven | Écart du jeudi |
|---|---|---|---|---|
| Août 25 | 740 | 712 | 984 | −150 |
| Sept 25 | 794 | 789 | 828 | −22 |
| Oct 25 | 999 | 779 | 1 059 | −249 |
| Nov 25 | 799 | 614 | 942 | −257 |
| Déc 25 | 1 072 | 691 | 1 069 | **−380** |
| Jan 26 | 655 | 516 | 785 | −204 |
| Fév 26 | 881 | 715 | 709 | −80 |
| Mars 26 | 672 | 466 | 729 | −235 |
| Avr 26 | 1 069 | 997 | 998 | −36 |
| Mai 26 | 919 | 726 | 980 | −224 |
| Juin 26 | 918 | 660 | 609 | −104 |
| Juil 26 | 1 033 | 938 | 1 085 | −122 |

⚠️ Septembre (−22) et avril (−36) sont les mois où l'écart est le plus faible. **Ne pas
conclure depuis un seul mois que le jeudi va bien** — l'erreur a été commise une fois.

**C'est le flux qui manque, pas le ticket** — donc ni l'équipe ni la vente ne sont en cause :

| | Commandes/jour | Ticket |
|---|---|---|
| Mercredi | 72,2 | 12,42 € |
| **Jeudi** | **60,5** | 12,02 € |
| Vendredi | 74,6 | 12,14 € |

**Le trou est concentré de 14h à 16h.** À 12h le jeudi est le *meilleur* des trois jours
(91 € contre 81 et 67). Puis il décroche : −30 à −40 €/heure sur 14h-16h, soit ~100 € des
170 € manquants.

| Heure | Mer | **Jeu** | Ven |
|---|---|---|---|
| 12h | 81 | **91** | 67 |
| 13h | 124 | 102 | 121 |
| **14h** | 122 | **81** | 94 |
| **15h** | 117 | **91** | 124 |
| **16h** | 117 | **92** | 129 |
| 17h | 134 | 117 | 144 |
| 19h | 95 | 66 | 106 |

**Conséquence pour l'action :** ne pas tenter de « réparer » le jeudi. Deux options,
toutes deux à coût nul :
1. **Réduire l'effectif le jeudi 14h-17h** — 60 commandes sur la tranche, deux personnes
   suffisent. ~150 €/mois de masse salariale, disponible immédiatement. **Recommandé**,
   parce que ça rentre du cash tout de suite (contrainte trésorerie zéro).
2. Créer une offre nommée limitée au créneau jeudi 14h-17h pour attaquer la cause.
   Demande un test sur plusieurs semaines avant de savoir si ça marche.
- Juillet 2026 mesuré en entier : 970 €/j bornes (1 128 €/j du 1-18, puis 751 €/j du 19-31).
  La première quinzaine de juillet (soldes) n'est pas représentative du mois.
- **Résultat modélisé : 6 400 €/mois, soit 20,3 % du CA** (31 473 − 25 071 de charges).
  Après les 1 793 € de dettes : **~4 600 €/mois**.
  ⚠️ Avant impôt — `finances_charges` ne porte aucune ligne d'impôt (voir plus bas).
- Forte saisonnalité : creux en mars (832 €/j), pic en juillet (1 278 €/j)
- 🔴 **Masse salariale refondue le 04/11/2026** (départ de Nabil, fin de l'employé).
  Ce qui était écrit avant — « 28,9 % du CA, 9 100 €, gérants 5 900 + employé 2 300 » —
  **n'est plus vrai**. État actuel :

  | Ligne | Montant |
  |---|---|
  | Salaire gérant *(2 gérants)* | **3 800 €** |
  | **Étudiants** *(7 shifts/sem · 273 h × 12,80 €)* | **3 494,40 €** |
  | Femme de ménage | 900 € |
  | Cotisation sociale | **600 €** |

  Masse salariale **8 194 €**, coût du travail **8 794 €, soit 23,6 % du CA** — très en
  dessous du plafond de 35 %. **Il n'y a plus d'employé salarié : les étudiants le
  remplacent entièrement.**
  ⚠️ `finances.ts` ne compte que `salaire` et `personnel`, donc la cotisation sociale
  reste hors de la masse salariale affichée.

  🔴 **La ligne « Cotisation sociale » de 600 € ne porte QUE les cotisations COURANTES.**
  Les arriérés sont ailleurs, dans `finances_dettes` : Abdel (500 €/mois, en sommation
  chez l'huissier) et Moha (374 €/mois). **Ne jamais fusionner ces trois lignes** : ce
  serait compter les mêmes cotisations deux fois.

  🔴 **CORRECTION DU 09/12/2026 — la caisse d'Abdel est XERIUS, pas Acerta.** Ce fichier
  portait « Abdel chez Acerta » depuis le 04/11. **Trois documents indépendants disent
  Xerius** : les fiches de paie SD Worx (champ *Caisse d'assurances sociales*), le mail
  de dispense du 09/12 (`bruxelles@xerius.be`, affiliation **980215.371.87**) et le
  décompte trimestriel Xerius du 12/10/2026. Le nom **Acerta n'apparaît dans aucun
  document**. L'huissier se joint via `xerius@gdw.be` / 03 218 28 46 (Anvers).

  **Montant réel au 12/10/2026 : 16 109,46 €** — 3 223,98 € de cotisations courantes
  **plus 12 885,48 € « dû pour la sommation »**, mentionnés hors du total sur le décompte.
  🔴 **Pourquoi la dette grossit, écrit par Xerius :** majorations de **3 % par trimestre**
  sur l'impayé **+ 7 % au 1er janvier** si l'année n'est pas soldée, soit **~19 %/an**.
  Sur ~13 000 € de principal cela fait **~2 500 €/an**, contre 6 000 €/an remboursés :
  **l'avance réelle n'est que de ~3 500 €/an.**

- **Charges totales 22 908,71 €**, seuil de rentabilité **824 €/jour** au 15/12/2026
  (voir plus haut). ⚠️ Chiffres qui bougent souvent : les revérifier en base.
  🔴 Cette ligne portait **23 871 € et 856 €/jour**, en contradiction avec la section
  ci-dessus qui disait 24 067 € et 863 € : le fichier portait **deux valeurs différentes
  à deux endroits**. Les deux sont remplacées par la mesure en base du 15/12.

### Structure, équipe et positionnement

- 🔴 **DEUX gérants depuis le 04/11/2026 : Abdel et Moha. Nabil ne fait plus partie de
  Sekai** (annoncé par le gérant). Ce qui était écrit avant — « trois gérants, 5 900 €/mois,
  ~1 967 € chacun » — **n'est plus vrai**.
  La ligne « Salaire gérant » est passée de **5 800 € à 3 800 €/mois**, soit ~1 900 €
  chacun. Le seuil de rentabilité tombe donc de 863 à **796 €/jour** (hors étudiants).
  ⚠️ Cette ligne a oscillé entre 3 800 et 5 800 € dans la base en deux semaines :
  **la vérifier avant de s'en servir**.

### Le cycle à deux gérants sur 2 semaines (04/11/2026)

Les deux semaines ont **la même couverture** : lun 1 · mar 2 · mer 1 · jeu 1 ·
**ven 0** · sam 1 · dim 2.

| | Lun | Mar | Mer | Jeu | Ven | Sam | Dim |
|---|---|---|---|---|---|---|---|
| S1 Abdel | ● | ● | — | — | — | ● | ● |
| S1 Moha | — | ● | ● | ● | — | — | ● |
| S2 Abdel | — | ● | ● | ● | — | — | ● |
| S2 Moha | ● | ● | — | — | — | ● | ● |

🔴 **Le vendredi est tenu UNIQUEMENT par des étudiants, sans aucun gérant** — décision
du gérant le 04/11/2026, confirmée explicitement. C'est le 2e meilleur jour de la
semaine (925 €/jour). Ne pas le présenter comme un oubli : c'est un choix.

**Besoin étudiants** pour tenir « 2 personnes tous les jours, 3 le samedi » :
lun 1 · mer 1 · jeu 1 · **ven 2** · **sam 2** = **7 shifts/semaine**, soit 63 h/semaine
et ~273 h/mois, ~3 500 €/mois à 12,80 €/h.

⚠️ **L'opération coûte plus cher qu'elle ne rapporte tant que l'employé existant n'est
pas compté** : 2 000 € économisés sur les gérants contre ~3 500 € d'étudiants.
**Question ouverte, posée trois fois, sans réponse : combien de shifts couvre la ligne
« Employés » (3 390 €/mois), et lesquels ?** C'est ce chiffre qui décide si le montage
est gagnant.

⚠️ **Quota étudiant 650 h/an** : 3 276 h/an à couvrir impose **5 à 6 étudiants
différents**. Au-delà du quota les cotisations passent au taux plein.
- **Un employé** au restaurant en plus des gérants. Renforts ponctuels pour les events
  (d'où le nombre élevé de comptes dans `users`).
- **Horaires** : lun–ven 12h–20h · sam 13h–21h · dim 14h–20h = **54 h/semaine**.
  Le jeudi a les mêmes horaires que le mercredi, ce qui rend son écart de 180 €/jour
  d'autant plus anormal.
- **Capacité de service : deux personnes tiennent jusqu'à 1 350 €/jour** (tout compris),
  au-delà il en faut trois (gérant, 12/08/2026). C'est la règle qui pilote
  `saisonnalite.effectif_semaine` / `effectif_weekend`, recalculés depuis `ventes`.
  **Règle posée par le gérant, sans exception : 2 personnes tous les jours, 3 le samedi.**
  Réaffirmée le 13/09/2026. `effectifCible()` dans `App.tsx` l'applique déjà. L'exception
  de juin (week-end à 2, la moyenne du samedi y étant de 1 309 €) a été **supprimée de
  `saisonnalite` le 13/09/2026** : les douze mois portent désormais 2 en semaine et 3 le
  samedi. Ne pas la réintroduire au motif que juin est sous le seuil de 1 350 €.
  ⚠️ Le dimanche (685 €) est noyé dans la moyenne « week-end » : ne pas mettre 3 personnes
  le dimanche sous prétexte que c'est le week-end, c'est le samedi qui porte la charge.
- **Capacité ~50 corndogs/heure.** Le samedi, le meilleur jour, tourne autour de
  20/heure — soit **40 % d'utilisation**. ⚠️ **Le goulot n'est pas la production.**
  Tout investissement en capacité de cuisine est à écarter tant que ce ratio ne monte pas.
- **Un seul concurrent** à Bruxelles, installé dans le City 2, ~0,50 € plus cher.
  Sekai est sur la rue, mieux noté, et moins cher : il y a du pouvoir de prix inutilisé.
- **Clientèle** : 70–80 % de femmes, forte communauté maghrébine, étudiants, familles,
  touristes. Profil très fidélisable — et **aucune carte de fidélité à ce jour**.
- 🔴 **HALAL** — confirmé par le gérant le 19/11/2026. Argument central vu la
  clientèle (forte communauté maghrébine), utilisable en communication.
  ⚠️ Distinguer **« viande halal »** (ce qui est confirmé) de **« certifié
  halal »** (suppose un organisme certificateur, non vérifié). Allergènes et
  végétarien : **toujours pas tranchés**, ne rien affirmer.
- **Réseaux** : **@sekaicorndogs** — Instagram 9 940 abonnés, TikTok 5 600. 2 photos + 1 vidéo/semaine,
  sous-traité, c'est la totalité des 800 €/mois de marketing.
- **Google : 423 avis, note 4,8** — le corndog le mieux noté à ce niveau d'avis.
- **Téléphone du gérant (Abdel) : +32 493 42 35 97** — à utiliser pour remplir un
  formulaire ou un contrat, pas à diffuser ailleurs. Mail de contact :
  `sekaicorndogs@gmail.com`.
- **Uber Eats** : commission de 35 %. ~50 €/jour effectivement reçus, déjà compris
  dans les 150 €/jour hors bornes.
- 🔴 **AUCUNE ASSURANCE VOL** — confirmé par le gérant le 29/11/2026, en une phrase :
  *« J'ai pas d'assurance vol »*. Les **1 800 € en espèces** emportés lors du cambriolage
  du 24/11/2026 sont donc une **perte sèche et définitive** : Grenke n'assure que le
  matériel en leasing, pas le contenu de la caisse. **Ne pas rouvrir le sujet en espérant
  un remboursement.**

  ✅ **MAIS LE MATÉRIEL, LUI, EST COUVERT À 100 % — acquis le 30/11/2026.** Grenke
  (Estel Birchler, contrat **254-13844**) : *« Nous avons bien reçu le devis, que nous
  acceptons. **Grenke couvrira donc la totalité du remplacement.** »* Le monnayeur
  **CASHMATIC SELFPAY 460**, emporté puis retrouvé forcé par la police, est remplacé
  **sans rien à charge** — seule la **franchise de 150 € HTVA (181,50 € TTC)** est due.
  Dossier bouclé en 4 jours : devis de Moneytic à 10h53 le 30/11, accepté **31 minutes
  plus tard**.
  ⚠️ **La franchise part en DOMICILIATION** (envoyée via Peppol) : ce n'est pas une
  facture payable quand on veut, le compte doit pouvoir l'absorber.
  ⚠️ **Reste à fournir : la photo de la PORTE FORCÉE** (à nous, redemandée le 30/11) et
  la **facture du remplacement** (à **Moneytic**, pas à nous).
  🔴 **La réserve de Grenke du 26/11 — « notre assurance peut ne pas couvrir la totalité
  des frais » — NE S'EST PAS RÉALISÉE.** Ne pas la réutiliser comme un fait.
  **Bilan réel du cambriolage : monnayeur couvert à 100 %, −181,50 € de franchise,
  −1 800 € d'espèces.** La porte forcée n'est pas dans le périmètre Grenke.
  ✅ **TRANCHÉ LE 09/12/2026 : IL Y A BIEN DES ASSURANCES, la réserve était justifiée.**
  Réponse du courtier **Mariens & Co** (Madison Vincent) au gérant le 03/11/2026 :
  **CHERRY FOOD** (client Baloise `EGY575`) a **trois contrats EN VIGUEUR et en ordre de
  paiement** — **3647734 incendie, Rue de Malines 50, c'est-à-dire LE RESTAURANT**
  (échéance 02/09), 3647640 incendie Rue du Béguinage 2 à Wavre (15/07), et **7N30933
  RC entreprise** (03/09).
  🔴 **MONAB, en revanche : TOUS les contrats RÉSILIÉS pour non-paiement de prime**,
  avertissement envoyé le 21/05/2026. C'est cohérent avec la fermeture du 13/12/2025.
  ⚠️ Donc `finances_charges` ne porte aucune ligne d'assurance **alors que les contrats
  existent** : les primes sont payées ailleurs (société ou courtier). **À retrouver** —
  c'est une charge réelle absente du modèle.
  ⚠️ Ne pas proposer d'en souscrire comme une évidence : c'est une charge récurrente
  nouvelle (~40 à 80 €/mois) contre une trésorerie à zéro. La question utile est
  d'abord **ce qui est déjà couvert**.
- **Dettes** : **25 033,85 € restants sur 7 plans, 1 814 €/mois** (vérifié en base le
  15/12/2026). Aucune trésorerie d'avance, fonctionnement au mois le mois depuis trois ans.
  🔴 Ce fichier portait **23 839 € sur 5 plans, 1 793 €/mois**, chiffre du 12/08/2026 resté
  quatre mois en place. Depuis : la dette « Impôt Monab » (500 €/mois) a été **supprimée le
  15/12** après solde, et le plan **SPF impôts personnels d'Abdel** a été recalé de 4 634 €
  à **2 508,39 €**.

  | Jour | Dette | Mensualité | Restant | Dernière |
  |---|---|---|---|---|
  | 8 | Bruxelles Propreté | 125 € | 850 € | 08/08/2027 |
  | **10** | **Abdel impôt (SPF, personnel)** | **500 €** | **2 508,39 €** | **10/06/2027** |
  | 10 | Cotisation Abdel (Xerius) | 500 € | 16 109,46 € | 10/07/2029 |
  | 10 | Engie (Monab) | 315 € | 1 575 € | 10/04/2027 |
  | 20 | Cotisation Moha (Xerius) | 374 € | 1 400 € | 20/03/2027 |

  ⚠️ **Le 10 du mois porte 1 315 €**, soit les trois quarts de l'effort mensuel.
  🔴 **CORRECTION du 15/12, le même jour :** j'avais écrit que les deux lignes sans
  mensualité étaient « les deux plans SPF de Monab ». **C'est faux** — ce sont
  **« nabil » (1 500 €)** et **« Impôt Monab 2026 » (1 091 €)**. Elles n'ont ni
  mensualité ni jour d'échéance, donc elles n'apparaissent **ni dans le calendrier, ni
  dans la charge mensuelle, ni dans l'onglet À payer** : ce sont les deux seules qu'on
  peut oublier sans que l'app prévienne. **À compléter.**
  ✅ Les deux plans SPF Monab ont bien été **ajoutés le 15/12** : celui de **mars 2026**
  (5 876,96 €, communication `+++900/8432/88915+++`, reste **876,96 € au 04/01/2027**) et
  celui d'**octobre 2026** (1 648,01 €, `+++900/9092/62655+++`), ce dernier **soldé le
  15/12** sur confirmation du gérant.
  ⚠️ **Les deux courriers portent la MÊME référence de dette** (impôt des sociétés
  204228399012) : le plan d'octobre est peut-être un second plan sur le solde du premier,
  auquel cas les 876,96 € n'existent plus non plus. **Non tranché** — 02 572 57 57,
  code direct 0121598942.
  ⚠️ **L'ONSS est marqué `regle`** alors que sa fiche porte une échéance au 22/12/2026 et
  des intérêts de 0,29 €/jour. À vérifier : ce dossier part au judiciaire en cas d'impayé.

  🔴 **LE PLAN SPF D'ABDEL — le courrier porte une faute de frappe, sujet clos.**
  Lettre du 27/10/2026 (votre réf. 900913042524, leur réf. 98021537187) : elle affiche un
  7e versement de **5 000 €** le 10/05/2027, ce qui ferait 8 008,39 € alors que la lettre
  annonce elle-même **3 508,39 €** de total. **C'est 500 €** — contrôle : 7 × 500 + 8,39 =
  3 508,39 € exactement. Confirmé par le gérant le 15/12/2026. **Ne pas rappeler le SPF.**
  Coordonnées : **IBAN BE42 6792 0000 0054**, communication **+++900/9130/42524+++**,
  02 572 57 57 code direct 0122781537, `teaminv.vlaamsbrabantnoord@minfin.fed.be`.
  🔴 **Même IBAN que le plan Monab, mais communication DIFFÉRENTE** (+++900/8432/88915+++) :
  c'est la communication structurée qui aiguille le paiement, s'y tromper paie la mauvaise
  dette.

### L'écart passé — sujet clos, ne pas rouvrir

Le compte modélisé dégage ~6 400 €/mois de résultat, soit ~4 600 €/mois après dettes.
Or la trésorerie est restée à zéro pendant trois ans.

**Le gérant a tranché : cet argent a été consommé par de mauvais choix passés** —
rémunérations trop élevées et events ratés. Ce n'est donc **pas une fuite en cours**,
et il ne faut pas y consacrer d'analyse supplémentaire.

Conséquence pour les projections : le résultat modélisé est atteignable, et il
s'accumulera dès lors qu'il cesse d'être consommé. La seule condition est comportementale.

⚠️ La charge « Courses (18%/j) » est **mal nommée** : 6 000 € sur 31 473 € de CA font
**19,1 %**, pas 18 %. Le libellé date d'un CA supposé de 33 000 €.

⚠️ `finances_charges` ne contient **aucune ligne d'impôt**, alors que `finances_dettes`
porte une dette « Impôt Monab ». Le montant à provisionner mensuellement reste à
demander au comptable — c'est la seule correction encore utile à cette table.

### TVA : 900 €/mois — vérifié, ne pas y toucher

Calcul sur **2025, année pleine** (source Skytax) :

| | |
|---|---|
| TVA collectée (6 % / 12 % / 21 %) | 12 442 € |
| TVA déductible sur achats | 3 195 € |
| **TVA nette payée** | **9 247 €, soit 771 €/mois** |

Les 900 € de `finances_charges` sont donc justes. **Une tentative de les porter à
1 619 € a été faite puis annulée** : ce chiffre ne comptait que la TVA *collectée*, en
oubliant la déductible. Ne pas refaire l'erreur.

⚠️ **Le semestre 2026 donne un résultat aberrant** (crédit de TVA de 265 €/mois) parce
que les frais généraux y explosent : **7 120 €/mois contre 620 €/mois en 2025, soit
11,5×**. Ne pas calculer la TVA sur cette base tant que ce pic n'est pas expliqué.

⚠️ **Ne jamais utiliser les déclarations TVA Skytax comme source du CA.** Elles
mélangent des périmètres différents et intègrent la TVA d'events. La référence CA
reste la table `ventes` + les 150 €/jour hors bornes.

### Le hors-bornes vaut 150 €/jour, pas 250 €

Confirmé par le gérant (juillet 2026). C'est le CA caisse + Uber qui ne passe pas par
les bornes de commande. `saisonnalite.hors_bornes` et `parametres.ca_hors_bornes`
sont tous deux alignés sur 150. **Ne pas réintroduire 250.**

### 🔴 SEPTEMBRE EST PASSÉ À 126 €/JOUR — mesuré, appliqué le 24/09/2026

**Ce qui était faux :** `saisonnalite` portait **150 €** pour septembre, une estimation.
Le hors-bornes de septembre a été **mesuré jour par jour** pendant 23 jours
(`ca_jour_declare` moins le CA bornes de `ventes`) : il vaut **126 €/jour**, et il ne
bouge plus depuis le 17e jour.

| | |
|---|---|
| Bornes 01–23/09 | 22 635,40 € |
| **Annoncé par le gérant** | **25 524,50 €** |
| **Hors-bornes réel** | **2 889 €, soit 126 €/jour** |

**Appliqué sur le mois de septembre uniquement** (`saisonnalite.mois = 9` :
`hors_bornes` 150 → 126, `ca_total_jour` 986 → 962). Décision du gérant, option B :
corriger tout de suite plutôt qu'attendre le 30.

🔴 **`parametres.ca_hors_bornes` reste à 150** et les onze autres mois aussi —
**septembre est le seul mois où le hors-bornes a été mesuré.** Ne pas propager les 126 €
aux autres mois tant qu'ils n'ont pas été mesurés de la même façon : ce serait réécrire
du passé jamais observé.

✅ Contrôle : l'app affichait **26 085 €** pour septembre (bornes + 23 × 150). Avec 126
elle affiche **25 533 €**, contre **25 524,50 €** réellement annoncés — **8,90 € d'écart
sur 23 jours**, soit l'arrondi du 126. L'écran et le terrain disent enfin la même chose.

💡 Ce n'était **pas** un bug : les deux chiffres étaient justes, ils ne mesuraient pas la
même chose. L'app estimait, le relevé du soir mesure.

⚠️ **L'exception d'août à 270 €/jour a été annulée** (gérant, 31/08/2026). Après
vérification sur le mois complet, août revient à **150 €/jour comme tous les autres**.
Août 2026 se lit donc **1 036 € bornes + 150 = 1 186 €/jour tout compris**.
Ne pas réintroduire les 270 : la question a été tranchée deux fois.

### Les events se vendent plus cher qu'à Rue Neuve

Ticket moyen d'un corndog en event : **8,80 €** (confirmé par le gérant), contre
~7,55 € réellement encaissés Rue Neuve et 6,50 € de prix affiché. C'est la valeur
utilisée pour convertir un objectif de CA d'event en nombre de corndogs
(`PRIX_CORNDOG_EVENT` dans `App.tsx`). La TVA de 6 % est déduite des calculs d'event.

`events_rentabilite.qte_saucisse` et `qte_fromage` (optionnels) enregistrent la
marchandise emportée, **en cartons**.

Conditionnement et consommation (confirmés par le gérant) :

| | Contenu d'un carton | Consommation |
|---|---|---|
| Saucisse | 8 paquets × 12 = **96 saucisses** | full saucisse : 1 · moitié-moitié : 0,5 |
| Fromage | 10 packs × 32 = **320 morceaux** | full mozza : 2 · moitié-moitié : 1 |

Au mix de Rue Neuve (55 % moitié-moitié, 28 % mozza, 17 % saucisse), un corndog
consomme 0,445 saucisse et 1,11 morceau. Le fromage est presque toujours le facteur
limitant. Un carton de saucisse vaut 40,32 € de matière, un carton de fromage 105,60 €.

**Food cost théorique d'un event : ~10 %** (0,85 € de matière pour un ticket moyen de
8,80 €), contre 18 % pris par défaut dans le formulaire. En réel, compter 12 à 15 %
avec les pertes de transport et l'huile. **Le taux par défaut est donc trop pessimiste
et sous-estime le bénéfice d'un event.**

## 🧮 Méthode de chiffrage — À APPLIQUER À TOUT CALCUL DE GAIN

Ces cinq règles ont été établies le 31/08/2026 en chiffrant l'effet des menus. Elles ont
chacune corrigé une erreur réelle. **Les appliquer à toute estimation future**, quel que
soit le sujet — prix, horaires, fidélité, events.

1. **Comparer le même mois d'une année sur l'autre**, jamais deux mois voisins. Le ticket
   varie de 11,92 € (juin) à 13,57 € (août) **sans qu'aucun changement ait eu lieu** :
   comparer juin à août mesure la saison, pas l'action. Si le mois témoin n'existe pas,
   le dire explicitement au lieu de comparer au mois précédent en silence.
2. **Retirer la tendance de fond avant d'attribuer un gain.** Le taux de menu montait déjà
   de +1,7 point/mois pendant les 8 mois précédant tout changement. Sur les +15,6 points
   d'août, seuls **+12** sont imputables. Toujours projeter la tendance d'abord.
3. **Vérifier les articles par commande** pour distinguer montée en gamme et substitution.
   S'ils montent pendant que les menus montent, c'est de la vente en plus. S'ils baissent,
   une partie des menus remplace des articles déjà vendus et le gain est plus faible.
4. **Compter les suppléments** — le ticket réel moins la valeur des produits. Ils
   pèsent 1,81 à 2,41 €/commande, à 85 % de marge, et ils bougent en sens inverse des
   menus : **le menu absorbe les suppléments** (side et boisson compris à prix fixe).
   Les oublier fausse toute estimation, dans un sens comme dans l'autre.
5. **Raisonner par commande ou pour 100 commandes, jamais par jour.** Le nombre par jour
   suit la fréquentation, qui varie de 40 % selon la saison, et masque tout le reste.

**Et séparer toujours l'effet fréquentation de l'effet ticket.** Contre août 2025,
85 % du gain vient de plus de clients (+2 430 €) et 15 % du ticket (+416 €). Un
changement de carte agit sur le ticket, pas sur le flux : ne jamais lui attribuer
la fréquentation. L'app fait cette décomposition automatiquement dans l'onglet
Stats → Le mois (« D'où vient l'écart »).

🔴 **Un raisonnement ne remplace jamais un témoin.** L'effet des menus a été chiffré
successivement à 1 700 €, 300 €, 2 280 €, puis **350 €/mois** — la bonne valeur, obtenue
seulement quand les exports détaillés d'août 2025 ont donné le même mois de l'année
précédente avec son détail produits. Les trois premières estimations comparaient des mois
voisins ou raisonnaient. **Devant une comparaison de mois voisins, dire qu'on ne sait pas
et demander l'export du même mois de l'année passée** — c'est le seul chemin qui a marché.

⚠️ **Les exports détaillés se parsent.** Le « Rapport de vente » EasyOrder commande par
commande est un PDF en colonnes (Commande / Produit / Nombre / Prix unitaire / Sous-total)
dont les positions x **changent d'un export à l'autre** : détecter les colonnes depuis la
ligne d'en-tête de chaque page, ne pas coder les x en dur. Le sous-total par commande moins
la somme des lignes produit donne les suppléments, invisibles autrement. Le point de
contrôle : la somme des effets doit retomber sur l'écart de ticket calculé depuis `ventes`.
Un export « sale » (events, périodes mélangées) reste exploitable : filtrer sur les
`reference` présentes dans `ventes`.

## Tables clés

| Table | Contenu |
|---|---|
| `menu_produits` | Produits vendus : `nom`, `categorie` (texte libre), `prix_vente`, `actif` |
| `menu_ingredients` | Coût unitaire de chaque ingrédient |
| `menu_recettes` | Lie produit ↔ ingrédients avec quantités. Seule FK vers `menu_produits` |
| `saisonnalite` | CA bornes par mois, détail semaine/week-end. **Source de référence pour le CA** |
| `ventes_produits` | Historique quantités + CA par produit et par période (extrait partiel) |
| `top_produits` | Moyennes/jour par produit, marge unitaire, part de marge |
| `finances_charges` / `finances_dettes` | Charges mensuelles et plans de remboursement |
| `stock` | Inventaire par point de vente. Colonnes ajoutées : `ingredient_id`, `conso_jour`, `unites_par_lot` |
| `ventes` | **27 758 commandes bornes, historique complet sans trou** (01/08/2025 → 31/08/2026, 395 jours). Source de référence pour toute analyse par jour, par jour de semaine ou par heure. La commande erronée #ZHATPX (01/08/2026, 1 903,80 €) a été volontairement exclue à la demande du gérant |
| `courses_remplacements` | Remplacement ponctuel de courses, une ligne par semaine (lundi) |
| `parametres` | Clé/valeur partagé : `ca_hors_bornes`, `courses_ordre`, `courses_ancrage` |
| `journal` | **Journal de bord append-only.** Idées, projets évoqués, décisions, questions ouvertes. **À lire au démarrage de chaque session.** Ne jamais supprimer une ligne |
| `ca_jour_declare` | **CA quotidien annoncé par le gérant en fin de journée, tout compris.** Créée le 01/09/2026. `ca_total` − CA bornes de `ventes` = **hors-bornes réel du jour**. ✅ **Lue par l'app depuis le 01/12/2026** (voir ci-dessous) |

⚠️ Les horodatages de `ventes` sont des **heures locales stockées avec un fuseau UTC**.
Ne pas convertir les fuseaux, lire l'heure telle quelle. Seules 2 commandes sur 23 444
dépassent 22h, donc l'attribution des dates est fiable.

⚠️ `ventes_produits` sous-estimait le CA d'environ 11 à 15 % sur les périodes anciennes.
Les deux périodes de juillet 2026 ont été recalées sur les exports EasyOrder réels via
une ligne `SUPPLEMENTS/EXTRAS` (suppléments, sauces, chapelures, quantités > 1, non
rattachables à un produit). **Les totaux de période sont justes, les CA par produit
restent des estimations.** Pour toute analyse de CA global, préférer `saisonnalite`.

Anomalie non résolue : sur le 01-18/07, l'ancien jeu de données donnait 911 corndogs
Saucisse/Mozza contre 848 dans l'export bornes — plus d'articles mais moins de CA. Les
quantités d'origine ont été conservées faute de pouvoir vérifier leur provenance
(possiblement caisse + Uber inclus). Ne pas les écraser sans avoir tranché.

## Carte actuelle

| Catégorie | Prix | Food cost |
|---|---|---|
| Corndog seul (Saucisse / Mozza / S+M) | 6,00–6,50 € | 12–15 % |
| Signatures (Saitama / Ace / Suisse / Sekai) | 6,00–7,50 € | 12–16 % |
| Sides (Gyoza / Karaage / Tempura x4) | 4,30 / 4,60 / 4,90 € | 22–28 % |
| Menu Bubble Dogs | 10,00 € | 12–15 % |
| Menu Good Deal | 10,00 € | 15–17 % |
| Bubble Dog XL | 12,90 € | 17–19 % |
| Good Deal XL | 12,90 € | 19–21 % |

Les XL ont été lancés à 12,30 € les 30-31/07/2026 puis passés à **12,90 €**. Les ventes
déjà enregistrées dans `ventes_produits` pour ces deux jours restent à 12,30 € : c'est le
prix réellement pratiqué à l'époque, ne pas le réécrire.

- **Bubble Dog XL n'a pas de frites** (choix assumé : le bubble tea porte la valeur perçue).
  Good Deal XL en a. C'est volontaire, ne pas « corriger ».
- Menu Gyoza : supprimé (jamais activé).
- Menu Étudiant : renommé **Menu Good Deal**. L'historique de ventes garde le libellé
  `MENU ETUDIANT` — en tenir compte pour toute comparaison dans le temps.
- Coûts matière : karaage 0,24 €/pièce, tempura crevette 0,28 €/pièce.

## Constats d'analyse (juillet 2026)

1. **Taux de prise de menu — le levier principal, et il bouge.** Mesuré sur les tickets
   bornes :

   | Période | Menus/jour | % de prise de menu |
   |---|---|---|
   | 1–18 juillet 2026 | 31,9 | 24,1 % |
   | 18–24 juillet | 17,9 | 22,2 % |
   | **25–31 juillet** | **32,9** | **36,5 %** |

   Bascule nette à partir du 25/07, après le renommage du menu et les changements de
   borne. À commandes identiques (418 vs 418), le ticket moyen passe de **12,24 € à
   13,75 €**, soit ~+2 600 €/mois de CA et ~1 000 €/mois de marge. À reconfirmer sur
   plusieurs semaines : l'échantillon est de 7 jours et les changements ont été lancés
   ensemble, donc impossible d'isoler lequel a produit l'effet.
2. **Les accompagnements — constat corrigé le 11/08/2026.** L'ancienne version de cette
   ligne (« ~2 ventes/jour, 6 €/jour de marge ») était **fausse** : elle ne comptait que
   les sides vendus seuls et ignorait ceux pris **en option sur un corndog**, qui font
   l'essentiel du volume et n'apparaissent **pas** dans le « Rapport de vente » — il faut
   la « Liste de commande » détaillée pour les voir (`° SIDE: …`).

   Taux de prise réel, mesuré sur le détail ligne à ligne :

   | Side pris en option | 09-11/07 | 09-11/08 |
   |---|---|---|
   | Frites | 11,0 /100 cmd | 4,5 |
   | Tempura crevette | — | 3,0 |
   | Poulet karaage | — | 2,0 |
   | **Total side payant** | **11,0** | **9,5** |

   Rapporté aux seuls corndogs seuls (les seuls à avoir le choix), le taux est de
   **10,6 % en juillet et 10,9 % en août : identique**.

   **Karaage et tempura n'ont créé aucune vente additionnelle — ils ont remplacé des
   frites**, mais à 4,60/4,90 € contre 3,50 €, la substitution rapporte ~1,20 € de plus
   par side. Les sides pèsent **~30 €/jour de marge (~900 €/mois)**, pas 6 €/jour.
   Poste stable qu'on ne fait pas grandir : ne pas bâtir de plan de croissance dessus,
   mais ne plus le traiter comme négligeable.

   ⚠️ Chiffre extrapolé depuis 3 jours (dim-lun-mar, les plus faibles) : c'est la mesure
   la moins solide du dossier. À reconfirmer sur une semaine complète.
3. **Les menus XL démarrent au-dessus des prévisions.** Lancés le 30/07/2026, ils font
   déjà 30 % des menus sur leurs deux premiers jours (24 unités sur 80). Attention à ne
   pas leur attribuer la hausse du taux de menu : celle-ci a commencé le 25/07, cinq
   jours avant leur mise en ligne.
   À 12,90 €, un XL rapporte **+1,94 €** de marge par rapport à un menu à 10 € — contre
   +1,34 € au prix de lancement de 12,30 €.

### Estimation du gain (au 31/07/2026) — À MANIER AVEC PRUDENCE

**Toujours raisonner par commande, jamais par jour.** Le nombre de menus par jour est
trompeur : il suit la fréquentation, qui varie de 40 % selon la saison. Ramené aux
commandes, l'effet est net :

**Le renommage Menu Étudiant → Menu Goodeal a eu lieu le 21/07/2026** (confirmé par le
gérant ; cohérent avec les horodatages, les lignes importées le 19/07 à 17h37 portant
encore `MENU ETUDIANT`). Coupure à cette date :

| Période | Commandes | Menus | **Menus / 100 cmd** |
|---|---|---|---|
| 1–20/07 *(avant)* | 1 702 | 584 | **34,3** |
| 21–31/07 *(après)* | 644 | 311 | **48,3** |

**+41 %.** Mais l'effet n'est pas immédiat : 21-24/07 reste à 36,0, la bascule se produit
au 25/07 (54,9 sur 25-31). Soit un effet différé — les clients qui reviennent découvrent
le nouveau nom — soit un second changement le 24-25 qui reste à identifier.

**Estimation du gain : ~950 €/mois de marge** (+14,0 menus/100 cmd × 2,75 €, plus la
prime XL). Fourchette réaliste **950 à 1 380 €/mois** selon que le taux se stabilise
vers 48 ou vers 55. Ne pas retenir le chiffre haut : il vient d'une coupure au 25/07
choisie après avoir vu les données, ce qui gonfle l'écart.

⚠️ **EasyOrder réécrit les noms de produits rétroactivement dans ses exports** : le
libellé affiché est le nom actuel du produit, pas celui en vigueur lors de la vente. Ne
jamais dater un changement de carte à partir des libellés d'un export — utiliser les
`created_at` des lignes en base, qui figent le nom au moment de l'import.

Les XL (lancés le 30/07) ne peuvent pas expliquer une rupture au 25/07.

**Confirmé sur août 2026 (1-11/08, 796 commandes, chargées dans `ventes`) :**

| | Commandes | CA bornes | Ticket | Menus / 100 cmd |
|---|---|---|---|---|
| 1–20/07 *(avant renommage)* | 1 702 | — | 12,68 € | 34,3 |
| 21–31/07 | 644 | — | 13,25 € | 48,4 |
| **1–11/08** | **796** | **10 949 €** | **13,76 €** | **~53** |

Hors-bornes à 150 €/j → **~1 145 €/jour tout compris** sur cette première quinzaine.
Le mois complet est finalement sorti à 1 036 €/j bornes, soit 1 186 € tout compris. **C'est le meilleur mois de tout
l'historique**, devant décembre (1 159 €/j) et avril (1 156 €/j), et 25 % au-dessus de la
moyenne annuelle de 1 035 €/j. Contre août 2025 : +50 €/j aux bornes, mais surtout un
ticket qui passe de ~12,50 € à 13,76 € — la hausse ne vient donc pas que de la saison.

**995 €/jour aux bornes**, contre 945 € en août 2025 et 751 € sur la fin juillet 2026.
L'objection « c'est juste la saison » tombe : le ticket monte *en même temps* que la
fréquentation, ce qu'un effet de saison seul ne produit pas. Les XL pèsent 13,7 pour
100 commandes, soit **25,5 % des menus** — ils prennent une vraie part sans avoir
déclenché la bascule du 25/07 (ils n'existaient pas encore).

Le gérant a tranché : **on garde les deux menus XL**, ils sont rentables et se vendent.

Réserve restante : le renommage et les changements de borne ont été lancés ensemble,
impossible d'isoler lequel porte l'effet.

### Août 2026, mois complet — meilleur mois de l'historique

Chargé le 31/08/2026 : **2 336 commandes, 32 127 €, 1 036 €/jour aux bornes**, ticket
**13,75 €**. Avec 150 € de hors-bornes : **1 186 €/jour**, soit **~36 800 €** sur le mois.

Contre août 2025 (945 €/j) : **+91 €/jour**, soit **+2 846 € sur le mois**.

⚠️ **CORRECTION DU 31/08/2026 — le ticket d'août 2025 était de 13,57 €, pas ~12,50 €.**
Le chiffre de 12,50 € était faux et traînait dans ce fichier. Conséquence : l'écart de
ticket sur un an n'est que de **+0,18 €**, et la décomposition du gain annuel est :

| | Effet | Part |
|---|---|---|
| **Plus de clients** (69,6 → 75,4 cmd/jour) | **+2 430 €** | 85 % |
| **Ticket plus élevé** (13,57 → 13,75 €) | **+416 €** | 15 % |
| **Total** | **+2 846 €** | |

**L'écart d'une année sur l'autre vient à 85 % de la fréquentation, pas de la carte.**
Ne pas attribuer les +2 800 € aux menus : la comparaison juillet → août 2026 le laissait
croire, mais août est structurellement un mois à fort ticket (13,57 € dès 2025, contre
12,68 € en septembre). La saison explique l'essentiel de la hausse du ticket de juillet
à août.

### Ce que valent vraiment les changements — TRANCHÉ le 31/08/2026

**Sujet clos.** Les exports détaillés d'août 2025 et septembre 2025 (« Rapport de vente »
commande par commande, avec sous-totaux) ont été chargés. Ils donnent le témoin qui
manquait : **le même mois, l'année précédente, avec le détail produits.**

Le parsing est validé : la somme des deux effets donne +417 €, contre +416 € calculés
indépendamment depuis `ventes`. Les chiffres sont bons à l'euro près.

| | Août 2025 | Août 2026 | Écart |
|---|---|---|---|
| Menus / 100 cmd | 32,5 | **53,7** | **+21,2** |
| Corndogs seuls / 100 | 111,2 | 84,9 | −26,3 |
| Signatures / 100 | 5,7 | 5,7 | 0,0 |
| **Articles par commande** | **1,59** | **1,53** | **−0,06** |
| Valeur des produits | 11,16 € | 11,94 € | **+0,78 €** |
| **Suppléments** | **2,41 €** | **1,81 €** | **−0,60 €** |
| **Ticket** | 13,57 € | 13,75 € | **+0,18 €** |

**RÉSULTAT RETENU : +417 €/mois de CA, soit ~350 €/mois de marge.**

🔴 **Le menu ABSORBE les suppléments, il ne les tire pas.** C'est l'inverse de ce qui
avait été conclu le 31/08 au matin. Avant, le client prenait un corndog à 6,50 € et
ajoutait 2,41 € d'extras. Maintenant il prend un menu à 10 € où le side et la boisson
sont compris à prix fixe. Les +1 824 € gagnés sur la valeur produits sont annulés par
−1 407 € de suppléments perdus.

🔴 **Les articles par commande BAISSENT sur la vraie comparaison** (1,59 → 1,53). Il y a
donc bien substitution. Le « pas de substitution » conclu depuis juin→août était faux :
**juin 2026 était le point bas de l'année sur tous les indicateurs à la fois** (ticket
11,92 €, articles 1,46, suppléments 1,32 €). Ce n'était pas un témoin, c'était un creux.

⚠️ **Estimations successives, à ne pas refaire :** 1 700 € → 300 € → 2 280 € → **350 €**.
Les trois premières reposaient sur des comparaisons de mois voisins ou sur des
raisonnements. Seule la dernière s'appuie sur le même mois d'une année sur l'autre avec
le détail produits des deux côtés. **Un raisonnement ne remplace jamais un témoin.**

⚠️ La tendance de « +1,7 point de menu par mois » calculée sur `ventes_produits` est
douteuse : août et septembre 2025 sont tous deux à ~32,4 menus/100, alors que oct-nov 25
donne 25,8 par la méthode des rapports de synthèse. Les deux méthodes ne concordent pas.
Ne pas réutiliser cette tendance sans l'avoir revérifiée sur des exports détaillés.

### Le vrai levier : le menu à 10 € est trop bon marché

C'est la conséquence directe de ce qui précède. Convertir 21 commandes sur 100 en menu
ne rapporte que 0,18 € parce que le menu rend plus qu'il ne prend : le client qui payait
6,50 + 2,41 = 8,91 € paie 10 € et reçoit en plus un side et une boisson.

**Passer Menu Good Deal et Menu Bubble Dogs de 10 € à 10,50 € : ~490 €/mois**
(979 menus non-XL × 0,50 €), coût nul, applicable immédiatement. Ça double le gain de
toute l'opération. Le menu reste 2 € sous le prix à la carte.

### Août 2026, mois complet — meilleur mois de l'historique

Chargé le 31/08/2026 : **2 336 commandes, 32 127 €, 1 036 €/jour aux bornes**, ticket
**13,75 €**. Avec 150 € de hors-bornes : **1 186 €/jour**, soit **~36 800 €** sur le mois.

Contre août 2025 (945 €/j) : **+2 846 € sur le mois**, dont :

| | Effet | Part |
|---|---|---|
| **Plus de clients** (69,6 → 75,4 cmd/jour) | **+2 430 €** | 85 % |
| **Ticket plus élevé** (13,57 → 13,75 €) | **+416 €** | 15 % |

**L'écart d'une année sur l'autre vient à 85 % de la fréquentation, pas de la carte.**
L'argent est bien là — l'intuition du gérant (« au moins 3 000 €/mois en plus ») est
juste sur le CA — mais la carte n'en porte que 15 %.

⚠️ **Le 26/08 est une fuite d'eau** : fermeture vers 16h, 663 € au lieu des ~950 €
attendus un mercredi. Enregistré dans `jours_speciaux` (type `incident`). Sans lui, la
moyenne d'août serait d'environ 1 045 €/jour aux bornes. Ne pas traiter ce mercredi
comme un jour normal dans une analyse par jour de semaine.

### Ouvrir une heure plus tôt le week-end — test des 29-30/08, concluant

Le gérant a avancé l'ouverture d'une heure sur ces deux jours. Résultat mesuré :

| | Ouverture | CA de l'heure gagnée | Reste de la journée | Total |
|---|---|---|---|---|
| **Sam 29/08** | 12h08 *(au lieu de ~13h05)* | **116 €** · 8 cmd | 1 533 € | **1 649 €** |
| **Dim 30/08** | 13h07 *(au lieu de ~14h05)* | **179 €** · 10 cmd | 636 € | **815 €** |

**Ce n'est pas un report de demande, c'est du CA en plus.** Le reste de la journée n'a
pas baissé : le dimanche 30 fait 636 € après 14h, contre 639 € de moyenne sur les quatre
autres dimanches d'août. Le samedi 29 fait même mieux que la moyenne des autres samedis
(1 533 € contre 1 318 €).

Les deux journées sont les **meilleures de l'été** dans leur catégorie.

**Économie de l'opération :** ~295 € de CA pour deux heures de travail supplémentaires,
soit ~60 € de main-d'œuvre à deux. Marge nette de l'ordre de **150 à 190 € sur deux jours**.
Généralisé à tous les week-ends : ~15 000 €/an de CA, **~650 €/mois de marge**.

✅ **CONFIRMÉ UNE TROISIÈME FOIS — dimanche 20/09/2026.** Première commande à 13h05 au
lieu de ~14h05 : **97,50 € sur l'heure gagnée**. C'est le **seul dimanche de septembre
2026 avec des ventes avant 14h**, donc la mesure est propre.
Et toujours pas de report : le reste de la journée fait **618 € après 14h**, contre 653 €
le 06/09 et 375 € le 13/09 — dans la fourchette normale, pas en dessous.

✅ **QUATRIÈME CONFIRMATION — samedi 26/09/2026.** Première commande à **12h11** au lieu
de ~13h05 : **132,80 € sur l'heure gagnée**, 8 commandes. C'est la plus grosse des quatre
mesures.

✅ **CINQUIÈME — dimanche 27/09/2026** : première commande à **13h24**, **61,80 €** sur
l'heure gagnée, 3 commandes. La plus faible des cinq, sur une journée globalement creuse.

**Cinq mesures : 116 € · 179 € · 97,50 € · 132,80 € · 61,80 €**, moyenne **117 €** de CA
par jour d'ouverture avancée pour ~30 € de main-d'œuvre. **C'est l'action la mieux établie
du dossier** — cinq observations, toutes positives, aucune baisse du reste de la journée.
Sur les deux jours du week-end : **~12 000 à 15 000 €/an de CA, ~550 à 650 €/mois de
marge.** ⚠️ La moyenne a baissé de 131 à 117 € en ajoutant le 27/09 : retenir plutôt le
bas de la fourchette.

### Les XL ne cannibalisent PAS les menus normaux — vérifié le 11/08/2026

Décomposition par 100 commandes, depuis les rapports produits EasyOrder :

| Pour 100 commandes | 01-18/07 | 18-31/07 | **01-11/08** |
|---|---|---|---|
| Menus normaux (Goodeal + Bubble Dogs) | 34,8 | 39,5 | **39,8** |
| Menus XL | 0 | 2,9 | **13,6** |
| **Total menus** | **34,8** | **42,4** | **53,4** |
| Corndogs seuls | 96,8 | 88,4 | **83,1** |
| Signatures | 8,9 | 11,7 | **6,4** |

La ligne des menus normaux **ne bouge pas** (39,5 → 39,8) pendant que les XL passent de
2,9 à 13,6. Les XL se servent donc sur les **corndogs seuls** (96,8 → 83,1) et les
**signatures** (8,9 → 6,4), pas sur les menus existants. C'est la montée en gamme visée.

Confirmation : le nombre d'articles par commande reste à **1,50 puis 1,54**. Les clients
n'achètent pas plus d'articles, ils achètent plus cher — effet durable, pas un effet de
panier gonflé.

**Menu Bubble Dogs a doublé** : 7,0 → 14,3 pour 100 commandes (XL compris). C'est la
gamme qui progresse le plus vite en proportion.

**Gain réestimé : 1 400 à 1 700 €/mois de marge** (au lieu de 950-1 380 €). Sur 2 180
commandes/mois : +5,0 menus normaux × 2,75 € et +13,6 XL × 4,69 € ≈ 1 690 €/mois.
Contre-vérifié par le ticket (+1,08 €/cmd × 2 180 = +2 350 € de CA, ~72 % de marge).
Retenir le bas de fourchette : l'échantillon d'août ne fait que 11 jours.

À surveiller : si le recul des signatures (8,9 → 6,4) se poursuit, quatre références
perdront leur raison d'être en carte. Pas d'action pour l'instant.

⚠️ Le « Rapport de vente » EasyOrder ne liste **pas** les options (sides, panures,
suppléments) — seulement les produits. Pour tout ce qui est pris en option, il faut la
« Liste de commande » détaillée. Ne pas conclure à l'absence de ventes depuis un rapport.
**✅ Ne vaut plus que pour les exports PDF : depuis le 19/09/2026 le WEBHOOK fournit les
options avec leur prix (table `commandes_live_options`).**
4. **`top_produits` régénéré le 12/08/2026** sur le rapport produits du 01-11/08
   (800 commandes, commande erronée exclue), prix de `menu_produits`, coûts de
   `menu_recettes`. Total : **996 €/jour de CA, 844 €/jour de marge**, cohérent avec
   les 995 €/jour mesurés aux bornes.

   **Le Menu est devenu la première famille de marge, devant le Corndog :**

   | Famille | Marge/jour | Part | *Ancienne table* |
   |---|---|---|---|
   | **Menu** | **347 €** | **41,1 %** | *29 %* |
   | Corndog | 337 € | 39,9 % | *63 %* |
   | Suppléments (panures, sauces) | 85 € | 10,1 % | *absent* |
   | Side | 29 € | 3,4 % | *1 %* |
   | Signature | 28 € | 3,3 % | *5 %* |
   | Bubble tea | 15 € | 1,7 % | *2 %* |
   | Boisson | 3 € | 0,4 % | *1 %* |

   ⚠️ La ligne **SUPPLEMENTS** réconcilie le total avec le CA mesuré : ce sont les
   panures et sauces payantes, qui n'apparaissent **pas** comme produits dans les
   exports EasyOrder. 100 €/jour de CA, soit 10 % de la marge — un poste invisible
   jusqu'ici et loin d'être négligeable.

   ⚠️ Les sides incluent ceux pris **en option** sur un corndog, extrapolés depuis
   les 200 commandes détaillées du 09-11/08. Le prix des softs (2,50 €) est estimé,
   il n'est pas en base.

## Module Horaires

### Deux tables, deux rôles — ne pas les confondre

| Table | Contenu | Qui saisit |
|---|---|---|
| `horaires` | Postes encodés à l'avance | un admin |
| `heures_jours` | Heures réellement travaillées | la personne elle-même |

⚠️ **« A travaillé » vient de `heures_jours`.** Un calcul d'effectif qui ne lit que
`horaires` rate tout le monde : c'est le bug corrigé le 12/08/2026, où une journée
avec un renfort déclaré s'affichait quand même « complet ».

`CYCLE` dans `App.tsx` porte la rotation fixe. **Wassim en a été retiré** (gérant,
12/08/2026) : il n'apparaît que les jours où il encode ses heures.

✅ **Le cycle a été refait le 04/11/2026 et il est à jour : DEUX gérants, Abdel et
Mohammed, sur DEUX semaines** (et non trois). Point de départ `CYCLE_START_DATE`
= 2026-11-02. **Nabil n'y figure plus.**

🔴 **CORRECTION DU 29/11/2026.** Ce fichier portait encore « Il reste Abdel, Nabil et
Mohammed », et j'ai proposé au gérant de retirer Nabil du cycle et de redéployer.
**C'était inutile : le code était déjà correct, c'est CE FICHIER qui était périmé.**
Leçon : **vérifier dans `App.tsx` avant d'annoncer qu'un changement de code est
nécessaire** — la section Horaires de ce fichier n'avait pas suivi la refonte du 04/11.

⚠️ Il reste une occurrence du prénom dans une **liste de secours** (`App.tsx` ~l.2633),
utilisée seulement si la table `users` ne se charge pas. Sans effet : Nabil garde un
compte de travailleur, donc son nom vient de la base. Ne pas s'en alarmer.

### 🔴 Retrait des droits de Nabil — 29/11/2026

**La démission est publiée au Moniteur belge** (confirmé par le gérant). Appliqué en base
le 29/11 (migration `nabil_retrait_droits_admin_et_rotation_courses`) :

| | Avant | Après |
|---|---|---|
| `users.role` (id 2, Nabil) | `admin` | **`employe`** |
| `parametres.courses_ordre` | `Moha,Nabil,Abdel` | **`Moha,Abdel`** |

✅ **Le `CYCLE` du planning était déjà à jour** (refait le 04/11), aucun déploiement
n'a été nécessaire — voir la correction dans la section Module Horaires.

Admins restants : **Abdel (`superadmin`), Mohammed (`admin`)**. Décision du gérant :
*« enlève les droits à Nabil, laisse étudiant »* — il garde donc un compte de
travailleur, ce n'est pas un oubli.
⚠️ La rotation des courses passe de 3 à 2 personnes : **l'ordre des tours se décale**.

⚠️ **Son mot de passe n'a PAS été changé** : il peut encore se connecter et voir stock,
heures et planning. C'est un choix assumé du gérant, à rediscuter s'il doit être coupé
complètement.

⚠️ **La banque ne retire rien toute seule.** La publication au Moniteur change le statut
juridique, mais **la banque ne surveille pas le Moniteur** : il faut s'y rendre avec la
publication + l'extrait BCE à jour. Vérifier aussi que la **BCE** et le **registre UBO**
(obligation dans le mois) sont à jour, et que le **transfert des parts** est bouclé, pas
seulement la démission. ✅ **La banque est BELFIUS** (gérant, 01/12/2026). Numéro général **02 222 11 11**.
⚠️ **Un mandataire ne se retire pas par téléphone** : passage en agence avec carte d'identité,
publication au Moniteur, extrait BCE à jour et registre des parts. **Mandat d'administrateur
et procuration sur le compte sont DEUX choses distinctes** — retirer l'un ne retire pas l'autre.
Penser aussi à bloquer sa carte de débit.

### 🔴 LES MOTS DE PASSE SONT STOCKÉS EN CLAIR — découvert le 29/11/2026

`users.password` contient les mots de passe **en clair**, non hachés. Combiné aux
**48 tables sans RLS** (voir la section Sécurité), cela signifie que **toute personne
capable de lire la clé anon — publiée dans le JavaScript du site — peut lire tous les
mots de passe, y compris celui du superadmin.**

🔴 **Conséquence directe : retirer un rôle ne protège de rien tant que ce point n'est pas
réglé.** C'est le point le plus sensible de l'installation.
**Ne jamais recopier ces mots de passe dans ce fichier, dans le dépôt Git, ni dans une
conversation.**
Correctif minimal et gratuit : changer les mots de passe des personnes restantes, puis
traiter le hachage en même temps que les policies RLS.

### Effectif attendu et remplacements

- **2 personnes tous les jours, 3 le samedi** — voir « Capacité de service » plus haut.
- `equipeDuJour()` = prévus + déclarants − remplacés. Tant qu'un remplacement n'est
  pas attribué, la journée compte une personne de trop : c'est ce qui déclenche la
  demande à l'écran.
- **La personne qui déclare ses heures EST le remplaçant.** Abdel n'indique que
  *qui* elle remplace — jamais qui est venu, l'app le sait déjà.
- La colonne `heures_jours.remplace_nom` (ajoutée le 12/08/2026) stocke cette
  attribution. `horaires.remplace_nom` existe aussi pour les postes encodés :
  **toute lecture doit couvrir les deux sources**.
- **Seul le superadmin attribue** — Abdel est le seul à porter ce rôle ; Moha et
  Nabil sont `admin`. En sous-effectif, lui seul peut aussi inscrire la personne
  manquante.
- La personne remplacée le voit dans son calendrier (pastille orange), dans la liste
  du mois, et dans la fiche du jour.

### Remplacements d'août 2026

| Date | Remplacé | Par |
|---|---|---|
| mer 19/08 · jeu 20/08 · mer 26/08 | **Nabil** | Zakaria |
| jeu 27/08 | **Nabil** | Momo |
| sam 29/08 | **Mohammed** | Wassim |

**Nabil 4 fois, Mohammed 1, Abdel 0.** Zakaria couvre Nabil les mercredis et jeudis
de façon répétée : si ça continue, l'acter dans le `CYCLE` plutôt que de le rattraper
chaque semaine.

⚠️ Wassim a déclaré **210 h sur juillet-août**, le plus gros volume après les gérants.
Son quota étudiant est de 650 h/an : à ce rythme il le dépasse vers février, et les
cotisations passent au taux plein.

## Module Stock

### Trois statuts, pas deux

`stockStatut()` dans `App.tsx` classe chaque article :

| Statut | Cas | Affichage |
|---|---|---|
| `alerte` | quantité chiffrée sous le seuil | rouge, compté dans les alertes |
| `verifier` | quantité en toutes lettres (« OK », « assez », « plein ») | orange, badge `n ?` |
| `non_compte` | quantité vide | gris, **hors alertes** |

Avant cette correction, une quantité non numérique était traitée comme suffisante :
**11 articles Rue Neuve, dont la Saucisse, ne pouvaient jamais alerter.** Et les
quantités vides comptaient comme alertes, ce qui noyait le compteur sous les 126
articles vides des kits event.

### Consommation théorique et quantités à commander

`stock.ingredient_id` relie un article à `menu_ingredients` (11 correspondances sûres
sur Rue Neuve). `stock.conso_jour` porte la consommation théorique quotidienne,
calculée depuis les recettes × les ventes de juillet 2026 majorées de 17 % pour le
hors-bornes. La liste à commander en déduit une quantité, pondérée par le coefficient
de saisonnalité du mois en cours, sur 7 jours de couverture.

### Le vrai problème de stock : la rupture, pas la perte

**Posé par le gérant le 12/08/2026 — à ne jamais réécrire dans l'autre sens.**

*« Au Sekai on perd très peu de marchandises car nos marchandises durent longtemps,
le fromage et la saucisse peuvent durer des mois. Le souci c'est qu'on gère mal
car on n'a pas de stock dispo. »*

Conséquences, toutes importantes :

- **Ne pas chercher du gaspillage matière** : il n'y en a quasiment pas. L'écart de
  ~1 500 €/mois entre food cost réel (19 %) et théorique (14 %) vient d'ailleurs
  (achats hors recettes, à-coups d'achat, portionnement), pas de la poubelle.
- **Sur-stocker ne coûte presque rien** : la marchandise se garde des mois, donc le
  seul coût est l'immobilisation de trésorerie, et elle est temporaire.
- **Une rupture coûte une journée de vente** — jusqu'à 1 400 € un samedi. L'asymétrie
  est écrasante : une semaine de stock en plus sur le fromage coûte ~317 € de cash
  récupérable, une rupture de samedi coûte ~500 € de marge définitivement perdue.
- **`JOURS_COUVERTURE` est donc passé de 7 à 14 jours** dans `App.tsx`. Ne pas le
  redescendre au nom de la trésorerie : c'est un faux calcul d'économie.
- L'inventaire garde son intérêt, mais **pour un autre motif** : séparer les achats
  de la consommation réelle (les achats sont irréguliers alors que la conso est
  régulière) et fiabiliser les seuils — pas pour traquer des pertes.

### Unités de comptage : **tout se compte en PAQUETS** (gérant, 12/08/2026)

Saucisse, fromage, barquettes, frites, panko — le comptage se fait en paquets, jamais
en cartons ni en pièces. `stock.unites_par_lot` = nombre d'unités de recette par paquet :

| Article | 1 paquet = | `conso_jour` est en | `unites_par_lot` | Conso réelle |
|---|---|---|---|---|
| **Fromage** | 32 morceaux = **16 pièces Mozza** | pièces Mozza (1 pièce = 2 morceaux) | **16** | 4,33 paquets/jour |
| **Saucisse** | **12 saucisses** | saucisses entières | **12** | 4,71 paquets/jour |
| Barquettes, Frites, Panko | à renseigner | — | 1 | — |

⚠️ Le fromage se compte en **pièces Mozza dans les recettes** (`quantite` = 1 pour un
full mozza, 0,5 pour un moitié-moitié), donc 2 morceaux par pièce. Ne pas confondre les
deux unités : c'est un facteur 2 sur toute la couverture de stock.

Seuils recalés sur **10 jours** de consommation (fromage 44 paquets, saucisse 48).
L'ancien seuil de la saucisse était de 10 paquets, soit **2 jours** — c'est très
probablement la cause des ruptures répétées.

Trois articles restent sans `conso_jour` — Céréales, Nouilles, Baguette — parce que ce
sont des chapelures alternatives absentes des recettes de base : leur consommation
dépend du choix du client, que les données ne tracent pas.

### Onglet « ⚡ Manquants »

Recherche par nom sur tous les magasins, tolérante aux accents et à la casse. Un appui
passe la quantité à 0, ce qui bascule l'article dans les alertes existantes — pas de
nouveau modèle de données. Un article absent du catalogue se crée depuis la recherche
en choisissant son magasin. Les signalements de la session s'affichent dans un encadré
« Ma liste », retirables ; retirer un article créé depuis cet écran le supprime.

Une recherche par nom existe aussi dans l'onglet « Par magasin ».

### Rotation des courses

Bandeau en tête de l'onglet Stock, **sur l'écran d'accueil uniquement** (le gérant a
demandé qu'il n'apparaisse pas deux fois). Ordre et semaine de départ dans
`parametres` : `courses_ordre` = `Moha,Nabil,Abdel`, `courses_ancrage` = `2026-08-10`.

Un remplacement ponctuel s'enregistre dans `courses_remplacements` et **n'écrase que
la semaine concernée** : le cycle sous-jacent n'est pas décalé, chacun garde son tour
les semaines suivantes.

## 📆 Relevé quotidien de septembre 2026 — en cours

Le gérant envoie chaque soir le CA total de la journée (tout compris). Enregistrer dans
`ca_jour_declare`, une ligne par date. **Ne pas confondre avec `ventes`**, qui ne porte que
les bornes : la différence entre les deux EST le hors-bornes réel.

✅ **Convenu avec le gérant le 26/09/2026 : il signale les journées à effectif réduit.**
(*« Ok je te dirai. »*) Ces journées faussent le hors-bornes sans laisser de trace —
le 25/09, avec une seule personne et Uber coupé, il est tombé à 4,80 € et j'ai failli
conclure à une erreur de saisie. **Les écarter du calcul du hors-bornes normal, les garder
dans le CA du mois.** Si un jour le hors-bornes s'effondre sans explication, poser la
question avant de conclure.

### 🔴 CORRECTION DU 15/09/2026 — la référence à utiliser

Les écarts annoncés du 01 au 14/09 (+19 % à +24 %) étaient **faux**. Ils comparaient
chaque journée à la **moyenne du jour de semaine sur tout septembre 2025**. Or septembre
2025 s'effondre en deuxième quinzaine : cette moyenne est tirée vers le bas, et tout
début de mois paraît excellent en face.

**Règle : comparer les MÊMES DATES d'une année sur l'autre, jamais une journée à une
moyenne mensuelle par jour de semaine.** Vérifier que les deux périodes contiennent le
même nombre de samedis et de dimanches.

| 1er au 15 septembre, tout compris | 2025 | 2026 | Écart |
|---|---|---|---|
| Total 15 jours | 16 060 € | **17 124 €** | **+6,6 %** |

### Le creux de la mi-septembre est structurel

Hypothèse du gérant le 15/09/2026 — la rentrée des hautes écoles — **confirmée par les
données de 2025**. CA bornes par semaine en septembre 2025 :

| Semaine | 2025 |
|---|---|
| 01-07 | **1 060 €/jour** |
| 08-14 | 810 € |
| **15-21** | **674 €** ← le creux |
| 22-28 | 844 € |

Le dimanche 14/09/2025 est tombé à **335 €**. Le dimanche 13/09/2026 à 500 € est donc
**meilleur** que son équivalent. Ne pas traiter les journées faibles de la mi-septembre
comme un décrochage : c'est le calendrier. La reprise intervient dans la semaine du 22.

### 🟢 LA SEMAINE CREUSE 2026 EST BOUCLÉE — le meilleur résultat du dossier (21/09)

| Semaine 15–21 septembre, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| CA | 4 718 € | **6 992 €** | **+48 %** |
| **Par jour** | **674 €** | **999 €** | **+325 €** |
| Commandes | 363 | **588** | **+62 %** |
| Ticket | 13,00 € | 11,89 € | −1,11 € |

⚠️ **Composition vérifiée et IDENTIQUE** : 15-21/09/2025 va du lundi au dimanche,
15-21/09/2026 du mardi au lundi. Les deux fenêtres contiennent **chacun des sept jours
de semaine exactement une fois**. Aucun effet de calendrier, la comparaison est propre.

**C'était la pire semaine de l'automne 2025** (674 €/jour, sous le seuil de rentabilité).
En 2026 elle tient **999 €/jour, au-dessus du seuil de 895 €**. Le creux de rentrée
existe toujours, mais il ne fait plus perdre d'argent.

Même structure que tout septembre : **le ticket recule, la fréquentation explose.**
C'est du volume, pas du panier.

### Comparaison semaine par semaine, tout compris

| Semaine | 2025 | 2026 | Écart |
|---|---|---|---|
| 01-07 | 1 210 € | 1 225 € | +1 % |
| 08-14 | 960 € | 1 090 € | **+13 %** |
| 15 (1 jour) | 824 € | 921 € | +12 % |

**La progression se fait surtout pendant le creux**, pas sur les pics. Moins spectaculaire
que ce qui avait été annoncé, mais plus solide.

### Hors-bornes : deux points de mesure, très écartés

| Jour | Annoncé | Bornes | **Hors-bornes réel** |
|---|---|---|---|
| lun 31/08 | 1 430 € | 1 200 € | **230 €** |
| **ven 18/09** | **1 203 €** | **1 104,80 €** | **98 €** |
| sam 19/09 | 1 592,50 € | 1 453,70 € | **139 €** |
| dim 20/09 | 778 € | 715,60 € | **62 €** |
| lun 21/09 | 951 € | 856,50 € | **95 €** |
| mar 22/09 | 705 € | 635,20 € | **70 €** |
| mer 23/09 | 1 015 € | 874,40 € | **141 €** |
| jeu 24/09 | 790 € | 758,30 € | **32 €** |
| **ven 25/09** ⚠️ | 1 030 € | 1 025,20 € | **4,80 €** — *jour à 1 personne, voir ci-dessous* |
| **sam 26/09** | 1 635 € | 1 434,00 € | **201 €** |
| **dim 27/09** | 538 € | 484,00 € | **54 €** |
| **lun 28/09** | 965 € | 813,80 € | **151 €** |
| **mar 29/09** | 1 005 € | 832,40 € | **173 €** |
| **mer 30/09** | 1 234 € | 1 031,60 € | **202 €** |
| **✅ MOIS COMPLET (30 j)** | **32 721,50 €** | **29 014,70 €** | **3 706,80 €, soit 124 €/jour** |
| *hors le 25/09 (29 j)* | *31 691,50 €* | *27 989,50 €* | *3 702 €, soit **127 €/jour*** |

### ⚠️ Le 25/09 est un jour à EXCLURE du calcul du hors-bornes

🔴 **Ma réserve du 26/09 (« le gérant a dû me donner le total des bornes arrondi ») était
fausse.** Le gérant a expliqué : **« il y avait juste un travailleur, du coup toutes les
commandes à la borne, et pour ne pas le déborder, pas de Uber. »**

Le chiffre de 1 030 € est donc **bien le total tout compris**, et les **4,80 €** de
hors-bornes sont **réels et expliqués** :
- la **caisse** a été volontairement basculée sur la borne — ce n'est pas une perte, c'est
  un **transfert** ;
- **Uber a été coupé** — ça, c'est une vraie perte, ~50 €/jour de recette effective.

**Pour le calcul du hors-bornes « d'un jour normal », ce jour ne compte pas.**

| Hors-bornes de septembre | Valeur |
|---|---|
| Avec le 25/09 | 117 €/jour *(faussé vers le bas)* |
| **Sans le 25/09 (24 jours)** | **122 €/jour** ← la bonne référence |

⚠️ **Le 25/09 reste compté dans le CA du mois** — c'est de l'argent réellement encaissé.
Il n'est écarté que du calcul du **paramètre** hors-bornes, qui doit représenter une
journée normale. Même logique que la fuite d'eau du 26/08, écartée des moyennes du mercredi.

### 🟢 Ce que le 25/09 apprend sur la CAPACITÉ — une personne a tenu 1 025 €

**Une seule personne a encaissé 1 025,20 € et 80 commandes aux bornes**, soit plus que la
moyenne du mois (977 €/jour). À comparer à la règle en vigueur : *« deux personnes
tiennent jusqu'à 1 350 €/jour »*.

⚠️ **Ne pas en conclure qu'une personne suffit.** Trois réserves, toutes importantes :
1. **Uber a été coupé pour y arriver** — la journée a donc été rendue tenable en
   supprimant un canal, pas en absorbant la charge normale.
2. C'est **un seul jour**, et on ne sait rien de la file d'attente, du temps d'attente
   ni de la qualité de service ce jour-là. Les données ne mesurent que ce qui a été vendu,
   pas ce qui a été perdu par des clients partis.
3. La règle **« 2 personnes tous les jours, 3 le samedi »** a été posée par le gérant sans
   exception et **reste en vigueur** — ce jour-là était subi, pas choisi.

💡 Ce que ça dit quand même : **la borne encaisse la bascule.** Quand la caisse s'arrête,
les clients passent à la borne sans que le total s'effondre (1 030 € contre 1 094 € de
moyenne du mois). C'est un argument de robustesse, à ressortir si un jour la question
« que se passe-t-il si quelqu'un manque ? » revient.

**La mesure cumulée est la seule qui compte** — les jours isolés vont du simple au
double (62 € le 20/09, 230 € le 31/08). Elle donnait **122 €/jour**, stable entre 17 et
24 jours (voir la réserve sur le 25/09 ci-dessus), soit un peu moins que les 150 € du paramètre. Ne pas corriger `parametres.ca_hors_bornes` avant le mois complet
le 30/09.

### 🟢 Première journée complète mesurée automatiquement — ven 18/09/2026

Le webhook a capté la journée entière : **références 001 à 094 sans aucun trou**,
11h40 → 20h02, les 94 commandes présentes dans `commandes_live` **et** dans `ventes`,
zéro rejet. **La continuité du compteur de la borne est la preuve de complétude** —
c'est le contrôle à refaire chaque jour.

| Contre un vendredi moyen | Moyenne annuelle | 18/09 |
|---|---|---|
| CA bornes | 912 € | **1 105 €** (+21 %) |
| Commandes | 75 | **94** (+25 %) |
| Ticket | 12,14 € | **11,75 €** (−0,39 €) |

Très bon vendredi, **mais tout vient de la fréquentation** : le ticket est sous la normale.

Mix du jour : **42,6 menus / 100 commandes** (dont 9,6 XL), 80,9 corndogs seuls,
**1,36 article par commande**. Contre août 2026 : 53,7 menus, 13,7 XL, 1,53 article.

⚠️ **Ne rien conclure de cet écart.** C'est **un seul jour**, et le comparer à août
viole la règle 1 de la méthode de chiffrage — août est structurellement un mois à fort
ticket. À resuivre sur plusieurs semaines, ce qui est désormais automatique.

### 🟢 Samedi 19/09/2026 — deuxième journée complète captée

Références **001 à 118 sans trou**, 12h17 → 20h55. Le contrôle de complétude passe.

| | 19/09/2026 | Témoin : sam 20/09/2025 |
|---|---|---|
| CA bornes | **1 453,70 €** | 869,70 € |
| Commandes | **118** | 66 |
| Ticket | 12,32 € | 13,18 € |

**+67 % de CA, +79 % de commandes** contre le samedi équivalent de la semaine creuse de
2025. ⚠️ Le témoin est le samedi **de la même semaine du mois**, pas une moyenne : le
19/09/2026 tombe dans le creux de rentrée, et le 20/09/2025 aussi.

Les trois samedis de septembre 2026 : **2 018 € (05/09) · 1 481 € (12/09) · 1 454 €
(19/09)**. La décrue est celle du creux, elle était attendue.

Mix : **47,5 menus / 100 commandes** (dont 9,3 XL), 1,43 article par commande.
Options payantes **152,10 €, soit 1,29 €/commande** — cohérent avec les 1,26 € du 18/09
et les 1,18 € calculés sur septembre. La mesure des suppléments tient.

### 🟢 Dimanche 20/09/2026 — troisième journée complète captée

Références **001 à 060 sans trou**, 13h05 → 19h40.

| | 20/09/2026 | Témoin : dim 21/09/2025 |
|---|---|---|
| CA bornes | **715,60 €** | 509,20 € |
| Commandes | **60** | 33 |
| Ticket | 11,93 € | 15,43 € |

**+40 % de CA, +82 % de commandes** contre le dimanche équivalent de la semaine creuse
de 2025. Le ticket est plus bas mais le flux double presque — même structure que le
18/09. Voir aussi l'ouverture avancée ci-dessus, confirmée ce jour-là.

**Position à mi-parcours (01–20/09) : 1 013 €/jour aux bornes, 1 143 €/jour tout
compris.** Contre un seuil de rentabilité de 895 €.

⚠️ Sur les mêmes dates, 2026 compte **3 samedis contre 2 en 2025** et un lundi de moins :
le calendrier offre ~28 €/jour. L'écart réel contre 2025 est donc de ~+136 €/jour, pas
+164 €. **Toujours vérifier la composition en jours de semaine avant d'annoncer un écart.**

### 🟢 Lundi 21/09/2026 — quatrième journée complète captée

Références **001 à 066 sans trou**, 12h15 → 19h40. **856,50 €**, 66 commandes,
ticket 12,98 €. Témoin — lundi 22/09/2025 : 651,40 € et 60 commandes.

**Position 01–21/09 : 1 006 €/jour aux bornes, 1 134 €/jour tout compris.**

### 🔴 Mardi 22/09/2026 — premier trou de référence, et une soirée morte inexpliquée

**705 € annoncés · 635,20 € aux bornes · 52 commandes · ticket 12,22 €.**

**1. Le contrôle de complétude s'est déclenché pour la première fois.** Références 001 à
**053** mais seulement **52 commandes** : la **044 manque**. Elle est absente de `ventes`
**et** de `commandes_live`, et `commandes_live_rejets` est **vide** — donc elle n'a pas
été refusée pour cause de format. Trou de 22 minutes entre la 043 (17h31) et la 045
(17h53). Deux explications, non départageables sans EasyOrder : **commande abandonnée à
la borne** après attribution du numéro (le plus probable vu les 22 minutes), ou appel
webhook perdu sans rejeu. Enjeu ~10 € maximum.
✅ **Ce qu'il faut retenir : le contrôle marche.** Premier déclenchement en 5 jours.

**2. La soirée est morte — et ce N'EST PAS une fermeture anticipée.**

🔴 **CORRECTION, même jour.** J'avais écrit que la journée s'expliquait par une fermeture
anticipée. **Le gérant a répondu « pas du tout » : le magasin est resté ouvert.** C'était
une supposition de ma part, elle est fausse. Ce qui suit est ce que les données disent
vraiment.

**Dernière commande à 18h54, puis plus rien jusqu'à la fermeture.**

| CA après 19h | 22/09 | 15/09 | 08/09 |
|---|---|---|---|
| | **0 €** | 95 € | 131 € |

⚠️ **C'est un fait sans précédent : sur les 14 jours précédents, TOUS ont des ventes après
19h**, entre 43 € et 282 €. Le 22/09 est le seul à zéro.

**Le creux n'est pas que le soir, il commence l'après-midi.** Rythme des commandes :
midi normal et soutenu (une commande toutes les 1 à 10 minutes jusqu'à 14h), puis des
silences anormaux — **49 minutes sans aucune commande entre 15h57 et 16h46**, 21 minutes
entre 17h31 et 17h53 (le trou de la 044), puis l'arrêt total à 18h54.

| Tranche | 22/09 | 15/09 | 08/09 |
|---|---|---|---|
| 12h-14h | 250 € | 267 € | 311 € |
| 14h-17h | 226 € | 260 € | 176 € |
| 17h-19h | 160 € | 209 € | 272 € |
| **19h+** | **0 €** | 95 € | 131 € |

**Côté technique, rien n'est cassé** : le webhook n'a rien reçu après 18h54:28, les
52 commandes reçues sont toutes miroitées dans `ventes`, aucun rejet archivé. Et le
hors-bornes du jour est **bas** (69,80 €) — si la borne était tombée en panne, les ventes
auraient basculé sur la caisse et le hors-bornes aurait grimpé. **Ce n'est donc pas un
problème d'enregistrement : les commandes n'ont pas eu lieu.**

✅ **Le gérant a écarté la dernière hypothèse technique : « la borne fonctionnait
normalement sans changement »**, et le total de 705 € est le **montant final réel** de la
journée. Donc : aucune vente perdue, aucun incident. **La journée a simplement été
faible.**

### 🧮 Ce que vaut une journée isolée — la variabilité, chiffrée (22/09/2026)

Mesuré sur les **53 mardis des 12 derniers mois**, aux bornes :

| | |
|---|---|
| Moyenne | **793 €** |
| Médiane | 763 € |
| Minimum | 241 € |
| Maximum | 1 554 € |
| **Écart-type** | **310 €** |

Le 22/09 à 635 € est à **0,5 écart-type sous la moyenne**, et **15 mardis sur 53 (28 %)
ont fait moins**. Plus d'un mardi sur quatre est pire. **Ce n'est pas une anomalie, c'est
une journée faible ordinaire.**

🔴 **RÈGLE À APPLIQUER À TOUT RELEVÉ QUOTIDIEN.** Avec un écart-type de 310 € sur un
mardi, **une journée isolée ne porte presque aucune information**. Une journée à −150 €
de la moyenne est du **bruit**, pas un signal — et une journée forte isolée non plus.
Ne pas chercher de cause à une journée isolée, dans un sens comme dans l'autre.
**Le premier niveau où le signal dépasse le bruit est la SEMAINE**, ce que fait déjà le
suivi (semaine 15-21 : +48 %, et là c'est un vrai résultat).

⚠️ Reste **un seul** élément réellement atypique le 22/09 : zéro vente après 19h, ce qui
n'était arrivé aucun des 14 jours précédents. Cause inconnue, aucune piste technique ne
tient. **Si ça ne se reproduit pas, ne pas y revenir.**

### 🟢 Mercredi 23/09/2026 — la soirée est revenue, le 22/09 était bien isolé

**1 015 € annoncés · 874,40 € aux bornes · 77 commandes · ticket 11,36 €.**
Références **001 à 077 sans trou**, 12h03 → 19h43.

✅ **68,50 € après 19h**, contre **0 €** la veille. La soirée morte du 22/09 ne s'est pas
reproduite : c'était bien un jour isolé, **sujet clos**.

| | 23/09/2026 | Témoin : mer 24/09/2025 |
|---|---|---|
| CA bornes | **874,40 €** | 531,20 € |
| Commandes | **77** | 43 |
| Ticket | 11,36 € | 12,35 € |

**+65 % de CA, +79 % de commandes.** Toujours la même structure : le flux explose, le
ticket recule.

**Position 01–23/09 : 984 €/jour aux bornes, 1 110 €/jour tout compris** (cumul annoncé
25 525 €). Hors-bornes stabilisé à **126 €/jour**.

⚠️ La « reprise de la semaine du 22 » de 2025 n'était pas uniforme : le 22-23/09/2025
fait 692 €/jour et le mercredi 24/09/2025 tombe à 531 €. Ne pas prendre les 844 €/jour
de la semaine 22-28/2025 comme un plancher quotidien.

### 🟡 Samedi 26/09/2026 — le premier jour SOUS son témoin de 2025

**1 635 € annoncés · 1 434,00 € aux bornes · 109 commandes · ticket 13,16 €.**
Références **001 à 109 sans trou**, 12h11 → 20h42.

| | 26/09/2026 | Témoin : sam 27/09/2025 |
|---|---|---|
| CA bornes | **1 434,00 €** | **1 540,60 €** |
| Commandes | 109 | 110 |
| Ticket | 13,16 € | 14,01 € |

🔴 **C'est le premier jour du suivi qui fait MOINS que son équivalent de 2025** (−7 %),
après huit jours d'affilée à +40 % / +67 %. Et pour une fois ce n'est pas le flux :
**109 commandes contre 110, c'est identique.** Tout l'écart vient du ticket (−0,85 €).

⚠️ **Ne rien en conclure.** Deux raisons :
1. C'est **une journée isolée** — voir la règle sur l'écart-type (310 € un mardi, du même
   ordre un samedi). Un écart de 107 € est du bruit.
2. Le **27/09/2025 était un samedi exceptionnel** : 1 540 € alors que la moyenne des
   samedis de septembre 2025 est bien plus basse. Le témoin est haut, pas la journée basse.
   Le 26/09/2026 reste **au-dessus de la moyenne annuelle du samedi** (1 414 €).

Le ticket de 13,16 € est d'ailleurs **le meilleur de tout septembre 2026** (moyenne du
mois ~12,0 €). **Si un signal existe, il va dans le bon sens, pas le mauvais.**
À revoir sur la semaine complète, pas sur ce jour.

⚠️ **Hors-bornes de 201 €**, le deuxième plus élevé mesuré (après les 230 € du 31/08) et
le lendemain du jour à 4,80 €. Les deux s'annulent presque : c'est exactement pourquoi
seule la mesure cumulée compte.

**Position 01–26/09 : 994 €/jour aux bornes, 1 115 €/jour tout compris** (cumul annoncé
28 979,50 €). Hors-bornes cumulé hors le 25/09 : **125 €/jour**.

### 🔴 LA SEMAINE DU 22 REFROIDIT LE +48 % — mesuré le 28/09/2026

**C'est la correction la plus importante du suivi de septembre.** Le résultat du 21/09
(« +48 %, le meilleur résultat du dossier ») était juste, mais il mesurait surtout **à quel
point la semaine creuse de 2025 avait été mauvaise**, pas à quel point 2026 est bon.

Semaine suivante, composition **identique** (lundi → dimanche des deux côtés) :

| Semaine complète lun→dim | 2025 *(22–28/09)* | 2026 *(21–27/09)* | Écart |
|---|---|---|---|
| CA bornes | 5 907 € | **6 068 €** | **+2,7 %** |
| **Par jour** | **844 €** | **867 €** | **+23 €** |
| Commandes | 468 | **479** | +2,4 % |

**+2,7 %, contre +48 % la semaine précédente.** Et l'écart s'est fermé **par les deux
bouts** :

| | 2025 | 2026 |
|---|---|---|
| Semaine 15-21 | 674 €/j *(le creux)* | 999 €/j |
| Semaine du 22 | **844 €/j** *(+25 %)* | **867 €/j** *(−13 %)* |

2025 a rebondi de 25 %, 2026 a reculé de 13 %. **Le témoin a plus bougé que nous.**

🔴 **Ce qu'il faut en retenir, et ne pas réécrire :** l'avance de 2026 sur 2025 est
**très inégale selon la semaine du mois**. Elle est énorme pendant le creux de rentrée et
quasi nulle dès que 2025 redevient normal. **Ne jamais annoncer un écart annuel depuis une
seule semaine** — c'est la même erreur que celle du 15/09 avec les moyennes par jour de
semaine, d'un cran plus haut. Le mois complet est la bonne maille pour cette question, et
il tombe le 30/09.

⚠️ Réserve honnête : les deux fenêtres 2026 partagent le lundi 21/09. L'effet est marginal
(un lundi sur sept jours) mais la comparaison n'est pas parfaitement disjointe.

⚠️ **867 €/jour aux bornes est SOUS le seuil de rentabilité de 895 €.** Avec les 122 € de
hors-bornes la journée tient (989 €), donc la semaine est rentable — mais la marge s'est
mince. Ne pas présenter cette semaine comme un bon résultat.

### 🟡 Dimanche 27/09/2026 — deuxième jour de suite sous son témoin, et un ticket record

**538 € annoncés · 484,00 € aux bornes · 32 commandes · ticket 15,13 €.**
Références **001 à 032 sans trou**, 13h24 → 19h50.

| | 27/09/2026 | Témoin : dim 28/09/2025 |
|---|---|---|
| CA bornes | **484,00 €** | 634,90 € |
| Commandes | **32** | 48 |
| Ticket | **15,13 €** | 13,23 € |

**−24 % de CA et −33 % de commandes** contre le dimanche équivalent. C'est le **deuxième
jour d'affilée sous son témoin**, après le 26/09 — et cette fois **le flux décroche
vraiment** (32 commandes contre 39 de moyenne annuelle du dimanche, et 48 en 2025).

**Mais le ticket est de 15,13 € : le plus élevé de tout septembre 2026**, très au-dessus
de la moyenne du mois (~12,0 €) et même du dimanche moyen (13,42 €).

⚠️ **Sur 32 commandes, un ticket ne veut presque rien dire** — deux gros paniers suffisent
à le déplacer d'un euro. Ne pas en tirer de conclusion sur la carte.

💡 **La vraie information est ailleurs : c'est la SEMAINE qui a ralenti**, pas ce dimanche
en particulier. Voir la section ci-dessus. Deux jours faibles de suite restent deux jours ;
c'est leur agrégat hebdomadaire qui porte le signal, et il dit +2,7 %.

**Position 01–27/09 : 975 €/jour aux bornes, 1 093 €/jour tout compris** (cumul annoncé
29 517,50 €). Hors-bornes cumulé hors le 25/09 : **122 €/jour**, stable.

### 🟢 Lundi 28/09/2026 — retour au-dessus du témoin, la série de deux jours s'arrête

**965 € annoncés · 813,80 € aux bornes · 71 commandes · ticket 11,46 €.**
Références **001 à 071 sans trou**, 12h12 → 19h54.

| | 28/09/2026 | Témoin : lun 29/09/2025 |
|---|---|---|
| CA bornes | **813,80 €** | 646,20 € |
| Commandes | **71** | 58 |
| Ticket | 11,46 € | 11,14 € |

**+26 % de CA, +22 % de commandes.** Les deux jours sous le témoin (26 et 27/09) ne se
prolongent pas — **ce n'était pas le début d'un décrochage.** Journée ordinaire et
correcte, rien de plus à en dire : voir la règle sur la variabilité d'une journée isolée.

**Position 01–28/09 : 970 €/jour aux bornes, 1 089 €/jour tout compris** (cumul annoncé
30 482,50 €). Hors-bornes cumulé hors le 25/09 : **123 €/jour**, toujours stable.
Il reste deux jours avant le bilan du mois.

### 🟢 Mardi 29/09/2026 — le ticket remonte

**1 005 € annoncés · 832,40 € aux bornes · 68 commandes · ticket 12,24 €.**
Références **001 à 068 sans trou**, 12h27 → 19h53.

Témoin mardi 30/09/2025 : 714,50 € et 67 commandes, ticket 10,66 €.
**+16,5 % de CA — et pour une fois l'écart vient du TICKET** (+1,58 €), pas du flux
(68 commandes contre 67, identique). C'est l'inverse de la structure de tout septembre.
⚠️ Un seul jour, ne rien en conclure.

**Position 01–29/09 : 965 €/jour aux bornes, 1 086 €/jour tout compris** (cumul annoncé
31 487,50 €). Hors-bornes cumulé hors le 25/09 : **125 €/jour**.

### 🟡 Le cycle de paie — hypothèse du gérant testée le 22/09/2026

Le gérant : *« peut-être fin du mois avec la rentrée scolaire, les gens doivent faire des
économies »*. Testé sur les 12 derniers mois.

**Méthode** : chaque journée est rapportée à la moyenne de **son jour de semaine** sur
l'année, ce qui neutralise l'effet jour de semaine (qui écrase tout le reste : samedi
1 414 € contre dimanche 531 €). Puis moyenne des ratios par tranche de jour du mois.

| Jours du mois | CA vs journée normale |
|---|---|
| 01-05 | **106,5 %** |
| 06-10 | 103,3 % |
| 11-15 | **91,2 %** |
| 16-20 | 98,0 % |
| **21-25** | **92,8 %** ← le 22/09 est ici |
| **26-fin** | **107,4 %** |

🔴 **L'intuition est bonne mais la date est décalée. Le creux n'est PAS la fin du mois :
le 26-fin est la MEILLEURE tranche (+7,4 %).** Le creux est le **21-25, juste AVANT que
les salaires tombent** — cycle de paie classique, argent serré avant le virement, rebond
dès qu'il arrive.

⚠️ **À ne pas surinterpréter.** Sur 12 mois, **8 seulement** montrent 21-25 sous 26-fin
(un tirage à pile ou face donnerait 8+ dans 19 % des cas). L'erreur type d'une tranche
est de ~4,3 points, donc le −7,2 vaut ~1,7 erreur type : **signal réel mais à la limite.**
L'amplitude est nette (92,5 % contre 106,2 % en moyenne sur 12 mois), la régularité non.
**Hypothèse de travail crédible, pas un fait établi** — à reconfirmer maintenant que le
webhook mesure tout automatiquement.

⚠️ **La part « rentrée scolaire » n'est PAS testable** : il n'y a qu'un seul septembre
complet avant 2026 dans l'historique. Impossible de séparer un effet rentrée d'un effet
cycle de paie avec une seule observation. **Ne pas conclure là-dessus.**

### 🔴 SEPTEMBRE TRANCHE LE SUJET DU TICKET — 19/09/2026

Le témoin attendu depuis le 31/08 est arrivé : export CSV + « Rapport de vente » détaillé
du **01 au 17/09/2026**, comparés au **même export de septembre 2025**, mêmes dates,
même code de parsing. `ventes` porte désormais septembre 2026 en entier
(1 414 commandes du 01-17 par l'export, puis le webhook à partir du 18).

**Composition vérifiée** : 2 samedis et 2 dimanches de chaque côté. 2025 a un lundi de
plus, 2026 un jeudi de plus — donc **2026 est légèrement désavantagé**, le jeudi étant
le jour creux. L'écart mesuré est réel, voire sous-estimé.

| 1–17 septembre, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| CA | 14 944 € | **16 995 €** | **+13,7 %** |
| Commandes | 1 166 | **1 414** | **+21,3 %** |
| Menus / 100 cmd | 32,4 | **50,6** | **+18,2** |
| dont XL / 100 | 0 | 8,2 | +8,2 |
| Corndogs seuls / 100 | 105,3 | 76,0 | −29,3 |
| Signatures / 100 | 5,6 | 6,0 | +0,4 |
| **Articles par commande** | **1,51** | **1,39** | **−0,12** |
| Valeur des produits | 10,68 € | 10,82 € | **+0,14 €** |
| **Suppléments** | **2,14 €** | **1,18 €** | **−0,97 €** |
| **Ticket** | **12,82 €** | **12,00 €** | **−0,82 €** |

Parsing validé : l'écart de ticket du détail produits (−0,82 €) retombe sur celui calculé
indépendamment depuis `ventes` (12,82 → 12,02, soit −0,80 €).

### 🔴 CORRECTION DU 19/09/2026 — « le menu absorbe les suppléments » est FAUX

**Le gérant a objecté, pour la deuxième fois, que les suppléments s'additionnent aussi
sur les menus. Il avait raison, et la vérification lui donne raison.** En séparant les
commandes avec et sans menu :

| 1–17 septembre | 2025 | 2026 | Écart |
|---|---|---|---|
| **Part des commandes AVEC menu** | 24,2 % | **39,9 %** | +15,7 pts |
| — ticket | 15,87 € | 14,64 € | −1,23 € |
| — suppléments | 1,13 € | 0,63 € | −0,50 € |
| **Commandes SANS menu** | 75,8 % | 60,1 % | |
| — ticket | 11,84 € | 10,24 € | −1,60 € |
| — suppléments | **2,46 €** | **1,54 €** | **−0,92 €** |

**Une commande avec menu vaut 4,40 € de plus qu'une commande sans menu.** La conversion
au menu **rapporte**. Décomposition propre de l'écart de ticket de −0,82 € :

| | Effet |
|---|---|
| **Passage aux menus (effet de mix)** | **+0,64 €** |
| **Autre chose (effet intra-groupe)** | **−1,46 €** |
| Total | **−0,82 €** |

L'estimation du gérant (+3,50 € par conversion × 18 conversions/100 = +0,63 €) tombe à
un centime du calcul. **Ne plus écrire que le menu absorbe les suppléments.**

⚠️ **Les −1,46 € « intra-groupe » étaient largement un ARTEFACT** (corrigé le même jour).
Le gérant a précisé qu'en juillet **« on a mis les menus en avant »** sur la borne, sans
rien rendre gratuit. Conséquence : le groupe « sans menu » de 2026 n'est pas comparable à
celui de 2025 — les clients qui chargeaient leur commande d'extras sont justement passés
au menu, ne laissant que les plus économes. **Toute comparaison par sous-groupe est
contaminée par cette sélection.**

**Le test propre : comparer un contenu de commande IDENTIQUE d'une année sur l'autre.**

| Commande identique, 1–17 septembre | Extras 2025 | Extras 2026 | Écart |
|---|---|---|---|
| 1 corndog Saucisse/Mozza seul (285 → 299 cmd) | 1,42 € | 1,12 € | **−0,30 €** |
| 1 corndog Mozza seul (133 → 164 cmd) | 1,44 € | 1,14 € | **−0,30 €** |
| 1 Menu Goodeal seul (123 → 282 cmd) | 0,61 € | 0,41 € | −0,20 € |

La vraie perte à contenu identique est donc de **0,25 à 0,30 €**, pas 1,46 €.
**Utiliser ce test à contenu identique pour toute question de ce type ; une comparaison
par sous-groupe est trompeuse dès que la carte oriente le choix des clients.**

⚠️ **La piste « un prix d'option a baissé » est ÉCARTÉE** (testée le 19/09, ne pas la
rouvrir). En séparant *combien de clients prennent un extra* de *combien ils paient* :

| Commandes « un seul corndog » | 2025 | 2026 |
|---|---|---|
| Ne prennent **aucun** extra | 31,8 % | **45,2 %** |
| Montant moyen **quand ils en prennent** | 2,22 € | 2,05 € |

Les montants les plus fréquents sont **identiques des deux côtés** (0,50 · 1,00 · 1,50 ·
2,00 · 2,50 · 3,00 · 3,50 €) : **aucun tarif n'a bougé.** Le « −0,30 € exactement » était
une coïncidence de moyenne. Il y a simplement 13 points de clients en moins qui prennent
un extra — ils sont passés au menu.

### Le client type n'achète PAS de side — ce qui change tout

| Ce que le client ajoute à un corndog seul | 2025 | 2026 |
|---|---|---|
| Rien | 31,8 % | 45,2 % |
| 0,01 à 1,50 € — sauces, panures | 36,3 % | 26,9 % |
| 1,51 à 3,00 € | 17,9 % | 19,6 % |
| 3,01 à 4,99 € — **un side** | 5,7 % | **4,1 %** |
| 5,00 € et plus | 8,3 % | 4,1 % |

**Seulement ~8 % des commandes « un corndog seul » contiennent quelque chose de la taille
d'un side.** Le client type ajoute une sauce ou une panure, autour d'un euro.

🔴 **Conséquence : chaque conversion au menu RAPPORTE.** Ce client payait 6,50 + 1,00 =
**7,50 €** ; il prend maintenant un menu à **10 €**, soit **+2,50 €**. Le side qu'on lui
offre, il ne l'aurait jamais acheté — il ne coûte que sa matière. **L'objection du gérant
était fondée et le raisonnement initial de Claude était faux.**

### D'où vient alors la baisse du ticket : du HAUT de la distribution

| 1–17 septembre | 2025 | 2026 |
|---|---|---|
| Ticket médian | 10,50 € | 10,00 € |
| Commandes à **8 € ou moins** | 33,4 % | **31,7 %** |
| Commandes à **20 € ou plus** | 16,9 % | **13,8 %** |

**Il n'y a pas plus de petites commandes — il y en a un peu moins. Ce sont les GROSSES qui
ont reculé**, de 3,1 points. Mécanisme : deux personnes qui prenaient 2 corndogs +
2 sides + 2 boissons (20-25 €) prennent aujourd'hui **2 menus = 20 €**, sides et boissons
compris. **Le menu ne comprime pas les petits paniers, il comprime les gros** — il agit
comme une remise de volume que personne n'a décidée.

### L'économie du menu, en clair

| Commande d'un seul article | Total encaissé |
|---|---|
| 1 corndog Saucisse/Mozza seul | 7,62 € |
| 1 Menu Goodeal seul | 10,41 € |
| **Écart** | **2,79 €** |

**Le menu ajoute un side et une boisson pour 2,79 € net**, alors qu'un side vaut 3,50 à
4,90 € et un soft 2,50 € — soit ~6 € de marchandise donnés pour 2,79 €.

🔴 **CONCLUSION STABILISÉE (19/09/2026), après deux erreurs successives de Claude :**
le menu n'absorbe pas les suppléments et **chaque conversion individuelle rapporte**.
La baisse du ticket vient des **paniers de groupe**, où le menu joue une remise de volume
non décidée. Le menu est simplement **vendu trop peu cher**, surtout à plusieurs.

⚠️ **La conclusion d'août (+417 €/mois, « le menu absorbe les suppléments ») repose sur
le même raisonnement et n'a PAS été retestée avec cette séparation avec/sans menu.
À refaire avant de la réutiliser.**

**ACTION PRIORITAIRE : passer Menu Good Deal et Menu Bubble Dogs de 10 € à 10,50 €.**
~1 048 menus non-XL/mois au rythme de septembre × 0,50 € = **~525 €/mois**, coût nul.
Elle frappe exactement là où ça fuit : le client seul paie 0,50 € de plus sur un achat
déjà très avantageux pour lui, **et le groupe de deux paie 1 € de plus**. La valeur à la
carte reste de 12,90 €, soit encore 19 % de remise.

⚠️ **Question ouverte posée au gérant, non tranchée :** est-ce le **prix rond de 10 €**
qui produit l'effet, ou le **fait que le menu soit mis en avant sur la borne** ? Si c'est
le prix rond, la hausse casse quelque chose. Si c'est la mise en avant, elle ne change
rien à la perception. Le gérant est au comptoir, c'est lui qui peut le dire.

⚠️ `ventes_produits` porte la période `2026-09-01 → 2026-09-17` (24 produits + la ligne
`SUPPLEMENTS/EXTRAS` à 1 648 €). Son total est de 16 820 € contre 16 995 € dans `ventes` :
l'écart de 175 € vient de **12 commandes dont le PDF ne donne pas les prix unitaires**,
volontairement exclues. Pour un CA global, préférer `ventes`.

## 🟢 BILAN DE SEPTEMBRE 2026 — MOIS COMPLET, LE TÉMOIN PROPRE EST ARRIVÉ (30/09/2026)

**C'est la comparaison attendue depuis le 31/08 : le même mois, l'année précédente, sur
30 jours de chaque côté.**

| Septembre, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| CA | 25 072,80 € | **29 014,70 €** | **+3 942 € (+15,7 %)** |
| **Par jour** | **836 €** | **967 €** | **+131 €** |
| Commandes | 1 978 | **2 391** | **+413 (+20,9 %)** |
| **Ticket** | **12,68 €** | **12,14 €** | **−0,54 €** |

**Tout compris, déclaré par le gérant : 32 721,50 €, soit 1 091 €/jour.**

✅ **Composition en jours de semaine vérifiée, et elle est quasi identique** : autant de
dimanches (4), mardis (5), jeudis (4), vendredis (4) et **samedis (4)** des deux côtés.
2026 a seulement **un lundi de moins et un mercredi de plus**, soit ~19 € sur tout le mois.
**Aucun effet de calendrier : l'écart de +15,7 % est réel.**

### D'où vient le gain — la fréquentation, et elle seule

| | Effet |
|---|---|
| **Plus de clients** (+413 commandes) | **+5 237 €** |
| **Ticket plus bas** (−0,54 €) | **−1 291 €** |
| **Net** | **+3 942 €** |

🔴 **Le ticket COÛTE 1 291 € sur le mois.** Sans sa baisse, le gain aurait été de
+5 237 € au lieu de +3 942 €. C'est la confirmation à l'échelle du mois de ce qui était
déjà vu au jour le jour : **on gagne du volume et on perd du panier.**

### Le vrai résultat : le plancher s'est relevé, pas le plafond

CA bornes par jour, semaine par semaine :

| Semaine | 2025 | 2026 | Écart |
|---|---|---|---|
| 01-07 | 1 060 € | 1 058 € | **−0,2 %** |
| 08-14 | 810 € | **961 €** | **+18,6 %** |
| **15-21** | **674 €** | **999 €** | **+48,2 %** |
| 22-28 | 844 € | 861 € | **+2,0 %** |
| 29-30 | 680 € | **932 €** | **+37,1 %** |

🔴 **C'est le résultat le plus important du mois, et il est structurel.** Sur la semaine
forte (01-07), 2026 fait *exactement* comme 2025. Sur la semaine de reprise (22-28), à
peine mieux. **Tout le gain est concentré sur les semaines FAIBLES** — le creux de rentrée
et la fin de mois.

**Sekai n'a pas de meilleurs bons jours. Il n'a plus de mauvaises semaines.**
En 2025, deux semaines sur cinq tombaient sous le seuil de rentabilité (674 € et 680 €).
En 2026, **aucune** : la plus basse est à 861 €, et avec le hors-bornes toutes les cinq
semaines sont rentables.

⚠️ **Conséquence pour toute projection :** ne pas extrapoler le +15,7 % sur un mois à
forte saison. Le gain vient du remplissage des creux ; sur un mois déjà plein (juillet,
août, décembre) il sera nettement plus faible.

### Hors-bornes : mesuré, pas estimé

| | |
|---|---|
| Annoncé sur 30 jours | 32 721,50 € |
| Bornes sur 30 jours | 29 014,70 € |
| **Hors-bornes réel** | **3 706,80 €, soit 124 €/jour** |
| En écartant le 25/09 (1 personne, Uber coupé) | **127 €/jour** |

✅ **`saisonnalite.mois = 9` est passé en 2026** (migration `saisonnalite_septembre_2026_mois_complet`) :
`ca_jour_bornes` 836 → **967**, `hors_bornes` 126 → **124**, `ca_total_jour` 962 → **1 091**,
`annee_mesure` 2025 → 2026. Semaine **927 €/jour** (22 j), week-end **1 077 €/jour** (8 j).

🔴 **`parametres.ca_hors_bornes` reste à 150** et les onze autres mois aussi. **Septembre
est le seul mois où le hors-bornes a été mesuré**, sur un relevé quotidien de 30 jours.
Ne pas propager les 124 € : ce serait réécrire du passé jamais observé.

### Résultat économique du mois

| | |
|---|---|
| CA tout compris | 32 721,50 € |
| Charges (`finances_charges`) | −25 071 € |
| **Résultat avant dettes** | **~7 650 €** |
| Dettes | −1 793 € |
| **Résultat après dettes** | **~5 857 €** |

C'est **au-dessus des ~4 600 €/mois modélisés**. ⚠️ Avant impôt, et `finances_charges` ne
porte aucune ligne d'impôt.

### Mercredi 30/09/2026, le dernier jour

**1 234 € annoncés · 1 031,60 € aux bornes · 87 commandes · ticket 11,86 €.**
Références **001 à 087 sans trou**. Témoin mercredi 01/10/2025 : 1 029,10 € et 77 commandes.
**CA quasi identique (+0,2 %) mais +13 % de commandes** — encore la même structure.
Hors-bornes du jour : **202 €**, le deuxième plus élevé du mois.

✅ **Contrôle de ma propre estimation :** j'avais annoncé **~32 650 €** la veille, le mois
sort à **32 721,50 €** — **0,2 % d'écart**. La méthode d'estimation en fin de mois est
fiable, on peut s'en servir.

### Ce qui reste ouvert après ce bilan

1. **Le détail produits de septembre 2026 complet** n'est en base que pour le 01-17
   (`ventes_produits`). Le mix menus/XL du 18-30 vient du webhook et n'a pas été agrégé.
2. **La conclusion d'août (+417 €/mois)** n'a toujours pas été retestée avec la séparation
   avec/sans menu. À refaire avant de la réutiliser.
3. Le relevé quotidien continue-t-il en octobre ? À demander au gérant — il a beaucoup de valeur,
   et c'est lui qui a permis de mesurer le hors-bornes.

## 📆 Relevé quotidien d'OCTOBRE 2026 — en cours

✅ **Le gérant a continué le relevé en octobre** (il a donné le CA du 01/10 sans qu'on le
redemande). Même méthode : une ligne par date dans `ca_jour_declare`, contrôle de la
continuité des références de borne, témoin = le même jour de semaine de la même semaine
du mois en 2025.

🔴 **CORRECTION DU 30/11/2026 — cette ligne était FAUSSE et a été répétée plusieurs fois.**
Elle disait : *« `saisonnalite` porte encore octobre 2025 : 959 €/jour, hors-bornes 150 €
estimés, à remplacer fin octobre »*. **Octobre a bien été mis à jour en 2026**, et depuis
un moment : `ca_jour_bornes` **1 074 €**, `hors_bornes` **130 € mesurés**, `ca_total_jour`
**1 204 €**, `annee_mesure` **2026**. Recalcul de contrôle le 30/11 : 1 074 € et 130 € à
l'unité près. **Leçon déjà apprise le 29/11 avec le `CYCLE` des horaires : vérifier EN BASE
avant d'annoncer qu'une mise à jour reste à faire.**

⚠️ Octobre 2026 porte trois journées perturbées, notées dans sa `note` : émeutes le 17,
tempête Austen le 23, grève le 24.

| Jour | Annoncé | Bornes | **Hors-bornes réel** |
|---|---|---|---|
| **jeu 01/10** | 1 175 € | 897,40 € | **277,60 €** ← record haut |
| **ven 02/10** | 1 315 € | 1 288,80 € | **26,20 €** ← 2e plus bas de tout le suivi |
| **sam 03/10** | 2 176 € | 1 936,40 € | **239,60 €** |
| **dim 04/10** | 975 € | 831,20 € | **143,80 €** |
| **01–04/10 (4 j)** | **5 641 €** | **4 953,80 €** | **687,20 €, soit 172 €/jour** |

### 🟢 Jeudi 01/10/2026 — très bon jeudi, et un hors-bornes record

**1 175 € annoncés · 897,40 € aux bornes · 82 commandes · ticket 10,94 €.**
Références **001 à 082 sans trou**, 12h07 → 19h44.

| | 01/10/2026 | Témoin : jeu 02/10/2025 |
|---|---|---|
| CA bornes | **897,40 €** | 505,60 € |
| Commandes | **82** | 48 |
| Ticket | 10,94 € | 10,53 € |

**+78 % de CA, +71 % de commandes.** Et c'est un **jeudi**, le jour structurellement creux
(718 €/jour de moyenne annuelle) : 897 € est très au-dessus.

⚠️ **Hors-bornes de 277,60 €, le plus élevé jamais mesuré** — record précédent 230 € le
31/08, puis 202 € le 30/09. Octobre démarre donc très au-dessus des 124 €/jour mesurés en
septembre. **Un seul jour ne vaut rien** (les jours isolés vont de 4,80 € à 277 €), mais si
le cumul se tient au-dessus de 150 €, le paramètre d'octobre devra monter et non descendre.

⚠️ Ticket à 10,94 €, sous la moyenne du jeudi (11,98 €). Toujours la même structure :
**du volume, pas du panier.**

### 🟢 Vendredi 02/10/2026 — très bon vendredi, et le ticket contribue enfin

**1 315 € annoncés · 1 288,80 € aux bornes · 111 commandes · ticket 11,61 €.**
Références **001 à 111 sans trou**, 11h58 → 19h53.

| | 02/10/2026 | Témoin : ven 03/10/2025 |
|---|---|---|
| CA bornes | **1 288,80 €** | 1 084,00 € |
| Commandes | **111** | 101 |
| Ticket | **11,61 €** | 10,73 € |

**+19 % de CA, +10 % de commandes — et +0,88 € de ticket.** Pour une fois les deux
leviers jouent ensemble, au lieu du « volume en hausse, panier en baisse » de tout
septembre. Dans l'absolu c'est aussi un très bon vendredi : **1 289 € contre 912 €** de
moyenne annuelle, soit **+41 %**.

### 🟢 Samedi 03/10/2026 — très gros samedi, et les deux leviers jouent

**2 176 € annoncés · 1 936,40 € aux bornes · 136 commandes · ticket 14,24 €.**
Références **001 à 136 sans trou**, 12h10 → 20h42.

| | 03/10/2026 | Témoin : sam 04/10/2025 |
|---|---|---|
| CA bornes | **1 936,40 €** | 1 438,50 € |
| Commandes | **136** | 111 |
| Ticket | **14,24 €** | 12,96 € |

**+35 % de CA, +23 % de commandes, et +1,28 € de ticket.** Comme le 02/10, **les deux
leviers jouent ensemble** — c'est la deuxième journée d'affilée où le panier contribue,
après un septembre entier en « volume en hausse, panier en baisse ».

**Le ticket de 14,24 € est le plus élevé de tout le suivi quotidien**, très au-dessus de
la moyenne du samedi (13,19 €). ⚠️ Une journée isolée ne prouve rien (écart-type ~310 €),
mais deux jours de suite dans le même sens méritent d'être resuivis.

⚠️ **Ce n'est PAS un record.** C'est la **6e meilleure journée** de l'historique aux
bornes. Le record reste **2 240,20 € le samedi 18/10/2025**, devant 2 206,95 € le
30/08/2025 et 2 018,30 € le 05/09/2026.

🔴 **Conséquence à retenir pour la suite du mois : le témoin d'octobre 2025 devient
BEAUCOUP plus dur.** Le 18/10/2025 est la meilleure journée jamais mesurée. Les gros
écarts de +35 % à +78 % du début de mois ne tiendront pas face aux samedis de la
mi-octobre 2025. Ne pas présenter un retour à +5 % comme un décrochage.

✅ **SIXIÈME CONFIRMATION DE L'OUVERTURE AVANCÉE.** Première commande à **12h10** au lieu
de ~13h05 : **87,00 €** sur l'heure gagnée, 8 commandes. Et toujours aucun report — le
reste de la journée fait **1 849,40 €**, très au-dessus de la moyenne du samedi (1 414 €).

**Six mesures : 116 € · 179 € · 97,50 € · 132,80 € · 61,80 € · 87,00 €**, moyenne
**112 €**. ⚠️ La moyenne continue de baisser (131 → 117 → 112) à mesure que les mesures
s'accumulent : **retenir le bas de la fourchette**, soit ~550 €/mois de marge sur les deux
jours du week-end, et non les 650 € annoncés au départ.

⚠️ **Hors-bornes de 239,60 €**, le deuxième plus élevé jamais mesuré après les 277,60 €
du 01/10. Sur les trois premiers jours d'octobre le cumul donne **181 €/jour**, nettement
au-dessus des 124 € mesurés en septembre et des 150 € du paramètre. **Trois jours ne
suffisent pas** — voir la démonstration ci-dessous — mais si ça tient, le paramètre
d'octobre devra monter.

**Position 01–03/10 : 1 374 €/jour aux bornes, 1 555 €/jour tout compris.** ⚠️ Chiffre
flatteur : trois jours dont un samedi, sur un mois qui en comptera cinq. Ne pas
extrapoler.

### 🟢 Dimanche 04/10/2026 — 3e meilleur dimanche de l'historique

**975 € annoncés · 831,20 € aux bornes · 55 commandes · ticket 15,11 €.**
Références **001 à 055 sans trou**, 13h31 → 19h56.

**831,20 € contre 531 € de moyenne annuelle du dimanche, soit +57 %.** C'est le
**3e meilleur dimanche** jamais mesuré, derrière 946,70 € (19/10/2025) et 857,20 €
(31/08/2025).

Le ticket de **15,11 €** est le deuxième plus élevé du suivi, juste derrière les 15,13 €
du 27/09. Le dimanche est structurellement le jour au meilleur panier (13,42 €) : peu de
flux, mais des familles et des groupes.

⚠️ **Le témoin de 2025 est MAUVAIS, et il faut le dire.**

| | 04/10/2026 | Témoin : dim 05/10/2025 |
|---|---|---|
| CA bornes | **831,20 €** | **357,70 €** |
| Commandes | **55** | 28 |
| Ticket | 15,11 € | 12,78 € |

**+132 % de CA et +96 % de commandes** — un écart spectaculaire, **mais les 357,70 € du
05/10/2025 sont très en dessous du dimanche moyen de 2025 (531 €).** C'est exactement
l'erreur de la semaine 15-21/09 : un témoin anormalement bas gonfle l'écart.
**Ne pas annoncer « +132 % » comme un résultat** — la bonne lecture est « +57 % contre un
dimanche normal », ce qui reste excellent.

✅ **SEPTIÈME CONFIRMATION DE L'OUVERTURE AVANCÉE.** Première commande à **13h31** au lieu
de ~14h05 : **88,40 €** sur l'heure gagnée, 4 commandes. Et le reste de la journée fait
**742,80 €**, très au-dessus du dimanche moyen — toujours aucun report.

**Sept mesures : 116 € · 179 € · 97,50 € · 132,80 € · 61,80 € · 87,00 € · 88,40 €**,
moyenne **109 €**. La série est maintenant longue et elle est **systématiquement
positive** : sept observations, zéro baisse du reste de la journée. C'est de loin
l'action la mieux établie du dossier.

**Position 01–04/10 : 1 238 €/jour aux bornes, 1 410 €/jour tout compris.** ⚠️ Les quatre
premiers jours sont jeudi-vendredi-samedi-dimanche, donc **le week-end pèse la moitié de
l'échantillon**. Chiffre non extrapolable.

**Hors-bornes cumulé sur 4 jours : 172 €/jour**, toujours bien au-dessus des 124 € de
septembre et des 150 € du paramètre. À surveiller, pas encore à appliquer.

### 💡 La démonstration par l'absurde du hors-bornes journalier

| | Hors-bornes |
|---|---|
| jeu 01/10 | **277,60 €** *(record haut de tout le suivi)* |
| ven 02/10 | **26,20 €** *(2e plus bas, après les 4,80 € du 25/09)* |
| **Cumul sur 2 jours** | **152 €/jour** |

🔴 **251 € d'écart en deux jours consécutifs, et la moyenne des deux tombe pile sur le
paramètre de 150 €.** C'est l'illustration la plus nette possible de la règle : **un
hors-bornes journalier ne porte aucune information**, seul le cumul en porte. Ne jamais
réagir à un hors-bornes isolé, ni à la hausse ni à la baisse — et ne pas avoir conclu
quoi que ce soit du record du 01/10 était le bon réflexe.

## 📆 Relevé quotidien de NOVEMBRE 2026 — en cours

Même méthode : une ligne par date dans `ca_jour_declare`, contrôle de la continuité des
références de borne, témoin = le même jour de semaine de la **même semaine du mois** en 2025.

| Jour | Annoncé | Bornes | **Hors-bornes réel** |
|---|---|---|---|
| dim 01/11 | 660 € | 601,70 € | 58 € |
| lun 02/11 | 1 260 € | 1 167,30 € | 93 € |
| mar 03/11 | 1 200 € | 1 142,90 € | 57 € |
| mer 04/11 | 1 290 € | 1 140,90 € | 149 € |
| jeu 05/11 | 1 350 € | 1 266,60 € | 83 € |
| ven 06/11 | 1 200 € | 1 111,00 € | 89 € |
| sam 07/11 | 1 910 € | 1 590,40 € | **320 €** |
| dim 08/11 | 608 € | 445,60 € | 162 € |
| lun 09/11 | 920 € | 743,60 € | 176 € |
| mar 10/11 | 930 € | 905,70 € | 24 € |
| mer 11/11 *(férié)* | 660 € | 548,50 € | 112 € |
| **jeu 12/11** | **750 €** | 661,50 € | **89 €** |
| **ven 13/11** | **940 €** | 854,10 € | **86 €** |
| **sam 14/11** | **2 150 €** | 1 979,90 € | **170 €** |
| **dim 15/11** | **460 €** | 347,70 € | **112 €** |
| **lun 16/11** | **765 €** | 655,30 € | **110 €** |
| **mar 17/11** | **702 €** | 621,00 € | **81 €** |
| **mer 18/11** | **835 €** | 712,40 € | **123 €** |
| **jeu 19/11** | **660 €** | 552,00 € | **108 €** |
| **Cumul 19 jours** | **19 250 €** | **17 048,10 €** | **2 202 €, soit 116 €/jour** |

**Position 01–19/11 : 897 €/jour aux bornes, 1 013 €/jour tout compris.**
Hors-bornes cumulé **119 €/jour**, dans la lignée des 124 € de septembre et bien en
dessous des 150 € du paramètre.

Complétude OK sur tous les jours mesurés, aucun trou de référence.

### 🟡 La quinzaine contre 2025 : +8,6 %, mais ne lire AUCUNE des deux semaines seule

Mêmes dates des deux côtés, et **la composition est automatiquement identique** :
14 jours consécutifs contiennent exactement deux fois chaque jour de semaine. Le
**11/11 férié** tombe dans la 2e semaine des deux années.

| 01–14 novembre, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| CA | 13 037 € | **14 159,70 €** | **+8,6 %** |
| Commandes | 1 070 | **1 126** | +5,2 % |
| **Ticket** | 12,18 € | **12,58 €** | **+0,40 €** |

✅ **Pour une fois les DEUX leviers jouent** : le flux monte *et* le panier monte. C'est
l'inverse de septembre entier (« du volume, pas du panier ») et ça rejoint ce qui avait
été vu les 02-03/10.

🔴 **Mais le détail hebdomadaire s'inverse complètement, et c'est le point à retenir :**

| Par jour, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| Semaine 01-07 | 876 € | **1 146 €** | **+31 %** |
| Semaine 08-14 | **986 €** | 877 € | **−11 %** |

**2025 montait de la semaine 1 à la semaine 2 ; 2026 descend.** C'est exactement la leçon
de la semaine du 22 septembre : *l'avance de 2026 sur 2025 est très inégale selon la
semaine du mois, et le témoin bouge souvent plus que nous.* **Ne jamais annoncer un écart
annuel depuis une seule semaine** — ici une semaine donnerait +31 % et l'autre −11 %,
pour une réalité de +8,6 %.

⚠️ La semaine 08-14 est à **877 €/jour aux bornes, au-dessus du seuil de 856 €** mais de
très peu. Avec les 119 € de hors-bornes elle tient (996 €), donc elle est rentable — mais
ce n'est pas une bonne semaine, et il ne faut pas la présenter comme telle.

### 🟢 Jeudi 12/11/2026

**750 € annoncés · 661,50 € aux bornes · 60 commandes · ticket 11,03 €.**
Références **001 à 060 sans trou**, 12h25 → 20h11.

| | 12/11/2026 | Témoin : jeu 13/11/2025 |
|---|---|---|
| CA bornes | **661,50 €** | 582,80 € |
| Commandes | **60** | 49 |
| Ticket | 11,03 € | 11,89 € |

**+13,5 % de CA, +22 % de commandes.** Et c'est un **jeudi**, le jour structurellement
creux (718 €/jour de moyenne annuelle) : 661 € reste en dessous de cette moyenne.
Encore du volume contre du panier.

### 🟢 Samedi 14/11/2026 — 4e meilleure journée de l'historique

**2 150 € annoncés · 1 979,90 € aux bornes · 151 commandes · ticket 13,11 €.**

| | 14/11/2026 | Témoin : sam 15/11/2025 |
|---|---|---|
| CA bornes | **1 979,90 €** | 1 412,20 € |
| Commandes | **151** | 104 |
| Ticket | 13,11 € | 13,58 € |

**+40 % de CA, +45 % de commandes.** Toujours la même structure : **tout vient du flux**,
le ticket est même légèrement en dessous. Les deux fenêtres sont bien le 2e samedi de
novembre de chaque année, donc le témoin est propre.

**Classement historique : 4e meilleur CA** (après 2 240,20 € le 18/10/2025, 2 206,95 € le
30/08/2025 et 2 018,30 € le 05/09/2026) et **4e plus gros volume** (159 le 05/09/2026,
153 le 18/10/2025, 152 le 09/05/2026).

### 🟡 Vendredi 13/11/2026 — sous son témoin, et c'est le ticket

**940 € annoncés · 854,10 € aux bornes · 78 commandes · ticket 10,95 €.**

| | 13/11/2026 | Témoin : ven 14/11/2025 |
|---|---|---|
| CA bornes | **854,10 €** | 874,90 € |
| Commandes | **78** | 74 |
| Ticket | **10,95 €** | 11,82 € |

**−2,4 % de CA alors que le flux monte de 5 %** : l'écart vient entièrement du ticket
(−0,87 €). ⚠️ Une journée isolée ne porte presque aucune information (écart-type ~310 €) :
ne pas en conclure quoi que ce soit, c'est la semaine qui tranchera.
C'est aussi le **1er vendredi depuis le départ de Nabil tenu uniquement par des étudiants**
dans la nouvelle organisation — à resuivre sur plusieurs semaines avant d'y voir un lien.

### 🟡 Dimanche 15/11/2026 — dimanche faible, mais pas une anomalie

**460 € annoncés · 347,70 € aux bornes · 20 commandes · ticket 17,39 €.**
Références **001 à 020 sans trou**, 13h04 → 19h36.

| | 15/11/2026 | Témoin : dim 16/11/2025 |
|---|---|---|
| CA bornes | **347,70 €** | 548,20 € |
| Commandes | **20** | 39 |
| Ticket | **17,39 €** | 14,06 € |

**−37 % de CA et −49 % de commandes.** Le flux s'effondre de moitié contre son témoin,
et 20 commandes c'est aussi la moitié du dimanche moyen (39).

⚠️ **Mais ce n'est PAS un record bas : six dimanches de l'historique ont fait moins**
(151,70 € le 22/02/2026, 159 € le 21/06/2026, 251,60 € le 23/11/2025, 263,40 € le
12/10/2025, 304,70 € le 22/03/2026, 312,80 € le 12/04/2026). C'est un **dimanche faible
ordinaire**, pas un incident — voir la règle sur la variabilité d'une journée isolée.

⚠️ **Le ticket de 17,39 € est le plus élevé de tout le suivi quotidien, et il ne veut rien
dire** : sur 20 commandes, deux gros paniers déplacent la moyenne de plus d'un euro.
**Ne rien en conclure sur la carte.**

✅ **Rien ne suggère un problème d'exploitation** : le hors-bornes est normal (112 €, dans
la moyenne du mois), donc ni Uber coupé ni caisse basculée. L'ouverture est bien avancée
(13h04) et la journée va jusqu'à 19h36. C'est la fréquentation qui a manqué.

**DOUZIÈME mesure de l'ouverture avancée : 61,40 €** sur l'heure gagnée, 4 commandes —
la plus faible avec les 61,80 € du 27/09, sur une journée globalement creuse. La moyenne
des douze reste à **108 €**.

### 🔴 LA SEMAINE GLISSANTE PASSE EN NÉGATIF — premier signal baissier du suivi (16/11)

**C'est le premier relevé au niveau de la SEMAINE qui sort sous 2025**, depuis le début du
suivi quotidien le 18/09. Il faut le dire tel quel.

Sept jours consécutifs, donc **exactement un de chaque jour de semaine des deux côtés**,
et le **11/11 férié** tombe dans les deux fenêtres :

| 10–16 novembre, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| CA | 6 621 € | **5 952,70 €** | **−10,2 %** |
| **Par jour** | **946 €** | **850 €** | **−96 €** |
| Commandes | 522 | **487** | −6,7 % |

⚠️ **850 €/jour aux bornes est SOUS le seuil de rentabilité de 856 €.** Avec les 118 € de
hors-bornes la semaine tient (968 €), donc elle reste rentable — mais c'est la fenêtre la
plus faible mesurée depuis septembre.

**Ce qu'on sait :** trois des quatre derniers jours sont sous leur témoin (13/11 −2,4 %,
15/11 −37 %, 16/11 −31 %), seul le samedi 14/11 est au-dessus (+40 %). Et c'est le flux
qui manque, pas seulement le panier.

🔴 **Ce qu'on ne sait PAS, et qu'il ne faut pas inventer :** la cause. Trois pistes
possibles, aucune testée :
1. **Le cycle de paie** — la tranche 11-15 du mois est la 2e plus faible de l'année
   (91,2 %), et le 16/11 est juste après. L'hypothèse existe déjà au dossier.
2. **Novembre 2025 était peut-être fort sur cette fenêtre** — 946 €/jour contre 876 € la
   semaine du 01-07/11/2025. Le témoin est au-dessus de sa propre moyenne mensuelle.
3. **Le changement d'organisation** (départ de Nabil le 04/11, vendredis aux étudiants).
   ⚠️ **Rien ne permet de l'incriminer** : la chute porte sur dimanche et lundi, pas sur
   le vendredi, et elle est faite de fréquentation — ce que l'équipe ne contrôle pas.

**La bonne maille pour trancher reste le mois complet**, le 30/11. D'ici là, ne pas
conclure, et ne pas non plus balayer le signal : deux semaines de suite en négatif
seraient à prendre au sérieux.

### 🟡 Lundi 16/11/2026 — nettement sous son témoin

**765 € annoncés · 655,30 € aux bornes · 60 commandes · ticket 10,92 €.**
Références **001 à 060 sans trou**, 12h13 → 19h51.

| | 16/11/2026 | Témoin : lun 17/11/2025 |
|---|---|---|
| CA bornes | **655,30 €** | 947,40 € |
| Commandes | **60** | 73 |
| Ticket | **10,92 €** | 12,98 € |

**−31 % de CA**, et pour une fois **les deux leviers manquent** : −18 % de commandes
*et* −2,06 € de ticket. C'est aussi bien en dessous du lundi moyen (881 €, 71 commandes).
Deuxième jour faible d'affilée après le dimanche 15/11 — voir la semaine glissante
ci-dessus, qui est le bon niveau de lecture.

### 🔴 NOVEMBRE 2025 JOUR PAR JOUR — le témoin, et ses deux pièges

Chargé le 17/11/2026 à la demande du gérant. **25 415,70 € aux bornes, 2 032 commandes,
847 €/jour, ticket 12,51 €.** À utiliser comme référence pour tout le reste du mois.

| Jour | | CA | Cmd | | Jour | | CA | Cmd |
|---|---|---|---|---|---|---|---|---|
| 01 | sam | 1 343,50 € | 99 | | 16 | dim | 548,20 € | 39 |
| 02 | dim | 797,90 € | 57 | | 17 | lun | 947,40 € | 73 |
| 03 | lun | 789,00 € | 77 | | **18** | **mar** | **329,70 €** | **31** |
| 04 | mar | 611,30 € | 54 | | 19 | mer | 527,80 € | 42 |
| 05 | mer | 891,10 € | 76 | | 20 | jeu | 481,20 € | 40 |
| 06 | jeu | 615,00 € | 54 | | 21 | ven | 674,50 € | 52 |
| 07 | ven | 1 086,70 € | 99 | | 22 | sam | 1 475,90 € | 106 |
| 08 | sam | 1 639,10 € | 129 | | **23** | **dim** | **251,60 €** | **20** |
| 09 | dim | 602,80 € | 46 | | **24** | **lun** | **433,00 €** | **35** |
| **10** | **lun** | **1 409,80 €** | **118** | | **25** | **mar** | **380,90 €** | **31** |
| 11 | mar *(férié)* | 763,30 € | 59 | | 26 | mer | 745,30 € | 56 |
| 12 | mer | 1 029,80 € | 79 | | 27 | jeu | 776,40 € | 66 |
| 13 | jeu | 582,80 € | 49 | | 28 | ven | 1 133,60 € | 99 |
| 14 | ven | 874,90 € | 74 | | 29 | sam | 1 642,50 € | 126 |
| 15 | sam | 1 412,20 € | 104 | | 30 | dim | 618,50 € | 42 |

| Semaine 2025 | Par jour |
|---|---|
| 01-07 | 876 € |
| **08-14** | **986 €** ← le pic |
| **15-21** | **703 €** ← le trou |
| **22-28** | **742 €** |
| 29-30 | 1 131 € |

🔴 **PIÈGE 1 — le lundi 10/11/2025 à 1 409,80 € et 118 commandes est une ABERRATION.**
Le lundi moyen fait 881 € et 71 commandes : c'est **+60 %**, sans explication au dossier
(probablement un event). **C'est lui qui portait les 946 €/jour du témoin 10-16/11**, donc
une bonne partie du « −10,2 % » annoncé le 16/11. Ne pas réutiliser une fenêtre contenant
le 10/11/2025 sans le signaler.

🔴 **PIÈGE 2 — les semaines 15-21 et 22-28 de 2025 sont les deux pires du mois** (703 et
742 €/jour), avec un dimanche à 251,60 €, un lundi à 433 € et deux mardis à 330 et 381 €.
Les jours de 2026 qui tombent en face vont donc ressortir **très positifs**. C'est la même
configuration que la semaine creuse de septembre : **un témoin effondré gonfle l'écart.**
Ne pas lire un +40 % de fin novembre comme un redressement.

**Le seul chiffre qui tranchera ce mois est le mois complet le 30/11, contre 847 €/jour.**

### 🟢 Le signal baissier du 16/11 s'est refermé — mesuré le 18/11

**La « semaine glissante négative » de deux jours n'a pas duré, et il faut le dire aussi
clairement que l'alerte.**

| Par jour, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| Fenêtre 10-16/11 *(le 16/11)* | 946 € | 850 € | **−10,2 %** |
| Fenêtre 11-17/11 *(le 17/11)* | 880 € | 810 € | −8,0 % |
| **Fenêtre 12-18/11 *(le 18/11)*** | **818 €** | **833 €** | **+1,9 %** |

L'écart s'est refermé **en partie parce que le lundi 10/11/2025 est sorti de la fenêtre** —
c'est-à-dire que l'alerte mesurait surtout cette aberration. La réserve posée le 16/11
(« piste 2 : le témoin était peut-être fort ») était la bonne.

**Et le mois est à l'équilibre, ni plus ni moins :**

| 01–18 novembre, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| CA | 16 274,50 € | **16 496,10 €** | **+1,3 %** |
| **Par jour** | **904 €** | **916 €** | +12 € |
| Commandes | 1 317 | **1 320** | **+0,2 %** |

🔴 **Le +8,6 % de la quinzaine a été entièrement effacé.** Sur 18 jours, 2026 fait la même
chose que 2025, au nombre de commandes près (1 320 contre 1 317). **Ne pas réutiliser le
+8,6 % du 15/11 : il ne portait que sur les 14 premiers jours et il n'a pas tenu.**

### 🟡 Mardi 17/11/2026 — mardi faible, et un témoin inutilisable

**702 € annoncés · 621,00 € aux bornes · 49 commandes · ticket 12,67 €.**
Références **001 à 049**, 12h16 → 18h57.

Témoin mardi 18/11/2025 : **329,70 €** et 31 commandes. ⚠️ **Le +88 % que donne ce témoin
ne vaut rien** : le 18/11/2025 est le premier jour de l'effondrement du 18-25/11/2025.
**La lecture honnête est 621 € contre 784 € de mardi moyen annuel, soit −21 %.**

⚠️ **Zéro vente après 19h** — le deuxième cas de tout le suivi, après le 22/09.
✅ **Non reproduit le 19/11** (voir ci-dessous) : comme le 22/09, c'était isolé.

### 🟢 Mercredi 18/11/2026 — la soirée est revenue

**835 € annoncés · 712,40 € aux bornes · 65 commandes · ticket 10,96 €.**
Références **001 à 065 sans trou**, 12h23 → 20h15.

✅ **83,00 € après 19h**, contre 0 € la veille. Le mardi était bien un jour isolé.

Témoin mercredi 19/11/2025 : 527,80 € et 42 commandes → +35 % de CA, +55 % de commandes.
⚠️ **Mais le témoin est dans la semaine effondrée de 2025.** Contre le mercredi moyen
(900 €), les 712 € sont **21 % en dessous**. Ticket de 10,96 €, également sous la moyenne
du mercredi (12,43 €).

### 🟡 Jeudi 19/11/2026 — et le PIÈGE 2 se déclenche exactement comme prévu

**660 € annoncés · 552,00 € aux bornes · 52 commandes · ticket 10,62 €.**
Références **001 à 052 sans trou**, 12h21 → 19h28. 30,50 € après 19h.

| | 19/11/2026 | Témoin : jeu 20/11/2025 |
|---|---|---|
| CA bornes | **552,00 €** | 481,20 € |
| Commandes | **52** | 40 |
| Ticket | **10,62 €** | 12,03 € |

⚠️ **+14,7 % contre le témoin, mais ce chiffre ne vaut rien** : le 20/11/2025 est dans la
semaine effondrée. **Contre le jeudi moyen (718 €), les 552 € sont 23 % en dessous.**

🔴 **Et la semaine glissante repasse à +9,5 % — c'est le PIÈGE 2, pas un redressement.**

| Par jour, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| Fenêtre 12-18/11 *(le 18/11)* | 818 € | 833 € | +1,9 % |
| **Fenêtre 13-19/11 *(le 19/11)*** | **746 €** | **817 €** | **+9,5 %** |

**2026 n'a pas bougé (833 → 817 €, en baisse même). C'est le TÉMOIN qui est tombé de
818 à 746 €**, parce que la fenêtre avale maintenant le mardi 18/11/2025 (330 €) et le
mercredi 19/11/2025 (528 €). Le +9,5 % mesure l'effondrement de 2025, rien d'autre.
**C'est exactement ce que le PIÈGE 2 annonçait trois jours plus tôt.**

**Le mois reste plat :**

| 01–19 novembre, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| **Par jour** | **884 €** | **897 €** | **+1,5 %** |
| Commandes | 1 359 | **1 372** | +1,0 % |
| Ticket | 12,36 € | 12,43 € | +0,07 € |

### 🔴 CORRECTION DU 21/11/2026 — le mois est à +7 %, pas +1,5 %

**Ce qui était faux :** le +1,5 % ci-dessus compare **les mêmes dates** (01–19 des deux
années). Or cette fenêtre donne à 2025 **trois samedis (01, 08, 15) contre deux en 2026**,
et un samedi vaut 1 414 €. **Le témoin était gonflé.**

En décalant le témoin d'un jour pour aligner les jours de semaine (2025 = date + 1, soit
02–20/11), les deux fenêtres de 19 jours portent **exactement la même composition** :

| 19 jours, aux bornes | 2025 | 2026 | Écart |
|---|---|---|---|
| CA | 15 940,00 € | **17 048,10 €** | **+7,0 %** |
| **Par jour** | **839 €** | **897 €** | **+58 €** |

🔴 **Règle à appliquer désormais :** une fenêtre de N jours qui **n'est pas un multiple
de 7** n'est **jamais** neutre en composition à dates égales. Décaler le témoin pour
aligner les jours de semaine, ou ne comparer que sur 7, 14, 21 ou 28 jours. C'est le même
piège que les moyennes par jour de semaine (15/09) et que les semaines isolées (28/09),
un cran plus bas.

⚠️ **Aucun total tout compris n'existe pour novembre 2025** (`ca_jour_declare` démarre en
septembre 2026). Une comparaison en total passe donc par une estimation du hors-bornes —
18 790 € à 150 €/j, 18 144 € à 116 €/j — et ne tranche rien. **Seule la comparaison
bornes à bornes vaut.**

⚠️ **Le total annoncé du vendredi 20/11 manque** : bornes **387,80 €**, très bas pour un
vendredi (912 € de moyenne annuelle). À demander avant d'en conclure quoi que ce soit.

### 🔴 LA RUPTURE EST LE 22/11, PAS LE 15 — froid record et manifestations

⚠️ **À lire avant d'interpréter le bilan du 30/11** : sans cette note, le mois se lit
comme un décrochage structurel alors qu'il ne l'est pas.

Le gérant, le 26/11/2026 : *« ça fait un peu plus d'une semaine où c'est très calme […]
le froid actuel qui est un record de 1998, et aussi de nombreuses manifs. »*

🔴 **CORRECTION DU 26/11, le même jour.** J'avais d'abord écrit que la cassure portait
sur **15-26/11** (586 €/jour contre 1 011 € sur 01-14). **C'était la mauvaise découpe :
j'avais comparé deux demi-mois sans vérifier le témoin semaine par semaine.** Avec le
témoin, la semaine 15-21 apparaît parfaitement normale.

| Semaine 2026 | Par jour | Même fenêtre 2025 | Écart |
|---|---|---|---|
| 01-07 | **1 146 €** | 876 € | **+31 %** |
| 08-14 | 877 € | 986 € | −11 % |
| **15-21** | **680 €** | **703 €** | **−3 %** |
| **22-26** | **455 €** | **657 €** | **−31 %** |

✅ **La semaine 15-21 n'a rien d'anormal** : 680 € contre 703 € en 2025. C'est le creux
de mi-novembre, **déjà présent en 2025** (c'était le trou du mois, voir le tableau de
novembre 2025). **Ne pas chercher d'événement sur cette semaine.**

🔴 **La rupture est le 22/11** : −31 % contre 2025, la seule semaine qui décroche
vraiment. Et le ticket tient (12,44 €) : c'est un problème de **flux**, pas de commerce.
Si la carte, les prix ou l'équipe étaient en cause, le panier aurait bougé.

**Causes externes VÉRIFIÉES le 26/11 (sources de presse, pas la parole du gérant seule) :**
- 🥶 **IRM : novembre 2026 est le mois de novembre le plus froid depuis 1998** — ce que
  le gérant annonçait. L'épisode sévère court du **22 au 28/11** (−4,5 °C à Uccle,
  gelées généralisées), **donc il ne couvre PAS le 15-21**.
- ✊ **Lundi 23/11 : manifestation nationale de 50 000 à 70 000 personnes**, Nord → Midi
  par la Petite Ceinture de 10h à 13h, **STIB fortement perturbée**, trafic aérien
  touché, heurts Gare du Midi. C'était la **11e action** syndicale de la série.
  Côté Sekaï : ouverture à 14h04, 307,20 € (−65 % vs lundi moyen). Enregistré comme
  incident, **à écarter de toute moyenne du lundi.**
- **jeu 26/11 : ouverture à 13h02 au lieu de ~12h** — voir ci-dessous, ~130 € perdus.

⚠️ **Deux réserves à garder :**
1. **Aucune source ne parle de la Rue Neuve ni de la fréquentation des commerces du
   centre.** Le lien entre ces événements et la caisse reste une déduction, solide mais
   non prouvée.
2. **Le froid seul ne suffit pas comme explication** : il y a eu un premier coup de
   froid vers le 02/11 (gelées généralisées) et cette semaine-là est la **meilleure du
   mois** (1 146 €/jour). C'est l'intensité de fin novembre **plus** la manif **plus**
   les transports coupés qui font l'effet.

### 🟡 Jeudi 26/11/2026 — une heure d'ouverture perdue, chiffrée

**600 € annoncés · 485,20 € aux bornes · 42 commandes · ticket 11,55 €.**
Références 001 à 042 sans trou. Première commande à **13h02**, soit ~1 h de retard.

| Jeudi | Ouverture | CA avant 13h05 |
|---|---|---|
| 01/10 → 19/11 *(8 jeudis)* | 12h01 à 12h31 | **164 € en moyenne** |
| **26/11** | **13h02** | **32,60 €** |

**~130 € manquants sur la seule tranche du midi.** Sans ce retard la journée sortait
vers 615 €, en ligne avec les jeudis précédents (552 et 661 €). ⚠️ Cause du retard
inconnue — à surveiller : 130 € par occurrence, c'est **le double** de ce que rapporte
l'ouverture avancée du week-end.

### 🟡 À SURVEILLER — le ticket s'affaisse en deuxième partie de mois

Constat du 19/11, **pas encore une conclusion** :

| Novembre 2026, aux bornes | Commandes | Ticket |
|---|---|---|
| 01–11/11 | 837 | **12,74 €** |
| **12–19/11** | **535** | **11,93 €** |

**−0,81 € en huit jours.** Et c'est régulier, pas un accident : **quatre jours sur les
huit sont sous 11 €** (10,62 · 10,92 · 10,95 · 10,96) alors qu'aucun jour du 01-11 ne
l'était.

⚠️ **Ce n'est PAS un effet de composition** : les deux fenêtres portent la même part de
week-end (3 jours sur 11 contre 2 sur 8, soit 27 % et 25 %), et le week-end est ce qui
tire le ticket vers le haut.

🔴 **Mais huit jours ne suffisent pas à conclure**, et le ticket du mois entier reste
**au-dessus** de 2025 (12,43 € contre 12,36 €). À reprendre au bilan du 30/11 : si le
ticket du mois sort sous 12,36 €, alors il y a quelque chose. Sinon c'est du bruit.

### 🔴 CORRECTION DU 15/11/2026 — « l'ouverture à 11h généralisée » était FAUSSE

J'ai écrit le 15/11 que la boutique ouvrait à 11h tous les jours depuis le 02/11, et
chiffré ça à ~2 900 €/mois de CA. **C'était entièrement faux, et c'est le gérant qui l'a
vu :** *« ton horaire bug car on ouvre bien à 12h, t'es décalé d'une heure. »*

**Deux erreurs empilées :**
1. J'ai lu `date_commande` **sans convertir** les lignes du webhook — exactement le piège
   déjà documenté deux fois dans ce fichier.
2. J'ai raisonné en **UTC+2** alors que l'heure d'hiver a commencé le **25/10/2026** :
   Bruxelles est à **UTC+1** de fin octobre à fin mars.

**La vérité, après conversion :** ouverture **12h02 · 12h07 · 12h10 · 12h04 · 12h03 ·
12h02 · 12h03 · 12h25 · 12h11** en semaine, et **0,00 € avant 12h** sur tout novembre.
Les horaires de semaine n'ont pas bougé. Les 54 h/semaine et le besoin en shifts
étudiants restent valables : **rien à corriger.**

🔴 **La bonne requête SQL, à réutiliser telle quelle :**
`date_commande at time zone 'Europe/Brussels'` sur les lignes du webhook
(`source_id is not null`), **une seule conversion**. Ni `at time zone 'UTC'` avant
(ça décale d'une heure dans l'autre sens — testé le 15/11, ça sortait 10h02), ni rien
du tout (ça sortait 11h02). Et pour l'historique importé (`source_id is null`),
**aucune conversion**.

### ✅ L'ouverture avancée du WEEK-END, elle, continue — 4 mesures de plus

C'est la seule partie qui survit : le samedi ouvre vers **12h10-12h20** au lieu de
~13h05, et le dimanche vers **13h10** au lieu de ~14h05.

| | Ouverture | CA de l'heure gagnée |
|---|---|---|
| dim 01/11 | 13h09 | **128,50 €** · 7 cmd |
| sam 07/11 | 12h09 | **142,60 €** · 11 cmd |
| dim 08/11 | 13h12 | **62,00 €** · 4 cmd |
| sam 14/11 | 12h22 | **124,90 €** · 8 cmd |

**Onze mesures au total**, moyenne **112 €**. La série reste **systématiquement positive**,
onze observations, aucune baisse du reste de la journée. Toujours l'action la mieux
établie du dossier, et toujours **~550 à 650 €/mois de marge** sur les deux jours du
week-end — **pas davantage** : il n'y a pas d'extension en semaine.

## 🟡 BILAN DE NOVEMBRE 2026 — MOIS COMPLET, LE MOIS EST PLAT (30/11/2026)

**C'est le chiffre attendu depuis le signal baissier du 16/11.**

| Novembre, aux bornes | 2026 | Témoin **aligné** | Écart |
|---|---|---|---|
| CA | **25 221 €** | 24 698 € | **+523 € (+2,1 %)** |
| **Par jour** | **841 €** | 823 € | +18 € |
| Commandes | **2 047** | 1 987 | +3,0 % |
| **Ticket** | **12,32 €** | 12,43 € | **−0,11 €** |

⚠️ Témoin **décalé d'un jour** (02/11 → 01/12/2025) pour aligner les jours de semaine —
la règle du 21/11. **À dates égales le mois sort à −195 €, soit −0,77 %.**

🔴 **CORRECTION DU 30/11, le même jour : j'avais écrit « trois samedis à 2025 contre deux
en 2026 ». C'est FAUX** — ce chiffre venait de la fenêtre de 19 jours du 21/11 et je l'ai
recopié sans le recalculer. La composition réelle du mois complet :

| 01-30 novembre | Lun | Mar | Mer | Jeu | Ven | **Sam** | Dim |
|---|---|---|---|---|---|---|---|
| **2025** | 4 | 4 | 4 | 4 | 4 | **5** | 5 |
| **2026** | **5** | 4 | 4 | 4 | 4 | **4** | 5 |

**2025 a un samedi de plus et un lundi de moins.** À 1 414 € le samedi contre 881 € le
lundi, **le calendrier offre ~533 € à 2025** — ce qui explique l'essentiel des 195 € de
retard à dates égales. Le témoin aligné (02/11-01/12/2025) porte **exactement** la même
composition que novembre 2026, c'est donc lui qui fait foi.

**Les deux lectures disent la même chose : le mois est PLAT**, quelque part entre −0,8 %
et +2,1 %. Après septembre à +15,7 % et un octobre très fort, la progression s'arrête.

**Tout compris, déclaré par le gérant : 28 816 €, soit 961 €/jour.**

### 🔴 Le résultat qui compte : UNE SEULE SEMAINE porte le mois

| Semaine | 2026 | 2025 | Écart |
|---|---|---|---|
| **01-07** | **1 146 €** | 919 € | **+24,7 %** |
| 08-14 | 877 € | 954 € | **−8,0 %** |
| 15-21 | 680 € | 712 € | **−4,5 %** |
| 22-28 | 724 € | 766 € | **−5,5 %** |
| 29-30 | 616 € | 622 € | −1,0 % |

**Les quatre dernières semaines sont TOUTES négatives. Sans la première, le mois est à
−5 %.** C'est l'inverse exact de septembre, où tout le gain venait du remplissage des
semaines faibles — « Sekai n'a plus de mauvaises semaines » ne vaut donc **pas** pour
novembre.

⚠️ Une partie est expliquée et non structurelle : le 22-28 porte le **froid record depuis
1998** et la **manif nationale du 23/11** (307 €, ouverture à 14h04). **Mais ça ne couvre
ni le 08-14 ni le 15-21.**

### Le ticket : l'alerte du 19/11 est confirmée, mais l'effet est petit

Le seuil posé le 19/11 était : *« si le ticket du mois sort sous 12,36 €, alors il y a
quelque chose »*. **Il sort à 12,32 €.** L'affaissement est donc réel — mais il ne vaut
que **−0,11 € contre le témoin, soit ~225 € sur le mois**. À reprendre fin décembre.

**Décomposition :** +60 commandes (**+746 €**) − le ticket (**−225 €**) = **+521 €**.
Encore du volume, toujours pas de panier — la structure de toute l'année 2026.

### Résultat économique, et il recule nettement

| | |
|---|---|
| CA tout compris | 28 816 € |
| Charges | −23 871 € |
| **Avant dettes** | **~4 945 €** |
| Dettes | −1 814 € |
| **Après dettes** | **~3 131 €** |

⚠️ **841 €/jour aux bornes est SOUS le seuil de 856 €** : c'est le hors-bornes qui rend le
mois rentable. Et le résultat tombe de **~5 857 € en septembre à ~3 131 €**.

✅ `saisonnalite.mois = 11` est passé en 2026 (migration `saisonnalite_novembre_2026_mois_complet`) :
847 → **841** aux bornes, 150 → **120** de hors-bornes, 997 → **961** au total.
Semaine **774 €/jour** (21 j), week-end **997 €/jour** (9 j).

### 🟢 L'APP LIT ENFIN `ca_jour_declare` — 01/12/2026

**Trouvé par le gérant**, qui a vu l'écran afficher **1 158 €** le 01/12 alors qu'il avait
annoncé **1 130 €**, et a objecté : *« mais le chiffre que je te donne c'est tout compris »*.
Il avait raison. L'app calculait 1 007,80 € de bornes **+ 150 € du paramètre**, et
🔴 **le nom `ca_jour_declare` n'apparaissait pas une seule fois dans `App.tsx`** : depuis le
01/09, les relevés du soir ne servaient qu'aux analyses et au recalage de `saisonnalite`.

**Ce qui change :** le hors-bornes est désormais calculé **journée par journée**, par
`hbJour()` — **mesuré** (`ca_jour_declare` − bornes du jour) quand le relevé existe,
**estimé** depuis `saisonnalite` sinon. Le total du mois est la somme des journées, et non
plus `hors_bornes × jours`. L'en-tête du mois dit lequel des deux : « relevé chaque soir »
ou « n jours relevés, le reste estimé ».

🔴 **ET LES COMPARAISONS SONT PASSÉES AUX BORNES SEULES** (`caJourB`). Sans ça, l'écart sur
un an aurait opposé un 2026 **mesuré** à un 2025 **estimé à 150 €** — deux grandeurs de
nature différente. 2025 ne porte aucun relevé, et n'en portera jamais. Le libellé de
l'écran le dit : « Évolutions **aux bornes** ». **Ne jamais rebrancher ces pourcentages sur
`caJour`.**

⚠️ `hbJour()` est **borné à 0** : un total annoncé arrondi sous les bornes ne doit pas
retirer du CA. Et les clés de journée passent par `cleJour()`, en heure **locale** — un
`toISOString()` ferait basculer une commande de 20h sur le lendemain. C'était déjà le cas
dans `joursDuMois`, corrigé au passage.

### 🔴 RÈGLE PERMANENTE — à chaque journée enregistrée, donner le CUMUL du mois

**Demandée par le gérant le 20/12/2026.** Après chaque CA du soir inscrit dans
`ca_jour_declare`, ne pas s'arrêter à la journée : **dire systématiquement où en est le
cumul du mois contre la même période de l'année passée**, en plus ou en moins.

La journée seule ne vaut presque rien (écart-type ~300 €, et un témoin isolé peut être
aberrant). **C'est le cumul qui porte l'information** — et c'est ce que le gérant veut
voir à chaque fois, pas seulement au bilan de fin de mois.

**Comment le calculer, sans refaire les erreurs déjà commises :**

1. **Cumul du 1er au dernier jour COMPLET** — ne jamais inclure la journée en cours.
2. 🔴 **Aligner le témoin sur les jours de semaine.** Si le nombre de jours n'est pas un
   multiple de 7, la composition n'est **jamais** neutre à dates égales : décaler le
   témoin de 2025 pour que la fenêtre commence et finisse sur les mêmes jours de semaine
   (règle du 21/11). Dire de quelle fenêtre vient le témoin.
3. **Donner l'écart AUX BORNES en premier** — c'est le seul mesuré des deux côtés.
4. Le **tout compris de 2025 n'existe pas** (`ca_jour_declare` démarre en septembre 2026) :
   s'il est demandé, l'estimer et **dire que c'est une estimation**, avec son hypothèse
   de hors-bornes.

### 📆 Relevé quotidien de DÉCEMBRE 2026 — en cours

| Jour | Annoncé | Bornes | Hors-bornes | Témoin 2025 |
|---|---|---|---|---|
| **mar 01/12** | 1 130 € | 1 007,80 € · 79 cmd | 122,20 € | mar 02/12 : 797,00 € → **+26 %** |
| **mer 02/12** | 1 030 € | 836,60 € · 67 cmd | 193,40 € | mer 03/12 : 1 025,20 € → **−18 %** |
| **jeu 03/12** | 1 150 € | 1 061,20 € · 87 cmd | 88,80 € | jeu 04/12 : 573,70 € → **+85 %** |
| **Cumul 3 j** | **3 310 €** | **2 905,60 €** | **135 €/jour** | |

Complétude OK, aucun trou de référence.

🔴 **CORRECTION DU 04/12/2026 — je me suis trompé de JOUR DE SEMAINE pendant trois jours.**
**Trouvé par le gérant** : *« cette année le 1 décembre c'est mardi »*. J'avais écrit
« lundi 01/12 » et « mardi 02/12 ». **Le 01/12/2026 est un MARDI, le 02 un MERCREDI.**

**Ce que ça a faussé :** j'ai comparé le 01/12 au **lundi** 01/12/2025 (626 €) au lieu du
**mardi** 02/12/2025 (797 €), et je l'ai jugé contre le lundi moyen (881 €) au lieu du
mardi moyen (784 €). Le 02/12 a été présenté comme un mardi correct alors que c'est un
**mercredi faible** : 837 € contre 900 € de moyenne et **−18 % contre son témoin**, à flux
identique (67 contre 65 commandes) — tout l'écart vient du ticket.

🔴 **RÈGLE : ne jamais déduire le jour de semaine de tête. Le vérifier en base**
(`to_char(date,'TMDay')`) avant d'écrire un jour ou de choisir un témoin. Le témoin se
choisit sur le **même jour de semaine de la même semaine du mois**, donc une erreur de
jour fausse mécaniquement la comparaison. Même famille d'erreur que la composition en
jours de semaine (21/11) et les moyennes par jour de semaine (15/09), un cran plus bas.

⚠️ Le gérant a annoncé les 1 030 € en écrivant « Mardi », alors que le jour manquant était
le mercredi 02/12. Enregistré sur le **02/12**, le mardi 01/12 ayant déjà ses 1 130 €
donnés le soir même. À redresser s'il dit le contraire.

### 🟢 REFONTE DE L'APP — Accueil, Menu, barre à 5 onglets (22/12/2026)

**Demande du gérant** : améliorer fonctions, design et organisation « pour la rendre plus
facile ». Toutes les fonctions existantes sont conservées, elles ont changé de place.

| Écran | Ce qu'il porte |
|---|---|
| **Accueil** *(admins, page d'ouverture)* | CA du jour + nowcast · **saisie du CA du soir** · cumul du mois contre l'an passé · événement à venir · à payer sous 7 jours · équipe · stock · courses |
| **Menu** *(admins)* | tout le reste en tuiles : Ventes, Argent, Équipe, Organisation |

Barre du bas admin : **Accueil · Stock · Horaires · À payer · Menu**. « Direct »,
« Finances », « Paie » et « Profil » sont dans Menu. Employés : voir l'accueil employé plus bas.

🔴 **LE GÉRANT PEUT DÉSORMAIS SAISIR LE CA LUI-MÊME DANS L'APP** (`ca_jour_declare`,
upsert sur `date`, note « Saisi dans l'app par … »). **Donc lire `ca_jour_declare` AVANT
de lui réclamer un soir**, et ne jamais écraser un montant déjà présent sans le lui dire.
La règle du cumul reste valable quand il donne le chiffre dans la conversation.

🔴 **Le cumul de l'Accueil applique la règle du 21/11 tout seul** : du 1er à HIER (à AUJOURD'HUI dès que le CA du soir est noté, idem pour les 7 jours), témoin
**à −364 jours** (52 semaines, donc mêmes jours de semaine), **aux bornes seules**. Il
vient de la fonction Postgres **`bornes_par_jour(debut, fin)`**, qui gère les deux
conventions d'heure. Ne pas la remplacer par un chargement de `ventes` (30 000 lignes).

- **`allerA(dest, vue, section)` est le SEUL chemin pour changer d'écran** : il porte les
  chargements. Ne pas remettre de `setPage()` avec ses requêtes recopiées à la main.
- **`lignesDuCycle()`** calcule les paiements pour l'Accueil ET « À payer ». Une seule liste.
- **`EnTete`, `BTN_ENTETE`, `pastille()`** : l'en-tête et les onglets de tous les écrans.
- L'écran « Quel point de vente ? » a disparu : Rue Neuve s'ouvre d'office, les kits
  Event se choisissent dans l'en-tête du Stock. **RAZ est en bas de page**, exprès.
- **Ajouts du même jour** : alerte **ouverture tardive** (aucune vente 20 min après
  l'horaire OFFICIEL, elle pose la question sans conclure), **7 derniers jours** face aux
  mêmes jours de 2025, et **Partager** le résumé du soir une fois le CA noté.
- 🟢 **Accueil EMPLOYÉ** (22/12/2026, demande du gérant) : prochain jour et collègues,
  jours suivants, saisie de ses heures, total du mois, quota 650 h, fiche ou contrat en
  attente, signaler un manquant. **Aucun chiffre du commerce.** Barre employé :
  Accueil · Stock · Horaires · Profil. Quota masqué pour les flexi-jobs.
  🔴 **Les jours À VENIR des étudiants sont dans `heures_jours`**, notés d'avance avec une
  date future ; `horaires` est vide depuis le 15/12. **0 h = « je ne viens pas »** : la
  personne ne compte plus dans l'effectif (elle y était comptée par erreur avant).
  ⚠️ Le quota affiché ne porte que les heures notées dans l'app, qui démarre en **juillet
  2026** : il est sous-estimé pour 2026. Le solde officiel est sur Student@work.
- 🟢 **Cagnotte sous le CA du soir** sur l'Accueil (Abdel et Moha seulement), même table.
- 🔴 **Seuil corrigé le 22/12** : l'app affichait **875 €/jour** au lieu de **824 €** parce
  que les deux plans SPF Monab `regle` (876,96 + 648,01 €) comptaient encore comme
  mensualités. `detteActive()` (`finances.ts`) écarte désormais toute dette réglée. Les
  deux plans Monab sont `regle` en base, reste 0 €.
- ✅ Mis en ligne sur `main` le 22/12/2026 à la demande du gérant.
- Le bandeau « courses » est sur l'Accueil (admins) et le Stock (employés), jamais les deux.
- Direct n'affiche plus « cash / Non payé / Kiosk », vrais sur 100 % des commandes.

### 🟢 CARTE DE FIDÉLITÉ PAR QR — construite le 22/12/2026, EN PAUSE par défaut

Demande du gérant. Coût nul, sans app à télécharger, sans nom ni numéro.
**L'équipe affiche un QR à usage unique (3 min), le CLIENT le scanne** : pas de caméra à
ouvrir côté comptoir, et un QR photographié ne ressert pas. Même geste pour le cadeau.
Règle par défaut, réglable dans l'app : **1 commande = 1 tampon, 10 = 1 corndog offert**.
⚠️ Ces valeurs sont une proposition de Claude, **pas encore validées par le gérant**.

| Pièce | Rôle |
|---|---|
| `src/Fidelite.tsx` | écran équipe + réglages et chiffres (admins). Menu → Fidélité, et Accueil une fois lancée |
| `carte.html` + `src/carte.ts` | page publique du client, FR/NL/EN, séparée de l'app de gestion |
| Edge Function `fidelite-carte` + `vercel.json` | relais `/api/carte`, **uniquement pour le cookie**. 🔴 Pas de dossier `api/` : le nom du dossier du projet contient un espace et Vercel refuse alors TOUT le déploiement |
| `fidelite_reglages / _cartes / _jetons` | tables **RLS activée sans policy, c'est voulu** : tout passe par les fonctions `fidelite_*` |

- 🔴 **Le cookie doit être posé par le SERVEUR** : Safari efface à 7 jours ce qu'une page
  écrit elle-même. Ne pas « simplifier » en localStorage.
- 🔴 Le jeton est après le `#` : avec un `?`, le service worker des téléphones de l'équipe
  servirait l'app de gestion à la place de la carte.
- `carte.html` ne porte pas le manifeste PWA (plugin dans `vite.config.ts`).
- ⚠️ Les fonctions vérifient id + mot de passe du compte, mais `users` est lisible par la
  clé anon : ce contrôle ne vaudra vraiment qu'après le chantier sécurité. Et quand les
  mots de passe seront hachés, **adapter `fidelite_staff()`**.
- 🟢 **WALLET Apple + Google — branché et testé sur la vraie API le 22/12** (demande du
  gérant : *« fais en wallet directement »*). WalletWallet signe les deux cartes, ce qui
  évite les 99 $/an d'Apple. 🔴 La clé est dans **`integrations_comptes`**
  (`fournisseur = 'walletwallet'`), **jamais dans le dépôt**. `actif = false` coupe le Wallet.
  Vérifié : création (fichier Apple signé + lien Google), `locations` Rue Neuve présent
  dans la carte, mise à jour. **Le PUT ne renvoie pas le fichier Apple** : ensuite on passe
  par `pass.walletwallet.dev/p/<série>`.
  Gratuit jusqu'à **1 000 créations + mises à jour/mois** (chaque tampon d'une carte Wallet
  en consomme une), sinon 39 $/mois. ⚠️ Leur site parle d'un **essai de 30 jours toutes
  options** : **revérifier `locations` après le 21/01/2027**.
  **Habillage** (22/12, le gérant trouvait la 1re version moche) : fond crème, logo, bannière
  de tampons `public/wallet/<objectif>-<n>.png`, dessinée pour les objectifs **5, 8 et 10**
  (sinon `fond.png`). Pas de QR sur la carte. 🔴 Logo, couleur et bannière sont des options
  **payantes** : acceptées pendant l'essai, la fonction repasse seule à la carte simple après.
  Une panne ou un quota dépassé ne bloque jamais un tampon ; motif dans
  `fidelite_cartes.wallet_erreur`. ⚠️ Affichage à ~100 m non encore constaté sur un téléphone.

### 🟢 L'onglet « Cagnotte » — le cash à déposer, ajouté le 07/12/2026

**Demande du gérant.** Finances → **Cagnotte**, réservé à **Abdel et Mohammed** (il
réutilise `canSeeMaroc`, même public, même mécanique).

🔴 **Ce n'est PAS une épargne qui s'accumule.** Le gérant l'a précisé : *« c'est juste
pour savoir combien de cash on doit déposer par mois à la banque »*. Donc **le total du
MOIS EN COURS est le seul chiffre utile**, et chaque mois repart de zéro une fois le
dépôt fait. L'écran le dit en toutes lettres sous les mois passés : *« chaque mois est
soldé par son dépôt — ces montants ne s'additionnent pas »*. **Ne pas ajouter un cumul
général**, ce serait un chiffre faux.

Table **`cagnotte_jour`** : `date` (**clé primaire**), `montant`, `note`, `saisi_par`.
🔴 **La date est la clé primaire exprès** : réencoder le même jour **corrige** le montant
au lieu d'ajouter une deuxième ligne. Sans ça, une double saisie gonflerait le total à
déposer sans que personne le voie. L'écran prévient quand le jour porte déjà un montant.

⚠️ **« Seul Moha et moi » n'est vrai qu'à l'écran.** La table rejoint les 48 sans RLS :
la clé anon peut la lire. **Signalé au gérant avant de coder**, il a répondu que ce
n'est pas sensible. À inclure dans le chantier RLS comme les autres.

### 🟢 L'onglet « À payer » — la liste à cocher du cycle 11 → 10 (15/12/2026)

**Demande du gérant.** Une case à cocher par paiement, un total, une barre de
progression et le nombre de retards.

⚠️ *Barre du bas refaite le 22/12/2026 (voir la refonte) : « À payer » y reste, « Paie » est dans Menu.*
🔴 **Depuis le 16/12/2026, « À payer » est dans la BARRE DU BAS, à la place de « Paie »**
— décision du gérant : on consulte la liste chaque semaine, une fiche de paie se sort une
fois par mois. **« Paie » est passée dans les onglets Finances** (le bouton change de
page, il n'ouvre pas une vue de Finances). Ce n'est pas une page séparée : `page` vaut
`"apayer"` mais c'est l'écran Finances qui s'affiche, ouvert sur son onglet.

🔴 **Le cycle ne suit PAS le mois calendaire : il court du 11 au 10.** C'est le rythme
réel de la trésorerie — entre le 25 et le 10 tombent les cotisations trimestrielles,
le comptable, le loyer, puis le 10 qui porte **1 315 €** à lui seul. Couper au 1er
séparerait en deux ce qui se décide ensemble. `debutCycle()` et `dateDansCycle()`
dans `App.tsx` : un jour ≥ 11 appartient au premier mois, un jour ≤ 10 au second.

La page rassemble **trois sources** — `finances_dettes` (celles qui ont un jour *et*
une mensualité), `echeances_rappels` et `finances_charges` — et montre à part, mais
**compte dans le total**, les charges **sans jour d'échéance** (salaires, courses,
TVA…). 🔴 **Sans elles le total serait faux de ~19 000 €** : ne pas les retirer de la
somme sous prétexte qu'elles n'ont pas de date.

Table **`paiements_coches`**, clé primaire **(`periode`, `cle`)** où `periode` est le
11 qui ouvre le cycle et `cle` vaut `dette-19`, `rappel-3`, `charge-1`…
🔴 **La PRÉSENCE d'une ligne signifie « payé ». Décocher SUPPRIME la ligne** — pas de
booléen à maintenir, écriture idempotente, et deux personnes qui cochent en même temps
ne créent qu'une ligne. ⚠️ `libelle` et `montant` sont **recopiés** dans la table : ils
gardent une trace lisible même si la charge change de montant ensuite.
⚠️ L'affichage bascule **avant** l'aller-retour réseau (au comptoir, attendre donne
l'impression que l'appui n'a pas marché et on tape deux fois) ; en cas d'échec,
rechargement et message.
⚠️ Un rappel **trimestriel** n'apparaît que si le dernier mois du trimestre tombe dans
le cycle — sinon il serait à payer tous les mois.
⚠️ `paiements_coches` rejoint les 48 tables sans RLS. À inclure dans ce chantier.

### 🟢 Le calendrier des paiements — 16 échéances, un seul bouton (15/12/2026)

**Finances → Dettes → « Tout mettre dans mon calendrier »** exporte un `.ics` avec les
dettes, les rappels trimestriels et les charges à date fixe.

🔴 **L'UID ne doit JAMAIS contenir la date de début.** Il la portait : un export refait
le mois suivant changeait d'UID, et le téléphone **ajoutait un second événement** au
lieu de mettre à jour le premier. C'est ce qui a rempli le calendrier du gérant de
doublons. Désormais `sekai-<cle>@sekaicorndogs` + `SEQUENCE`, donc un réexport **corrige
en place**. `X-WR-CALNAME` nomme le calendrier, ce qui permet de tout supprimer d'un coup.

Périodicité **trimestrielle** (`echeances_rappels.periodicite`) : la règle vise
`BYMONTH=3,6,9,12` et **non** un `INTERVAL=3`, qui dépendrait du mois d'export.
⚠️ **Le loyer est passé du 29 au 28** : au 29 il sautait février.

| Trimestriel, le 25 | Cotisations sociales Abdel 940 € · Moha 940 € |
|---|---|
| **Trimestriel, le 30** | **Comptable Cherry Food 1 200 € · Monab 600 €** |

**TVA : 2 500 € le 1er du PREMIER mois de chaque trimestre** (janvier, avril, juillet,
octobre) — montant donné par le gérant le 16/12/2026, périodicité `trimestriel_debut`,
règle `BYMONTH=1,4,7,10`. ⚠️ Ne pas confondre avec `trimestriel`, qui vise le **dernier**
mois du trimestre.

🔴 **LE DOUBLE COMPTAGE, ET COMMENT IL EST ÉVITÉ.** Cotisations, comptable et TVA
existent **deux fois** : en charge mensuelle dans `finances_charges` et en rappel
trimestriel. Le drapeau **`finances_charges.couvert_par_rappel`** (posé le 16/12 sur
« Cotisation sociale », « Comptable » et « TVA mensuelle ») les **masque dans l'onglet
À payer**, où le vrai paiement est le rappel — **mais la charge reste comptée dans le
total des charges et dans le seuil de rentabilité**. Ne jamais supprimer ces lignes de
`finances_charges` pour « enlever le doublon » : ça ferait tomber les charges de 2 050 €
et le seuil de 68 €/jour, à tort.

⚠️ Les montants réels (627 €/mois de cotisations, 600 €/mois de comptable, 833 €/mois
de TVA) ne collent pas aux charges encodées (600, 550, 900) : les charges sont
**sous-estimées de ~10 €/mois** au total. Non corrigé, sans importance à cette échelle.

🔴 **Les salaires NE SONT PAS diminués des plans de paiement** — question posée au
gérant le 16/12/2026, réponse : *« les salaires sont indépendants de tout le reste »*.
Ne pas déduire les cotisations Xerius ni le plan d'impôt de la ligne « Salaire gérant ».

**Charges à date fixe** : Interparking **le 1er** (205 €, ordre permanent), Grenke le 5
(126,70 €), Proximus **le 27** (246,99 € réels, domiciliation — la base portait 250 €),
Vercel le 26 (23 €), loyer le 28 (2 414,61 €).

### 🟢 Fiche employé, contrat d'un an et signature numérique — 10-11/12/2026

**Demandé par le gérant, livré et en production.**

| Écran | Qui | Quoi |
|---|---|---|
| Profil → **Ma fiche employé** | tout le monde | nom, naissance, adresse, registre national, IBAN, téléphone, état civil |
| Profil → **Mon contrat** | employé | lit, signe au doigt, le contrat signé part dans ses documents |
| Profil → **Ma signature** | gérant | dépose sa signature **une seule fois** |
| Profil → **Dossiers du personnel** | admin | qui n'a pas fini sa fiche, qui n'a pas signé |

🔴 **Le contrat étudiant court UN AN GLISSANT, plus l'année civile.** `periodeContrat()`
part de `users.contrat_debut` et finit la veille du même jour un an après (vérifié sur
les bissextiles). Avant, un contrat signé en décembre expirait trois semaines plus tard.

🔴 **L'employé ne peut toucher NI son rôle, NI son type de contrat, NI son taux horaire** —
ce sont des décisions de l'employeur, elles restent dans l'écran Paie.
🔴 **L'âge est RECALCULÉ depuis la date de naissance, jamais saisi** : il pilote le facteur
d'âge du barème CP302, donc une saisie libre fausserait la paie.
🔴 **Le contrat est INDISPONIBLE tant que la fiche est incomplète** (11/12/2026) : un
contrat à trous est à refaire. Les boutons « Lire le contrat » (Profil) et « Voir le
contrat » (Dossiers du personnel) sont grisés et libellés « Contrat indisponible », et
`apercuMonContrat()` sort dès l'entrée avec un message. Le garde-fou est **dans la
fonction**, pas seulement sur les boutons. « Compléter à sa place » reste actif côté admin :
c'est le seul chemin pour débloquer quelqu'un qui ne remplit pas sa fiche.

Nouvelles colonnes `users` : `signature_png` (data URI), `signature_le`, `contrat_debut`,
`contrat_fin`. La signature du gérant est lue sur le compte `superadmin` et reprise
automatiquement sur tous les contrats.

🔴 **« Ceux dont on a déjà les infos ne doivent pas les ressaisir » — 11/12/2026.**
Demande du gérant, et elle a fait tomber **deux bugs réels** :

1. 🔴 **La colonne `phone` N'EXISTAIT PAS dans `public.users`**, alors que
   `handleSaveMaFiche()` l'envoyait dans son `patch`. PostgREST refusait donc
   **l'enregistrement entier** : toute personne qui remplissait sa fiche voyait
   « ❌ Erreur à l'enregistrement » et **rien n'était sauvé**. Colonne ajoutée
   (migration `users_ajout_colonne_phone`). ⚠️ Ne pas ajouter un champ à
   `MA_FICHE_CHAMPS` sans vérifier que la colonne existe en base.
2. 🔴 **La fiche s'ouvrait sur la session `localStorage`, figée à la connexion.**
   Si un admin avait complété quelqu'un via Paie, l'employé voyait des champs vides
   et devait ressaisir ce qu'on avait déjà. `allUsers` ne bouchait pas le trou : il
   n'est chargé que pour les admins. **`rafraichirMonCompte()` relit la ligne en base**
   avant d'ouvrir la fiche, et au passage à chaque ouverture de l'onglet Profil.

✅ **État réel des fiches au 11/12/2026 : 14 personnes sur 23 sont COMPLÈTES** (les six
champs requis) — Ali, Momo, Soufiane, Zakaria, Naoufal, Ayoub, Nadir, Mehdi, Sarah,
Román, Krystian et les doublons. Il ne reste à compléter que **Abdel, Mohammed, Nabil,
Wassim, X, Hamza, Oussama, Ahmed et Rida**.
✅ **Les doublons ont été SUPPRIMÉS le 11/12/2026** (migration
`suppression_doublons_users_ali_26_soufiane_25`), à la demande du gérant : **id 26 (Ali)
et id 25 (Soufiane)**. On garde **6 — Ali Al-Omari** et **10 — Soufiane Azahaf**.
Doublons confirmés avant suppression : même IBAN, même date de naissance, même nom.
Le `restaurant_id` `rue-neuve`, présent seulement sur le 26, a été reporté sur le 6.

🔴 **Méthode à réutiliser avant toute suppression dans `users` — il n'y a AUCUNE clé
étrangère vers cette table.** Les liens se font **par le PRÉNOM** (`heures_jours.employe_nom`,
`horaires.employe_nom`, `documents.employe_nom`, `shifts.employe_nom`, `fiches_paie.employe_nom`)
et accessoirement par `employe_id` dans `fiches_paie`, `horaires` et `shifts`. Donc :
supprimer un compte **ne supprime pas ses heures**, mais **deux comptes au même prénom
partagent les mêmes heures** — c'est ce qui rend un doublon invisible dans les totaux.
⚠️ **Les mots de passe des deux doublons DIFFÉRAIENT de ceux des comptes conservés.**
Si Ali ou Soufiane se connectait avec le compte supprimé, son mot de passe ne marche plus :
à redonner depuis l'écran Comptes. **Signalé au gérant.**

### 🟢 « Documents équipe » — un seul contrat par personne (11/12/2026)

**Demande du gérant** : *« ne laisse que les contrats de 1 an »*, la liste étant devenue
illisible. Elle portait **22 documents pour 14 personnes**, soit jusqu'à **trois contrats
pour la même** (Ali en avait 3, Ayoub, Mehdi, Momo, Nadir, Naoufal et Zakaria 2 chacun),
tous intitulés « Contrat (version numérisée) » sans date.

🔴 **Pris au pied de la lettre, le filtre aurait VIDÉ la liste** : les 22 documents datent
de **juillet, août et septembre 2026**, donc **tous d'AVANT la règle de l'an glissant**
(10/12/2026). Aucun n'est un contrat d'un an. Le critère retenu est donc **le plus récent
par personne**, qui est bien le contrat en cours.

- Un seul contrat visible par personne, intitulé **« Contrat — Prénom »** avec **sa date**.
- Les autres passent derrière **« Afficher les anciens contrats (n) »**, grisés.
- Les documents qui ne sont pas des contrats restent listés normalement.

🔴 **RIEN N'EST SUPPRIMÉ, et c'est volontaire** : un contrat de travail se conserve
**5 ans après la fin de la relation** (prescription sociale belge), et la base n'a
**aucune sauvegarde** (plan Supabase free). Un filtre d'affichage se défait, une
suppression non. Ne pas « nettoyer » la table `documents` sans demande explicite.

### 🔴 LA SIGNATURE DANS L'APP N'A PAS DE VALEUR LÉGALE — tranché le 11/12/2026

Vérification de droit belge : l'**art. 3bis de la loi du 3 juillet 1978** exige, pour un
contrat de travail signé électroniquement, l'**eID** ou une **signature électronique
qualifiée**, **archivée chez un prestataire certifié** nommé dans le règlement de travail ;
et le travailleur **ne peut pas être contraint** de signer électroniquement. La réforme de
2018 qui assouplissait ce régime **n'est jamais entrée en vigueur**. Un trait au doigt dans
une app ne remplit aucune de ces conditions.

✅ **Décision du gérant : la trace de l'app devient un ACCUSÉ DE LECTURE interne.**
- La **mention eIDAS a été RETIRÉE** du contrat — elle laissait croire à une signature
  valable. **Ne pas la remettre.**
- La case **« signature manuscrite » est TOUJOURS imprimée vide**, même quand l'accusé
  existe, avec « à remettre signé au plus tard le premier jour de travail ».
- L'accusé s'imprime en pied de page, avec l'image et la date, et dit explicitement qu'il
  **ne remplace pas** la signature manuscrite.
- Libellés de l'app alignés : « J'ai lu — je confirme », « Lu et accepté le … »,
  « en attente de son accusé de lecture », « signature papier à récupérer ».

🔴 **Donc le papier signé reste obligatoire.** L'app sert à ce que l'étudiant ait lu le
contrat avant son premier jour et à savoir qui ne l'a pas fait — pas à se passer de la
signature. Ne jamais présenter l'accusé comme un contrat signé.

🔴 **RÉSERVE DE SÉCURITÉ, à traiter AVANT le hachage des mots de passe.** `signature_png`
vit dans `users`, une des 48 tables sans RLS. **Une signature scannée lisible par la clé
anon est plus grave qu'un mot de passe** : elle permet de signer des documents à la place
de quelqu'un. C'est désormais le point le plus sensible de l'installation.

⚠️ **Rien n'a pu être vérifié visuellement** : le proxy Claude bloque Supabase, l'app
s'arrête sur « Impossible de se connecter » dans le navigateur de test. Seuls le build et
le calcul des dates ont été contrôlés. **Faire confirmer l'écran par le gérant.**

## ⚠️ Décisions déjà prises — À LIRE AVANT TOUTE ANALYSE

Le travail des sessions précédentes est stocké en base, **pas dans la conversation**.
Toujours consulter ces deux tables avant de proposer quoi que ce soit, sous peine de
refaire du travail déjà fait :

- **`actions_conversion`** : 5 actions pour augmenter le taux de prise de menu, avec
  impact chiffré, effort et priorité. Colonne `fait` pour le suivi.
- **`propositions_menu`** : 5 menus étudiés, avec verdict, hypothèses de conversion,
  cannibalisation et impact/mois. Colonnes `recommande` et `verdict`.

**Décision du gérant (11/08/2026) : la carte reste sur les deux gammes existantes**,
Good Deal et Bubble Dogs, avec leurs versions XL. Le **Duo Menu** et le **Menu Famille**
sont **écartés** — ils se vendent bien, ils sont rentables, et allonger la carte ferait
courir un risque de lenteur au comptoir pour un gain marginal. **Ne pas les reproposer.**

Seule réserve à garder en tête si le sujet revient un jour : le segment groupe et
famille reste non couvert.

Note : les libellés de ces tables parlent encore du « Menu Étudiant », renommé depuis
en Menu Good Deal.

## 🗂️ Le travail est réparti en sessions dédiées (21/10/2026)

La session principale garde **le relevé quotidien du CA, les analyses de ventes et
ce fichier**. Le reste vit dans des sessions séparées, chacune avec son contexte
complet au démarrage :

🔴 **Chaque session a SA branche** (22/10/2026). Elles partageaient d'abord
`claude/project-status-5xiop2` ; dès que deux sessions ont touché le dépôt le
même jour, chacune a reçu la sienne. **Ne jamais pousser sur la branche d'une
autre session.**

| Session | Branche | Ce qu'elle porte |
|---|---|---|
| **Session principale** | `claude/project-status-5xiop2` | Le relevé quotidien du CA, les analyses, ce fichier |
| **Borne de commande Sekaï** | `claude/borne-5xiop2` | L'app borne + l'écran cuisine. Contexte dans **`borne/CLAUDE.md`** |
| **Comptabilité, justificatifs, bail et voiture** | `claude/compta-5xiop2` | Les deux Excel de justificatifs, Skytax, le compte courant Monab, le bail, la Xpeng chez Axus |
| **Congélation et nouveau local** | `claude/congelation-5xiop2` | Projet **personnel**, financé hors exploitation — ne pas le documenter ici ni dans `journal` |
| **Étiquettes DLC et app Android** | `claude/etiquettes-5xiop2` | L'imprimante d'étiquettes et l'app native |
| **Horaires et masse salariale** | `claude/horaires-5xiop2` | Le planning à 4 jours/semaine, le scénario à 2 gérants + étudiants |

⚠️ **Ce fichier appartient à la session principale.** Une session dédiée qui a
besoin d'y inscrire quelque chose de durable le signale au gérant plutôt que de
l'écrire depuis sa branche — sinon deux versions de `CLAUDE.md` divergent et la
mémoire du projet se coupe en deux.

⚠️ **Les fichiers produits restent dans la session qui les a créés** (Excel,
PDF de factures, dossiers). Ils ne se transfèrent pas : s'il faut les
retravailler, le gérant doit les redéposer.

Veilles automatiques en cours, qui n'écrivent que quand elles trouvent quelque
chose : **locaux à Tanger** (lundis et jeudis) et **Chaussée d'Ixelles**
(quotidienne).

### 🟢 Contrôle d'ouverture — en service depuis le 30/11/2026

**Demandé par le gérant le 29/11.** Trois tâches programmées dans la session principale,
une par type de journée, parce que les horaires diffèrent :

| Tâche | Heure | Ouverture attendue |
|---|---|---|
| Semaine | **12h20** (lun-ven) | 12h |
| Samedi | **13h20** | 13h |
| Dimanche | **14h20** | 14h |

Chacune lit la première commande du jour dans `ventes` (lignes webhook, converties en
heure de Bruxelles). **Si le magasin a vendu : une seule ligne, « ✅ Ouvert à 12h07, RAS ».
Sinon : une alerte de deux ou trois lignes.**

**Pourquoi c'est le point le plus rentable du dossier** — quatre ouvertures tardives
trouvées en fouillant, sans les chercher :

| Jour | Ouverture | Perte estimée |
|---|---|---|
| jeu 26/11/2026 | 13h02 | **−130 €** |
| mer 07/01/2026 | 16h11 | **−628 €** |
| ven 09/01/2026 | 14h27 | **−802 €** |
| dim 21/06/2026 | 16h13 | **−384 €** |

**Plus de 1 900 € sur les seuls jours regardés.** À comparer aux ~110 € que rapporte
l'ouverture avancée du week-end : **une ouverture ratée coûte plusieurs fois ce qu'une
ouverture avancée rapporte.**

🔴 **Le seuil d'alerte reste l'horaire OFFICIEL**, pas l'ouverture avancée du week-end :
celle-ci est un bonus, pas une obligation, et alerter dessus ne produirait que du bruit.

⚠️ **Une absence de vente ne prouve pas que le magasin est fermé** — le webhook peut être
en panne. Les alertes posent la question, elles ne concluent pas.

### 🟢 Veille manifs et grèves — en service depuis le 30/11/2026

Chaque **lundi 7h41**, dans la session principale : recherche de ce qui est annoncé
à Bruxelles pour les 7 jours qui viennent et qui peut couper le flux piéton de la
Rue Neuve — manif (surtout Nord→Midi par la Petite Ceinture), grève STIB/SNCB,
férié, gros événement au centre, alerte IRM. Chaque journée concernée reçoit une
ligne dans `jours_speciaux`.

🔴 **Deux types, à ne pas confondre** : `type = 'prevision'` pour l'annoncé à
l'avance, `type = 'incident'` pour le constaté après coup (fuite d'eau du 26/08,
manif du 23/11). Une `prevision` qui ne s'est pas réalisée reste en base — c'est
elle qui permettra de savoir si la veille sert à quelque chose.

**Pourquoi cette veille et pas un calendrier prédictif** (demande du gérant du
29/11, étudiée et réorientée) : le témoin de l'année passée **prédit mal**. Mesuré
sur 122 jours, témoin = date − 364 (même jour de semaine) :

| | |
|---|---|
| Corrélation 2026 / 2025 | **0,67** — portée surtout par le jour de semaine |
| Quand 2025 était < 700 €, 2026 l'est aussi | **43 %** |
| Taux de base d'un jour < 700 € | 23 % |

Le témoin double les chances d'avoir raison et **se trompe encore 57 % du temps**.
Afficher « l'année dernière à cette date » comme une prévision ferait retirer
quelqu'un un jour à 1 100 €. **Ne pas construire d'écran qui annonce un CA prédit :
avec ~300 € d'écart-type par jour, c'est faux par construction.** Un niveau de
risque, oui ; un chiffre, non.

### Les jours < 700 € — mesuré sur les 12 derniers mois, aux bornes

| Jour | Jours < 700 € | Moyenne | Écart-type |
|---|---|---|---|
| **Dimanche** | **80 %** (41/51) | 526 € | 188 € |
| Mardi | 37 % | 823 € | 302 € |
| Jeudi | 35 % | 790 € | 281 € |
| Lundi | 27 % | 885 € | 312 € |
| Mercredi | 19 % | 929 € | 271 € |
| Vendredi | 19 % | 907 € | 310 € |
| **Samedi** | **4 %** (2/52) | 1 447 € | 347 € |

🔴 **Le dimanche est le SEUL jour où un effectif réduit se discute sur données** —
4 dimanches sur 5 sont sous 700 €, et c'est structurel, sans besoin de météo ni de
témoin. Le samedi quasi jamais (2 fois sur 52).

### 🔴 À COMBIEN D'EUROS PRÈS PEUT-ON PRÉVOIR ? — mesuré le 29/11/2026

Question du gérant. **Test en aveugle** : chaque jour prédit uniquement avec ce qu'on
savait **avant** lui (moyennes glissantes sur les 364 jours précédents, jamais le futur).
**122 jours testés** — la fenêtre où un témoin à −364 jours existe.

| Modèle | Erreur moyenne/jour |
|---|---|
| Moyenne générale (ne rien savoir) | ±282 € |
| **L'an passé SEUL** | **±236 €** |
| Jour de semaine seul | ±207 € |
| Jour de semaine ajusté de la tendance récente | ±189 € |
| **+ 25 % de témoin (le meilleur)** | **±178 €** |

🔴 **L'AN PASSÉ SEUL EST PIRE QUE DE SIMPLEMENT SAVOIR QUEL JOUR ON EST** (236 € contre
207 €). Il n'apporte quelque chose qu'en petite dose (25 %) ajouté au reste : 189 → 178 €,
soit **11 € sur 178**. C'est la confirmation chiffrée de la règle déjà posée : le témoin
est indicatif, il ne pilote rien.

⚠️ **Le meilleur modèle possible reste mauvais à l'échelle du jour** : seulement **30 %
des jours tombent à ±100 € près**, 63 % à ±200 €. **Ne jamais afficher un CA prédit
journalier** — cette mesure est la preuve, pas une opinion.

### 🟢 LES ÉVÉNEMENTS SONT LE SEUL VRAI GISEMENT — et ils sont tous négatifs

| | Erreur du modèle |
|---|---|
| Jours normaux | ±176 € |
| **Jours avec un événement** | **±478 €** |

Les 5 jours à événement de la fenêtre, **tous en dessous du prévu, sans exception** :

| Jour | Réel | Prévu | Écart | Cause |
|---|---|---|---|---|
| mer 26/08 | 663 € | 1 055 € | **−392 €** | fuite d'eau |
| sam 17/10 | 1 459 € | 1 787 € | **−328 €** | manif dégénérée, métros fermés |
| **ven 23/10** | 464 € | 1 068 € | **−604 €** | **tempête Austen, alerte orange vent** |
| sam 24/10 | 973 € | 1 635 € | **−662 €** | grève et manif |
| mer 11/11 | 549 € | 953 € | **−404 €** | férié (Armistice) |

**Moyenne −478 €, cinq fois sur cinq dans le même sens.** C'est le signal le plus fort
et le plus régulier de tout le dossier sur cette question.

🔴 **Et 4 des 5 étaient CONNAISSABLES À L'AVANCE** : la manif, la grève, le férié et
l'alerte tempête. Seule la fuite d'eau ne l'était pas. **C'est exactement ce que fait la
veille du lundi, et c'est là que se trouve sa valeur : ~480 € par occurrence.**
À comparer aux 11 € que rapporte le témoin de l'année passée.

💡 La tempête Austen prouve au passage que **la météo compte quand elle est extrême**
(−604 €). Ce qu'on ne sait pas, c'est si la pluie ordinaire compte — voir ci-dessous.

### La SEMAINE est prévisible, le JOUR ne l'est pas

| Maille | Erreur moyenne |
|---|---|
| Un jour | ±178 € sur ~980 €, soit **18 %** |
| **Une semaine** (17 semaines complètes) | **±624 € sur 6 869 €, soit 9,6 %** |

Ramenée au jour, l'erreur hebdomadaire vaut **±89 €, la moitié de l'erreur journalière**.
C'est la démonstration chiffrée de la règle du 22/09 : **le premier niveau où le signal
dépasse le bruit est la semaine.** Une prévision hebdomadaire à ±10 % est utilisable pour
décider d'un effectif ; une prévision journalière à ±18 % ne l'est pas.

## 🟢 LES CONGÉS SCOLAIRES — le plus gros facteur absent du modèle (29/11/2026)

Trouvé en cherchant comment améliorer les prévisions. **L'effet est plus gros que celui
de la météo**, et il n'était nulle part dans le dossier.

Dates **FWB** (écoles francophones de Bruxelles) : Toussaint 20-31/10/2025 · Noël
22/12/2025-02/01/2026 · Carnaval 16-27/02/2026 · Printemps 27/04-08/05/2026.
Méthode : CA rapporté à la moyenne glissante du même jour de semaine, puis **congé contre
jours d'école À L'INTÉRIEUR du même mois** (sinon la saison absorbe tout), ouvertures
tardives écartées.

| Mois | Jours d'école | Congé | Écart |
|---|---|---|---|
| Oct 2025 *(Toussaint)* | 102 % | **123 %** | **+21 pts** |
| Déc 2025 *(Noël)* | 105 % | **135 %** | **+30 pts** |
| **Fév 2026 *(Carnaval)*** | 104 % | **75 %** | **🔴 −29 pts** ← *en fait le RAMADAN, voir ci-dessous* |
| Avr 2026 *(Printemps)* | 117 % | 129 % | +12 pts |
| Mai 2026 *(Printemps)* | 91 % | **126 %** | **+35 pts** |

**Quatre congés sur cinq valent +12 à +35 points, soit jusqu'à +300 €/jour.**

🔴 **CORRECTION DU 29/11/2026 — le « −29 points du Carnaval » N'EST PAS le Carnaval,
c'est le RAMADAN.** Confirmé par le gérant : *« Le problème du carnaval c'était ramadan. »*
Le congé de Carnaval 2026 (16-27/02) tombe **entièrement à l'intérieur du Ramadan**
(17/02 → 19/03). L'explication écrite ici avant — « au Carnaval, Bruxelles se vide, ski
et départs » — **était fausse** : c'était un raisonnement plausible posé sur un
confondant non vu.

**Conséquence : ne pas coder de coefficient Carnaval négatif.** Les quatre autres congés
restent positifs et utilisables. Le Carnaval n'a tout simplement **jamais été observé
hors Ramadan** — ça arrivera en 2029, quand le Ramadan aura assez reculé.

🔴 **NE PAS coder un drapeau « congé scolaire » unique — le signe dépend du congé.**
C'est l'erreur évidente à éviter ici.

## 🔴 LE RAMADAN — le plus gros facteur du dossier, trouvé le 29/11/2026

Il n'était écrit **nulle part**, alors que la clientèle porte une forte communauté
maghrébine. **Ramadan 2026 : 17/02 → 19/03.**

### 🟢 CODÉ DANS L'APP LE 30/11/2026 — `coefRamadan()`, et deux corrections majeures

🔴 **CE QUI ÉTAIT FAUX — « mars est le creux de l'année (832 €/j) ». C'est un ARTEFACT
DU RAMADAN.** `saisonnalite` porte février et mars en `annee_mesure` **2026**, donc mesurés
**pendant le Ramadan**. En séparant les jours (chaque journée rapportée à la moyenne annuelle
de son jour de semaine, ouvertures tardives et `jours_speciaux` écartés) :

| Mois | Hors Ramadan | Pendant |
|---|---|---|
| Janvier | **81 %** ← *le vrai mois creux* | — |
| **Février** | **103 %** *(16 j)* | 67 % *(9 j)* |
| **Mars** | **100 %** *(11 j)* | 53 % *(15 j)* |
| Avril | 109 % | — |

**Février et mars ne sont PAS des mois creux.** Les coefficients encodés (0,896 et **0,755**)
ne mesurent que l'empreinte du Ramadan. Le vrai creux de l'année est **janvier**.

**L'effet s'AGGRAVE en avançant** — et comme les deux mois sont identiques hors Ramadan,
ce n'est pas le mois, c'est bien la progression du jeûne :

| | CA vs journée normale |
|---|---|
| Ramadan j1-10 | **69 %** *(8 j, ±13)* |
| Ramadan j11-20 | **60 %** *(8 j, ±6)* |
| **Ramadan j21-fin** | 🔴 **45 %** *(8 j, ±4)* — ~**−500 €/jour** |
| Aïd et après | **94 %** — *aucun rebond de compensation* |

**Dates codées** : 2026 `17/02→19/03` (observé) · **2027 `08/02→09/03`** · 2028 `27/01→25/02`.
⚠️ Projections astronomiques : en Belgique le **Conseil Musulman confirme après observation
du croissant**, ça peut bouger d'un jour.

🔴 **LE PIÈGE DU DOUBLE COMPTAGE, et comment il est évité.** La brique renvoie
**cible ÷ coefficient de saison encodé**, jamais un coefficient fixe. Deux conséquences,
toutes deux voulues : elle **ne peut pas** compter le Ramadan deux fois, et elle **se
neutralise toute seule** si `saisonnalite` reçoit un jour une mesure de février/mars hors
Ramadan. **Ne jamais remplacer ce rapport par une constante.**
À l'écran, le libellé de la saison se calcule depuis le **produit** saison × Ramadan — sinon
mars afficherait « mois creux » alors que mars est un mois normal.

🔴 **LES CONGÉS SCOLAIRES NE SONT PAS CODÉS — testé, et c'est un refus motivé.**
Le congé de **Toussaint 2026** (12 jours) a réalisé **99 %** de la prévision **sans aucune
brique** : il est déjà entièrement contenu dans le coefficient d'octobre. Les vacances d'été
font 104 %, les jours d'école 98 %.
**Règle générale qui en sort : on ne code que ce qui BOUGE d'une année sur l'autre.** Un congé
qui tombe toujours dans le même mois est absorbé par la saison ; le Ramadan avance de ~11 jours
par an, donc ni la saison ni le témoin à −364 jours ne peuvent le capter. **Ne pas reproposer
une brique congés scolaires**, et ne surtout pas coder de drapeau « congé » unique.

⚠️ **RÉSERVES À GARDER.** Un **seul** Ramadan observé. Le niveau « propre » de mars ne repose
que sur **11 jours** (20-31/03), juste après l'Aïd, qui peuvent porter un rebond — c'est le
chiffre le plus fragile de la brique. Et elle **n'a pas pu être backtestée** : `ventes` démarre
au 01/08/2025, donc la base glissante de 364 jours n'existe pas avant le 30/07/2026 et le
Ramadan 2026 tombe hors de toute fenêtre testable. **Le premier vrai test est février 2027.**

🟡 **Piste d'exploitation toujours ouverte** : avec −55 % sur la dernière décade, décaler les
horaires pendant le mois (la boutique ferme à 20h, le coucher du soleil est vers 18h30-19h en
mars, donc le pic post-iftar tombe en partie hors ouverture) vaut plus cher que tout le reste
du modèle. À étudier avant février 2027.

| Période 2026 | Jours | CA bornes/jour |
|---|---|---|
| Avant *(15/01 – 16/02)* | 33 | 850 € |
| **Ramadan *(17/02 – 19/03)*** | **30** | **549 €** |
| Après *(20/03 – 20/04)* | 32 | **1 006 €** |

⚠️ **Mars est aussi le creux de l'année (832 €/j)** : une part du −35 % est saisonnière,
le chiffre brut est surestimé. **La preuve que ce n'est pas que la saison, c'est la FORME
de la journée** — la saison change le niveau, pas la forme :

| Heure | 12h | 13h | 14h | 15h | 16h | 17h | **18h** | 19h |
|---|---|---|---|---|---|---|---|---|
| **Ramadan en % du normal** | **44 %** | 73 % | 67 % | 57 % | 59 % | 64 % | **80 %** | 70 % |

**Le midi s'effondre, le soir tient.** C'est la signature du jeûne.

🔴 **LE TÉMOIN DE L'AN PASSÉ SERA FAUX EN 2027.** Le Ramadan avance d'environ **11 jours
par an** : 2027 tombe vers le **07/02 → 08/03**. Comparer « la même date l'an dernier »
mettra donc en face un jour de Ramadan et un jour normal — **dans les deux sens**.
C'est le seul facteur connu des années à l'avance que le témoin à −364 jours ne peut
structurellement pas capter. **À coder par dates explicites, jamais via le témoin.**

🟡 **Piste d'exploitation, non testée :** la boutique ferme à **20h**, et le coucher du
soleil est vers 18h30-19h en mars — donc **le pic post-iftar tombe en partie hors des
heures d'ouverture**. Décaler les horaires pendant le mois plutôt que subir −35 % est à
étudier pour 2027. ⚠️ Un seul Ramadan observé.

⚠️ **Réserve : chaque congé n'est observé qu'UNE fois.** L'amplitude est grande et le
protocole est propre, mais le signe repose sur une seule occurrence par congé.
À reconfirmer sur l'année scolaire 2026-2027 — le prochain test est **Noël 2026**.

## 🟢 LA MÉTÉO EST MESURÉE — 29/11/2026, sujet tranché

**L'historique météo a enfin été obtenu**, après que le gérant a autorisé deux hôtes sur
l'environnement `Default` : `archive-api.open-meteo.com` (qui a renvoyé **429, quota
journalier épuisé** — l'IP du conteneur est partagée) puis **`bulk.meteostat.net`**, qui
a fonctionné.

**Source : station IRM d'Uccle (06447), fichier `bulk.meteostat.net/v2/daily/06447.csv.gz`**,
gratuit, sans clé, **un seul fichier** pour toute l'histoire de la station (1833 → **11/03/2026**).
⚠️ Il s'arrête au 11/03/2026 : il ne couvre donc **ni la canicule de juin ni novembre**.
223 jours exploitables (01/08/2025 → 11/03/2026), chargés dans `meteo_jour` avec
`source = 'meteostat-uccle'`.

**Méthode** : CA du jour rapporté à la moyenne du **même mois ET du même jour de semaine**
— ce qui retire d'un coup la saison et le jour de semaine, les deux confusions qui ont
piégé les tentatives précédentes — et **ouvertures tardives écartées** (plus de 1 h après
la médiane de ce jour de semaine).

| tmax Uccle | Jours | CA vs normal |
|---|---|---|
| **≤ 0 °C** | 3 | **102 %** ±15 |
| **0 à 5 °C** | 19 | **104 %** ±6 |
| 5 à 10 °C | 44 | 102 % ±4 |
| 10 à 15 °C | 63 | 97 % ±4 |
| 15 à 20 °C | 47 | 93 % ±4 |
| 20 à 25 °C | 27 | 108 % ±5 |
| 25 à 30 °C | 7 | 99 % ±10 |
| **30 °C et +** | 4 | **86 %** ±20 |

| Pluie | Jours | CA vs normal |
|---|---|---|
| Sec | 103 | 102 % ±2 |
| 0 à 2 mm | 45 | 97 % ±4 |
| 2 à 5 mm | 31 | 106 % ±6 |
| **5 à 10 mm** | **20** | **85 %** ±5 |
| 10 mm et + | 7 | 86 % ±14 |

### 🔴 CORRECTION DU 30/11/2026 — la série complète est arrivée, deux verdicts changent

`archive-api.open-meteo.com` **répond maintenant** (le 429 du 29/11 était un quota journalier, il
se réinitialise). **486 jours du 01/08/2025 au 29/11/2026, zéro trou, sur les coordonnées de la
RUE NEUVE** — plus Uccle — avec en plus le **vent** et les **heures d'ensoleillement** que
Meteostat ne donnait pas. Chargé dans une table **séparée `meteo_histo`**, pour ne pas écrire dans
`meteo_jour` que l'app alimente elle-même.

🔴 **CE QUI ÉTAIT FAUX — « la pluie dès 5 mm vaut −15 % ».** La pluie seule ne fait presque rien :
c'est **pluie ET ciel gris** qui écrase le CA. Sur 431 jours exploitables (mois et jour de semaine
neutralisés, ouvertures tardives et `jours_speciaux` écartés) :

| | **soleil < 2h** | 2-5h | 5h+ |
|---|---|---|---|
| pluie < 5 mm | 95 % *(41 j)* | 98 % *(53 j)* | 103 % *(285 j)* |
| **pluie ≥ 5 mm** | 🔴 **72 %** *(20 j)* | 90 % *(7 j)* | **98 %** *(25 j)* |

**Une journée à 5 mm de pluie mais avec du soleil fait 98 % — rien du tout.** Le cas qui coûte est
la journée **grise de bout en bout sous la pluie** : **72 %, ~−270 €**, erreur type 5 points, soit
**5,6 σ**. Le coefficient est **identique (72 %)** calculé sur tout l'échantillon ou sur les seules
données d'**avant juillet 2026** : il est stable, ce n'est pas du bruit ajusté.
💡 C'est ce qui explique le ratage du 29/11 (5,4 mm, **0,0 h de soleil** — pile cette case).

🔴 **CE QUI ÉTAIT FAUX AUSSI — « LA CHALEUR tient ». Elle est RÉFUTÉE hors échantillon.** Les
**13 jours à 30 °C et plus de juillet-novembre 2026 ont fait 100 % du prévu.** Le −14 % mesuré
venait **entièrement de la canicule de juin 2026**, qui était dans la fenêtre d'ajustement.
Appliquée en aveugle, la brique chaleur **dégrade** la prévision de 27 €/jour. **Ne pas la coder.**

✅ **Le froid est re-réfuté une troisième fois**, maintenant sur 486 jours : tmax 0-5 °C → **101 %**,
5-10 °C → **104 %**. Sujet définitivement clos.
❌ **Le vent ne survit pas** : 98 % une fois la pluie et le gris retirés. À jeter.

**Backtest en aveugle, 152 jours du 01/07 au 29/11/2026** (chaque jour prédit avec le seul passé) :

| | Erreur/jour | En % | Biais total |
|---|---|---|---|
| Modèle actuel, sans météo | ±168 € | 19,3 % | +0,5 % |
| **+ la seule brique pluie+gris** | **±165 €** | **18,7 %** | **0,0 %** |

Le gain moyen est **faible (−3 €/jour)** parce qu'il ne porte que sur **6 jours sur 152** — mais sur
ces 6 jours il vaut **−81 € d'erreur chacun** (210 → 129 €). Même profil que la veille manifs :
rare, gros par occurrence.

🔴 **PIÈGE À NE PAS REFAIRE : ne jamais renormaliser le coefficient météo** (le diviser par le
coefficient moyen, ici 0,968). Les 127 jours normaux tombaient déjà **pile à 100 %** du prévu ; la
renormalisation les remonte de 3,3 % à tort et **mange tout le gain** — c'est ce qui faisait sortir
le test à 172 € au lieu de 165 €. La base glissante, la médiane et la traîne absorbent déjà la
météo moyenne.

⚠️ **Rien n'a été changé dans l'app** : le gérant a demandé une phase de tests seulement
(30/11/2026). Les seuils en service restent pluie ≥ 5 mm et ≥ 30 °C.

### Les trois verdicts *(mesurés le 29/11 sur 223 jours — voir la correction ci-dessus)*

🔴 **1. LE FROID EST RÉFUTÉ, pas seulement « non démontré ».** 22 journées sous 5 °C font
**102 à 104 %** d'une journée normale. Même les 3 jours à gel permanent font 102 %.
**Le drapeau froid a été SUPPRIMÉ de l'app.** Ne pas le réintroduire sans une mesure.
C'est la moitié de l'hypothèse du gérant qui tombe — l'autre tient.

✅ **2. LA PLUIE est le facteur le mieux établi, et le seuil était trop haut.**
Dès **5 mm**, −15 %, soit ~145 € sur une journée moyenne. 20 observations, erreur type de
5 points : **3 σ**. En dessous de 5 mm, rien du tout. **Seuil de l'app abaissé de 8 à 5 mm.**

✅ **3. LA CHALEUR tient**, et recoupe la canicule de juin (−500 €/jour au pic du 26/06) :
30 °C et plus à Uccle → 86 %. ⚠️ Mais **la tranche 25-30 d'Uccle ne montre rien (99 %)**,
et Uccle est 1 à 2 °C plus froid que la Rue Neuve. **Seuil de l'app porté de 28 à 30 °C**
côté Rue Neuve, pour ne pas alerter sur des journées qui ne baissent pas.

⚠️ **Réserves :** 223 jours seulement, et les tranches extrêmes sont minces (3, 4 et 7
jours). La pluie est solide, la chaleur recoupée par un second test, le froid est le plus
sûr des trois (22 jours). ⚠️ Les températures sont celles d'**Uccle**, pas de la Rue Neuve.

🔴 **Pour compléter : le fichier Meteostat s'arrête au 11/03/2026.** Pour mars→novembre 2026,
réessayer **`archive-api.open-meteo.com`** un autre jour (le quota se réinitialise), les
deux hôtes étant désormais autorisés sur `Default`. Ça ajouterait la canicule de juin et
le froid de novembre aux tranches extrêmes, qui sont les plus fragiles.

### 🟡 L'hypothèse de départ du gérant, pour mémoire

Le gérant, le 29/11/2026 : *« si froid moins de client et si trop chaud moins de client
aussi »* — un flux piéton qui tombe aux **deux** extrêmes.

**Ajouté à l'onglet « La semaine »**, en orange seulement (jamais rouge) :

| Seuil | Message |
|---|---|
| tmax ≤ **4 °C** | « Froid annoncé (n°) — moins de passage » |
| tmax ≥ **28 °C** | « Forte chaleur annoncée (n°) — moins de passage » |
| pluie ≥ **8 mm** | « Forte pluie annoncée » |

### 🟢 « TROP CHAUD = MOINS DE CLIENTS » EST CONFIRMÉ — mesuré le 29/11/2026

**J'avais d'abord écrit que les données allaient plutôt CONTRE cette moitié de
l'hypothèse, au motif que juillet et août sont les meilleurs mois. C'était faux, et
c'est une erreur de maille** : le mois moyen cache les quelques jours de canicule.

Méthode : les dates de la canicule viennent de la presse (IRM via RTBF / Notre Belgique) —
**vague de chaleur à partir du 17/06/2026, semaine du 21 au 27/06 la plus chaude jamais
enregistrée en Belgique** (moyenne 27,4 °C), **pic à 33,7 °C le vendredi 26/06**. Chaque
journée est ensuite comparée à la moyenne glissante de SON jour de semaine.

| Jour | Réel | Attendu | Écart | Cmd | Ouverture |
|---|---|---|---|---|---|
| jeu 25/06 | 410 € | 707 € | **−297 €** | 38 | 12h30 → 19h43 |
| **ven 26/06** *(33,7 °C)* | **387 €** | 898 € | **−511 €** | **32** | 12h29 → 19h50 |
| **sam 27/06** | **697 €** | 1 435 € | **−739 €** | **51** | 13h21 → 20h55 |
| dim 28/06 | 684 € | 534 € | +149 € | 42 | |
| lun 29/06 | 1 364 € | 847 € | **+517 €** | 106 | |
| mar 30/06 | 1 453 € | 759 € | **+694 €** | 111 | |

✅ **Les horaires des trois jours du pic sont NORMAUX** (ouverture 12h29-13h21, fermeture
19h43-20h55) : ce n'est donc pas un problème d'exploitation, c'est bien la clientèle qui
n'est pas venue. Un samedi à 51 commandes contre 107 de moyenne, c'est la moitié du flux.

🔴 **MAIS L'ESSENTIEL EST AILLEURS : la demande est REPORTÉE, pas perdue.**

| | |
|---|---|
| Perdu sur les 3 jours de pic (25-27/06) | **−1 547 €** |
| Récupéré les 3 jours suivants (28-30/06) | **+1 360 €** |
| **Perte nette sur les 6 jours** | **−187 €** |

**88 % de ce qui est perdu pendant la canicule revient dans les trois jours.** Les 29 et
30/06 sont deux des plus fortes journées de l'été (106 et 111 commandes).

**Conséquence pour l'action, et c'est tout l'intérêt du feu orange :** une canicule
annoncée n'est pas une perte de CA à subir, c'est un **déplacement de charge**. Il faut
alléger le jour de pic et **renforcer les deux jours suivants** — sinon on rate le rebond,
qui est le vrai enjeu (111 commandes un mardi).

⚠️ **Réserves à garder :**
- Le dimanche 21/06 (159 €, 12 commandes) est **ÉCARTÉ de cette démonstration** : il a
  ouvert à **16h13** au lieu de ~14h. C'est une ouverture tardive, pas la chaleur.
  Il traîne dans ce fichier comme « 2e dimanche le plus bas de l'historique » — ce classement
  est exact mais **la cause n'est pas météo**.
- **Une seule canicule observée.** Le résultat est net mais il repose sur un épisode.
- La presse donne les températures d'**Uccle**, pas de la Rue Neuve (voir l'îlot de
  chaleur ci-dessous) : les seuils de l'app ne se comparent pas directement à ces chiffres.

### 🔴 LE FROID, LUI, N'EST PAS DÉMONTRÉ — mesuré le 29/11/2026

Même méthode que pour la canicule. Épisode daté par la presse et l'IRM :
**première décade de janvier 2026, froide et neigeuse**, 7 cm de neige à Uccle le 08/01,
minimum national −12,2 °C à Elsenborn le 05, **redoux après le 12**.

⚠️ **Piège de maille, à ne pas refaire :** pris brut, le 01-12/01 sort à −204 €/jour
sous le modèle… **mais tout janvier est sous le modèle**, parce que le modèle est bâti
sur une fenêtre glissante dominée par l'automne et que **janvier est le creux de
l'année**. Il faut donc comparer **À L'INTÉRIEUR du mois**, pas au modèle.

🔴 **Et deux journées « catastrophiques » étaient en fait des OUVERTURES TARDIVES** —
exactement le même piège que le dimanche 21/06 :

| Jour | Ouverture | Normale | CA |
|---|---|---|---|
| jeu 01/01 | 15h09 | *jour de l'An* | 175 € |
| **mer 07/01** | **16h11** | 12h | 267 € |
| **ven 09/01** | **14h27** | 12h | 206 € |

Après nettoyage (ouvertures tardives écartées, et les 02-03/01 écartés aussi car
**début des soldes**, +389 €/jour) :

| Groupe de janvier 2026 | Jours | Écart au modèle |
|---|---|---|
| Ouvertures tardives *(écartées)* | 3 | −659 €/j |
| Début des soldes *(écarté)* | 2 | +389 €/j |
| **Froid et neige, horaires normaux** | **7** | **−228 €/j** |
| **Après le redoux (13-31/01)** | **19** | **−149 €/j** |

**L'effet du froid ressort donc à −79 €/jour** — et sur 7 jours, avec un écart-type
journalier de ~300 €, l'erreur type vaut **±113 €**. 🔴 **−79 ± 113 : c'est DANS le
bruit, l'effet n'est pas distinguable de zéro.**

**Comparaison des deux moitiés de l'hypothèse :**

| | Effet mesuré au pic | Verdict |
|---|---|---|
| **Trop chaud** (33,7 °C, juin) | **−500 €/jour** | ✅ **démontré** |
| **Froid modéré** (neige, janvier) | −79 €/jour ± 113 | ❌ **non démontré** |
| Froid sévère (−4,5 °C, nov.) | −31 % sur la semaine | ⚠️ mêlé à la manif du 23/11 |

✅ **Conséquence appliquée dans le code : le seuil de froid est passé de 4 °C à 0 °C.**
À 4 °C l'écran aurait mis des dizaines de journées en orange pour un effet non démontré.
À 0 °C il ne retient que le gel franc toute la journée, seul cas où un effet reste
plausible. **Ne pas remonter ce seuil sans une nouvelle mesure.**

### Les autres points d'appui sur le froid

- tempête Austen du 23/10/2026 (alerte orange vent) : **−604 €** sur la journée ;
- froid record du 22-28/11/2026 (le plus froid depuis 1998) : −31 % sur la semaine,
  **mais mêlé à la manif du 23/11** — non imputable au seul froid.

**La moitié « froid » de l'hypothèse reste donc NON démontrée**, contrairement à la
moitié « chaud ». C'est `meteo_jour` qui tranchera, cet hiver.

### 📍 Coordonnées : la RUE NEUVE, pas « Bruxelles »

L'app interroge Open-Meteo sur **50,8528 / 4,3548**, la Rue Neuve elle-même (et non le
centre géographique ni l'aéroport). ⚠️ **Ça compte pour la chaleur** : la station de
référence de l'IRM est à **Uccle**, 6 km au sud et en zone verte, alors que la Rue Neuve
est en plein **îlot de chaleur urbain** — couramment **1 à 2 °C de plus**. Quand l'IRM
annonce 33,7 °C à Uccle, il fait davantage Rue Neuve. **Ne pas comparer les seuils de
l'app aux chiffres de l'IRM sans tenir compte de cet écart.**

### 🔴 POURQUOI ON NE PEUT PAS MESURER LA MÉTÉO — et ce qui a été mis en place

`archive-api.open-meteo.com` est **injoignable depuis les sessions Claude** : échec dès la
résolution DNS (`getaddrinfo ENOTFOUND`), par appel direct **comme par WebFetch**, et
cette session ne peut pas changer d'environnement. **Il n'existe donc aucune série météo
passée à croiser avec `ventes`.** Testé le 29/11/2026, les deux voies, ne pas réessayer
tel quel.

✅ **Table `meteo_jour` créée le 29/11/2026** (`date`, `tmax`, `tmin`, `pluie_mm`,
`code_wmo`, `releve_le`). **L'app l'alimente elle-même** : à chaque ouverture de
Horaires → La semaine, la prévision Open-Meteo reçue par le NAVIGATEUR est écrite en
upsert sur la date. On se constitue ainsi la série qui manque, à partir du 29/11/2026.

**Dans ~3 mois, le test devient possible** : croiser `meteo_jour` avec le CA quotidien,
en neutralisant le jour de semaine, et regarder si la relation température/CA est bien en
U. ⚠️ Il faudra au moins un hiver **et** un été pour tester les deux moitiés.

⚠️ L'écriture est **silencieuse en cas d'échec** (volontaire : la météo ne doit jamais
casser l'écran). Donc **vérifier de temps en temps que `meteo_jour` se remplit** —
`select count(*), max(date) from meteo_jour;`. Si elle reste vide, personne ne le verra.
⚠️ Elle ne se remplit que **les jours où un admin ouvre l'onglet**. Les trous sont donc
normaux au début ; la prévision sur 14 jours les comble en partie d'avance.

⚠️ `meteo_jour` rejoint les tables sans RLS (anon peut lire et écrire). Sans gravité —
c'est de la donnée météo publique — mais à inclure dans le chantier RLS.

**Les deux autres voies, si on veut la réponse plus vite :** ajouter
`archive-api.open-meteo.com` à l'environnement `Sekai-app` puis démarrer une session
dessus, ce qui donnerait l'historique complet et la réponse en une fois.
Marge de progression maximale, quoi qu'il arrive : les **±176 €** d'erreur des jours
normaux, dont la météo n'expliquera qu'une part.

### 🟢 L'onglet « La semaine » — construit le 29/11/2026

**Horaires → La semaine**, réservé aux admins. Il réutilise la vue `week` de
`App.tsx`, qui existait mais n'était branchée sur aucun onglet. Pour chaque jour
de la semaine en cours : un **feu de risque**, la moyenne du jour de semaine avec
son écart-type, le CA de l'an passé, la météo, et l'effectif prévu/cible déjà
présent.

🔴 **L'écran n'affiche JAMAIS un CA prédit**, et une carte d'en-tête le dit à
l'utilisateur. Avec ±300 € d'écart par jour, un chiffre prédit serait faux par
construction. Ne pas « améliorer » l'écran en y ajoutant une prévision chiffrée.

Le feu vient de **deux sources seulement** :
- le **jour de semaine**, recalculé depuis `ventes` sur les 365 derniers jours
  (pas codé en dur, pour qu'il suive la réalité) : rouge au-delà de 60 % de jours
  sous 700 €, orange au-delà de 30 % ;
- les **événements de `jours_speciaux`**, qui passent le jour en rouge et priment
  sur la statistique — c'est la seule information réellement nouvelle de l'écran.

Le CA de l'an passé est affiché **à titre indicatif et ne pèse pas dans le feu**
(il se trompe 57 % du temps). La météo ne peut que faire passer un vert en orange,
sur forte pluie (≥ 8 mm) ou gel permanent (≤ 2 °C).

**Météo : Open-Meteo, gratuit, sans clé, appelé depuis le NAVIGATEUR** — donc
aucun secret, aucune config serveur, rien à autoriser côté Supabase.
⚠️ `timezone=Europe/Brussels` est obligatoire dans l'URL, sinon les dates
reviennent en UTC et décalent d'un jour. ⚠️ Open-Meteo ne couvre que J à J+6 :
les jours déjà passés de la semaine n'ont pas de météo, c'est normal.
⚠️ Le parseur lit **`weather_code` ET `weathercode`** : Open-Meteo a renommé le
champ et sert encore les deux. Sans ça la météo resterait vide **sans erreur**,
invisible depuis le magasin. Ne pas simplifier ce point.

✅ **Vérifié en production par le gérant le 29/11/2026** : la bonne version
s'affiche et **la météo remonte bien**. La chaîne Open-Meteo fonctionne donc
depuis le navigateur, sans clé et sans configuration — c'était le seul point
qui n'avait pas pu être testé depuis une session Claude.

⚠️ Pour mémoire, et pour la prochaine fois : le proxy sortant bloque
`api.open-meteo.com`, et **une session en cours ne peut pas basculer sur
l'environnement `Sekai-app`** (`switchable_by_you: false`) — il faut démarrer une
session dessus. Un appel réseau du navigateur n'est donc testable que par le
gérant ; le contourner en rendant le code tolérant (ici lire `weather_code` ET
`weathercode`) est ce qui a évité un aller-retour.

### 🟢 Les journées sous 750 € sont signalées — ajouté le 29/11/2026

**Demande du gérant**, après qu'il a objecté que mon estimation du dimanche 29/11 semblait
trop optimiste malgré la pluie. En reconstruisant l'estimation j'avais **oublié deux
facteurs sur dix** (le cycle de paie et l'absence d'ouverture avancée) — c'est cet oubli
qui a motivé la fonctionnalité : **une liste de facteurs pour qu'aucun ne passe à la
trappe**, pas un CA annoncé.

`previsionJour()` combine désormais, dans cet ordre :

| # | Facteur | Effet | Solidité |
|---|---|---|---|
| 1 | Jour de semaine (365 j) | base | ✅ ~51 obs./jour |
| 2 | **MÉDIANE** des **4 derniers** mêmes jours | ratio **borné à ±30 %** | ⚠️ 4 obs. |
| 3 | **Saison du mois** (`saisonnalite` / moyenne annuelle) | déc. ×1,13, janv. ×0,9 | ✅ |
| 4 | Cycle de paie | 01-05 +6,5 % · 06-10 +3,3 % · **11-15 −8,8 %** · 16-20 −2 % · **21-25 −7,2 %** · **26-fin +7,4 %** | ⚠️ 8/12 mois |
| 5 | Pluie ≥ 5 mm **ou** ≥ 30 °C | ×0,85 | ✅ 3σ |
| 6 | **Effet de traîne** *(la veille et l'avant-veille)* | ±20 % maximum | ✅ corr. 0,51 sur 420 j |
| 7 | Témoin de l'an passé | **25 % maximum** | ⚠️ faux 57 % du temps |
| 8 | Événement de `jours_speciaux` | **−478 €** | ✅ 5/5 dans le même sens |

### 🔴 LA TENDANCE RÉCENTE EST UNE MÉDIANE, PAS UNE MOYENNE — corrigé le 30/11/2026

**Trouvé par le gérant**, qui a regardé la prévision du jeudi 03/12 (805 €) et dit
simplement : *« jeudi t'as prévu pas un peu trop élevé ? »*. Il avait raison.

Les quatre derniers jeudis : **1 267 € · 662 € · 552 € · 485 €**. Le 05/11 à 1 267 €,
dans la meilleure semaine du mois, **tenait à lui seul la moyenne à 741 €** et masquait
une division par deux en trois semaines. La médiane donne **607 €**, et le jeudi 03/12
passe de **805 € à 685 €**.

**Trois sources indépendantes confirmaient le gérant** : les 3 derniers jeudis (566 €),
le témoin du jeudi 04/12/2025 (574 €), et les jeudis de décembre 2025 (574 · 806 · 884 —
le premier jeudi du mois est le plus faible).

⚠️ **Le gain global est FAIBLE** : testée en aveugle sur 182 jours, la médiane donne
**±221 €** contre **±225 €** pour la moyenne. **Ce n'est pas pour ça qu'elle est là.**
Elle est là parce qu'elle supprime le cas qui fait vraiment mal — une seule journée
exceptionnelle qui tient la tendance d'un jour de semaine pendant un mois. Et elle coupe
**dans les deux sens** : le vendredi 04/12 MONTE de 952 à 1 075 €, la médiane ignorant
le vendredi 20/11 effondré à 388 €.

**Et le seuil des libellés est passé de 0,93/1,07 à 0,95/1,05.** À 0,938, l'écran
n'affichait PAS « jeudis récents en baisse » alors que les jeudis avaient été divisés par
deux. Un facteur qui pèse 5 % mérite d'être nommé, et c'est le seuil déjà utilisé par les
briques saison et paie.

### L'EFFET DE TRAÎNE — retiré puis remis le 29/11/2026

`1 + 0,30 × écart(J−1) + 0,10 × écart(J−2)`, **borné à ±20 %**, sur une corrélation
**mesurée à 0,51 avec la veille sur 420 jours** (0,35 avec l'avant-veille).

💡 **Son intérêt n'est pas le gain brut (~−15 % d'erreur), c'est qu'il capte CE QU'ON N'A
PAS IDENTIFIÉ** : vague de froid, chantier, concurrent, Ramadan — tout ce qui dure plus
d'un jour laisse sa trace dans la veille sans qu'on ait à nommer la cause.

🔴 **Les poids sont volontairement PLUS FAIBLES que la théorie** (la régression AR(2)
donnerait 0,45 et 0,12) : la corrélation a été mesurée contre une simple moyenne
glissante, alors que la base est ici déjà corrigée de la saison et de la paie. Reprendre
l'autocorrélation en entier compterait deux fois. **Ne pas « corriger » ces poids.**
🔴 **Les jours présents dans `jours_speciaux` sont EXCLUS de l'entrée** — sans ça le lundi
23/11 (manif, 307 €) plomberait la prévision du lendemain. La traîne répéterait l'incident.
⚠️ **Elle ne s'applique qu'aux jours dont la veille est connue**, donc en pratique
aujourd'hui et demain. Absente pour un jour de la semaine prochaine, c'est normal.
⚠️ **La météo de la veille n'est pas retirée de l'écart** : si hier il a plu 7 mm, la
traîne en traîne un peu sur aujourd'hui. `meteo_jour` ne porte pas encore assez de passé.

⚠️ **ALLER-RETOUR DU 29/11, à ne pas rejouer :** le gérant l'a d'abord fait retirer
(*« j'arrive pas à trouver ça pertinent »*), **en pensant qu'elle faisait baisser les
prévisions de début décembre**. C'était en réalité la brique « approche de Noël », ajoutée
dans le même déploiement. Une fois le malentendu levé, il a demandé de la remettre
(*« retire ça et mets l'effet de traîne alors »*). **La traîne ne touche que le jour même
et le lendemain** — elle ne peut rien faire à un mercredi de la semaine suivante.

### 🔴 LA BRIQUE « APPROCHE DE NOËL » A ÉTÉ CODÉE PUIS DÉSACTIVÉE — le 29/11/2026

**APPROCHE DE NOËL** (`coefNoel`) — 🔴 **ce n'est PAS le marché de Noël.** J'avais
d'abord annoncé que Plaisirs d'Hiver valait « +16 points » à son ouverture : **c'était un
artefact de découpage**, ma période « avant » contenant la semaine effondrée du 17/11/2025
à 71 %. Le marché a ouvert le 28/11/2025 et **la première semaine pleine qui suit fait
86 %, soit moins que les semaines d'avant**. Il n'y a pas de marche d'escalier, il y a une
montée vers le 25 : **86 % → 107 % → 125 % → 132 %**.

| Tranche | Coefficient |
|---|---|
| 1-7 déc. *(J-24 à J-18)* | **0,743** |
| 8-14 déc. | 0,922 |
| 15-21 déc. | 1,079 |
| **22-25 déc.** | **1,325** |
| 26-31 déc. | 1,083 |

⚠️ **Relatifs à la moyenne de décembre**, pour se multiplier avec la brique saison
(déc. ×1,13) **sans la compter deux fois**. Contrôle : 1,13 × 0,743 = 0,84, et le réel du
01-07/12/2025 vaut 746 € contre 893 € de moyenne annuelle, soit 0,835 — ça tombe juste.
⚠️ **Un seul décembre observé, 7 journées par tranche.**

🔴 **DÉSACTIVÉE LE JOUR MÊME, À LA DEMANDE DU GÉRANT** : *« pour mercredi tes prédictions
sont trop [basses], mets comme il était juste avant »*. La brique faisait tomber le
mercredi 02/12 de **925 € à 755 €**, et toute la première semaine de décembre de 13 à
21 %. `coefNoel()` renvoyait 1 dans tous les cas.

### 🟢 RÉACTIVÉE LE 06/12/2026 — mais À MOITIÉ, et les tranches basses sont RÉFUTÉES

Le gérant : *« Réactive la brique Noël »*. **Seules les trois tranches HAUTES sont
remises** (15-21 ×1,079 · 22-25 ×1,325 · 26-31 ×1,083). Avant le 15 décembre la brique
reste **neutre**.

🔴 **Parce que les deux tranches basses sont maintenant CONTREDITES PAR LES DONNÉES, pas
seulement contestées par le gérant :**

| 1re semaine de décembre | Par jour | Rapport à la moyenne de décembre |
|---|---|---|
| 2025 | 746 € | **0,74** ← le coefficient encodé |
| **2026 *(6 jours)*** | **1 117 €** | **1,11** |

**C'est l'inverse exact.** Et ça s'est vu à l'écran avant d'être calculé : le samedi 05/12
et le dimanche 06/12 sont tous deux sortis très au-dessus du prévu — **+435 € le dimanche,
soit 2,4 fois la fourchette de ±178 €**. Appliquer 0,743 cette semaine aurait dégradé le
modèle immédiatement.

💡 **Le jugement du gérant le 29/11 était donc juste, et pour la bonne raison** : il
trouvait les prévisions de début décembre trop basses. Les données lui donnent raison
six jours plus tard.

🔴 **Conséquence pour le recalage du 2 janvier 2027 : la question « les deux décembres
concordent-ils ? » est DÉJÀ tranchée pour le début du mois, et c'est NON.** Ne pas
remettre 0,743 sans une troisième année. Les tranches hautes, elles, n'ont jamais été
contredites — mais elles ne reposent toujours que sur un seul décembre.

💡 **Et son jugement a un vrai fondement** : les coefficients ne reposent que sur UN
décembre, et celui de 2025 porte l'effondrement de novembre juste avant — le niveau de
référence du début décembre est donc peut-être anormalement bas. **C'est exactement la
question que tranchera le recalage sur deux années début janvier 2027** (voir les Points
ouverts). Les coefficients sont conservés en commentaire dans `App.tsx` pour ça.

⚠️ **Si la brique est un jour réactivée, ne pas la réactiver en bloc** : la partie basse
(0,743 début décembre) est celle que le gérant conteste ; la partie haute (1,325 avant
Noël) n'a jamais été remise en cause et c'est la plus utile pour l'effectif.


🔴 **DÉCISION RENVERSÉE LE MÊME JOUR — la prévision est affichée sur CHAQUE jour.**
Le gérant : *« dans chaque jour dans l'app précise tes prévues pour qu'on puisse encore
plus s'adapter »*. La règle « aucun CA prédit », que j'avais posée quelques heures plus
tôt, **ne s'applique plus** : c'est un choix assumé du gérant, pas un oubli.
**Ne pas remasquer le montant.**

**Ce qui la remplace, et qui est obligatoire :** le montant est toujours accompagné de
sa **fourchette ±178 €** (« ~805 € · entre 627 et 983 € ») et de la liste des facteurs.
C'est ce qui empêche de lire une estimation comme une mesure — 30 % des jours seulement
tombent à ±100 € près. **Ne jamais retirer la fourchette ni les facteurs.**
Les journées sous 750 € gardent en plus un « ⚠️ sous 750 € » en orange.

🔴 **Le bornage ±30 % de la brique n°2 n'est pas cosmétique** : sans lui, le lundi 23/11
(manif, 307 €) tirerait toutes les estimations de lundi vers le bas pendant un mois.
De même, **la brique n°3 est indispensable** : sans elle, décembre (1 009 €/j aux bornes
en 2025) serait estimé comme un mois moyen (893 €/j) et l'écran signalerait des journées
creuses qui n'en sont pas.

⚠️ **Le seuil est à 750 € et non au seuil de rentabilité** (856 €) : au-dessus de 750 €,
l'estimation n'apporte rien et le bandeau s'afficherait six jours sur sept.

**Premières sorties (30/11 → 13/12/2026)** : 4 jours signalés sur 14 — **lun 30/11
(699 €)**, **dim 06/12 (491 €)**, **mer 09/12 (748 €, pluie 6,6 mm)**, **dim 13/12
(538 €)**. Les deux samedis sortent à ~1 735 €. ⚠️ Le samedi est le chiffre le plus
fragile : tendance récente à 1 694 € contre témoin à 914 €, les deux briques se
contredisent du simple au double.

**Navigation** : flèches `‹ ›` et bouton « Auj. ». `getWeekDates(offset)` ne sert
qu'à cette vue, le Calendrier n'est pas affecté. La météo est demandée sur
**14 jours** pour couvrir la semaine prochaine en entier (avec 7, le dimanche
suivant tombait hors fenêtre). Au-delà, la colonne affiche « hors prévision ».

**Rendu** : trois colonnes de largeur fixe et identiques d'un jour à l'autre, pour
que la semaine se lise en descendant l'écran. En tête, le compte de feux et le
**total de la même semaine l'an passé** — c'est le chiffre le plus utile de
l'écran, la semaine étant le premier niveau où le signal dépasse le bruit.
Vérifié à 360 px : pas de débordement, pas de texte tronqué.

⚠️ **« Mettre juste un employé » rouvre une règle que le gérant a posée lui-même** :
*« 2 personnes tous les jours, 3 le samedi, sans exception »* (12/08, réaffirmée le
13/09), et le 25/09 a montré qu'une personne seule ne tient 1 025 € **qu'en coupant
Uber**. La décision lui appartient, mais la donnée ne la tranche que le dimanche.
**Alternative recommandée, déjà chiffrée pour le jeudi 14h-17h : couper des HEURES
sur le creux d'après-midi plutôt qu'une personne sur la journée** — on garde deux
personnes à l'ouverture et à la pointe de 17h, personne n'est jamais seul.

## 🔴 SÉCURITÉ ET SAUVEGARDES — constat du 26/11/2026, RIEN N'EST RÉGLÉ

Audit déclenché par un mail Supabase « Action required: security vulnerabilities ».
**Les deux problèmes ci-dessous se combinent et c'est leur combinaison qui est grave.**

### 1. 48 tables publiques sans RLS, en lecture ET en écriture

`get_advisors(security)` remonte **48 tables en ERREUR** : RLS non activée alors qu'elles
sont exposées via PostREST. L'app lit la base depuis le navigateur avec la **clé anon**,
qui est **dans le JavaScript du site** — donc publique par construction.

Sont exposés, modifiables et supprimables par quiconque lit cette clé : `fiches_paie`,
`users`, `finances_charges`, `finances_dettes`, `paiements`, `ventes` (28 000 commandes),
`ca_jour_declare`, `saisonnalite`, `journal`, `amendes`, `projet_maroc`, toutes les
tables `borne_*` et `commandes_live*`.

🔴 **NE JAMAIS activer la RLS sans écrire les policies d'abord.** L'app **n'utilise pas
Supabase Auth** : elle a sa propre table `users` et gère les rôles côté front. Il n'existe
donc aucun `auth.uid()`. RLS activée sans policy = accès refusé à tout = **l'app et les
bornes affichent des écrans vides dans la minute.**

✅ **Deux alertes à NE PAS « corriger »** :
- `integrations_comptes` — RLS activée, aucune policy : **c'est voulu**, ce sont les
  identifiants EasyOrder et c'est précisément pour que la clé anon ne les lise pas.
- `borne_creer_commande` appelable par `anon` — **c'est sa raison d'être**, la borne
  envoie les commandes sans compte. À surveiller seulement si de fausses commandes
  apparaissent.

### 2. 🔴 AUCUNE SAUVEGARDE — plan Supabase FREE

| | |
|---|---|
| Organisation | plan **free**, `tier_free` |
| Sauvegardes quotidiennes | **aucune** (réservées à Pro / Team / Enterprise) |
| Point-in-Time Recovery | **non disponible** en Free |

La doc Supabase recommande explicitement aux projets Free d'exporter eux-mêmes
(`supabase db dump`) et de garder une copie hors site. **Ça n'a jamais été fait.**

**Conséquence : les 28 000 commandes de `ventes`, tout le relevé quotidien et le `journal`
sont irremplaçables et sans filet.** Une fausse manœuvre dans le dashboard aurait le même
effet qu'un acte malveillant.

### Ce qui bloque, et l'environnement créé pour le débloquer

⚠️ Le proxy sortant bloque `ldpxgfgcnlzktaymtnwd.supabase.co` (**HTTP 000**), donc
**impossible d'exporter depuis une session Claude ordinaire** — seul le MCP Supabase
passe, et il ramène tout dans le contexte, ce qui ne tient pas pour 28 000 lignes.

✅ **Environnement `Sekai-app` créé le 26/11/2026** (`env_01TrjPA4jm7jWrJ2ptUbjisf`),
qui autorise `ldpxgfgcnlzktaymtnwd.supabase.co` et `project-ynxry.vercel.app`.
⚠️ **Une session en cours ne peut pas y basculer** : il faut démarrer une session dessus.
C'est aussi ce qui permettrait enfin de vérifier la version en ligne sans la demander.

### Séquence recommandée

1. **Export manuel immédiat** par le gérant : Table Editor → *Download CSV* sur `ventes`,
   `ca_jour_declare`, `saisonnalite`, `journal`. 10 minutes, gratuit, couvre l'essentiel.
2. **Export automatique versionné** depuis une session sur l'environnement `Sekai-app`.
   ⚠️ **Ne pas y inclure `fiches_paie` ni `users`** : mettre des fiches de paie dans un
   dépôt Git, même privé, déplace le problème au lieu de le régler.
3. Sécuriser pour de bon. Deux chemins, aucun gratuit : des **policies en lecture seule**
   sur les tables que le navigateur ne modifie jamais (~1 session, bloque la destruction
   sans bloquer la lecture), ou **Supabase Auth + policies par rôle** (gros chantier).
   ⚠️ Vu la trésorerie à zéro, le plan Pro à 25 $/mois n'est pas recommandé pour l'instant.

## Conventions de travail

- Répondre en français.
- Branche de développement : `claude/project-status-5xiop2`.
- Avant toute suppression en base, vérifier les dépendances (FK + références par texte
  dans `ventes_produits`, `top_produits`, `produits_marges`, qui ne sont **pas** liées par FK).
- Les modifications de données passent par `apply_migration` (idempotentes, avec `NOT EXISTS`).
- Toujours recalculer et afficher le food cost après un changement de prix ou de recette.

## Points ouverts

- 🔴 **DÈS LE 2 JANVIER 2027 : recaler les coefficients « approche de Noël »** de
  `coefNoel()` avec **DEUX décembres** (2025 et 2026) au lieu d'un seul. Demandé par le
  gérant le 29/11/2026. Méthode à reprendre telle quelle : CA/jour rapporté à la moyenne
  de son jour de semaine, **puis à la moyenne de décembre** (les coefficients doivent
  rester RELATIFS au mois, sinon ils comptent deux fois la brique saison) ; ouvertures
  tardives et `jours_speciaux` écartés.
  🔴 **La vraie question n'est pas la moyenne des deux années, c'est de savoir si elles
  CONCORDENT.** Si les deux décembres donnent des formes différentes, le dire au gérant
  au lieu de moyenner en silence.
  À faire en même temps : séparer enfin **congés scolaires de Noël** et **approche de
  Noël** (le « +30 points » de 2025 mélangeait les deux), et vérifier si **Plaisirs
  d'Hiver** est toujours sans effet à son ouverture (en 2025 : aucun).
  ⚠️ Une tâche programmée existe (`trig_01AedXQaQUS5163HRLKAYhKA`, 02/01/2027) **mais
  elle a été créée SANS connecteur Supabase** : la session qu'elle réveillera ne pourra
  pas interroger la base. **Ne pas compter dessus** — c'est cette ligne-ci qui fait foi.

- ~~Septembre 2025 absent~~ — **comblé le 11/08/2026.** L'export a été chargé : 30 jours
  pleins, 1 978 commandes, 836 €/jour (et non 714 € comme estimé). Il n'y a plus de trou.
  ⚠️ Règle à conserver : ne jamais traiter un jour sans vente comme une fermeture. Diviser
  le CA par les jours du calendrier au lieu des jours mesurés sous-estime le CA mensuel.
- Le dimanche 15/03/2026 est désormais **le seul jour sans vente de tout l'historique**.
  À confirmer : vraie fermeture exceptionnelle, ou trou de données ?
- Écart matière : ~19 % réel (ligne « Courses ») contre ~14 % théorique en recettes,
  soit ~1 500 €/mois. ⚠️ **Ce n'est PAS du gaspillage** — voir « Le vrai problème de
  stock » ci-dessous. Les causes probables sont les achats hors recettes (entretien,
  huile, emballages), les à-coups d'achat, et le sur-portionnement.
- ~~Le jeudi sans explication~~ — **élucidé le 12/08/2026, voir la section dédiée.**
  Ce n'est pas une anomalie à réparer mais un creux de flux piéton, structurel et permanent.
- **8 articles Rue Neuve** portent encore une quantité en toutes lettres et sont donc
  aveugles aux alertes : Sel, Sucre, Élastique, Essuie-tout, Gobelet bubble tea,
  Barquette frites, Oignon frit, Rouleau banque contact. **La Saucisse n'en fait plus
  partie** (chiffrée à 3 le 11/08). Aucun des huit n'est un produit critique.
- **Comptages en retard au 12/08/2026** : MATÉRIEL 48 jours, FOOD EX et MAGASIN CHINOIS
  34 jours, SAUCE MAISON 31 jours. Les quatre magasins actifs (TADAL, OZ FOOD, SILGRO,
  COLRUYT) sont à jour.
- `stock.unites_par_lot` à renseigner (voir Module Stock).
- Balance des comptes de charges Skytax à obtenir — c'est ce qui fermera le trou de
  ~3 100 €/mois.

## 🔴 CONTRAINTE PERMANENTE : trésorerie zéro

**Point de départ de toute recommandation, posé par le gérant le 11/08/2026 :
la trésorerie est à zéro.** Fonctionnement au mois le mois, **25 034 € de dettes**
(vérifié en base le 15/12/2026 — ce paragraphe portait 23 839 €, chiffre du 12/08),
aucune réserve.

Cause assumée : *« on a fait des erreurs en augmentant nos salaires »*. Trois gérants
qui se sont payés sur une seule unité, plus des events ratés, pendant trois ans.

**Ce que ça impose à toute proposition future :**

- **Aucun investissement.** Rien qui demande d'avancer de l'argent. Pas de matériel,
  pas de cuisine, pas de local, pas de recrutement.
- **Priorité au cash rapide.** Une action qui rapporte 300 € le mois prochain vaut
  mieux qu'une action qui rapporte 1 000 € dans six mois.
- **Ne jamais proposer d'augmenter la rémunération des gérants** tant qu'il n'y a pas
  trois mois de charges en réserve. C'est l'erreur qui a créé la situation.
- **Rien qui ponctionne la trésorerie de Rue Neuve** pour financer autre chose.
- Un event ne se signe qu'après passage dans le simulateur de rentabilité.

Les projets personnels des gérants, financés hors exploitation, ne relèvent pas de ce
fichier et ne doivent pas y être documentés.

## Plan d'action recommandé (audit du 11/08/2026)

Par ordre de valeur, avec les montants estimés :

| # | Action | Gain/mois | État |
|---|---|---|---|
| 1 | Inventaire matière sur 2 semaines | 1 200 € | à faire |
| 2 | Corriger cotisations + TVA avec le comptable | visibilité | TVA faite |
| 3 | Passer le corndog de 6,50 à 7,00 € **en septembre** | 1 090 € | à faire |
| 4 | Baisser le food cost event de 18 % à 13 % dans le formulaire | 500 €/event | à faire |
| 5 | Carte de fidélité | non chiffré | à faire |
| 7 | Négocier les 7 fournisseurs (jamais fait) | 180 € | à faire |
| 8 | Retirer une personne le jeudi 14h-17h (voir « Le jeudi ») | ~150 € | à faire |

⚠️ **Ne pas investir dans la cuisine** : elle tourne à 40 % de sa capacité.

Séquence recommandée pour Rue Neuve : appliquer le court terme (1 mois) → solder les
25 034 € de dettes (5-7 mois) → constituer 3 mois de charges en réserve (12-15 mois).

## Module EasyOrder (API) — en place depuis le 18/09/2026

EasyOrder POST chaque commande sur un webhook et **attend un HTTP 201** ; sans ce 201
il rejoue l'appel. Leur doc ne prévoit **ni signature ni jeton** : la seule protection
est un secret long placé en dernier segment de l'URL du webhook. Ne jamais publier
cette URL, et ne jamais écrire le secret dans le dépôt Git.

| Table | Contenu |
|---|---|
| `commandes_live` | En-tête de commande + `payload` JSON brut. `imprime` et `accuse_easyorder` pilotent l'impression et l'accusé de réception |
| `commandes_live_lignes` | Détail par produit : catégorie, quantité, prix, TVA, commentaire, ingrédients |

Edge Function **`easyorder-webhook`**. Elle est idempotente (contrainte unique
`source, source_id`, lignes réécrites à chaque rejeu) et miroite dans `ventes`
avec `canal = 'easyorder:<compte>'`.

🔴 **La `reference` EasyOrder n'est PAS unique** — les commandes arrivent numérotées
`001`, `002`… et le compteur repart. Deux contraintes d'unicité sur `ventes.reference`
ont donc été supprimées : celle posée par erreur le matin du 18/09, **et
`ventes_reference_key`, la contrainte d'ORIGINE de la table**, qui aurait fait refuser
la commande `001` de demain parce que celle d'aujourd'hui existe déjà.
**Ne jamais remettre d'unicité sur `reference`.**

L'unicité est portée par **`ventes.source_id`** (l'identifiant de commande EasyOrder,
un UUID), et c'est sur elle que le miroir dédoublonne.

🔴 **L'index de `source_id` doit être SIMPLE, pas partiel.** Il avait d'abord été créé
avec `WHERE source_id IS NOT NULL` : PostgreSQL refuse d'utiliser un index partiel pour
un `ON CONFLICT`, donc **chaque écriture dans `ventes` échouait**, silencieusement pour
l'utilisateur. Un index unique simple convient — Postgres autorise plusieurs `NULL`,
ce dont a besoin l'historique importé. Symptôme vu à l'écran le 18/09 : 18 commandes
dans l'onglet Direct mais « Aujourd'hui · bornes » bloqué à 1 commande.

⚠️ **Rien n'avait été perdu** : les 19 commandes étaient intactes dans `commandes_live`
avec leur détail, seul le miroir échouait. Elles ont été réinjectées dans `ventes` par
un `insert … select … on conflict (source_id) do nothing`. **C'est la raison d'être des
deux tables** — `commandes_live` est la source brute, `ventes` la table d'analyse.

**Une URL par compte EasyOrder** : `/easyorder-webhook/<secret>/<compte>`. Le compte est
stocké dans `commandes_live.compte` et dans `ventes.canal` sous la forme
`easyorder:<compte>`. Segments en service : `rueneuve` et `enseignement`.

⚠️ Ce n'est **pas** un choix de confort. Chaque compte a ses propres identifiants donc
son propre jeton : sans savoir de quel compte vient une commande, impossible de
l'acquitter sur le bon via `/pos/orders-processed`. La décision inverse prise le matin
du 18/09 (une seule URL) a été renversée le soir même pour cette raison.

**Base URL de production : `https://api.easyorderapp.com`** (Matijs, 18/09/2026).

🔴 **Les identifiants des deux comptes sont dans la table `integrations_comptes`**, avec
RLS activée et aucune policy — la clé anon ne peut pas les lire. **Ne jamais les écrire
ici ni ailleurs dans le dépôt Git.**

**EasyOrder ne signe pas ses appels** (confirmé par Matijs). Les deux seuls garde-fous
sont le secret dans l'URL et le contrôle de forme de la requête : `data.id` chaîne d'au
moins 8 caractères, `data.reference` non vide, `data.total_price` numérique,
`data.order_details` tableau — sinon 400.

### 🔴 Aucune commande ne doit être perdue — règles de la v5 (18/09/2026)

Deux trous ont été trouvés en auditant la v4 et bouchés le jour même.

**Un 201 signifie « tout est écrit », jamais moins.** EasyOrder rejoue tant qu'il n'a pas
son 201 ; dès qu'il l'a, il ne renverra **plus jamais** cette commande. La fonction renvoie
donc **500** si les lignes produit ou le miroir `ventes` échouent, alors que la v4
renvoyait 201 et perdait le détail en silence. Le rejeu est sans risque : tout est
idempotent, l'en-tête déjà écrit est simplement mis à jour.
**Ne jamais transformer un de ces 500 en 201 « parce que l'en-tête est passé ».**

**Table `commandes_live_rejets`** : tout appel refusé y est archivé avec son motif, son
JSON et, si le corps est illisible, son texte brut. Un 400 est définitif — EasyOrder ne
rejoue pas — donc sans cette table un changement de format de leur côté nous ferait jeter
de vraies commandes sans laisser de trace. **À consulter si un jour un total ne tombe pas
juste.**

**Polling de rattrapage** : la consigne de Matijs est de marquer chaque commande comme
traitée dès réception. Un polling de fin de journée ne remonte alors que ce qui n'a
jamais été livré. Il ne fera aucun test manuel : le premier appel viendra d'une vraie
commande.

⚠️ Une Edge Function est déployée avec `verify_jwt = true` par défaut : dans cet état
**tout appel externe est rejeté en 401 avant d'atteindre le code**. La fonction est
déployée avec `verify_jwt = false` depuis la v2. Ne pas le remettre à `true`.

⚠️ Le webhook n'est **pas testable depuis l'environnement Claude** : le proxy sortant
bloque l'appel. La vérification passe par un test envoyé par EasyOrder, puis une lecture
de `commandes_live`.

### Premier appel réel — 18/09/2026, concluant

Commande `001` : à emporter, cash, non payée, 2,00 €, client « Kiosk » (donc une borne),
une ligne `COCA` / catégorie `SOFTS` / 1 × 2,00 € / unité « Pièces ». En-tête, ligne
produit et miroir dans `ventes` tous corrects au centime.

Deux constats issus de ce test :

1. La référence `001` n'est pas unique → correction ci-dessus (`source_id`).
2. ⚠️ **La ligne COCA porte une TVA de 0 %.** Le gérant a précisé que seules les
   factures partent au comptable et que la borne n'entre pas dans la comptabilité :
   **aucune conséquence comptable, sujet clos, ne pas le relancer.** La conséquence qui
   demeure est analytique — le champ `vat_percentage` d'EasyOrder n'est pas fiable et ne
   doit servir à **aucun** calcul, ni ventilation du CA par taux, ni estimation de TVA.
   La référence reste Skytax et les 900 €/mois.

### 🟢 LES OPTIONS SONT DANS LE WEBHOOK — 19/09/2026, l'angle mort est comblé

🔴 **Corrige une affirmation qui traînait partout dans ce fichier :** « les options
(sides, panures, suppléments) n'apparaissent pas dans les exports EasyOrder, il faut
demander la Liste de commande détaillée ». **C'est vrai des exports PDF, c'est FAUX du
webhook.** Chaque ligne de commande porte un tableau `product_options` avec, pour chaque
groupe, le choix retenu **et son prix**.

Table **`commandes_live_options`** (créée le 19/09) : `commande_id`, `ligne_id`, `groupe`,
`choix`, `prix`. Remplie automatiquement par la fonction v6, et **rétroactivement depuis
les `payload` déjà reçus** — rien n'avait été perdu.

🔴 **Le prix d'une option s'applique PAR UNITÉ** : il faut le multiplier par
`commandes_live_lignes.quantite`. Sans ça, 4 commandes sur 105 ne se réconciliaient pas.
Avec, **105 sur 105 tombent au centime** :
`total = Σ(lignes.prix × quantite) + Σ(options.prix × quantite de la ligne)`.

**Premier relevé (105 commandes, 18-19/09 — une journée et demie, indicatif) :**

| Option payante | Prix | Fois | CA |
|---|---|---|---|
| **Panure POTATOE** | 1,00 € | 32 | **32,00 €** |
| **Panure BLUE** | 1,00 € | 15 | 16,00 € |
| Panure SPICY (+ supplément panure) | 0,50 € | 19 | 12,00 € |
| Panure BLUE en supplément | 1,00 € | 3 | 3,00 € |
| Softs en supplément | 2,00 € | 11 | 22,00 € |
| Side Tempura crevette | 4,90 € | 2 | 14,70 € |
| Side Poulet karaage | 4,60 € | 1 | 9,20 € |
| Side Frites | 3,50 € | 2 | 7,00 € |
| **Oignons frits** | 0,50 € | 16 | 10,00 € |
| **Total** | | | **131,90 €** |

🔴 **Ce sont les PANURES qui font les suppléments, pas les sides** : 63 € sur 132, près
de la moitié. La Potatoe à 1 € est prise sur ~3 commandes sur 10.

✅ **Contrôle croisé réussi** : 131,90 € / 105 commandes = **1,26 €/commande**, contre
**1,18 €** calculé indépendamment sur septembre par soustraction (ticket − valeur
produits). Les deux méthodes concordent — la mesure des suppléments est fiable.

⚠️ Échantillon d'une journée et demie : les proportions sont indicatives, pas encore
solides. À reprendre après une semaine pleine.

### Onglet « Direct » dans l'app

🔴 **RÉSERVÉ AUX ADMINS depuis le 12/11/2026**, à la demande du gérant. Il était
volontairement ouvert à tout le monde jusque-là (« écran d'exploitation, pas de
gestion ») : **c'est une décision renversée, pas un oubli.** L'onglet est masqué de
la barre du bas (`adminOnly: true`) et la page renvoie sur le Stock si quelqu'un y
arrive sans le rôle.

Il affiche les **60 dernières commandes** de `commandes_live` avec leur détail produit.

**Affichage en temps réel** (18/09/2026). L'app ouvre un websocket avec
**`@supabase/realtime-js`** — la seule dépendance réseau du projet, `@supabase/supabase-js`
complet n'étant pas nécessaire (+17 Ko gzip au lieu de bien plus). Supabase pousse
l'insertion dès qu'elle est écrite : la commande s'affiche sans délai perceptible.

🔴 **Deux choses en base sont indispensables, sinon Realtime n'émet rien :**
`alter table commandes_live replica identity full;` et l'ajout de la table à la
publication `supabase_realtime`. Les deux sont posées. Si un jour l'écran cesse de
réagir en direct, c'est la première chose à vérifier.

**La sonde de secours est conservée**, à 25 secondes : un websocket peut tomber sans
prévenir (réseau du magasin, veille du téléphone) et l'écran ne doit jamais rester muet.
Elle ne demande que `recu_le` de la dernière ligne et ne recharge que si ça a changé.
Elle est suspendue écran éteint (`document.hidden`) et relancée au retour
(`visibilitychange`). **Ne pas la supprimer au motif que le temps réel marche.**

Un point vert « En direct » s'affiche quand le websocket est connecté, gris « Secours »
sinon. Une vibration de 120 ms signale chaque nouvelle commande.

Quatre chiffres fixés au-dessus de la barre de navigation :
- **Aujourd'hui · reçues** — la somme des commandes **de la journée en cours** parmi
  celles affichées, avec leur nombre. ⚠️ **Ne compte PAS les 60 commandes affichées** :
  la liste déborde sur la veille dès le matin, et le gérant a demandé le 19/09 que ce
  total ne porte que sur le jour en cours. Le jour d'une commande se lit **à l'heure de
  Bruxelles**, sinon une commande de 20h02 bascule sur la veille.
- **Aujourd'hui · bornes** — lu depuis **`ventes`**, la table de référence, filtré sur
  la date du jour. Pas depuis `commandes_live`, qui ne porte que ce que le webhook a reçu.

💡 Les deux premiers chiffres sont volontairement **redondants** : l'un vient du webhook,
l'autre de `ventes`. **S'ils divergent, le miroir est cassé** — c'est exactement le bug
du 18/09. C'est un contrôle gratuit, ne pas les fusionner.

Un **séparateur de date** s'affiche dans la liste au changement de jour, pour qu'on voie
où s'arrête la journée en cours.
- **Ticket moyen** du jour, **hors passages rapides** (19/09/2026). Une commande qui ne
  contient ni corndog, ni menu, ni signature — une canette, des frites — est un passage
  rapide, pas un client représentatif. Le gérant a demandé de les exclure du ticket.
  Elles **restent comptées** dans le CA et dans le nombre de commandes.
  Effet mesuré sur le vendredi 18/09 : 3 commandes sur 94, ticket 11,75 € → **12,05 €**.
- **Menus vendus** du jour, avec le taux **pour 100 commandes** — rapporté aux seules
  commandes **avec plat**, pour rester cohérent avec le ticket. C'est l'indicateur de
  pilotage retenu dans tout ce fichier (règle 5 de la méthode de chiffrage : jamais par
  jour, toujours par commande).

⚠️ Sur l'ensemble de septembre, ces passages rapides pèsent **2,1 % des commandes** pour
un ticket de ~5,20 €, contre 1,8 % en 2025 : **ils n'expliquent AUCUNE part de la baisse
du ticket** (−0,82 € avec ou sans eux). Le filtre est une question de justesse, pas une
explication. Ne pas refaire ce test.

### 🟢 « Fin de journée estimée » — le nowcast, ajouté le 29/11/2026

**Demandé par le gérant après l'échec de mon estimation du dimanche 29/11** (annoncée
~520 €, réelle 416 €). Une 5e ligne sous les totaux du jour :

> **Fin de journée estimée ~905 €** · entre 791 et 1 048 € · 53 % de la journée faite

**Principe :** une journée se remplit toujours dans le même ordre. CA déjà encaissé ÷
part attendue à cette heure pour ce jour de semaine = fin de journée. **Tous les facteurs
du jour — météo, manif, cycle de paie — sont déjà CONTENUS dans la caisse**, donc aucun
n'est à appliquer ici.

| Au moment de décider | Erreur moyenne |
|---|---|
| La veille *(onglet La semaine)* | ±178 € |
| **À 16h** | **±121 €** |
| **À 18h** | **±70 €** |

🔴 **C'est le SEUL niveau de précision qui permet de décider quelque chose le jour même**
(libérer quelqu'un à 17h, appeler du renfort). Mesuré sur 73 jours ; légèrement optimiste,
les ratios étant calibrés sur ces mêmes jours.

🔴 **CE N'EST PAS UNE PRÉVISION, C'EST UNE EXTRAPOLATION.** Un incident survenant APRÈS
l'heure de lecture n'est pas dedans. C'est précisément ce qui a raté le 29/11 : la journée
s'est arrêtée à **19h15** au lieu de tenir jusqu'à 20h, et le dimanche est justement le
jour le plus irrégulier (±12 points sur la part de 18h, contre **±4 points le samedi à
16h**, presque une horloge).

**Implémentation :** fonction Postgres **`courbe_journee()`**, appelée en RPC. L'agrégation
est faite **en base** et non dans le navigateur — sinon il faudrait faire descendre ~7 000
lignes de `ventes` sur le téléphone pour en tirer 80 nombres. Elle rend, par jour de
semaine et par heure, la part moyenne du CA déjà faite **et son écart-type**.

🔴 **Elle ne lit QUE les lignes du webhook (`source_id is not null`)** : l'historique
importé est en heure locale et une conversion l'y décalerait de deux heures. C'est la
règle des deux conventions d'heure, appliquée une fois de plus.

⚠️ **La fourchette vient de l'écart-type réel du jour de semaine**, pas d'un pourcentage
choisi : c'est elle qui dit tout de suite si on peut se fier au chiffre. **Ne jamais
l'enlever.**
⚠️ Le bloc **ne s'affiche qu'entre 25 % et 97 %** de la journée, et seulement si ce jour
de semaine compte au moins 5 journées mesurées. Avant 25 %, extrapoler revient à
multiplier par 4 : le résultat n'a aucun sens.
⚠️ La courbe est chargée **une seule fois par session** et son échec est silencieux —
le nowcast disparaît, l'écran reste utilisable.
⚠️ **10 à 11 journées par jour de semaine seulement** pour l'instant. Ça se consolide tout
seul avec le webhook.

⚠️ Les menus sont comptés sur **toutes** les lignes de la journée, via une jointure
`commandes_live_lignes → commandes_live` filtrée sur `recu_le`, **pas** sur les 60
commandes affichées — la liste serait trop courte dès un samedi chargé.

La reconnaissance d'un menu est volontairement large (`MENU`, `GOOD DEAL`, `GOODEAL`,
`BUBBLE DOG`, `ETUDIANT`) parce que les libellés changent : l'historique porte encore
`MENU ETUDIANT`. Vérifié le 18/09/2026 sur les vraies commandes — `MENU GOODEAL`,
`MENU GOODEAL XL` et `MENU BUBBLE DOGS` sont comptés, `CORNDOG …` et `SUISSE` non.

🔴 **CORRECTION DU 18/09/2026 — les deux sources n'ont pas la même convention d'heure.**
J'avais d'abord affiché les heures sans conversion, en appliquant au webhook la règle
valable pour `ventes`. C'était faux, et l'écran décalait de deux heures.

| Source | Convention | Affichage |
|---|---|---|
| `ventes` (historique importé) | heure **locale** stockée avec un fuseau UTC | lire l'heure telle quelle, **ne pas convertir** |
| Webhook EasyOrder (`commandes_live`) | **UTC réel** | **convertir** vers `Europe/Brussels` |

Preuve : une commande reçue à 12h08 à Bruxelles porte `cree_le` **et** `recu_le` à
10h08 UTC — les deux concordent, donc c'est bien de l'UTC réel. L'onglet Direct utilise
désormais `toLocaleTimeString` avec `timeZone: "Europe/Brussels"`.

🔴 **LE MÊME PIÈGE EN SQL — rencontré le 22/09/2026.** `ventes` contient maintenant
**les deux conventions** : les lignes importées (jusqu'au 17/09/2026 et tout 2025) et
les lignes du webhook (depuis le 18/09/2026). Appliquer
`date_commande at time zone 'Europe/Brussels'` à une ligne **importée** ajoute 2 heures
à une heure déjà locale : les fermetures sortaient à **21h51 et 22h05** au lieu de 19h51
et 20h05, ce qui a failli faire conclure à des journées anormalement longues.

**Règle : convertir uniquement les lignes du webhook (≥ 18/09/2026), lire les autres
telles quelles.** Les **totaux par jour** ne sont quasiment pas affectés (seules
2 commandes de tout l'historique dépassent 22h), donc les comparaisons de CA déjà
publiées restent valables — mais **toute lecture d'HEURE sur l'historique importé doit
se faire sans conversion**.

🔴 **ET L'APP AVAIT LE MÊME BUG — corrigé le 23/09/2026.** L'onglet Finances → Stats
construisait ses dates avec `new Date(v.date_commande)`, ce qui décale les lignes
importées de +2 h. Symptôme vu à l'écran : **« Heure de pointe 19h »**, alors que le vrai
pic est **17h** (4 386 commandes contre 4 245 à 16h, vérifié en base). Les trois analyses
horaires de l'onglet (heure de pointe, CA par heure, détail horaire du mois) lisent toutes
la même liste `V` et étaient donc fausses de deux heures.

**Le discriminateur est `ventes.source_id`** : rempli uniquement par le webhook.
`canal` ne suffit pas — les 1 414 lignes du 01-17/09 portent `easyorder:rueneuve` alors
qu'elles viennent de l'export CSV, donc en heure locale. `fetchVentes()` ramène désormais
`source_id`, et le helper **`dateVente(v)`** applique la bonne convention :
`source_id` rempli → `new Date(t)` ; sinon → `new Date(t.slice(0, 19))`, que JS lit en
heure locale. **Ne pas « simplifier » ce helper en un seul `new Date()`.**

### Comparaison sur un an dans l'onglet Stats — ajouté le 02/10/2026

Demande du gérant : comparer à l'année passée **partout où c'est possible**.
Les trois graphiques mensuels (CA/jour, panier, commandes/jour) portent une colonne
« sur un an » en bout de barre, et le thème CA ouvre sur une carte
**« Sur un an, mois contre mois »** avec la décomposition fréquentation / panier.

Trois garde-fous, chacun imposé par une erreur déjà commise dans ce dossier :

1. **Pas de témoin → « — », jamais le mois voisin.** `ventes` démarre au 01/08/2025 :
   un mois sans équivalent l'année d'avant n'est pas comparé du tout. C'est la règle 1
   de la méthode de chiffrage (le ticket va de 11,92 € à 13,57 € sans qu'aucun
   changement ait eu lieu).
2. **Contrôle de composition en jours de semaine**, affiché en infobulle et signalé par
   un ⚠ : un samedi vaut 1 414 € contre 531 € un dimanche, donc un écart annuel ne se
   lit jamais sans vérifier que les deux mois portent les mêmes jours.
3. 🔴 **Un mois EN COURS est signalé en rouge et EXCLU de la décomposition.** Seuil :
   moins de 80 % des jours du témoin. Octobre 2026 à 2 jours face aux 31 jours
   d'octobre 2025 donnerait un écart qui ne mesure que le choix des deux jours.

⚠️ **Le hors-bornes appliqué est le même des deux côtés** — `hbDuMois()` lit
`saisonnalite` **par numéro de mois, sans l'année**, donc septembre 2025 reçoit les
124 € mesurés en 2026. La réserve est écrite dans la carte : **l'écart affiché vient
des bornes.** Ne pas lire ces euros comme un écart tout compris.

⚠️ **Les thèmes « Produits » et « Finances » n'ont aucun témoin possible** :
`ventes_produits` ne porte le détail qu'à partir du 01/09/2026 et `finances_charges`
n'a pas d'historique. Ne pas chercher à y ajouter une comparaison annuelle.

### 🔴 La barre de navigation figée au milieu de l'écran — corrigé le 23/09/2026

Symptôme signalé par le gérant : la barre du bas **reste bloquée au milieu de l'écran**,
avec du contenu qui continue en dessous. Permanent, pas un artefact de capture.

**Cause : `#root` portait `overflow-x: hidden` dans `src/index.css`.** En CSS, un
`overflow-x` non-`visible` force `overflow-y` à `auto` : `#root` devenait donc un
**conteneur de défilement imbriqué**. Sur iOS, un élément `position: fixed` à l'intérieur
d'un tel conteneur reste collé à la position qu'il avait au début du défilement — d'où la
barre figée en plein écran.

**Correction : le rognage horizontal a été déplacé sur `html, body`**, c'est-à-dire sur le
défilement du document, et `#root` n'a plus aucune règle d'`overflow`.

🔴 **Ne jamais remettre `overflow-x` (ni `auto`/`scroll`) sur `#root`.** Un commentaire le
dit dans le fichier. Si un jour un débordement horizontal réapparaît, le corriger sur
l'élément fautif ou avec `overflow-x: clip` (qui ne crée pas de conteneur de défilement),
jamais en rétablissant `hidden` sur `#root`.

#### 🔴 Le bug est REVENU le 03/10/2026 — le correctif du 23/09 était incomplet

Signalé par le gérant depuis l'onglet Direct. **`#root` était resté propre : la cause
était ailleurs, deux fois.**

**1. `overflow-x: hidden` avait été posé sur `html, body` — sur les DEUX.** C'est ce qui
recrée le défaut d'un cran plus haut. Règle CSS exacte : l'`overflow` de `body` ne remonte
au viewport **que tant que `html` est `visible`**. Dès que `html` porte lui aussi un
overflow non-visible, celui de `body` cesse de remonter et **`body` devient une boîte de
défilement imbriquée** — la barre `position: fixed` se fige comme avant.

**Correction : le rognage vit sur `html` SEUL**, en `overflow-x: clip` (qui rogne sans
jamais créer de conteneur de défilement), avec `hidden` déclaré juste avant comme repli
pour iOS < 16. **`body` ne porte plus aucun `overflow`.**

**2. L'écran d'accueil portait la même faute, latente** : `height: 100svh` +
`overflowY: auto` (`App.tsx`, le `if (!restaurant)`), et il contient la barre. Passé à
`minHeight: 100svh` — le `margin: auto` de l'enfant centre toujours quand il y a la place.

🔴 **La règle générale, à appliquer partout :** un élément `position: fixed` ne doit avoir
**aucun ancêtre** qui soit une boîte de défilement (`overflow` non-visible sur un axe, ce
qui force l'autre à `auto`) **ni** un ancêtre portant `transform`, `filter`,
`backdrop-filter`, `will-change` ou `contain`. Devant ce symptôme, remonter toute la
chaîne — `html`, `body`, `#root`, puis le conteneur de la page — et pas seulement le
dernier coupable connu.

## 🏗️ PROJET EN COURS : la borne de commande maison (depuis le 03/10/2026)

**Le gérant veut remplacer EasyOrder par sa propre borne.** Décidé le 03/10/2026.

### Ce qui est établi — ne pas re-demander

| | |
|---|---|
| Où on développe | **Ce dépôt**, app séparée, projet Vercel et URL à part. Même Supabase, même CLAUDE.md |
| Matériel | **Les bornes sont à LUI**, il en a **deux en service et une de secours inutilisée** |
| Comment on teste | **Sur la borne de secours**, sans jamais toucher à la production. Risque nul, zéro investissement |
| La borne EasyOrder | une **app téléchargeable**, pas une page web — on ne peut pas la repointer, il faut installer autre chose |

🟢 **LE CONSTAT QUI REND LE PROJET FAISABLE : la borne ne prend AUCUN paiement.**
Sur les 1 208 commandes de `commandes_live`, **100 % sont en « cash / non payé »** — le
client commande à la borne puis paie au comptoir. **Bancontact, PSP et certification sont
donc HORS PÉRIMÈTRE.** Périmètre réel : catalogue → panier → options → envoi → cuisine.

✅ **Zéro référence en double par jour** sur 1 209 références : les deux bornes partagent
un seul compteur. Le contrôle de complétude quotidien reste valable et couvre les deux.

### 🔴 L'argent : le gain est INCONNU, et c'est une réserve, pas un détail

J'ai d'abord annoncé **121 €/mois** en désignant la ligne « Machine caisse » de
`finances_charges`. **C'était trop affirmatif.** En Belgique cette ligne est très
probablement la **caisse enregistreuse avec boîte noire**, obligation légale non
supprimable. `Paynovate` (45 €) est le prestataire de paiement, qui reste de toute façon.

**On ne sait donc pas ce que coûte EasyOrder** — le gérant a dit que c'est « inclus dans
autre chose ». Tant que ce chiffre n'est pas retrouvé (facture ou extrait bancaire), le
projet **n'a pas de justification financière prouvée**. Il garde sa justification de
maîtrise des données. ⚠️ À mettre en face : la hausse des menus à 10,50 € vaut
**525 €/mois pour zéro travail** et attend toujours une réponse.

### Le catalogue d'options — reconstitué depuis le terrain

Migration `borne_catalogue_options` (03/10/2026). **Rien n'est supposé** : chaque groupe,
chaque choix et chaque prix a été observé dans `commandes_live_options`.

| Table | Contenu |
|---|---|
| `borne_groupes` | 13 groupes. `portee` = `produit` (posé par article) ou `commande` (posé une fois : « sur place ou à emporter ») |
| `borne_options` | Les choix et leur prix. `ordre` = fréquence réelle, le plus pris en premier |
| `borne_produit_groupes` | Quel groupe pour quel produit, strictement tel qu'observé |

⚠️ **La clé est le NOM du produit, pas un id** : les libellés ne concordent pas tous
(`CORNDOG SAUCISSE/MOZZA` côté ligne contre `CORNDOG SAUCISSE/MOZA` côté option).
À réconcilier avec `menu_produits` avant la mise en service.

**Trois constats sur la borne ACTUELLE, issus de ce travail :**

1. 🟡 **Sauces en double** : `MAYONNAISE` (102) et `MAYO` (79) sont la même sauce ;
   `AIGRE DOUCE / SWEET CHILI` (108) et `AIGRE DOUCE` (33) aussi. Ça embrouille le client
   et coupe les statistiques en deux. **Fusionnées dans le nouveau catalogue** — le gérant
   doit confirmer.
2. 🟡 **Le Menu Goodeal XL n'a pas le groupe `SUPPLEMENTS`** alors que le Goodeal normal
   l'a : impossible d'ajouter les oignons frits à 0,50 €. Ressemble à un oubli.
3. ✅ **Le Bubble Dog XL n'a pas `OPTION FRITES`** — et c'est **volontaire**, déjà
   documenté plus haut. Les données le confirment, ne pas le « corriger ».

⚠️ **`commandes_live.compte` est NULL sur toutes les lignes**, alors que ce fichier dit
que le segment de compte y est stocké. Sans conséquence tant qu'un seul compte est actif
(Enseignement est fermé), mais à corriger.

### Question ouverte, bloquante pour la suite

🔴 **Comment la cuisine voit-elle la commande aujourd'hui ?** Ticket imprimé, écran
Direct, ou quelqu'un regarde la borne ? Posé le 03/10, **sans réponse**. Ça ne bloque pas
l'écran de commande (identique dans tous les cas) mais ça décide de ce qui vient après.

### 🔴 L'échange avec EasyOrder est TERMINÉ — 19/09/2026

Le gérant : *« pour le mail on peut plus avoir plus de données car EasyOrder est fini »*.
**Ne plus écrire à Matijs, ne plus attendre de réponse d'EasyOrder.** Ce qui restait
demandé ne viendra pas :

- **Comment échanger les identifiants contre un `access_token`** — la doc montre
  `Authorization: Bearer {{access_token}}` mais pas l'appel d'authentification.
  **Sans lui : pas d'accusé de réception `/pos/orders-processed`, pas de statuts, pas de
  polling de rattrapage.** Ne pas relancer ce sujet.
- Le passage aux deux URL par compte n'a pas été confirmé de leur côté.

**Ce qui continue de marcher sans eux, et c'est l'essentiel :** le webhook reçoit les
commandes et les écrit ; l'onglet Direct, `commandes_live`, les options et le miroir
`ventes` ne dépendent d'aucun jeton. La seule perte est l'accusé de réception, donc le
filet de rattrapage. **Le contrôle de complétude devient donc la continuité du compteur
de la borne** (références 001, 002, … sans trou) : c'est désormais le SEUL filet, à
vérifier chaque jour.

✅ **Précision du gérant, même jour : c'est l'ÉCHANGE PAR MAIL qui est fini, pas
EasyOrder.** *« On a encore leur app. »* Le restaurant reste client, les bornes
continuent de tourner et le webhook aussi. Ce module n'a **aucune** durée de vie
limitée — j'avais supposé le contraire, c'était faux. Seul le canal de questions à
Matijs est fermé.
