import { Suspense } from "react";
import ConfettiOnLoad from "./confetti-on-load";

export const dynamic = "force-dynamic";

async function getPublishedContentCount() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(5000) },
    );

    if (!response.ok) return null;

    const total = response.headers.get("X-Pagination-Total-Rows");
    if (!total) return null;

    const count = Number(total);
    return Number.isSafeInteger(count) && count >= 0 ? count : null;
  } catch {
    return null;
  }
}

async function PublishedContentCount() {
  const count = await getPublishedContentCount();

  return (
    <strong className="stat-number">
      {count === null ? "Contagem indisponível" : count.toLocaleString("pt-BR")}
    </strong>
  );
}

export default function Home() {
  return (
    <main className="page">
      <ConfettiOnLoad />
      <div className="content">
        <p className="eyebrow">CURSO.DEV / IA</p>
        <h1>
          Em construção<span className="period">.</span>
        </h1>
        <p className="description">
          Estamos neste exato momento reconstruindo o Tabnews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>

        <div className="stat">
          <Suspense
            fallback={<strong className="stat-number">Carregando…</strong>}
          >
            <PublishedContentCount />
          </Suspense>
          <span>conteúdos publicados no TabNews</span>
        </div>

        <a className="official-link" href="https://www.tabnews.com.br/">
          Visitar o TabNews oficial <span aria-hidden="true">↗</span>
        </a>
      </div>
    </main>
  );
}
