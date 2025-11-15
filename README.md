# 🏨 LiteAPI Hotel Booking - Vercel Edition

Application de réservation d'hôtels utilisant l'API [LiteAPI](https://liteapi.travel/), optimisée pour un déploiement sur Vercel.

## 🚀 Déploiement rapide sur Vercel

### Option 1 : Via l'interface Vercel (le plus simple)

1. **Connectez-vous à [Vercel](https://vercel.com)**

2. **Cliquez sur "New Project"** et importez ce repository

3. **Configurez les variables d'environnement** dans Vercel :
   - `SAND_API_KEY` : Votre clé API sandbox LiteAPI
   - `PROD_API_KEY` : Votre clé API production (optionnel)

4. **Déployez !** Vercel va automatiquement builder et déployer l'application

### Option 2 : Via Vercel CLI

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel

# Ou déployer en production directement
vercel --prod
```

## 🔑 Obtenir vos clés API

1. Créez un compte sur [dashboard.liteapi.travel](https://dashboard.liteapi.travel/register/)
2. Récupérez vos clés API :
   - **Sandbox Key** : Pour les tests (aucune transaction réelle)
   - **Production Key** : Pour les vraies réservations

## 📁 Structure du projet

```
liteapi-vercel/
├── client/              # Frontend (HTML, CSS, JS)
│   ├── index.html      # Page principale
│   ├── styles.css      # Styles
│   └── app.js          # Logique client
├── server/
│   └── server.js       # API Express (adapté pour Vercel)
├── vercel.json         # Configuration Vercel
├── package.json
└── .env.example        # Template pour vos variables d'environnement
```

## 🛠️ Développement local

Si vous voulez tester en local avant de déployer :

```bash
# Installer les dépendances
npm install

# Créer un fichier .env avec vos clés
cp .env.example .env
# Puis éditer .env avec vos vraies clés

# Lancer le serveur
npm start
```

L'application sera accessible sur `http://localhost:3000`

## 🌐 Endpoints API

- `GET /` - Page principale
- `GET /search-hotels` - Rechercher des hôtels
- `POST /prebook` - Pré-réserver une chambre
- `POST /book` - Confirmer une réservation
- `GET /api/health` - Vérifier le statut de l'API

## 📝 Variables d'environnement

Dans Vercel, configurez ces variables dans **Project Settings → Environment Variables** :

| Variable | Description | Requis |
|----------|-------------|---------|
| `SAND_API_KEY` | Clé sandbox pour les tests | ✅ Oui |
| `PROD_API_KEY` | Clé production pour vraies réservations | ⚠️ Optionnel |

## 🎯 Fonctionnalités

- ✅ Recherche d'hôtels par ville et pays
- ✅ Affichage des tarifs en temps réel
- ✅ Interface responsive et moderne
- ✅ Gestion des erreurs
- ✅ Mode sandbox pour les tests
- ⚙️ Système de pré-réservation
- ⚙️ Intégration de paiement (à compléter)

## 📚 Documentation LiteAPI

- [Documentation officielle](https://docs.liteapi.travel/)
- [Node.js Cookbook](https://docs.liteapi.travel/docs/nodejs-cookbook)
- [API Reference](https://docs.liteapi.travel/reference)

## ⚠️ Notes importantes

- Le **mode sandbox** ne facture rien et ne fait aucune vraie réservation
- Pour les vraies réservations, utilisez la clé **PROD_API_KEY**
- Carte de test pour sandbox : `4242 4242 4242 4242`

## 🤝 Support

- [Dashboard LiteAPI](https://dashboard.liteapi.travel/)
- [Documentation](https://docs.liteapi.travel/)

---

**Fait avec ❤️ et déployé sur Vercel**
