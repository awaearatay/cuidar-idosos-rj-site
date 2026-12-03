# Relatório de SEO — cuidaridososrj.com.br

Análise de 28/10/2026. Base: home, páginas de Botafogo, Bento Ribeiro e Brás de Pina, guia "Quanto custa", mapa do site, robots.txt e sitemap.xml.

## Resumo

A base técnica e o on-page estão bons, e o schema está presente em todas as páginas. Os problemas são de **escala**: rótulo "Méier" errado em 80 das 160 páginas de bairro e conteúdo muito repetido entre elas. **Correção da 1ª versão:** o sitemap está completo (176 URLs, com `lastmod`); minha primeira leitura pegou uma cópia antiga.

**3 prioridades:** (1) corrigir o rótulo "Méier", (2) conferir no Search Console quantas páginas de bairro estão indexadas, (3) diferenciar o conteúdo dos bairros.

## ✅ O que está certo

- **Title** com 60 caracteres e palavra-chave principal ("Cuidador de Idosos no RJ").
- **Meta description** com \~150 caracteres e chamada para ação.
- **1 H1 por página** e H2 bem organizados.
- **Canonical** correto, `robots: index, follow`, robots.txt liberado e sitemap declarado.
- **Open Graph e Twitter Card** completos, com alt na imagem.
- **Imagens** em WebP, todas com alt descritivo.
- **Mobile:** viewport configurado.
- **Confiança (tema saúde):** endereço, telefone, WhatsApp e COREN-RJ visíveis em todas as páginas.
- **Linkagem interna forte:** home → serviços, guias e bairros; bairros → serviços e bairros vizinhos; breadcrumb e mapa do site.
- **Páginas de bairro** com conteúdo local (hospitais com endereço, referências) e FAQ.
- **Guias** (custo, como escolher, cuidador × técnico, alta hospitalar) cobrem buscas informacionais.

## ❌ O que está errado

### Prioridade alta

**1. Rótulo "MÉIER" errado em 80 páginas de bairro.** O texto acima do H1 ("MÉIER · RIO DE JANEIRO") e o título da seção ("ATENDIMENTO EM MÉIER") mostram Méier em 80 das 160 páginas. Exemplos: Bangu, Campo Grande, Santa Cruz, Sepetiba, Brás de Pina. Só a página do Méier deveria ter esse rótulo. *Causa provável (hipótese):* o gerador usa "Méier" como valor padrão quando o bairro não está no mapa de regiões. *Correção:* usar o nome do próprio bairro nesses dois pontos.

**2. Conteúdo repetido nos 160 bairros.** Medi: cada página compartilha em média 56% das sequências de 5 palavras com outras, e só \~16% do texto é exclusivo (146 das 160 ficam abaixo de 20%). As 3 páginas feitas à mão têm mais texto próprio (Bento Ribeiro 52%, Vila Valqueire 36%, Madureira 26%). O risco é o Google indexar só parte, deixando muitas como *rastreada, não indexada*. *Correção:* 2–3 parágrafos únicos por bairro (acessos, perfil do bairro, hospitais realmente próximos) e FAQ variada. Comece pelos 20 bairros mais estratégicos.

**3. LCP mobile de 3,8 s na home** (ideal até 2,5 s). Desempenho 81/100. *Correção:* otimizar a imagem do topo (tamanho correto, pré-carregar), reduzir JavaScript não usado (\~75 KiB) e recursos que bloqueiam a renderização.

### Prioridade média

**4. Home — seção "Atendemos no Rio".** Os 6 botões de região levam ao WhatsApp, não a páginas. Ilha do Governador é citada sem link, embora existam páginas (Cocotá, Tauá, Cacuia, etc.). *Correção:* linkar as regiões para `bairros-atendidos.html` ou páginas de região.

**5. Canibalização entre páginas parecidas:** Freguesia × Freguesia de Jacarepaguá, Penha × Penha Circular, Sulacap × Jardim Sulacap, Anchieta × Parque Anchieta. *Correção:* diferenciar o conteúdo ou unir com redirecionamento 301.

**6. Padrão de URL misto.** Bento Ribeiro, Madureira e Vila Valqueire usam `/bairro/`; as demais usam `.html`. Funciona (o canonical bate), mas padronizar evita duplicidade. *Correção:* padronizar e garantir 301 da versão alternativa.

**7. Guia "Quanto custa" sem nenhum valor de referência.** Quem busca isso espera um número; a página só lista fatores. Também não mostra autor nem data de atualização. *Correção:* adicionar faixas de referência ("a partir de") ou tabela por tipo de plantão, mais autor e data.

### Prioridade baixa

**8. Imagens repetidas:** as mesmas 5 imagens em todo o site e `hero.webp` como og:image em todas as páginas de bairro. O arquivo `mapa-rio-exemplo.webp` tem "exemplo" no nome. *Correção:* variar a og:image e renomear o arquivo.

## Verificações e pendências

- **Dados estruturados (verificado):** presentes e com JSON válido em todas as 160 páginas de bairro (LocalBusiness, Service, FAQPage, BreadcrumbList) e na home (WebSite, LocalBusiness, FAQPage). Falta rodar o teste de resultados aprimorados. No LocalBusiness faltam `geo` e `sameAs` (Google Meu Negócio, Instagram).
- **Velocidade (PageSpeed, mobile, home):** desempenho 81, acessibilidade 96, boas práticas 100, SEO 100. LCP 3,8 s, FCP 2,7 s, TBT 60 ms, CLS 0. Também aparecem entrega de imagens (\~39 KiB) e contraste de cores.
- **Técnico (verificado):** as 160 páginas retornam 200, têm canonical igual à própria URL e `lang=pt-BR`.
- **Indexação real no Google (pendente):** o Chrome não tem permissão no Search Console. Conferir em Páginas e em Sitemaps (esperado: 176 URLs).
- **Google Meu Negócio, avaliações e backlinks:** não verificados.

## Plano de ação (ordem sugerida)

1. Corrigir o rótulo "Méier" nas 80 páginas (template do gerador).
2. Conferir no Search Console a indexação das 160 páginas e a leitura do sitemap (176 URLs).
3. Reforçar o texto exclusivo dos bairros, começando pelos 20 mais estratégicos.
4. Linkar as regiões da home.
5. Validar o schema no teste de resultados aprimorados e adicionar `geo` e `sameAs`.
6. Melhorar o LCP mobile (imagem do topo e JavaScript não usado).
