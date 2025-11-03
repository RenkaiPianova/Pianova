
export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 pb-12">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Apprends le piano<br/>comme sur Flowkey — en mieux.
          </h1>
          <p className="mt-5 text-lg opacity-80">
            Détection micro/MIDI, partitions interactives, et feedback instantané grâce à l’IA.
          </p>
          <div className="mt-8 flex gap-4">
            <a href="#cta" className="rounded-2xl px-6 py-3 bg-white text-black font-semibold hover:opacity-90">Commencer</a>
            <a href="#features" className="rounded-2xl px-6 py-3 ring-1 ring-white/40 hover:bg-white/5">Voir les fonctionnalités</a>
          </div>
        </div>
        <div className="rounded-3xl p-6 ring-1 ring-white/10 bg-white/5">
          <div className="aspect-video rounded-2xl bg-black/40 grid place-items-center text-sm opacity-80">
            Aperçu vidéo (à remplacer)
          </div>
        </div>
      </div>
    </section>
  );
}
