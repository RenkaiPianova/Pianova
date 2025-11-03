
export default function Header() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-black/20">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-bold">🎹 Pianova</div>
        <nav className="space-x-6 text-sm">
          <a href="#features" className="opacity-90 hover:opacity-100">Fonctionnalités</a>
          <a href="#cta" className="opacity-90 hover:opacity-100">Commencer</a>
          <a href="#about" className="opacity-90 hover:opacity-100">À propos</a>
        </nav>
      </div>
    </header>
  );
}
