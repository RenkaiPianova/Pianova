
export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="mx-auto max-w-6xl px-6 py-10 text-xs opacity-70">
        © {new Date().getFullYear()} Pianova. Tous droits réservés.
      </div>
    </footer>
  );
}
