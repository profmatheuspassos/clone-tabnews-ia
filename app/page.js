import Confetti from "./components/Confetti";

export const dynamic = "force-dynamic";

async function getTotalContents() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      { cache: "no-store" },
    );
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotalContents();

  return (
    <main className="construction">
      <Confetti />
      <h1>Em Construção</h1>
      <p className="construction-message">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto!
      </p>
      <p className="construction-total">
        {total !== null ? (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos já
            publicados no TabNews
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos do TabNews agora."
        )}
      </p>
      <a
        className="construction-link"
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
