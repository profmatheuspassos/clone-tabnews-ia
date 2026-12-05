import Link from "next/link";

export default function Header({ active }) {
  return (
    <header className="header">
      <nav className="header-nav">
        <Link href="/" className="logo">
          <span className="logo-mark" aria-hidden="true">▤</span>
          TabNews
        </Link>
        <Link href="/" className={active === "relevant" ? "tab active" : "tab"}>
          Relevantes
        </Link>
        <Link href="/recentes" className={active === "new" ? "tab active" : "tab"}>
          Recentes
        </Link>
      </nav>
      <div className="header-actions">
        <a href="#" className="tab">Login</a>
        <a href="#" className="tab">Cadastrar</a>
      </div>
    </header>
  );
}
