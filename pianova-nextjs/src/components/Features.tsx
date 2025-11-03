
const items = [
  { title: "Lecture de partitions PDF / MIDI", desc: "Importe un PDF ou un fichier MIDI et suis la partition."},
  { title: "Détection du jeu (micro/MIDI)", desc: "Reconnaissance audio basique via micro et prise en charge MIDI (bientôt)."},
  { title: "Feedback en temps réel", desc: "Score et conseils pour progresser plus vite."},
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold">Fonctionnalités clés</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {items.map((it) => (
          <div key={it.title} className="rounded-2xl p-6 ring-1 ring-white/10 bg-white/5">
            <div className="text-lg font-semibold">{it.title}</div>
            <p className="mt-2 text-sm opacity-80">{it.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
