import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Mesa</h1>
        <p className="mt-3 text-lg text-gray-600 dark:text-gray-300">
          RPG de mesa híbrido — jogue durante a semana no fórum e ao vivo nos
          fins de semana.
        </p>
      </div>

      <div className="flex gap-3">
        <Link
          href="/login"
          className="rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
        >
          Entrar
        </Link>
        <Link
          href="/mesas"
          className="rounded-md border border-gray-300 px-5 py-2.5 text-sm font-medium hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
        >
          Minhas mesas
        </Link>
      </div>

      <p className="text-sm text-gray-500">
        Uso privado. O acesso às mesas é por convite do mestre.
      </p>
    </main>
  );
}
