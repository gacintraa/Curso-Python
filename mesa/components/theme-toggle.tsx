"use client";

/**
 * Botão fixo para alternar tema claro/escuro. Sem estado React: lê e escreve o
 * atributo data-theme direto no <html> (fonte da verdade, definida pelo script
 * inline do layout) e persiste em localStorage. O ícone é escolhido por CSS.
 */
export function ThemeToggle() {
  function alternar() {
    const atual = document.documentElement.getAttribute("data-theme");
    const novo = atual === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", novo);
    try {
      localStorage.setItem("theme", novo);
    } catch {
      // sem localStorage: mantém só na sessão atual.
    }
  }

  return (
    <button
      onClick={alternar}
      aria-label="Alternar tema"
      className="fixed right-3 top-3 z-50 rounded-full border border-gray-300 bg-white/80 p-2 text-sm shadow-sm backdrop-blur hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900/80 dark:hover:bg-gray-800"
    >
      <span className="dark:hidden">🌙</span>
      <span className="hidden dark:inline">☀️</span>
    </button>
  );
}
