# ✨ Prompt Master

Mod pour Claude Code qui **réécrit ton brouillon de prompt en une version claire et bien structurée**, en un clic, avant l'envoi.

> Tu écris vite et en vrac. Prompt Master garde ton intention et ta langue, et ajoute ce qui manque : objectif, contexte utile, contraintes, critère de fin.

## Sommaire

- [Ce que ça fait](#ce-que-ça-fait)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Exemple](#exemple)
- [Ce qui est garanti](#ce-qui-est-garanti)
- [Coût et confidentialité](#coût-et-confidentialité)
- [Personnalisation](#personnalisation)
- [Dépannage](#dépannage)
- [Structure du projet](#structure-du-projet)
- [Licence](#licence)

## Ce que ça fait

| Fonction | Détail |
|---|---|
| Bouton `✨ Prompt Master` | Affiché au-dessus de la zone de saisie |
| Commande `/pm` | Même action, au clavier |
| Réécriture | Remplace le brouillon par la version optimisée |
| Envoi | Jamais automatique : tu relis, tu modifies, tu envoies |

## Installation

Dans une session Claude Code (la commande doit contenir uniquement ces mots) :

```
/plugin install prompt-master --marketplace encresole/prompt-master
```

Depuis un terminal :

```
claude plugin install prompt-master --marketplace encresole/prompt-master
```

Réponds `y` pour ajouter le marketplace, puis choisis la portée (utilisateur, projet ou locale). Redémarre la session si le bouton n'apparaît pas.

## Utilisation

1. Écris ton brouillon dans la zone de saisie, même incomplet.
2. Clique sur `✨ Prompt Master` (ou tape `/pm`).
3. Attends quelques secondes : « Prompt Master : réécriture… » s'affiche.
4. Le brouillon est remplacé par la version optimisée.
5. Relis, corrige si besoin, puis envoie toi-même.

Si la zone est vide, rien n'est envoyé au modèle : le mod demande d'écrire d'abord un brouillon.

## Exemple

**Avant :**

```
fais moi un truc pour sauvegarder la progression des joueurs
```

**Après (exemple, le résultat varie à chaque appel) :**

```
Implémente la sauvegarde de la progression des joueurs.
Objectif : charger les données à l'arrivée du joueur et les enregistrer à son départ.
Contraintes : gérer les erreurs de lecture et d'écriture, ne jamais écraser une sauvegarde avec des données vides.
Résultat attendu : le code modifié et la façon de le vérifier.
```

## Ce qui est garanti

- Même intention que ton brouillon.
- Même langue que ton brouillon.
- Aucun fait, fichier ou exigence inventé.
- Texte concis, sans politesse inutile.
- Réponse limitée au prompt réécrit : pas d'introduction, pas de guillemets, pas de bloc de code.

## Coût et confidentialité

- Chaque réécriture = **un appel au modèle** (alias `sonnet`), compté dans le coût de ta session.
- Le texte du brouillon est envoyé au modèle, comme n'importe quel message de la session.
- Rien n'est envoyé sans ton action : le texte réécrit arrive seulement dans la zone de saisie.
- Une réécriture à la fois : un second clic pendant le traitement est ignoré.

## Personnalisation

Les consignes de réécriture sont dans la constante `SYSTEM` de `hooks/register.tsx` : modifie-les pour changer le style (plus court, plus détaillé, autre langue de sortie). Le modèle se change dans l'appel `$.model.complete({ model: 'sonnet', … })`.

## Dépannage

| Problème | Piste |
|---|---|
| Le bouton n'apparaît pas | Redémarre la session ; vérifie avec `/plugin` que le mod est activé |
| « Prompt Master déjà en cours. » | Attends la fin de la réécriture en cours |
| « écris d'abord un brouillon » | La zone de saisie est vide |
| « échec (…) » | L'appel au modèle a échoué : réessaie |
| « impossible d'écrire dans la zone » | La zone n'a pas accepté le texte : réessaie |
| Bouton absent pendant un sondage | Normal : il se masque, `/pm` marche toujours |

## Structure du projet

```
prompt-master/
├── .claude-plugin/
│   ├── plugin.json         # nom, version, description
│   └── marketplace.json    # permet l'installation depuis GitHub
├── hooks/
│   ├── hooks.json          # déclare le module
│   └── register.tsx        # bouton, commande /pm, réécriture
├── tsconfig.json
├── LICENSE
└── README.md
```

## Licence

MIT, voir [LICENSE](LICENSE).
