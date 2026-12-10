// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import tailwindcss from '@tailwindcss/vite';
import rehypeSecoes from './src/lib/rehype-secoes.mjs';

export default defineConfig({
  site: 'https://joaorighetto.github.io',
  trailingSlash: 'always',
  // Endereço antigo do projeto: página estática com meta refresh e canonical para o novo.
  redirects: {
    '/projetos/integracao-scpi-planilhas': '/projetos/central-almoxarifado/',
    // A categoria Automação ficou sem projeto quando a página acima virou Sistemas.
    '/categoria/automacao': '/',
  },
  integrations: [
    mdx(),
    // Fora do sitemap: o filtro por categoria (canonical é /), o 404 e o endereço antigo que redireciona.
    sitemap({
      filter: (page) =>
        !page.includes('/categoria/') && !page.includes('/404') && !page.includes('/projetos/integracao-scpi-planilhas'),
    }),
  ],
  // Corpo dos projetos: cada "## " vira um bloco numerado do ProjectDetail.
  markdown: { processor: unified({ rehypePlugins: [rehypeSecoes] }) },
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
