/* =========================================================
   OFERTAS ESPECIALES DE DICIEMBRE (inicio)
   Paquetes promocionales de temporada, independientes del
   catálogo normal de productos. Cada una usa su propia imagen
   promocional (diseño de la campaña de diciembre).
========================================================= */
const OFFERS = [
  {
    id: 1,
    label: "Oferta #1",
    price: 550,
    imagen: "images/ofertas/oferta-1.jpg",
    items: [
      "1 Banda de pedal",
      "1 Banda para ejercitar brazos"
    ]
  },
  {
    id: 2,
    label: "Oferta #2",
    badge: "Ideal para regalar · 2x",
    price: 790,
    imagen: "images/ofertas/oferta-2.jpg",
    items: [
      "2 Bandas de pedal",
      "2 Bandas para ejercitar brazos Gratis"
    ]
  },
  {
    id: 3,
    label: "Oferta #3",
    subLabel: "Kit #3",
    price: 650,
    imagen: "images/ofertas/oferta-3.jpg",
    items: [
      "1 Banda de pedal",
      "1 Banda para ejercitar los brazos",
      "1 Banda para ejercitar las piernas"
    ]
  },
  {
    id: 4,
    label: "Oferta #4",
    badge: "Set Completo",
    price: 1099,
    imagen: "images/ofertas/oferta-4.jpg",
    items: [
      "1 Banda de pedal",
      "1 Banda para ejercitar brazos",
      "1 Banda para ejercitar piernas",
      "1 Alfombra de ejercicio"
    ]
  }
];

/* Nombre legible de la oferta para el mensaje de Telegram y la fila de
   Google Sheets (reutiliza el mismo campo "producto" que ya guarda el
   backend para los pedidos del catálogo normal). */
function offerFullName(offer) {
  const prefix = offer.subLabel ? `${offer.label} (${offer.subLabel})` : offer.label;
  return `${prefix}: ${offer.items.join(" + ")}`;
}

function renderOfferCards() {
  const grid = document.getElementById("offers-grid");
  if (!grid) return;

  grid.innerHTML = OFFERS.map(offer => `
    <div class="offer-card ${offer.badge ? "featured" : ""}">
      ${offer.badge ? `<span class="offer-card-badge">${offer.badge}</span>` : ""}
      <button type="button" onclick="selectOffer(${offer.id})" class="offer-card-media-btn" aria-label="Pedir ${offer.label}">
        <img src="${offer.imagen}" alt="${offer.label}: ${offer.items.join(", ")}" class="offer-card-media">
      </button>
      <div class="offer-card-body">
        <p class="offer-card-number">${offer.label}</p>
        ${offer.subLabel ? `<p class="offer-card-sublabel">${offer.subLabel}</p>` : ""}
        <p class="offer-card-price">${formatL(offer.price)}</p>
        <ul class="offer-card-items">
          ${offer.items.map(item => `<li>${item}</li>`).join("")}
        </ul>
        <span class="offer-card-shipping">🚚 Envío Gratis</span>
        <button type="button" onclick="selectOffer(${offer.id})" class="offer-card-cta">Pedir esta oferta</button>
      </div>
    </div>
  `).join("");
}

/* =========================================================
   FORMULARIO DE PEDIDO (seccion embebida, no modal)
========================================================= */
function populateOfferSelect() {
  const select = document.getElementById("field-offer");
  select.innerHTML = OFFERS.map(offer => `
    <option value="${offer.id}">${offer.label}${offer.subLabel ? " - " + offer.subLabel : ""} — ${formatL(offer.price)}</option>
  `).join("");
}

function updateOfferSummary() {
  const select = document.getElementById("field-offer");
  const offer = OFFERS.find(o => o.id === parseInt(select.value, 10));
  if (!offer) return;

  document.getElementById("summary-offer-label").textContent =
    offer.label + (offer.subLabel ? ` (${offer.subLabel})` : "");
  document.getElementById("summary-total").textContent = formatL(offer.price);
}

/* Selecciona la oferta en el formulario y baja suavemente hasta él.
   Llamado desde el botón "Pedir esta oferta" de cada tarjeta. */
function selectOffer(offerId) {
  const select = document.getElementById("field-offer");
  select.value = offerId;
  updateOfferSummary();
  document.getElementById("pedido").scrollIntoView({ behavior: "smooth", block: "start" });
}

async function handleOffersFormSubmit(e) {
  e.preventDefault();

  const { valid, nameEl, addressEl, referenceEl } = validateOrderForm();
  if (!valid) return;

  const offerSelect = document.getElementById("field-offer");
  const offer = OFFERS.find(o => o.id === parseInt(offerSelect.value, 10));
  if (!offer) return;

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

  const offerName = offerFullName(offer);

  try {
    const response = await fetch(ORDER_ENDPOINT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        producto: offerName,
        cantidad: 1,
        total: offer.price,
        nombre: customer.name,
        telefono: customer.phone,
        departamento: customer.department,
        municipio: customer.municipality,
        direccion: fullAddress
      })
    });
    if (!response.ok) throw new Error("La hoja de pedidos respondió con un error.");

    document.getElementById("success-product").textContent = offerName;
    document.getElementById("success-name").textContent = customer.name;
    document.getElementById("success-phone").textContent = customer.phone;
    document.getElementById("success-location").textContent = `${customer.municipality}, ${customer.department}`;
    document.getElementById("success-total").textContent = formatL(offer.price);

    document.getElementById("order-form-wrapper").classList.add("hidden");
    document.getElementById("view-success").classList.remove("hidden");
    document.getElementById("view-success").scrollIntoView({ behavior: "smooth", block: "start" });

    form.reset();
    municipalitySelect.disabled = true;
    offerSelect.value = offer.id;
  } catch (err) {
    const whatsappUrl = buildOrderWhatsAppMessage({ title: offerName }, { qty: 1 }, offer.price, customer);
    errorEl.innerHTML = `No pudimos enviar tu pedido automáticamente. Por favor intenta de nuevo o <a href="${whatsappUrl}" target="_blank" rel="noopener" class="underline font-bold">complétalo por WhatsApp</a>.`;
    errorEl.classList.remove("hidden");
  } finally {
    submitBtn.disabled = false;
    submitBtn.querySelector("span").textContent = "CONFIRMAR Y PAGAR AL RECIBIR (EFECTIVO)";
  }
}

function initOffers() {
  renderOfferCards();
  populateOfferSelect();
  updateOfferSummary();

  document.getElementById("field-offer").addEventListener("change", updateOfferSummary);

  /* Select de departamentos (mismo comportamiento que en la página de producto) */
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

  form.addEventListener("submit", handleOffersFormSubmit);
}
