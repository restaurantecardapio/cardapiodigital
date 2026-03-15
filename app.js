import {
  db,
  collection,
  getDocs,
  query,
  where,
  orderBy,
  limit
} from "./firebase-config.js";

import { produtos, getTodayISO } from "./products.js";

const cafeList = document.getElementById("cafeList");
const almocoList = document.getElementById("almocoList");
const bebidaList = document.getElementById("bebidaList");
const sectionNodes = document.querySelectorAll(".menu-section");
const filterButtons = document.querySelectorAll(".menu-filter");

const adminShortcut = document.getElementById("adminShortcut");
const floatingCartBtn = document.getElementById("floatingCartBtn");
const floatingCount = document.getElementById("floatingCount");

const cartOverlay = document.getElementById("cartOverlay");
const cartDrawer = document.getElementById("cartDrawer");
const closeCartBtn = document.getElementById("closeCartBtn");
const clearCartBtn = document.getElementById("clearCartBtn");
const finishOrderBtn = document.getElementById("finishOrderBtn");

const drawerEmpty = document.getElementById("drawerEmpty");
const drawerContent = document.getElementById("drawerContent");
const cartFooter = document.getElementById("cartFooter");
const cartItems = document.getElementById("cartItems");
const customerName = document.getElementById("customerName");

const obsPedido = document.getElementById("obsPedido");

const WHATSAPP_NUMBER = "5571988682935";

let visibleProducts = [];
let currentSelectedDate = getTodayISO();
let currentSourceDate = null;
let currentFilter = "todos";

adminShortcut?.addEventListener("click", () => {
  window.location.href = "login.html";
});

floatingCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
clearCartBtn.addEventListener("click", clearCart);
finishOrderBtn.addEventListener("click", finishOrder);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");
    currentFilter = button.dataset.filter;
    applySectionFilter();
  });
});

async function getMenuByDateOrFallback(date) {
  const cardapiosRef = collection(db, "cardapios");
  const q = query(
    cardapiosRef,
    where("date", "<=", date),
    orderBy("date", "desc"),
    limit(1)
  );

  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;

  return snapshot.docs[0].data();
}

async function loadMenu() {
  try {
    const menuData = await getMenuByDateOrFallback(currentSelectedDate);

    if (!menuData) {
      visibleProducts = [];
      renderProducts();
      renderCart();
      return;
    }

    currentSourceDate = menuData.date || null;

    if (Array.isArray(menuData.visibleProducts)) {
      visibleProducts = produtos.filter((p) => menuData.visibleProducts.includes(p.id));
    } else if (menuData.products && typeof menuData.products === "object") {
      visibleProducts = produtos.filter((p) => {
        const config = menuData.products[String(p.id)] || menuData.products[p.id];
        return config?.enabled;
      });
    } else {
      visibleProducts = [];
    }

    renderProducts();
    applySectionFilter();
    renderCart();
  } catch (error) {
    console.error(error);
    visibleProducts = [];
    renderProducts();
    renderCart();
  }
}

function renderProducts() {
  renderCategory("cafe", cafeList);
  renderCategory("almoco", almocoList);
  renderCategory("bebida", bebidaList);
}

function renderCategory(category, container) {
  const items = visibleProducts.filter((p) => p.categoria === category);

  if (!items.length) {
    container.innerHTML = `<div class="empty-state-cart">Nenhum item disponível nesta seção.</div>`;
    return;
  }

  container.innerHTML = items.map((product) => `
    <article class="product-card menu-card">
      <img src="${product.imagem}" alt="${product.nome}" class="product-image" />
      <div class="product-content">
        <h3 class="product-name">${product.nome}</h3>
        <p class="product-desc">${product.descricao || ""}</p>
        <button class="menu-order-btn" type="button" data-id="${product.id}">
          Fazer pedido
        </button>
      </div>
    </article>
  `).join("");

  container.querySelectorAll(".menu-order-btn").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = `produto.html?id=${button.dataset.id}`;
    });
  });
}

function applySectionFilter() {
  sectionNodes.forEach((section) => {
    const sectionType = section.dataset.section;

    if (currentFilter === "todos" || currentFilter === sectionType) {
      section.style.display = "";
    } else {
      section.style.display = "none";
    }
  });
}

function getCarrinho() {
  const raw = JSON.parse(localStorage.getItem("carrinhoCardapio") || "[]");
  return raw
    .map(normalizeCartItem)
    .filter((item) => item && Number(item.quantidade) > 0);
}

function saveCarrinho(carrinho) {
  localStorage.setItem("carrinhoCardapio", JSON.stringify(carrinho));
}

function normalizeCartItem(item) {
  const normalized = { ...item };

  normalized.quantidade = Number(normalized.quantidade || 1);

  if (normalized.categoria === "bebida") {
    if (Array.isArray(normalized.destinos)) {
      normalized.destinos = normalized.destinos
        .map(normalizeDestino)
        .filter(Boolean);
    } else if (normalized.destino) {
      const destinoNormalizado = normalizeDestino(normalized.destino);
      normalized.destinos = destinoNormalizado
        ? Array.from({ length: normalized.quantidade }, () => destinoNormalizado)
        : [];
    } else {
      normalized.destinos = [];
    }

    if (normalized.destinos.length > normalized.quantidade) {
      normalized.destinos = normalized.destinos.slice(0, normalized.quantidade);
    }

    while (normalized.destinos.length < normalized.quantidade) {
      normalized.destinos.push("");
    }

    normalized.destino = normalized.destinos[0] || "";
  }

  return normalized;
}

function renderCart() {
  const carrinho = getCarrinho().filter((item) => item.quantidade > 0);
  const hasItems = carrinho.length > 0;

  drawerEmpty.hidden = hasItems;
  drawerContent.hidden = !hasItems;
  cartFooter.hidden = !hasItems;

  if (!hasItems) {
    cartItems.innerHTML = "";
    updateFloatingCart();
    return;
  }

  cartItems.innerHTML = carrinho.map((item, index) => {
    const opcoesHtml = renderOpcoesEscolhidas(item);
    const itemObsHtml = item.observacao
      ? `<div class="cart-item__meta"><strong>Obs. do item:</strong> ${escapeHtml(item.observacao)}</div>`
      : "";

    const bebidaDestinoHtml =
      item.categoria === "bebida"
        ? buildDrinkDestinationHtml(item, index)
        : "";

    return `
      <div class="cart-item">
        <div class="cart-item__img">
          <img src="${item.imagem}" alt="${item.nome}">
        </div>

        <div>
          <div class="cart-item__name">${item.nome}</div>

          ${opcoesHtml}
          ${bebidaDestinoHtml}
          ${itemObsHtml}

          <div class="cart-item__actions">
            <div class="qty-inline">
              <button type="button" data-cart-action="minus" data-index="${index}">-</button>
              <span>${item.quantidade}</span>
              <button type="button" data-cart-action="plus" data-index="${index}">+</button>
            </div>
            <button type="button" class="cart-remove-btn" data-cart-action="remove" data-index="${index}">
              Remover
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  cartItems.querySelectorAll("[data-cart-action]").forEach((btn) => {
    btn.addEventListener("click", () => updateCartItem(btn.dataset.index, btn.dataset.cartAction));
  });

  cartItems.querySelectorAll("[data-destino-select]").forEach((select) => {
    select.addEventListener("change", () => {
      updateDrinkUnitDestination(
        Number(select.dataset.index),
        Number(select.dataset.unit),
        select.value
      );
    });
  });

  updateFloatingCart();
}

function buildDrinkDestinationHtml(item, index) {
  const destinos = Array.isArray(item.destinos) ? item.destinos : [];
  const validDestinos = destinos.filter(Boolean);

  if (item.quantidade <= 1) {
    return `
      <div class="cart-item__meta">
        <strong>Para:</strong> ${formatDestino(validDestinos[0] || "") || "Não definido"}
      </div>
      ${buildDrinkDestinationSelectors(item, index)}
    `;
  }

  const resumo = summarizeDestinations(validDestinos);

  return `
    <div class="cart-item__meta">
      <strong>Distribuição:</strong> ${resumo || "Defina o destino de cada bebida abaixo"}
    </div>
    ${buildDrinkDestinationSelectors(item, index)}
  `;
}

function buildDrinkDestinationSelectors(item, index) {
  const destinos = Array.isArray(item.destinos) ? item.destinos : [];
  const linhas = [];

  for (let unit = 0; unit < item.quantidade; unit++) {
    const destinoAtual = destinos[unit] || "";

    linhas.push(`
      <div class="cart-item__meta">
        <strong>${unit + 1}ª bebida:</strong>
        <select data-destino-select="true" data-index="${index}" data-unit="${unit}">
          <option value="" ${destinoAtual === "" ? "selected" : ""}>Selecione</option>
          <option value="cafe" ${destinoAtual === "cafe" ? "selected" : ""}>Café da manhã</option>
          <option value="almoco" ${destinoAtual === "almoco" ? "selected" : ""}>Almoço</option>
        </select>
      </div>
    `);
  }

  return linhas.join("");
}

function updateDrinkUnitDestination(itemIndex, unitIndex, value) {
  const carrinho = getCarrinho();
  const item = carrinho[itemIndex];

  if (!item || item.categoria !== "bebida") return;

  item.destinos = Array.isArray(item.destinos) ? item.destinos : [];

  while (item.destinos.length < item.quantidade) {
    item.destinos.push("");
  }

  item.destinos[unitIndex] = normalizeDestino(value);
  item.destino = item.destinos[0] || "";

  saveCarrinho(carrinho);
  renderCart();
}

function summarizeDestinations(destinos) {
  const cafe = destinos.filter((d) => d === "cafe").length;
  const almoco = destinos.filter((d) => d === "almoco").length;
  const indefinido = destinos.filter((d) => !d).length;

  const partes = [];

  if (cafe) {
    partes.push(`${cafe} para Café da manhã`);
  }

  if (almoco) {
    partes.push(`${almoco} para Almoço`);
  }

  if (indefinido) {
    partes.push(`${indefinido} sem destino`);
  }

  return partes.join(", ");
}

function renderOpcoesEscolhidas(item) {
  if (!item.opcoesEscolhidas || typeof item.opcoesEscolhidas !== "object") {
    return "";
  }

  const linhas = Object.entries(item.opcoesEscolhidas)
    .filter(([chave, valor]) => {
      if (chave === "Refeição") return false;
      if (Array.isArray(valor)) return valor.length > 0;
      return Boolean(valor);
    })
    .map(([chave, valor]) => {
      const titulo = formatOptionKey(chave);
      const valorFormatado = Array.isArray(valor)
        ? valor.map((v) => escapeHtml(v)).join(", ")
        : escapeHtml(valor);

      return `<div class="cart-item__meta"><strong>${escapeHtml(titulo)}:</strong> ${valorFormatado}</div>`;
    });

  return linhas.join("");
}

function formatOptionKey(key) {
  return String(key)
    .replace(/^grupo_\d+_?/, "")
    .replace(/^opcao_\d+_/, "")
    .replace(/^destino_refeicao$/, "Refeição")
    .replace(/_/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((palavra) => palavra.charAt(0).toUpperCase() + palavra.slice(1).toLowerCase())
    .join(" ");
}

function updateCartItem(index, action) {
  const carrinho = getCarrinho();
  const i = Number(index);

  if (!carrinho[i]) return;

  if (action === "plus") {
    carrinho[i].quantidade += 1;

    if (carrinho[i].categoria === "bebida") {
      carrinho[i].destinos = Array.isArray(carrinho[i].destinos) ? carrinho[i].destinos : [];
      const ultimoDestino = carrinho[i].destinos[carrinho[i].destinos.length - 1] || "";
      carrinho[i].destinos.push(ultimoDestino);
      carrinho[i].destino = carrinho[i].destinos[0] || "";
    }
  }

  if (action === "minus") {
    carrinho[i].quantidade -= 1;

    if (carrinho[i].categoria === "bebida" && Array.isArray(carrinho[i].destinos)) {
      carrinho[i].destinos = carrinho[i].destinos.slice(0, carrinho[i].quantidade);
      carrinho[i].destino = carrinho[i].destinos[0] || "";
    }

    if (carrinho[i].quantidade <= 0) {
      carrinho.splice(i, 1);
    }
  }

  if (action === "remove") {
    carrinho.splice(i, 1);
  }

  saveCarrinho(carrinho);
  renderCart();
}

function updateFloatingCart() {
  const carrinho = getCarrinho();
  const totalItems = carrinho.reduce((acc, item) => acc + item.quantidade, 0);

  floatingCount.textContent = `${totalItems} ${totalItems === 1 ? "item" : "itens"}`;
  floatingCartBtn.style.display = "inline-flex";
}

function clearCart() {
  const carrinho = getCarrinho();
  if (!carrinho.length) return;

  const confirmou = confirm("Deseja remover todos os itens do carrinho?");
  if (!confirmou) return;

  localStorage.removeItem("carrinhoCardapio");
  customerName.value = "";
  obsPedido.value = "";
  renderCart();
}

function openCart() {
  cartOverlay.classList.remove("hidden");
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  cartOverlay.classList.add("hidden");
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function finishOrder() {
  const nome = customerName.value.trim();
  const carrinho = getCarrinho().filter((item) => item.quantidade > 0);

  if (!nome) {
    alert("Por favor, informe seu nome.");
    return;
  }

  if (!carrinho.length) {
    alert("Seu carrinho está vazio.");
    return;
  }

  const bebidasSemDestino = carrinho.filter((item) => {
    if (item.categoria !== "bebida") return false;

    const destinos = Array.isArray(item.destinos) ? item.destinos : [];
    return destinos.length !== item.quantidade || destinos.some((d) => !normalizeDestino(d));
  });

  if (bebidasSemDestino.length) {
    alert("Defina para qual refeição vai cada bebida.");
    return;
  }

  const mensagem = buildWhatsAppMessage({
    nomeCliente: nome,
    carrinho,
    obsPedido: obsPedido.value.trim()
  });

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

  alert("Seu pedido será enviado para o WhatsApp para preparo.");

  window.open(url, "_blank");

  localStorage.removeItem("carrinhoCardapio");
  customerName.value = "";
  obsPedido.value = "";
  renderCart();
  closeCart();
}

function buildWhatsAppMessage({ nomeCliente, carrinho, obsPedido }) {
  const cafe = carrinho.filter((item) => item.categoria === "cafe");
  const almoco = carrinho.filter((item) => item.categoria === "almoco");
  const bebidas = carrinho.filter((item) => item.categoria === "bebida");

  let msg = "Novo Pedido\n\n";
  msg += `Cliente: ${nomeCliente}\n`;

  if (currentSourceDate) {
    msg += `Cardápio base: ${formatDateBR(currentSourceDate)}\n`;
  }

  msg += "\n";

  if (cafe.length) {
    msg += "Café da manhã:\n";
    cafe.forEach((item) => {
      msg += `${item.quantidade}x ${item.nome}\n`;
      msg += buildOptionsLines(item);

      if (item.observacao) {
        msg += `Obs. do item: ${item.observacao}\n`;
      }

      msg += "\n";
    });
  }

  if (almoco.length) {
    msg += "Almoço:\n";
    almoco.forEach((item) => {
      msg += `${item.quantidade}x ${item.nome}\n`;
      msg += buildOptionsLines(item);

      if (item.observacao) {
        msg += `Obs. do item: ${item.observacao}\n`;
      }

      msg += "\n";
    });
  }

  if (bebidas.length) {
    msg += "Bebidas:\n";
    bebidas.forEach((item) => {
      msg += `${item.quantidade}x ${item.nome}\n`;
      msg += buildOptionsLines(item);

      const destinos = Array.isArray(item.destinos) ? item.destinos : [];
      const resumo = summarizeDestinations(destinos);

      if (resumo) {
        msg += `Para: ${resumo}\n`;
      }

      if (item.observacao) {
        msg += `Obs. do item: ${item.observacao}\n`;
      }

      msg += "\n";
    });
  }

  if (obsPedido) {
    msg += `Observação do pedido: ${obsPedido}\n\n`;
  }

  return msg.trim();
}

function buildOptionsLines(item) {
  if (!item.opcoesEscolhidas || typeof item.opcoesEscolhidas !== "object") {
    return "";
  }

  return Object.entries(item.opcoesEscolhidas)
    .filter(([chave, valor]) => {
      if (chave === "Refeição") return false;
      if (Array.isArray(valor)) return valor.length > 0;
      return Boolean(valor);
    })
    .map(([chave, valor]) => {
      const valorFormatado = Array.isArray(valor)
        ? valor.join(", ")
        : valor;

      return `- ${formatOptionKey(chave)}: ${valorFormatado}\n`;
    })
    .join("");
}

function normalizeDestino(destino) {
  const value = String(destino || "").trim().toLowerCase();

  if (!value) return "";
  if (value === "cafe" || value === "café da manhã" || value === "cafe da manhã") return "cafe";
  if (value === "almoco" || value === "almoço") return "almoco";

  return "";
}

function formatDestino(destino) {
  const value = normalizeDestino(destino);

  if (value === "cafe") return "Café da manhã";
  if (value === "almoco") return "Almoço";

  return "";
}

function formatDateBR(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${day}/${month}/${year}`;
}

function escapeHtml(text = "") {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

await loadMenu();
updateFloatingCart();
renderCart();