/* ==========================================================================
   AutoCheck Motors & Peças — Interatividade
   ========================================================================== */

(function () {
  "use strict";

  // Catálogo completo: Injeção Automática, Peças Variadas e Carros
  const CATALOG_ITEMS = [
    {
      id: "inj-01",
      category: "injecao",
      categoryLabel: "Injeção Automática",
      code: "BOSCH-GDI-880",
      title: "Jogo de Bicos Injetores GDI Alta Pressão",
      desc: "Injetores eletrônicos multiponto e injeção direta com vazão calibrada automaticamente em bancada.",
      brands: "Audi, VW TSI, Porsche, BMW",
      price: 1890,
      priceFormatted: "R$ 1.890",
      specs: {
        "Pressão Operacional": "200 a 350 bar",
        "Controle": "Pulsado via ECU Automática",
        "Compatibilidade": "Motores 2.0 / 3.0 Turbo GDI",
        "Garantia": "12 meses com laudo"
      }
    },
    {
      id: "inj-02",
      category: "injecao",
      categoryLabel: "Injeção Automática",
      code: "ECU-PRO-V8",
      title: "Módulo ECU Programável Auto-Map",
      desc: "Central de injeção eletrônica automática com correção em malha fechada por sonda banda larga.",
      brands: "Universal Multimarca / Preparação",
      price: 4250,
      priceFormatted: "R$ 4.250",
      specs: {
        "Canais": "8 Injetores + 8 Bobinas sequenciais",
        "Telemetria": "Datalogger interno + CAN-BUS",
        "Auto-ajuste": "Correção automática Lambda",
        "Garantia": "24 meses"
      }
    },
    {
      id: "inj-03",
      category: "injecao",
      categoryLabel: "Injeção Automática",
      code: "DELPHI-TBI-65",
      title: "Corpo de Borboleta Eletrônico (TBI)",
      desc: "Atuador eletrônico Drive-by-Wire de resposta rápida para controle preciso de admissão de ar.",
      brands: "Chevrolet, Fiat, Ford, Toyota",
      price: 780,
      priceFormatted: "R$ 780",
      specs: {
        "Diâmetro": "65 mm alumínio usinado",
        "Atuação": "Motor de passo automático 12V",
        "Sensor": "Duplo potenciômetro integrado",
        "Garantia": "12 meses"
      }
    },
    {
      id: "pec-01",
      category: "pecas",
      categoryLabel: "Motor & Mecânica",
      code: "ZF-8HP-KIT",
      title: "Kit Revisão Câmbio Automático ZF 8HP",
      desc: "Cárter com filtro integrado, solenoides e 9 litros de fluido sintético para transmissão automática.",
      brands: "BMW, Jaguar, Land Rover, Audi",
      price: 2640,
      priceFormatted: "R$ 2.640",
      specs: {
        "Transmissão": "ZF 8HP45 / 8HP70",
        "Fluido": "Lifeguard 8 Sintético",
        "Aplicação": "Troca completa automatizada",
        "Garantia": "12 meses"
      }
    },
    {
      id: "pec-02",
      category: "pecas",
      categoryLabel: "Motor & Mecânica",
      code: "MAHLE-FORJ-20",
      title: "Kit Pistões Forjados & Anéis Cerâmicos",
      desc: "Conjunto usinado em liga de alta resistência térmica para motores aspirados ou sobrealimentados.",
      brands: "Volkswagen, Honda, Subaru, Mitsubishi",
      price: 3490,
      priceFormatted: "R$ 3.490",
      specs: {
        "Liga": "Alumínio Forjado 2618",
        "Revestimento": "Grafite antifricção na saia",
        "Folga": "0,07 mm especificação OEM+",
        "Garantia": "12 meses"
      }
    },
    {
      id: "fre-01",
      category: "freios",
      categoryLabel: "Freios & Suspensão",
      code: "BREMBO-380M",
      title: "Kit Freio Esportivo Pinça 6 Pistões",
      desc: "Discos ventilados e perfurados de 380 mm com pinças monobloco em alumínio e pastilhas cerâmicas.",
      brands: "Porsche, Mercedes-AMG, BMW M",
      price: 8900,
      priceFormatted: "R$ 8.900",
      specs: {
        "Diâmetro do Disco": "380 mm flutuante",
        "Pinças": "6 Pistões Monobloco",
        "Pastilhas": "Composto Cerâmico Low-Dust",
        "Garantia": "12 meses"
      }
    },
    {
      id: "fre-02",
      category: "freios",
      categoryLabel: "Freios & Suspensão",
      code: "COIL-32-ADJ",
      title: "Suspensão Coilover 32 Níveis",
      desc: "Amortecedores monotubo com regulagem de altura e carga hidráulica para uso urbano ou pista.",
      brands: "Honda Civic, VW Golf, BMW Série 3",
      price: 5600,
      priceFormatted: "R$ 5.600",
      specs: {
        "Ajustes": "32 cliques de compressão/retorno",
        "Molas": "Aço SAE9254 de alta fadiga",
        "Top Mount": "Camber plate em alumínio",
        "Garantia": "18 meses"
      }
    },
    {
      id: "car-01",
      category: "carros",
      categoryLabel: "Carros Selecionados",
      code: "CAR-BMW-330I",
      title: "BMW 330i M Sport 2.0 TwinPower Turbo",
      desc: "Sedã executivo com injeção direta de alta precisão, câmbio automático ZF de 8 marchas e laudo 100% aprovado.",
      brands: "BMW · Ano 2023 · 24.000 km",
      price: 289000,
      priceFormatted: "R$ 289.000",
      specs: {
        "Motorização": "2.0 TwinPower Turbo · 258 cv",
        "Injeção": "Direta HPI Eletrônica",
        "Transmissão": "Automática 8 marchas",
        "Procedência": "Revisado em concessionária"
      }
    },
    {
      id: "car-02",
      category: "carros",
      categoryLabel: "Carros Selecionados",
      code: "CAR-POR-MACAN",
      title: "Porsche Macan S 3.0 V6 Biturbo",
      desc: "SUV esportivo com tração integral, câmbio PDK de dupla embreagem e histórico completo de manutenção.",
      brands: "Porsche · Ano 2022 · 19.500 km",
      price: 465000,
      priceFormatted: "R$ 465.000",
      specs: {
        "Motorização": "3.0 V6 Biturbo · 354 cv",
        "Injeção": "Direta DFI Multiponto",
        "Transmissão": "PDK 7 marchas dupla embreagem",
        "Procedência": "Laudo cautelar aprovado"
      }
    }
  ];

  let activeFilter = "all";
  let searchQuery = "";
  let quoteCart = [];
  let currentModalItem = null;

  const gridEl = document.getElementById("product-grid");
  const searchInput = document.getElementById("catalog-search");
  const filterPills = document.querySelectorAll(".filter-pill");
  const quoteCountEl = document.getElementById("quote-count");

  // ------------------------------------------------------------------------
  // 1. Renderizar Grade de Produtos com SVG técnico por categoria
  // ------------------------------------------------------------------------
  function getCategorySvg(category) {
    if (category === "injecao") {
      return `<svg width="110" height="80" viewBox="0 0 110 80" fill="none" stroke="#000" stroke-width="1.3">
        <rect x="35" y="10" width="40" height="26" rx="3" stroke="#00846a" fill="rgba(0,132,106,0.08)"/>
        <line x1="45" y1="36" x2="45" y2="62"/>
        <line x1="55" y1="36" x2="55" y2="68" stroke="#00846a"/>
        <line x1="65" y1="36" x2="65" y2="62"/>
        <circle cx="55" cy="23" r="5" fill="#00846a"/>
      </svg>`;
    }
    if (category === "carros") {
      return `<svg width="140" height="80" viewBox="0 0 140 80" fill="none" stroke="#000" stroke-width="1.4">
        <path d="M15 52 L28 32 L54 24 L94 24 L118 36 L128 52 Z" fill="rgba(0,132,106,0.07)"/>
        <circle cx="38" cy="54" r="10" fill="#e9e9e9" stroke="#00846a" stroke-width="1.6"/>
        <circle cx="104" cy="54" r="10" fill="#e9e9e9" stroke="#00846a" stroke-width="1.6"/>
      </svg>`;
    }
    if (category === "freios") {
      return `<svg width="90" height="80" viewBox="0 0 90 80" fill="none" stroke="#000" stroke-width="1.3">
        <circle cx="45" cy="40" r="26" fill="rgba(215,215,215,0.4)"/>
        <circle cx="45" cy="40" r="12" stroke="#00846a"/>
        <path d="M62 20 A28 28 0 0 1 68 54" stroke="#00846a" stroke-width="4"/>
      </svg>`;
    }
    return `<svg width="100" height="80" viewBox="0 0 100 80" fill="none" stroke="#000" stroke-width="1.3">
      <circle cx="50" cy="40" r="22" stroke-dasharray="6 3"/>
      <circle cx="50" cy="40" r="10" stroke="#00846a" fill="rgba(0,132,106,0.1)"/>
      <line x1="20" y1="40" x2="80" y2="40" stroke-width="0.8"/>
    </svg>`;
  }

  function renderCatalog() {
    const filtered = CATALOG_ITEMS.filter((item) => {
      const matchCat = activeFilter === "all" || item.category === activeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.brands.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      gridEl.innerHTML = `<p class="book__synopsis" style="grid-column: 1 / -1;">Nenhum item encontrado para "${searchQuery}". Tente buscar por outra marca ou categoria.</p>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (item) => `
      <article class="product-card" data-id="${item.id}">
        <div>
          <div class="product-card__meta">
            <span class="product-card__tag">${item.categoryLabel}</span>
            <span>${item.code}</span>
          </div>
          <div class="product-card__visual" data-inspect="${item.id}" title="Clique para inspecionar especificações">
            ${getCategorySvg(item.category)}
          </div>
          <h3 class="product-card__title">${item.title}</h3>
          <p class="product-card__desc">${item.desc}</p>
          <p class="product-card__brands"><strong>Aplicação:</strong> ${item.brands}</p>
        </div>
        <div class="product-card__footer">
          <span class="product-card__price">${item.priceFormatted}</span>
          <div class="product-card__actions">
            <button class="btn-inspect" type="button" data-inspect="${item.id}">Detalhes</button>
            <button class="btn-add" type="button" data-add="${item.id}">+ Orçar</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  // Filter & Search Listeners
  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      activeFilter = pill.dataset.filter;
      renderCatalog();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });
  }

  // ------------------------------------------------------------------------
  // 2. Modais (Inspeção de Produto & Carrinho de Orçamento)
  // ------------------------------------------------------------------------
  const detailModal = document.getElementById("detail-modal");
  const quoteModal = document.getElementById("quote-modal");

  function openDetailModal(id) {
    const item = CATALOG_ITEMS.find((x) => x.id === id);
    if (!item) return;
    currentModalItem = item;
    document.getElementById("modal-category").textContent = `${item.categoryLabel} · ${item.code}`;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-desc").textContent = item.desc;
    document.getElementById("modal-price").textContent = item.priceFormatted;

    const specsEl = document.getElementById("modal-specs");
    specsEl.innerHTML = Object.entries(item.specs)
      .map(
        ([k, v]) => `
        <div class="modal-spec-item">
          <strong>${k}</strong>
          <span>${v}</span>
        </div>
      `
      )
      .join("");

    detailModal.classList.add("is-open");
    detailModal.setAttribute("aria-hidden", "false");
  }

  function closeModals() {
    detailModal.classList.remove("is-open");
    detailModal.setAttribute("aria-hidden", "true");
    quoteModal.classList.remove("is-open");
    quoteModal.setAttribute("aria-hidden", "true");
  }

  function addToQuote(id) {
    const item = CATALOG_ITEMS.find((x) => x.id === id);
    if (!item) return;
    quoteCart.push(item);
    quoteCountEl.textContent = quoteCart.length;
  }

  function renderQuoteModal() {
    const listEl = document.getElementById("quote-list");
    const totalEl = document.getElementById("quote-total");

    if (quoteCart.length === 0) {
      listEl.innerHTML = `<p class="product-card__desc" style="padding: 2rem 0;">Seu orçamento está vazio. Adicione peças ou carros do catálogo.</p>`;
      totalEl.textContent = "Total estimado: R$ 0,00";
    } else {
      listEl.innerHTML = quoteCart
        .map(
          (item, idx) => `
          <div class="quote-item">
            <div>
              <strong>${item.title}</strong>
              <div style="font-size: 1.3rem; color: #2b2b2b;">${item.code} · ${item.priceFormatted}</div>
            </div>
            <button class="quote-remove" type="button" data-remove="${idx}">Remover</button>
          </div>
        `
        )
        .join("");

      const sum = quoteCart.reduce((acc, i) => acc + i.price, 0);
      totalEl.textContent = `Total estimado: R$ ${sum.toLocaleString("pt-BR")}`;
    }

    quoteModal.classList.add("is-open");
    quoteModal.setAttribute("aria-hidden", "false");
  }

  document.addEventListener("click", (e) => {
    const inspectBtn = e.target.closest("[data-inspect]");
    if (inspectBtn) {
      openDetailModal(inspectBtn.dataset.inspect);
      return;
    }
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      addToQuote(addBtn.dataset.add);
      addBtn.textContent = "Adicionado ✓";
      setTimeout(() => {
        addBtn.textContent = "+ Orçar";
      }, 1200);
      return;
    }
    const removeBtn = e.target.closest("[data-remove]");
    if (removeBtn) {
      quoteCart.splice(Number(removeBtn.dataset.remove), 1);
      quoteCountEl.textContent = quoteCart.length;
      renderQuoteModal();
    }
  });

  document.getElementById("modal-close").addEventListener("click", closeModals);
  document.getElementById("quote-modal-close").addEventListener("click", closeModals);
  document.getElementById("modal-add-btn").addEventListener("click", () => {
    if (currentModalItem) {
      addToQuote(currentModalItem.id);
      closeModals();
    }
  });
  document.getElementById("open-quote-btn").addEventListener("click", renderQuoteModal);
  document.getElementById("quote-finish-btn").addEventListener("click", () => {
    closeModals();
    document.getElementById("contato").scrollIntoView({ behavior: "smooth" });
    document.getElementById("quote-email").focus();
  });

  [detailModal, quoteModal].forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModals();
    });
  });

  // ------------------------------------------------------------------------
  // 3. Slider de Marcas
  // ------------------------------------------------------------------------
  const brandsTrack = document.getElementById("brands-track");
  document.getElementById("brands-prev").addEventListener("click", () => {
    brandsTrack.scrollBy({ left: -340, behavior: "smooth" });
  });
  document.getElementById("brands-next").addEventListener("click", () => {
    brandsTrack.scrollBy({ left: 340, behavior: "smooth" });
  });

  // ------------------------------------------------------------------------
  // 4. Manifesto Scroll Ink Reveal + Bússola de Progresso
  // ------------------------------------------------------------------------
  const manifestoEl = document.getElementById("manifesto-text");
  if (manifestoEl) {
    // Quebrar texto em spans de palavras preservando o badge inline
    const nodes = Array.from(manifestoEl.childNodes);
    const wrappedHtml = nodes
      .map((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          return node.textContent
            .split(/(\s+)/)
            .map((token) => {
              if (!token.trim()) return token;
              const isHighlight = /injeção|carros|peças|desempenho/i.test(token);
              return `<span class="word${isHighlight ? " is-green" : ""}">${token}</span>`;
            })
            .join("");
        }
        return node.outerHTML;
      })
      .join("");
    manifestoEl.innerHTML = wrappedHtml;
  }

  const manifestoWords = document.querySelectorAll("#manifesto-text .word");
  const compassFill = document.getElementById("compass-fill");
  const compassPct = document.getElementById("compass-pct");
  const coords = document.querySelectorAll(".coord");

  function onScroll() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;

    if (compassFill && compassPct) {
      compassFill.style.height = `${Math.round(progress * 100)}%`;
      compassPct.textContent = `${String(Math.round(progress * 100)).padStart(2, "0")}%`;
    }

    // Ink reveal nas palavras do manifesto conforme posição na tela
    if (manifestoEl && manifestoWords.length) {
      const rect = manifestoEl.getBoundingClientRect();
      const viewH = window.innerHeight;
      const revealRatio = Math.min(1, Math.max(0, (viewH * 0.85 - rect.top) / (rect.height + viewH * 0.25)));
      const activeCount = Math.floor(revealRatio * manifestoWords.length);
      manifestoWords.forEach((w, idx) => {
        w.classList.toggle("is-inked", idx <= activeCount);
      });
    }

    // Destaque suave nas coordenadas manuscritas
    coords.forEach((c, idx) => {
      const threshold = (idx + 1) / (coords.length + 1);
      c.classList.toggle("is-green", Math.abs(progress - threshold) < 0.14);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ------------------------------------------------------------------------
  // 5. Formulário de Cotação / Newsletter (Estado #ecf6f5 -> #00ae8c)
  // ------------------------------------------------------------------------
  const quoteForm = document.getElementById("quote-form");
  const quoteBtn = document.getElementById("quote-submit");
  const quoteFeedback = document.getElementById("quote-feedback");

  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    quoteForm.classList.add("is-submitting");
    quoteBtn.textContent = "Enviando...";

    setTimeout(() => {
      quoteForm.classList.remove("is-submitting");
      quoteBtn.classList.add("is-sent");
      quoteBtn.textContent = "Enviado ✓";
      quoteFeedback.textContent =
        "Recebemos sua solicitação! Nossa equipe técnica entrará em contato em breve.";
      quoteFeedback.style.color = "var(--green)";

      setTimeout(() => {
        quoteBtn.classList.remove("is-sent");
        quoteBtn.textContent = "Enviar";
        quoteForm.reset();
      }, 3200);
    }, 900);
  });

  // Inicializar catálogo
  renderCatalog();
})();
