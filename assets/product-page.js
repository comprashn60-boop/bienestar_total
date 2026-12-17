/* =========================================================
   PAGINA DEDICADA DE PRODUCTO (/producto/:id)
   Pensada como landing page individual para anuncios (Meta Ads).
========================================================= */
const CATEGORY_LABELS = {
  "FITNESS": "Fitness",
  "SUPLEMENTOS": "Suplementos",
  "BIENESTAR CORPORAL": "Bienestar Corporal"
};

function renderStars(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

function renderGallery(product) {
  const images = (product.imagenes && product.imagenes.length ? product.imagenes : [product.imagen]);
  const mainImg = document.getElementById("main-image");
  mainImg.src = images[0];
  mainImg.alt = product.title;

  const thumbRow = document.getElementById("thumbnail-row");
  if (images.length <= 1) {
    thumbRow.innerHTML = "";
    return;
  }

  thumbRow.innerHTML = images.map((src, i) => `
    <button type="button" onclick="document.getElementById('main-image').src='${src}'; document.querySelectorAll('.thumb-img').forEach(el => el.classList.remove('active')); this.querySelector('img').classList.add('active');"
      class="rounded-lg overflow-hidden border-2 ${i === 0 ? 'border-primary' : 'border-transparent'}">
      <img src="${src}" alt="${product.title} ${i + 1}" class="thumb-img w-full aspect-square object-cover ${i === 0 ? 'active' : ''}">
    </button>
  `).join("");
}

/* Muestra todas las fotos del producto, grandes y una debajo de otra,
   como una mini landing page al estilo Shopify. Si solo hay una foto,
   la sección igual se muestra con esa única imagen. */
function renderGallerySequence(product) {
  const images = (product.imagenes && product.imagenes.length ? product.imagenes : [product.imagen]);
  document.getElementById("gallery-sequence").innerHTML = images.map((src, i) => `
    <img src="${src}" alt="${product.title} ${i + 1}" class="gallery-sequence-img cursor-zoom-in" onclick="openLightbox('${src}', '${product.title.replace(/'/g, "\\'")}')">
  `).join("");
}

function renderReviews(product) {
  const reviews = getProductReviews(product);
  document.getElementById("reviews-grid").innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-stars">${renderStars(r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <p class="review-name">${r.name}</p>
    </div>
  `).join("");
}

/* Lee el ID del producto de forma robusta: Netlify reescribe /producto/:id
   hacia este archivo SIN cambiar la URL visible en el navegador, así que
   location.search nunca trae "?id=". Por eso se busca primero en el path
   (/producto/5) y se usa el query string (?id=5) solo como respaldo para
   cuando la página se abre directamente como producto.html?id=5. */
function getRequestedProductId() {
  const pathMatch = location.pathname.match(/\/producto\/(\d+)/);
  if (pathMatch) return parseInt(pathMatch[1], 10);
  return parseInt(new URLSearchParams(location.search).get("id"), 10);
}

/* Producto con selector de ofertas: cada oferta trae su propia foto,
   precio y lista de contenido ("items"), en vez de los campos fijos
   de un producto normal (imagenes/description/promo/benefits). */
let currentOfferForProduct = null;

function renderOfferSelector(product) {
  const container = document.getElementById("offer-selector");
  container.innerHTML = product.offers.map(offer => `
    <button type="button" onclick="selectProductOffer(${offer.id})"
      class="offer-select-card ${offer.id === currentOfferForProduct.id ? "selected" : ""}">
      ${offer.badge ? `<span class="offer-select-badge">${offer.badge}</span>` : ""}
      <img src="${offer.imagen}" alt="${offer.label}" class="offer-select-img">
      <p class="offer-select-label">${offer.label}${offer.subLabel ? " · " + offer.subLabel : ""}</p>
      <p class="offer-select-price">${formatL(offer.price)}</p>
    </button>
  `).join("");
}

/* Texto "Oferta #N (SubLabel - L. 0.00)" usado en el mensaje de ayuda
   por WhatsApp (ej. "Oferta #4 (Set Completo - L. 1,099.00)"). */
function offerWhatsAppDetail(offer) {
  const inner = offer.subLabel ? `${offer.subLabel} - ${formatL(offer.price)}` : formatL(offer.price);
  return `${offer.label} (${inner})`;
}

function applyOfferToProductPage(product, offer) {
  currentOfferForProduct = offer;

  document.getElementById("main-image").src = offer.imagen;
  document.getElementById("main-image").alt = `${product.title} - ${offer.label}`;
  document.getElementById("product-original-price").textContent = "";
  document.getElementById("product-price").textContent = formatL(offer.price);

  document.getElementById("product-benefits").innerHTML = offer.items.map(item => `
    <li class="flex items-start gap-2 text-sm text-slate-600">
      <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
      <span>${item}</span>
    </li>
  `).join("");

  document.getElementById("modal-product-thumb").src = offer.imagen;
  document.getElementById("modal-product-thumb").alt = `${product.title} - ${offer.label}`;
  document.getElementById("modal-product-title").textContent = `${product.title} — ${offer.label}`;
  document.getElementById("modal-product-original-price").textContent = "";
  document.getElementById("modal-product-price").textContent = formatL(offer.price);

  renderOfferSelector(product);

  document.getElementById("summary-qty-label").textContent = offer.label + (offer.subLabel ? ` (${offer.subLabel})` : "");
  document.getElementById("summary-unit-total").textContent = formatL(offer.price);
  document.getElementById("summary-discount-row").classList.add("hidden");
  document.getElementById("summary-total").textContent = formatL(offer.price);

  const whatsappHelpLink = document.getElementById("whatsapp-help-link");
  const message = `Hola, quiero información de la ${offerWhatsAppDetail(offer)} de ${product.title}`;
  whatsappHelpLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function selectProductOffer(offerId) {
  const offer = currentProduct.offers.find(o => o.id === offerId);
  if (offer) applyOfferToProductPage(currentProduct, offer);
}

/* =========================================================
   RUTINAS: seccion persuasiva, solo en productos que la definen
========================================================= */
function renderRoutines(product) {
  const section = document.getElementById("routines-section");
  if (!product.routines || !product.routines.length) {
    section.classList.add("hidden");
    return;
  }

  document.getElementById("routines-grid").innerHTML = product.routines.map(r => `
    <figure class="routine-card">
      <button type="button" class="routine-img-btn" onclick="openLightbox('${r.imagen}', '${r.title.replace(/'/g, "\\'")}')" aria-label="Ver ${r.title} en grande">
        <img src="${r.imagen}" alt="${r.title}" class="routine-img" loading="lazy">
      </button>
      <figcaption class="routine-caption">
        <p class="routine-title">${r.title}</p>
        <p class="routine-desc">${r.description}</p>
      </figcaption>
    </figure>
  `).join("");

  section.classList.remove("hidden");
}

/* Lleva al cliente de vuelta al selector de ofertas / botón de pedido,
   llamado desde el CTA de la sección de rutinas. */
function scrollToOrderArea() {
  const target = document.getElementById("offer-selector-wrapper") || document.getElementById("product-main");
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function initProductPage() {
  const productId = getRequestedProductId();
  const product = products.find(p => p.id === productId);

  if (!product) {
    document.getElementById("not-found").classList.remove("hidden");
    return;
  }

  currentProduct = product;
  currentQtyIndex = 0;

  document.getElementById("product-main").classList.remove("hidden");

  /* Metadatos de la página */
  document.title = `${product.title} — Bienestar Total`;
  document.getElementById("page-description").setAttribute("content", product.description || product.title);

  /* Info del producto */
  document.getElementById("product-category-label").textContent = CATEGORY_LABELS[product.category] || "";
  document.getElementById("product-title").textContent = product.title;
  document.getElementById("product-description").textContent = product.description || "";
  document.getElementById("product-badge").textContent = product.badge;

  const promoEl = document.getElementById("product-promo");
  if (product.promo) {
    promoEl.textContent = product.promo;
    promoEl.classList.remove("hidden");
  } else {
    promoEl.classList.add("hidden");
  }

  if (product.offers && product.offers.length) {
    /* Producto con selector de ofertas: oculta la galería de miniaturas y
       la secuencia de fotos (cada oferta ya muestra su propia imagen en
       el selector) y el selector de cantidad (cada oferta es un paquete
       fijo, no se multiplica por unidades). */
    document.getElementById("thumbnail-row").innerHTML = "";
    document.getElementById("gallery-sequence-section").classList.add("hidden");
    document.getElementById("gallery-sequence").innerHTML = "";
    document.getElementById("offer-selector-wrapper").classList.remove("hidden");
    document.getElementById("offer-select-hint").classList.remove("hidden");
    document.getElementById("whatsapp-help-link").classList.remove("hidden");
    document.getElementById("qty-selector-wrapper").classList.add("hidden");
    document.getElementById("modal-product-promo").classList.add("hidden");
    document.getElementById("faq-section").classList.remove("hidden");
    document.getElementById("product-main").classList.add("product-offers-mode");

    applyOfferToProductPage(product, product.offers[0]);
  } else {
    /* Producto normal: galería, precio fijo y beneficios estáticos */
    document.getElementById("product-original-price").textContent = formatL(product.originalPrice);
    document.getElementById("product-price").textContent = formatL(product.price);

    const images = (product.imagenes && product.imagenes.length ? product.imagenes : [product.imagen]);
    document.getElementById("modal-product-thumb").src = images[0];
    document.getElementById("modal-product-thumb").alt = product.title;
    document.getElementById("modal-product-title").textContent = product.title;
    document.getElementById("modal-product-original-price").textContent = formatL(product.originalPrice);
    document.getElementById("modal-product-price").textContent = formatL(product.price);

    const modalPromoEl = document.getElementById("modal-product-promo");
    if (product.promo) {
      modalPromoEl.textContent = product.promo;
      modalPromoEl.classList.remove("hidden");
    } else {
      modalPromoEl.classList.add("hidden");
    }

    document.getElementById("product-benefits").innerHTML = product.benefits.map(b => `
      <li class="flex items-start gap-2 text-sm text-slate-600">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
        <span>${b}</span>
      </li>
    `).join("");

    renderGallery(product);
    renderGallerySequence(product);
  }

  renderReviews(product);
  renderRoutines(product);

  /* Select de departamentos */
  departmentSelect = document.getElementById("field-department");
  municipalitySelect = document.getElementById("field-municipality");

  Object.keys(HONDURAS).forEach(dept => {
    const opt = document.createElement("option");
    opt.value = dept;
    opt.textContent = dept;
    departmentSelect.appendChild(opt);
  });

  departmentSelect.addEventListener("change", () => {
    const dept = departmentSelect.value;
    municipalitySelect.innerHTML = '<option value="" disabled selected>Selecciona...</option>';
    if (dept && HONDURAS[dept]) {
      municipalitySelect.disabled = false;
      HONDURAS[dept].forEach(m => {
        const opt = document.createElement("option");
        opt.value = m;
        opt.textContent = m;
        municipalitySelect.appendChild(opt);
      });
    } else {
      municipalitySelect.disabled = true;
    }
  });

  /* Lightbox */
  lightboxOverlay = document.getElementById("lightbox-overlay");
  lightboxImg = document.getElementById("lightbox-img");
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!lightboxOverlay.classList.contains("hidden")) closeLightbox();
    else if (!document.getElementById("modal-overlay").classList.contains("hidden")) closeOrderModal();
  });

  /* Formulario de pedido */
  form = document.getElementById("order-form");
  phoneInput = document.getElementById("field-phone");

  phoneInput.addEventListener("input", () => {
    let digits = phoneInput.value.replace(/\D/g, "").slice(0, 8);
    if (digits.length > 4) {
      phoneInput.value = digits.slice(0, 4) + "-" + digits.slice(4);
    } else {
      phoneInput.value = digits;
    }
  });

  if (!product.offers) {
    renderQtySelector();
    updateOrderSummary();
  }

  form.addEventListener("submit", handleProductPageOrderSubmit);
}

/* Abre el modal de pedido (botón "¡HACER PEDIDO AHORA!"). Los datos del
   producto ya están cargados en el modal desde initProductPage(), así que
   solo falta mostrarlo con su vista de formulario. */
function openOrderModal() {
  document.getElementById("view-order-form").classList.remove("hidden");
  document.getElementById("view-success").classList.add("hidden");

  const overlayEl = document.getElementById("modal-overlay");
  const panelEl = document.getElementById("modal-panel");
  overlayEl.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    overlayEl.classList.remove("opacity-0");
    panelEl.classList.remove("opacity-0", "translate-y-6", "sm:scale-95");
  });
}

function closeOrderModal() {
  const overlayEl = document.getElementById("modal-overlay");
  const panelEl = document.getElementById("modal-panel");
  overlayEl.classList.add("opacity-0");
  panelEl.classList.add("opacity-0", "translate-y-6", "sm:scale-95");
  document.body.style.overflow = "";
  setTimeout(() => overlayEl.classList.add("hidden"), 250);
}

async function handleProductPageOrderSubmit(e) {
  e.preventDefault();

  const { valid, nameEl, addressEl, referenceEl } = validateOrderForm();
  if (!valid) return;

  let qty, finalTotal, orderLabel;
  if (currentProduct.offers) {
    qty = 1;
    finalTotal = currentOfferForProduct.price;
    const offerDetail = currentOfferForProduct.subLabel
      ? `${currentOfferForProduct.label} (${currentOfferForProduct.subLabel})`
      : currentOfferForProduct.label;
    orderLabel = `${currentProduct.title} - ${offerDetail}: ${currentOfferForProduct.items.join(" + ")}`;
  } else {
    const tier = QTY_TIERS[currentQtyIndex];
    qty = tier.qty;
    const unitTotal = currentProduct.price * tier.qty;
    finalTotal = unitTotal - (tier.discountAmount || 0);
    orderLabel = currentProduct.title;
  }

  const customer = {
    name: nameEl.value.trim(),
    phone: phoneInput.value.trim(),
    department: departmentSelect.value,
    municipality: municipalitySelect.value,
    address: addressEl.value.trim(),
    reference: referenceEl.value.trim()
  };

  const errorEl = document.getElementById("order-submit-error");
  const submitBtn = document.getElementById("submit-order-btn");
  errorEl.classList.add("hidden");
  submitBtn.disabled = true;
  submitBtn.querySelector("span").textContent = "Enviando pedido...";

  const fullAddress = customer.reference
    ? `${customer.address} (Referencia: ${customer.reference})`
    : customer.address;

  try {
    const response = await fetch(ORDER_ENDPOINT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        producto: orderLabel,
        cantidad: qty,
        total: finalTotal,
        nombre: customer.name,
        telefono: customer.phone,
        departamento: customer.department,
        municipio: customer.municipality,
        direccion: fullAddress
      })
    });
    if (!response.ok) throw new Error("La hoja de pedidos respondió con un error.");

    document.getElementById("success-product").textContent = currentProduct.offers ? orderLabel : `${orderLabel} (x${qty})`;
    document.getElementById("success-name").textContent = customer.name;
    document.getElementById("success-phone").textContent = customer.phone;
    document.getElementById("success-location").textContent = `${customer.municipality}, ${customer.department}`;
    document.getElementById("success-total").textContent = formatL(finalTotal);

    document.getElementById("view-order-form").classList.add("hidden");
    document.getElementById("view-success").classList.remove("hidden");
    document.getElementById("modal-panel").scrollTo(0, 0);

    form.reset();
    municipalitySelect.disabled = true;
  } catch (err) {
    const whatsappUrl = buildOrderWhatsAppMessage({ title: orderLabel }, { qty }, finalTotal, customer);
    errorEl.innerHTML = `No pudimos enviar tu pedido automáticamente. Por favor intenta de nuevo o <a href="${whatsappUrl}" target="_blank" rel="noopener" class="underline font-bold">complétalo por WhatsApp</a>.`;
    errorEl.classList.remove("hidden");
  } finally {
    submitBtn.disabled = false;
    submitBtn.querySelector("span").textContent = "CONFIRMAR Y PAGAR AL RECIBIR (EFECTIVO)";
  }
}
