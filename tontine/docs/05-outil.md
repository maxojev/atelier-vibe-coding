# 5. Le choix de l'outil

| Outil | Pour la Tontine | Verdict |
| --- | --- | --- |
| Assistant de conversation (Claude, ChatGPT) | Bon pour réfléchir à l'idée, au besoin, aux règles | Utilisé pour les étapes 1 à 4 |
| Générateur d'appli dans le navigateur (Bolt, Lovable, Google AI Studio) | Prototype très rapide, mais dépend d'Internet et d'un compte en ligne ; plus difficile de garder la main sur le code | Bien pour un premier aperçu, pas pour ce projet |
| Agent qui code dans un vrai projet (Claude Code) | Travaille sur nos fichiers, lance les tests, respecte nos consignes (`CLAUDE.md`), l'appli tourne hors ligne | **Retenu** |

**La technique retenue** : React + Vite, en JavaScript, données gardées dans le navigateur du téléphone. Aucune donnée ne part sur un serveur : c'est cohérent avec l'angle (rien ne sort du téléphone de la trésorière, sauf ce qu'elle partage elle-même sur WhatsApp).
