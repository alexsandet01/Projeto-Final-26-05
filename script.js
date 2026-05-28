const STORAGE_CART = "carrinhoCopa2026";
const STORAGE_PRODUCTS = "produtosPersonalizadosCopa2026";

const baseProducts = [
  {
    id: "camisa-brasil-copa-2026",
    name: "Camisa Brasil Copa 2026",
    category: "Camisas",
    description: "Camisa de torcedor inspirada na Copa do Mundo 2026, com tecido leve e visual vibrante.",
    price: 149.90,
    size: "P, M, G, GG",
    color: "Amarelo e verde",
    image: "assets/img/Camisas/camisa-brasil.jpg",
    stock: 20
  },
  {
    id: "camisa-argentina-copa-2026",
    name: "Camisa Argentina Copa 2026",
    category: "Camisas",
    description: "Camisa de torcedor com listras clássicas e acabamento esportivo para dias de jogo.",
    price: 149.90,
    size: "P, M, G, GG",
    color: "Azul claro e branco",
    image: "assets/img/Camisas/camisa-argentina.jpg",
    stock: 20
  },
  {
    id: "camisa-franca-copa-2026",
    name: "Camisa França Copa 2026",
    category: "Camisas",
    description: "Camisa azul de torcedor com caimento confortável e estilo premium para a Copa.",
    price: 149.90,
    size: "P, M, G, GG",
    color: "Azul marinho",
    image: "assets/img/Camisas/camisa-franca.jpg",
    stock: 20
  },
  {
    id: "camisa-portugal-copa-2026",
    name: "Camisa Portugal Copa 2026",
    category: "Camisas",
    description: "Camisa de torcedor com visual marcante em vermelho e verde para acompanhar a seleção.",
    price: 149.90,
    size: "P, M, G, GG",
    color: "Vermelho e verde",
    image: "assets/img/Camisas/camisa-portugal.jpg",
    stock: 20
  },
  {
    id: "camisa-mexico-copa-2026",
    name: "Camisa México Copa 2026",
    category: "Camisas",
    description: "Camisa de torcedor em verde intenso, inspirada na energia dos estádios mexicanos.",
    price: 149.90,
    size: "P, M, G, GG",
    color: "Verde e vermelho",
    image: "assets/img/Camisas/camisa-mexico.jpg",
    stock: 20
  },
  {
    id: "camisa-alemanha-copa-2026",
    name: "Camisa Alemanha Copa 2026",
    category: "Camisas",
    description: "Camisa de torcedor com design limpo, ideal para combinar com o visual tech da loja.",
    price: 149.90,
    size: "P, M, G, GG",
    color: "Branco e preto",
    image: "assets/img/Camisas/camisa-alemanha.jpg",
    stock: 20
  },
  {
    id: "bola-futebol-copa-2026",
    name: "Bola de Futebol Copa 2026",
    category: "Acessórios",
    description: "Bola para treinos e partidas casuais durante a temporada da Copa.",
    price: 119.90,
    size: "Único",
    color: "Branco e preto",
    image: "assets/img/Acessorios/bola-futebol.jpg",
    stock: 30
  },
  {
    id: "bandeira-torcida-copa-2026",
    name: "Bandeira de Torcida Copa 2026",
    category: "Acessórios",
    description: "Bandeira leve para arquibancada, sala, quarto ou decoração de festa.",
    price: 49.90,
    size: "90 x 150 cm",
    color: "Multicolor",
    image: "assets/img/Acessorios/bandeira-torcida.jpg",
    stock: 40
  },
  {
    id: "garrafa-squeeze-copa-2026",
    name: "Garrafa Squeeze Copa 2026",
    category: "Acessórios",
    description: "Squeeze esportivo para hidratação em treinos, viagens e dias de jogo.",
    price: 39.90,
    size: "750 ml",
    color: "Preto e vermelho",
    image: "assets/img/Acessorios/garrafa-squeeze.jpg",
    stock: 35
  },
  {
    id: "luva-goleiro-copa-2026",
    name: "Luva de Goleiro Copa 2026",
    category: "Acessórios",
    description: "Luva para goleiros com pegada firme e proteção para partidas recreativas.",
    price: 129.90,
    size: "P, M, G",
    color: "Preto e vermelho",
    image: "assets/img/Acessorios/luva-goleiro.jpg",
    stock: 18
  },
  {
    id: "meiao-futebol-copa-2026",
    name: "Meião de Futebol Copa 2026",
    category: "Acessórios",
    description: "Meião esportivo confortável para compor o uniforme de jogo.",
    price: 29.90,
    size: "39 ao 44",
    color: "Branco e preto",
    image: "assets/img/Acessorios/meiao-futebol.jpg",
    stock: 50
  },
  {
    id: "mochila-esportiva-copa-2026",
    name: "Mochila Esportiva Copa 2026",
    category: "Acessórios",
    description: "Mochila para levar chuteira, camisa, garrafa e acessórios de treino.",
    price: 189.90,
    size: "28 L",
    color: "Preto e vermelho",
    image: "assets/img/Acessorios/mochila-esportiva.jpg",
    stock: 16
  },
  {
    id: "bone-brasil-copa-2026",
    name: "Boné Brasil Copa 2026",
    category: "Bonés",
    description: "Boné ajustável para completar o visual do torcedor brasileiro.",
    price: 59.90,
    size: "Ajustável",
    color: "Verde e amarelo",
    image: "assets/img/Bones/bone-brasil.jpg",
    stock: 25
  },
  {
    id: "bone-argentina-copa-2026",
    name: "Boné Argentina Copa 2026",
    category: "Bonés",
    description: "Boné esportivo inspirado nas cores argentinas para torcer com estilo.",
    price: 59.90,
    size: "Ajustável",
    color: "Azul e branco",
    image: "assets/img/Bones/bone-argentina.jpg",
    stock: 25
  },
  {
    id: "bone-portugal-copa-2026",
    name: "Boné Portugal Copa 2026",
    category: "Bonés",
    description: "Boné ajustável com proposta esportiva para looks de torcida.",
    price: 59.90,
    size: "Ajustável",
    color: "Vermelho e verde",
    image: "assets/img/Bones/bone-portugal.jpg",
    stock: 25
  },
  {
    id: "bone-copa-2026",
    name: "Boné Copa 2026",
    category: "Bonés",
    description: "Boné temático para usar em jogos, eventos e encontros de torcedores.",
    price: 69.90,
    size: "Ajustável",
    color: "Preto e vermelho",
    image: "assets/img/Bones/bone-copa-2026.jpg",
    stock: 22
  },
  {
    id: "bone-torcedor-copa-2026",
    name: "Boné Torcedor Copa 2026",
    category: "Bonés",
    description: "Boné casual para torcida, viagens e uso diário no período da Copa.",
    price: 59.90,
    size: "Ajustável",
    color: "Azul e vermelho",
    image: "assets/img/Bones/bone-torcedor.jpg",
    stock: 25
  },
  {
    id: "bone-preto-esportivo-copa-2026",
    name: "Boné Preto Esportivo Copa 2026",
    category: "Bonés",
    description: "Boné preto com pegada urbana para combinar com o visual neon da loja.",
    price: 59.90,
    size: "Ajustável",
    color: "Preto",
    image: "assets/img/Bones/bone-preto-esportivo.jpg",
    stock: 25
  },
  {
    id: "chuteira-campo-verde-copa-2026",
    name: "Chuteira Campo Verde Copa 2026",
    category: "Chuteiras",
    description: "Chuteira de campo com visual verde para gramados naturais e jogos competitivos.",
    price: 249.90,
    size: "38 ao 44",
    color: "Verde",
    image: "assets/img/Chuteiras/chuteira-campo-verde.jpg",
    stock: 12
  },
  {
    id: "chuteira-campo-vermelha-copa-2026",
    name: "Chuteira Campo Vermelha Copa 2026",
    category: "Chuteiras",
    description: "Chuteira de campo vermelha com presença forte para partidas em gramado.",
    price: 259.90,
    size: "38 ao 44",
    color: "Vermelho",
    image: "assets/img/Chuteiras/chuteira-campo-vermelha.jpg",
    stock: 14
  },
  {
    id: "chuteira-society-preta-copa-2026",
    name: "Chuteira Society Preta Copa 2026",
    category: "Chuteiras",
    description: "Chuteira society preta para quadras sintéticas e jogos rápidos.",
    price: 229.90,
    size: "37 ao 43",
    color: "Preto",
    image: "assets/img/Chuteiras/chuteira-society-preta.jpg",
    stock: 18
  },
  {
    id: "chuteira-futsal-azul-copa-2026",
    name: "Chuteira Futsal Azul Copa 2026",
    category: "Chuteiras",
    description: "Chuteira de futsal azul para quadras indoor, com proposta leve e confortável.",
    price: 199.90,
    size: "36 ao 42",
    color: "Azul",
    image: "assets/img/Chuteiras/chuteira-futsal-azul.jpg",
    stock: 15
  },
  {
    id: "chuteira-dourada-copa-2026",
    name: "Chuteira Dourada Copa 2026",
    category: "Chuteiras",
    description: "Chuteira dourada com acabamento de destaque para quem quer brilhar no campo.",
    price: 329.90,
    size: "38 ao 44",
    color: "Dourado",
    image: "assets/img/Chuteiras/chuteira-dourada.jpg",
    stock: 10
  },
  {
    id: "chuteira-infantil-copa-2026",
    name: "Chuteira Infantil Copa 2026",
    category: "Chuteiras",
    description: "Chuteira infantil para pequenos torcedores entrarem no clima da Copa.",
    price: 189.90,
    size: "28 ao 35",
    color: "Preto e branco",
    image: "assets/img/Chuteiras/chuteira-infantil.jpg",
    stock: 20
  },
  {
    id: "kit-torcedor-copa-2026",
    name: "Kit Torcedor Copa 2026",
    category: "Outros",
    description: "Kit com itens de torcida para assistir aos jogos com a galera.",
    price: 99.90,
    size: "Kit",
    color: "Variado",
    image: "assets/img/Outros/kit-torcedor.jpg",
    stock: 20
  },
  {
    id: "cachecol-torcida-copa-2026",
    name: "Cachecol de Torcida Copa 2026",
    category: "Outros",
    description: "Cachecol para compor o visual da torcida em dias de jogo e eventos.",
    price: 69.90,
    size: "Único",
    color: "Multicolor",
    image: "assets/img/Outros/cachecol-torcida.jpg",
    stock: 28
  },
  {
    id: "copo-personalizado-copa-2026",
    name: "Copo Personalizado Copa 2026",
    category: "Outros",
    description: "Copo temático para festas, churrascos e encontros durante a Copa.",
    price: 34.90,
    size: "500 ml",
    color: "Vermelho e preto",
    image: "assets/img/Outros/copo-personalizado.jpg",
    stock: 45
  },
  {
    id: "trofeu-decorativo-copa-2026",
    name: "Troféu Decorativo Copa 2026",
    category: "Outros",
    description: "Troféu decorativo para setup, quarto, sala de jogos ou vitrine temática.",
    price: 89.90,
    size: "25 cm",
    color: "Dourado",
    image: "assets/img/Outros/trofeu-decorativo.jpg",
    stock: 12
  },
  {
    id: "album-figurinhas-copa-2026",
    name: "Álbum de Figurinhas Copa 2026",
    category: "Outros",
    description: "Álbum temático para colecionadores acompanharem a paixão pela Copa.",
    price: 44.90,
    size: "Único",
    color: "Colorido",
    image: "assets/img/Outros/album-figurinhas.jpg",
    stock: 35
  },
  {
    id: "jaqueta-selecao-copa-2026",
    name: "Jaqueta da Seleção Copa 2026",
    category: "Outros",
    description: "Jaqueta esportiva para usar antes dos jogos, em viagens ou no dia a dia.",
    price: 199.90,
    size: "P, M, G, GG",
    color: "Preto e vermelho",
    image: "assets/img/Outros/jaqueta-selecao.jpg",
    stock: 14
  }
];

let products = [];
let cart = [];
let filteredProducts = [];
let currentPage = 1;
const perPage = 6;
let paypalRendered = false;

function money(value) {
  return Number(value).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function loadProducts() {
  products = [...baseProducts];
}

function loadCart() {
  let storedCart = [];

  try {
    storedCart = JSON.parse(localStorage.getItem(STORAGE_CART)) || [];
  } catch {
    storedCart = [];
  }

  cart = storedCart.map(item => {
    const product = productById(item.id);
    if (!product) return null;

    const stock = Number(product.stock);
    const quantity = Math.min(Math.max(Number(item.quantity) || 1, 1), stock);
    if (stock <= 0 || quantity <= 0) return null;

    return {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      stock: product.stock
    };
  }).filter(Boolean);

  saveCart();
}

function saveCart() {
  localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
}

function productById(id) {
  return products.find(product => product.id === id);
}

function addToCart(productId) {
  const product = productById(productId);
  if (!product) return;

  const item = cart.find(cartItem => cartItem.id === productId);
  const currentQuantity = item ? item.quantity : 0;

  if (currentQuantity >= Number(product.stock)) {
    alert("Não tem mais quantidade disponível desse produto.");
    return;
  }

  if (item) {
    item.name = product.name;
    item.price = product.price;
    item.image = product.image;
    item.stock = product.stock;
    item.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      stock: product.stock
    });
  }

  saveCart();
  renderCart();
  abrirCarrinho();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

function changeQuantity(productId, change) {
  const item = cart.find(cartItem => cartItem.id === productId);
  if (!item) return;

  const nextQuantity = item.quantity + change;
  if (nextQuantity <= 0) {
    removeFromCart(productId);
    return;
  }

  if (nextQuantity > Number(item.stock)) {
    alert("Quantidade maior que o estoque disponível.");
    return;
  }

  item.quantity = nextQuantity;
  saveCart();
  renderCart();
}

function cartTotal() {
  return cart.reduce((total, item) => total + Number(item.price) * Number(item.quantity), 0);
}

function cartCount() {
  return cart.reduce((total, item) => total + Number(item.quantity), 0);
}

function renderCart() {
  const cartList = document.getElementById("cartList");
  const totalElement = document.getElementById("cartTotal");
  const badge = document.getElementById("cartBadge");

  if (badge) badge.textContent = cartCount();
  if (totalElement) totalElement.textContent = money(cartTotal());
  if (!cartList) return;

  if (cart.length === 0) {
    cartList.innerHTML = `<li class="empty-cart">Seu carrinho ainda está vazio.</li>`;
    return;
  }

  cartList.innerHTML = cart.map(item => `
    <li class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>R$ ${money(item.price * item.quantity)}</p>
        <div class="quantity-row" aria-label="Alterar quantidade de ${item.name}">
          <button class="qty-btn" type="button" onclick="changeQuantity('${item.id}', -1)" aria-label="Diminuir quantidade">−</button>
          <strong>${item.quantity}</strong>
          <button class="qty-btn" type="button" onclick="changeQuantity('${item.id}', 1)" aria-label="Aumentar quantidade">+</button>
          <button class="remove-btn" type="button" onclick="removeFromCart('${item.id}')">Remover</button>
        </div>
      </div>
    </li>
  `).join("");
}

function abrirCarrinho() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (drawer) {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }
  if (overlay) overlay.classList.add("open");
}

function fecharCarrinho() {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");
  if (drawer) {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  }
  if (overlay) overlay.classList.remove("open");
}

function shortDescription(text) {
  return text.length > 98 ? `${text.substring(0, 98)}...` : text;
}

function applyFilters() {
  const search = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const category = document.getElementById("categoryFilter")?.value || "Todos";

  filteredProducts = products.filter(product => {
    const matchesSearch = [product.name, product.description, product.category, product.color, product.size]
      .join(" ")
      .toLowerCase()
      .includes(search);
    const matchesCategory = category === "Todos" || product.category === category;
    return matchesSearch && matchesCategory;
  });

  currentPage = 1;
  renderProducts();
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const pageInfo = document.getElementById("pageInfo");
  const prevButton = document.getElementById("prevPage");
  const nextButton = document.getElementById("nextPage");
  if (!grid) return;

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * perPage;
  const visibleProducts = filteredProducts.slice(start, start + perPage);

  if (visibleProducts.length === 0) {
    grid.innerHTML = `<div class="empty-state"><h3>Nenhum produto encontrado</h3><p>Tente pesquisar outro nome ou mudar a categoria.</p></div>`;
  } else {
    grid.innerHTML = visibleProducts.map(product => `
      <article class="product-card">
        <div class="product-inner">
          <div class="product-img-wrap">
            <span class="badge-category">${product.category}</span>
            <span class="badge-stock">${product.stock} un.</span>
            <img class="product-img" src="${product.image}" alt="${product.name}" onerror="this.src='assets/img/Camisas/camisa-brasil.jpg'">
          </div>
          <div class="product-info">
            <h3>${product.name}</h3>
            <p>${shortDescription(product.description)}</p>
            <div class="product-meta">
              <span><strong>Tamanho:</strong> ${product.size}</span>
              <span><strong>Cor:</strong> ${product.color}</span>
            </div>
            <strong class="price">R$ ${money(product.price)}</strong>
            <div class="card-actions">
              <button class="btn-outline-neon small-btn" type="button" onclick="openProductDetails('${product.id}')">Ver detalhes</button>
              <button class="btn-neon small-btn" type="button" onclick="addToCart('${product.id}')">Adicionar ao carrinho</button>
            </div>
          </div>
        </div>
      </article>
    `).join("");
  }

  if (pageInfo) pageInfo.textContent = `Página ${currentPage} de ${totalPages}`;
  if (prevButton) prevButton.disabled = currentPage <= 1;
  if (nextButton) nextButton.disabled = currentPage >= totalPages;
}

function openProductDetails(productId) {
  const product = productById(productId);
  if (!product) return;

  document.getElementById("modalProductTitle").textContent = product.name;
  document.getElementById("modalCategory").textContent = product.category;
  document.getElementById("modalProductImage").src = product.image;
  document.getElementById("modalProductImage").alt = product.name;
  document.getElementById("modalProductDescription").textContent = product.description;
  document.getElementById("modalProductPrice").textContent = money(product.price);
  document.getElementById("modalProductSize").textContent = product.size;
  document.getElementById("modalProductColor").textContent = product.color;
  document.getElementById("modalProductStock").textContent = product.stock;
  document.getElementById("modalAddButton").onclick = () => addToCart(product.id);

  if (window.bootstrap) {
    const modal = new bootstrap.Modal(document.getElementById("productModal"));
    modal.show();
  }
}

function setupFilters() {
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const clearFilters = document.getElementById("clearFilters");
  const prevButton = document.getElementById("prevPage");
  const nextButton = document.getElementById("nextPage");
  const chips = document.querySelectorAll(".chip");

  if (searchInput) searchInput.addEventListener("input", applyFilters);
  if (categoryFilter) categoryFilter.addEventListener("change", () => {
    chips.forEach(chip => chip.classList.toggle("active", chip.dataset.category === categoryFilter.value));
    applyFilters();
  });

  if (clearFilters) {
    clearFilters.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (categoryFilter) categoryFilter.value = "Todos";
      chips.forEach(chip => chip.classList.toggle("active", chip.dataset.category === "Todos"));
      applyFilters();
    });
  }

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(item => item.classList.remove("active"));
      chip.classList.add("active");
      if (categoryFilter) categoryFilter.value = chip.dataset.category;
      applyFilters();
    });
  });

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage -= 1;
        renderProducts();
      }
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
      if (currentPage < totalPages) {
        currentPage += 1;
        renderProducts();
      }
    });
  }
}

function setupProductForm() {
  const form = document.getElementById("productForm");
  const resetButton = document.getElementById("resetProducts");
  const message = document.getElementById("formMessage");

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      const customProducts = JSON.parse(localStorage.getItem(STORAGE_PRODUCTS)) || [];
      const product = {
        id: `custom-${Date.now()}`,
        name: document.getElementById("productName").value.trim(),
        category: document.getElementById("productCategory").value,
        description: document.getElementById("productDescription").value.trim(),
        price: Number(document.getElementById("productPrice").value),
        size: document.getElementById("productSize").value.trim(),
        color: document.getElementById("productColor").value.trim(),
        stock: Number(document.getElementById("productStock").value),
        image: document.getElementById("productImage").value.trim()
      };

      customProducts.push(product);
      localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(customProducts));
      form.reset();

      if (message) {
        message.textContent = "Produto cadastrado localmente. O catálogo oficial da página inicial permanece fixo com 30 produtos.";
      }
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", () => {
      const confirmReset = confirm("Deseja apagar todos os produtos cadastrados por você?");
      if (!confirmReset) return;
      localStorage.removeItem(STORAGE_PRODUCTS);
      if (message) message.textContent = "Produtos personalizados apagados.";
    });
  }
}

function renderPayPal() {
  const container = document.getElementById("paypal-button-container");
  if (!container || paypalRendered) return;

  if (!window.paypal) {
    container.innerHTML = `<p class="paypal-note">Botão PayPal não carregou. Verifique a internet ou o Client ID.</p>`;
    return;
  }

  paypalRendered = true;
  paypal.Buttons({
    createOrder: (data, actions) => {
      const total = cartTotal();
      if (total <= 0) {
        alert("Adicione pelo menos um produto antes de pagar.");
        return Promise.reject(new Error("Carrinho vazio"));
      }

      return actions.order.create({
        purchase_units: [{
          description: "Compra no catálogo Copa 2026",
          amount: {
            currency_code: "BRL",
            value: total.toFixed(2)
          }
        }]
      });
    },
    onApprove: (data, actions) => {
      return actions.order.capture().then(details => {
        const buyerName = details?.payer?.name?.given_name || "cliente";
        alert(`Pagamento aprovado com sucesso, ${buyerName}!`);
        cart = [];
        saveCart();
        renderCart();
        fecharCarrinho();
      });
    },
    onCancel: () => {
      alert("Pagamento cancelado pelo cliente.");
    },
    onError: err => {
      console.error("Erro no PayPal:", err);
      alert("Ocorreu um erro no pagamento. Confira o Client ID ou tente novamente.");
    }
  }).render("#paypal-button-container");
}

function startHome() {
  loadProducts();
  loadCart();
  filteredProducts = [...products];
  setupFilters();
  renderProducts();
  renderCart();
  renderPayPal();
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "home") startHome();
  if (page === "cadastro") setupProductForm();
});
