
export default function CTA() {
  return (
    <section id="cta" className="mx-auto max-w-6xl px-6 py-16">
      <div className="rounded-3xl p-8 ring-1 ring-white/10 bg-gradient-to-r from-white/10 to-transparent">
        <h3 className="text-2xl md:text-3xl font-bold">Prêt à essayer Pianova ?</h3>
        <p className="mt-2 opacity-80">Crée un compte gratuit et commence ta première leçon.</p>
        <div className="mt-6 flex gap-3">
          <a href="#" className="rounded-2xl px-6 py-3 bg-white text-black font-semibold hover:opacity-90">Créer un compte</a>
          <a href="#" className="rounded-2xl px-6 py-3 ring-1 ring-white/40 hover:bg-white/5">Se connecter</a>
        </div>
      </div>
    </section>
  );
}
