import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    // Fixa a raiz do projeto na pasta do app (mesa/). Sem isso, o Next pode
    // inferir a pasta de cima como raiz quando há outro lockfile por perto,
    // o que causa avisos e erros estranhos de resolução de módulos.
    root: path.join(__dirname),
  },
};

export default nextConfig;
