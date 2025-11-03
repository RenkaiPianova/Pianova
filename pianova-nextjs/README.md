
# Pianova (Next.js + Tailwind)

Base prête à déployer sur **Vercel** pour un site type Flowkey (MVP).

## Lancer en local

```bash
npm install
npm run dev
```
Ouvre http://localhost:3000

## Déployer sur Vercel

1. Crée un repo GitHub nommé `pianova` et pousse ce dossier.
2. Sur https://vercel.com → **Add New Project** → choisis `pianova` → **Deploy**.
3. Ajoute ton domaine depuis **Settings > Domains**.

## Idées prochaines étapes

- Analyse de hauteur (pitch) en temps réel (WebAudio + autocorrélation/YIN).
- Support MIDI (WebMIDI API).
- Lecteur de partition (PDF.js) + parsing MIDI.
- Comptes utilisateurs (NextAuth) + base de données (Postgres / Prisma).
- IA pour feedback (TensorFlow.js + modèles entraînés).
