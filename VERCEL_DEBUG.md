# 🐛 Guide de Débogage Vercel

## ✅ Corrections apportées

1. **Initialisation SDK améliorée** : Le SDK est maintenant initialisé à la demande (lazy loading) pour mieux fonctionner en environnement serverless
2. **Logs détaillés** : Tous les endpoints ont maintenant des logs émojis pour faciliter le débogage
3. **Health check amélioré** : Le endpoint `/api/health` affiche maintenant l'état de configuration de l'API key
4. **Gestion d'erreurs** : Messages d'erreur plus détaillés avec stack traces

## 🔧 Actions à faire sur Vercel

### 1. Vérifier les variables d'environnement

Dans votre dashboard Vercel :

1. Allez dans **Settings** → **Environment Variables**
2. Vérifiez que `SAND_API_KEY` est bien configurée
3. La valeur doit commencer par `sand_` pour une clé sandbox
4. **IMPORTANT** : Après avoir modifié les variables d'environnement, vous DEVEZ re-déployer

### 2. Vérifier les logs Vercel

1. Allez dans votre projet Vercel
2. Cliquez sur l'onglet **Functions** ou **Logs**
3. Cherchez les émojis dans les logs :
   - ✅ = Succès
   - ❌ = Erreur
   - 🔍 = Recherche
   - 🏥 = Health check

### 3. Tester le health check

Ouvrez votre navigateur et allez sur :
```
https://votre-app.vercel.app/api/health
```

Vous devriez voir :
```json
{
  "status": "ok",
  "apiKeyConfigured": true,
  "apiKeyPrefix": "sand_xxxxx...",
  "environment": "production",
  "timestamp": "2024-..."
}
```

**Si `apiKeyConfigured` est `false`** → Votre clé API n'est pas configurée correctement

### 4. Causes communes d'erreur 500

#### ❌ Problème : Clé API non configurée
- **Solution** : Configurez `SAND_API_KEY` dans Settings → Environment Variables
- **Vérification** : Le health check doit montrer `"apiKeyConfigured": true`

#### ❌ Problème : Mauvais format de clé API
- **Solution** : Assurez-vous que la clé commence par `sand_` pour sandbox ou `prod_` pour production
- **Vérification** : Le health check doit afficher le préfixe correct

#### ❌ Problème : Clé API invalide
- **Solution** : Vérifiez votre clé sur https://dashboard.liteapi.travel/
- **Symptôme** : L'API répond mais renvoie une erreur d'authentification

#### ❌ Problème : Ancienne version déployée
- **Solution** : Re-déployez après avoir poussé les nouveaux changements
- **Commande** : Poussez les changements sur GitHub, Vercel va re-déployer automatiquement

### 5. Tester localement d'abord

Avant de déployer sur Vercel, testez en local :

```bash
# Créer le fichier .env
echo "SAND_API_KEY=votre_cle_ici" > .env

# Installer les dépendances
npm install

# Lancer le serveur
npm start

# Dans un autre terminal, tester le health check
curl http://localhost:3000/api/health
```

## 📊 Checklist de débogage

- [ ] Les variables d'environnement sont configurées dans Vercel
- [ ] La clé API commence par `sand_` ou `prod_`
- [ ] Le health check retourne `"apiKeyConfigured": true`
- [ ] Les logs Vercel montrent des messages avec émojis
- [ ] Re-déploiement effectué après modification des variables

## 🆘 Si ça ne fonctionne toujours pas

1. **Copiez les logs d'erreur** depuis Vercel Functions/Logs
2. **Copiez la réponse** du `/api/health` endpoint
3. **Vérifiez** que votre clé API fonctionne sur le dashboard LiteAPI
4. **Partagez** ces informations pour un diagnostic plus précis

## 📝 Format attendu de la clé API

```
SAND_API_KEY=sand_abc123def456...
```

La clé doit être une chaîne continue sans espaces ni guillemets.
