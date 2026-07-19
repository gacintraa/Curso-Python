import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div className="card p-8">
        <h1 className="titulo-medieval text-5xl font-bold tracking-tight">
          Mesa
        </h1>
        <p className="mt-3 text-lg opacity-80">
          RPG de mesa híbrido — jogue durante a semana no fórum e ao vivo nos
          fins de semana.
        </p>

        <div className="mt-6 flex gap-3">
          <Link
            href="/login"
            className="btn-primary px-5 py-2.5 text-sm"
          >
            Entrar
          </Link>
          <Link
            href="/mesas"
            className="rounded-md border border-gray-400/40 px-5 py-2.5 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10"
          >
            Minhas mesas
          </Link>
        </div>

        <p className="mt-5 text-sm opacity-60">
          Uso privado. O acesso às mesas é por convite do mestre.
        </p>
      </div>
    </main>
  );
}
