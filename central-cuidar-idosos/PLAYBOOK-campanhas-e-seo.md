# Playbook — SEO local, campanhas e cadastros (caso Cuidar Idosos RJ)

Tudo o que foi feito para o **Cuidar Idosos RJ** (cuidaridososrj.com.br) entre outubro e dezembro de 2026, com datas e resultados medidos. No fim há um **checklist** para repetir com outro cliente.

Fontes: este repositório (site, gerador, logs), e-mails de confirmação no Gmail, Google Drive e os relatórios de SEO (pasta `relatorios-seo/`). Levantamento feito em 03/12/2026.

---

## 1. Linha do tempo

| Data | O que foi feito |
|---|---|
| 17/10 | Backup do servidor e início do novo site com SEO (gerador `ferramentas/build.js`) |
| 18/10 | Começam as postagens diárias no Perfil da Empresa no Google |
| 20/10 | Search Console verificado; Google Analytics (GA4) ligado ao Search Console |
| 21–26/10 | Anúncio na OLX (aprovado em 26/10) |
| 24/10 | Wincher começa a mandar relatório diário de posições |
| 25–29/10 | Lotes de 5 artes por tema publicados no Google (cuidado em casa, hospital, curativos) |
| 28/10 | 1º relatório de SEO |
| 29–30/10 | Texto local nos bairros; páginas de "acompanhante de idoso no hospital" (home, serviço e 117 bairros) |
| 31/10 | Relatório de SEO completo com plano de 30/90 dias; 2 avaliações novas no Google nesse dia |
| 02/11 | Apple Business: conta criada e domínio verificado; Search Console começa a validar correções de indexação |
| 04/11 | Microsoft Clarity instalado (gravações de visitas) |
| 13/11 | Pacote de 15 artes com legendas de SEO por bairro (Google, Facebook, Instagram) |
| 29/11 | Cadastros: Lista Mais, EmpresaFone, Opendi, Apple Business (localização); 50 prompts de arte |
| 30/11 | Apple Business **recusou** ("não qualificado") e apagou a localização; Search Console verificado também na versão https |
| 01/12 | Nome de usuário do Instagram alterado |
| 02/12 | Página publicada na Lista Mais |

---

## 2. Base: dados do negócio iguais em todo lugar (NAP)

Antes de qualquer cadastro, fixe **um** nome, endereço, telefone e site e use igual em tudo. Modelo pronto: [../kit-diretorios-locais.md](../kit-diretorios-locais.md) (dados, categorias, descrição curta e longa).

Lição: no Cuidar Idosos o nome ficou diferente em cada lugar (site "CUIDAR IDOSOS", Google "Cuidador de Idosos RJ Mariano", Facebook "Cuidar Idosos RJ"). Também ficaram perfis duplicados no Google (Itaguaí; um suspenso). Isso confunde o Google. **No próximo cliente, defina o nome antes e não crie perfis repetidos.**

---

## 3. Site com SEO local

### 3.1 Estrutura (178 páginas, 177 no sitemap)

| Tipo | Quantidade | Exemplos |
|---|---|---|
| Página inicial | 1 | `/` |
| Páginas de serviço | 8 | cuidador domiciliar, técnico de enfermagem, acompanhante hospitalar, plantão, viagens, consultas e passeios, curativos, naturopatia |
| Guias (perguntas das famílias) | 4 + índice | quanto custa, como escolher, cuidador × técnico, alta hospitalar |
| **Páginas de bairro** | **160** | `cuidador-de-idosos-<bairro>.html` (lista em [../paginas-de-bairro.csv](../paginas-de-bairro.csv)) |
| Apoio | — | bairros atendidos, sobre (autor/credencial), mapa do site, 404 |

### 3.2 Como as páginas de bairro foram feitas

O site **não** é escrito à mão página por página. Um gerador em Node.js monta tudo:

- `ferramentas/build.js` lê `site-original/` e escreve `site-seo/` (nunca altera o original). Comando: `cd ferramentas && node build.js`.
- `ferramentas/content.js`: textos dos serviços e guias.
- `ferramentas/content-local*.js` e `ferramentas/dados/auto.jsonl`: **dados reais de cada bairro** (hospitais e clínicas próximos com endereço, pontos de referência). É isso que deixa cada página diferente.
- Cada bairro recebe: título "Cuidador de Idosos em <Bairro>, RJ | CUIDAR IDOSOS", H1, texto local, hospitais da região, FAQ, links para bairros vizinhos e para os serviços, botão de WhatsApp com mensagem que já cita o bairro.

### 3.3 SEO técnico aplicado em todas as páginas

- Título e descrição únicos; 1 H1 por página; canonical; `lang="pt-BR"`.
- **Dados estruturados (schema)**: LocalBusiness (endereço, telefone, horário 24h, `geo`, `sameAs` com Facebook e Instagram), Service, FAQPage, BreadcrumbList.
- `sitemap.xml` com todas as URLs e `robots.txt` liberado.
- Imagens WebP com texto alternativo; imagem principal pré-carregada.
- Botões fixos de WhatsApp, Facebook e Instagram.
- **Medição**: Google Tag Manager (GTM-NBR5GF59) em todas as páginas, com GA4 e dois eventos de conversão: `click_whatsapp` e `click_telefone`. O contêiner pronto para importar está em `ferramentas/gtm-container-import.json` (serve para outro cliente: troque o ID do GA4).
- Microsoft Clarity para ver gravações das visitas.
- Velocidade (PageSpeed celular, home): 81 em 28/10 → **98** em 31/10.

### 3.4 Problemas encontrados e corrigidos (evite no próximo)

- Rótulo "Méier" aparecendo em 80 páginas de outros bairros (valor padrão do gerador).
- Texto muito parecido entre bairros (56% igual em média) → o Google deixa páginas "rastreadas, mas não indexadas". Solução: 2–3 parágrafos realmente locais por bairro, começando pelos 20 mais importantes.
- Arquivos esquecidos no servidor (README, backups) e `/index.html` duplicando a home.
- Datas do sitemap desatualizadas; falta de política de privacidade (o site usa Analytics).
- Domínio errado no Wincher (cuidaridosos.com.br, sem "rj") → os relatórios de posição mostram zero. **Conferir o domínio em toda ferramenta.**

---

## 4. Google Search Console

1. Verificar o domínio (feito em 20/10; versão https em 30/11).
2. Enviar o sitemap.
3. Pedir indexação das páginas principais e de alguns bairros por dia (há limite diário).
4. Usar "Validar correção" depois de corrigir erros de indexação (feito em 02/11).

---

## 5. Perfil da Empresa no Google (Google Meu Negócio)

O canal que mais trouxe resultado: em 31/10 o perfil apareceu em **1º** na aba Locais para "cuidador de idosos rj" (busca feita na conta do dono).

### 5.1 Postagens
- **35 postagens publicadas entre 18 e 29/10** (registro completo em [../postagens/log.md](../postagens/log.md)):
  - 11 da série diária (quedas, cuidador × técnico, alta hospitalar, plantão noturno, acompanhante hospitalar, viagens, como escolher, quanto custa, consultas, naturopatia, cuidador em casa);
  - 24 de lotes de artes e avulsas (cuidado em casa, autonomia, família, hospital, curativos).
- Cada postagem: arte 1080×1350, texto de 200–400 caracteres terminando com WhatsApp e site, botão **"Saiba mais"** apontando para a **página de serviço do tema** (não só para a home).
- Automação documentada na skill [../skills/postar-google-cuidar-idosos/SKILL.md](../skills/postar-google-cuidar-idosos/SKILL.md) (gera a arte e publica pelo navegador).
- Regras de conteúdo (área de saúde): sem preços, sem promessa de cura, sem depoimentos inventados.
- Erros que aconteceram: postagem no perfil errado (Itaguaí); arte anterior reaproveitada por servidor antigo aberto. Conferir sempre o perfil e o arquivo antes de publicar.

### 5.2 Avaliações
- Mensagem pronta para pedir avaliação por WhatsApp: [../mensagem-pedido-de-avaliacao.md](../mensagem-pedido-de-avaliacao.md).
- Situação em 31/10: nota 5,0 com 5 avaliações. Meta sugerida: 20 em 90 dias, 1–2 por semana, só de clientes reais.

---

## 6. Diretórios e plataformas (cadastros)

| Plataforma | Data | Situação (pelos e-mails) |
|---|---|---|
| Google Perfil da Empresa | antes de 18/10 | Ativo ("Cuidador de Idosos RJ Mariano"); relatório mensal chegando |
| Google Search Console | 20/10 | Verificado |
| Google Analytics 4 + Tag Manager | 20/10 | Ativo, ligado ao Search Console |
| OLX | 21–26/10 | Anúncio ativo em 26/10 (imagens em [../olx-imagens/](../olx-imagens/)) |
| Wincher (posições) | 24/10 | Ativo, **mas medindo o domínio errado** |
| Facebook (Página) | — | Ativo; há 2 Páginas parecidas |
| Instagram (perfil comercial) | — | Ativo; nome de usuário trocado em 01/12 — conferir se o link do site e o `sameAs` do site batem |
| Apple Business | 02/11 e 29/11 | **Recusado** em 30/11 ("não qualificado"); localização apagada |
| Microsoft Clarity | 04/11 | Ativo |
| Lista Mais | 29/11 | **Publicado** em 02/12 |
| EmpresaFone | 29/11 | Cadastro efetuado |
| Opendi | 29/11 | **Pendente**: falta clicar no link de verificação do e-mail e esperar a revisão |

Ainda **não** feitos (do kit): Bing Places (importa do Google em 2 min), Apontador, Guia Mais, Telelistas, Cylex, Famyle, ContrateCuidador/Cronoshare, LinkedIn. Na busca por bairro, plataformas como OLX, Cronoshare e Famyle aparecem no topo, então estar nelas também traz visibilidade.

---

## 7. Campanhas de conteúdo e criativos

| Material | Onde está | Uso |
|---|---|---|
| 50 prompts de arte + prompt mestre | [prompts/50-prompts-de-arte.md](prompts/50-prompts-de-arte.md) | Gerar artes no ChatGPT com marca, rodapé e regras fixas; trocar só os colchetes para outro cliente |
| 15 legendas de SEO por bairro | [campanhas/legendas-seo-2026-11-13.txt](campanhas/legendas-seo-2026-11-13.txt) | Modelo: nome do arquivo com palavra-chave + bairro, texto da arte, legenda, CTA, hashtags, texto alternativo |
| Banco de postagens | [../postagens/banco-de-postagens.json](../postagens/banco-de-postagens.json) | Série diária do Google |
| Artigo do Facebook | [../postagens/facebook-artigo-29-10/](../postagens/facebook-artigo-29-10/) | Texto longo + 10 imagens |
| Manual em PDF | [../manual-pdf/](../manual-pdf/) | Material de autoridade para entregar a famílias |

Fórmula que funcionou nas legendas: **pergunta com serviço + bairro** ("Procura cuidador de idosos em Madureira?") → uma orientação útil → pedido de bairro e horário → WhatsApp.

---

## 8. Resultados medidos

| Indicador | Valor | Data/fonte |
|---|---|---|
| Cliques na busca | 8 → 11 (14 dias) | Search Console, 26/10 → 31/10 |
| Impressões | 223 → 401 | Search Console |
| Páginas indexadas | 70 de 177 | relatório do Google de 22/10 |
| Visitantes | 48 usuários, 183 visualizações | GA4, 3 a 30/10 |
| Cliques no WhatsApp | 11 (6 pessoas) | GA4, evento `click_whatsapp` |
| Avaliações no Google | 5, nota 5,0 | 31/10 |
| Posição no mapa | 1º em "cuidador de idosos rj" | 31/10, busca na conta do dono |
| Links de outros sites | 0 | Search Console, 31/10 |

Leitura: a parte técnica ficou boa (nota 9/10); o que falta é **autoridade** (links e avaliações) e texto mais único nos bairros. Medição nova sugerida em dezembro, com o Wincher já no domínio certo.

---

## 9. Checklist para um novo cliente

**Semana 1 — base**
- [ ] Definir nome, endereço, telefone, site e e-mail (preencher uma cópia do kit de diretórios)
- [ ] Criar ou ajustar o Perfil da Empresa no Google (categoria, área atendida, horário, fotos)
- [ ] Verificar o site no Search Console e criar GA4 + Tag Manager (importar `gtm-container-import.json`, trocar IDs)
- [ ] Cadastrar o domínio **certo** no Wincher (ou outra ferramenta de posição) com 5–10 palavras-chave
- [ ] Instalar Microsoft Clarity

**Semanas 1–2 — site**
- [ ] Listar serviços (1 página cada) e 3–5 guias com as perguntas reais dos clientes (preço, como escolher)
- [ ] Listar bairros/cidades atendidos e coletar dados locais reais de cada um (hospitais, pontos de referência, acessos)
- [ ] Adaptar `content.js`, `content-local.js` e `dados/` e rodar `node build.js`
- [ ] Conferir: título único, sem rótulo trocado entre bairros, schema válido, sitemap com datas certas, política de privacidade
- [ ] Publicar, enviar sitemap e pedir indexação

**Semanas 2–4 — presença e autoridade**
- [ ] Cadastrar em diretórios: Bing Places, Apontador, Guia Mais, Telelistas, Cylex, Lista Mais, EmpresaFone, Opendi (clicar no link de verificação), LinkedIn
- [ ] Marketplaces do setor do cliente (no caso de cuidadores: OLX, Famyle, Cronoshare, ContrateCuidador)
- [ ] Facebook e Instagram com o mesmo nome e link para o site
- [ ] Pedir avaliações com a mensagem pronta (1–2 por semana)
- [ ] Pedir links a parceiros reais (clínicas, profissionais, igrejas, associações)

**Contínuo — conteúdo**
- [ ] 1 postagem por dia no Google (arte + texto + "Saiba mais" para a página do tema)
- [ ] Lotes de 5 artes por tema com o prompt mestre e legendas no modelo "serviço + bairro"
- [ ] Registrar tudo num log (data, tema, link, status), como em `postagens/log.md`
- [ ] Relatório de SEO a cada 15–30 dias (Search Console, GA4, posições, avaliações)

---

## 10. Pendências do Cuidar Idosos

- Trocar o domínio no Wincher para cuidaridososrj.com.br.
- Clicar no link de verificação da Opendi.
- Conferir o novo nome do Instagram no site (`sameAs`) e nos cadastros.
- Fazer o Bing Places e os demais diretórios do kit.
- Unificar o nome do negócio e resolver os perfis duplicados (Google e Facebook).
- Apple Business: foi recusado; tentar de novo só se houver documento de empresa (CNPJ) — motivo informado: "não qualificado".
- O log de postagens vai até 29/10; as postagens de novembro (pasta "Postadas" do Drive) não foram registradas.
