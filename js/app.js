/* Controla a interface e mantém o carrinho em um único objeto de estado. */
(() => {
  'use strict';

  const data = window.CHURRASQUINHO_DATA;
  const STORAGE_KEY = 'churrasquinho-do-cristo-cart-v1';
  const LAST_ORDER_KEY = 'churrasquinho-do-cristo-last-order-v1';
  const state = { cart: {}, customProducts: {}, category: 'todos', search: '', checkout: null, checkoutView: 'cart', toastTimer: null };
  const $ = (selector) => document.querySelector(selector);
  const formatMoney = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  const productById = (id) => data.products.find((product) => product.id === id) || state.customProducts[id];
  const cartCount = () => Object.values(state.cart).reduce((sum, quantity) => sum + quantity, 0);
  const cartTotal = () => Object.entries(state.cart).reduce((sum, [id, quantity]) => sum + (productById(id)?.price || 0) * quantity, 0);
  const productCartCount = (product) => Object.entries(state.cart).reduce((sum, [id, quantity]) => {
    const item = productById(id);
    return sum + (id === product.id || item?.baseBeverage === product.id ? quantity : 0);
  }, 0);
  const deliveryFee = () => $('#checkout-form [name="serviceType"]:checked')?.value === 'delivery' ? data.business.deliveryFee : 0;
  const orderTotal = () => cartTotal() + deliveryFee();
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

  function safeRead(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
  }

  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: state.cart, customProducts: state.customProducts })); } catch { showToast('Não foi possível salvar o pedido neste navegador.'); }
  }

  function loadCart() {
    const stored = safeRead(STORAGE_KEY);
    if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return;
    const items = stored.items && typeof stored.items === 'object' ? stored.items : stored;
    if (stored.customProducts && typeof stored.customProducts === 'object') state.customProducts = stored.customProducts;
    for (const [id, quantity] of Object.entries(items)) {
      if (productById(id) && Number.isInteger(quantity) && quantity > 0) state.cart[id] = quantity;
    }
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3000);
  }

  function renderCategories() {
    $('#category-tabs').innerHTML = data.categories.map((category) => `<button class="category-tab" type="button" data-category="${category.id}" aria-pressed="${state.category === category.id}">${category.label}</button>`).join('');
  }

  function renderProducts() {
    const query = state.search.trim().toLocaleLowerCase('pt-BR');
    const products = data.products.filter((product) => (state.category === 'todos' || product.category === state.category) && (!query || `${product.name} ${product.description}`.toLocaleLowerCase('pt-BR').includes(query)));
    $('#results-label').textContent = `${products.length} ${products.length === 1 ? 'item encontrado' : 'itens encontrados'}`;
    $('#product-grid').innerHTML = products.length ? products.map((product) => {
      const count = product.beverageType ? productCartCount(product) : state.cart[product.id] || 0;
      const category = data.categories.find((item) => item.id === product.category)?.label || '';
      const priceLabel = product.priceFrom ? `A partir de ${formatMoney(product.priceFrom)}` : formatMoney(product.price);
      const action = product.beverageType
        ? `<button class="add-button beverage-select-button" data-beverage="${product.beverageType}" type="button">Escolher ${product.beverageType === 'soda' ? 'sabor e tamanho' : 'sabor'}</button>${count ? `<small class="beverage-count">${count} ${count === 1 ? 'bebida' : 'bebidas'} no pedido</small>` : ''}`
        : count ? `<div class="product-quantity"><button type="button" data-product-quantity="${product.id}" data-delta="-1" aria-label="Diminuir ${product.name}">−</button><output>${count}</output><button type="button" data-product-quantity="${product.id}" data-delta="1" aria-label="Aumentar ${product.name}">+</button></div>` : `<button class="add-button" data-add="${product.id}" type="button" aria-label="Adicionar ${product.name} ao carrinho">+ Adicionar</button>`;
      return `<article class="product-card"><div class="product-image"><img src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async"><span class="product-category">${category}</span></div><div class="product-info"><h3>${product.name}</h3><p>${product.description}</p><div class="product-buy"><span class="product-price">${priceLabel}</span>${action}</div><button class="product-details-button" type="button" data-details="${product.id}">Ver detalhes</button></div></article>`;
    }).join('') : '<div class="empty-results">Não encontramos itens com essa busca. Tente outro nome ou categoria.</div>';
  }

  function updateCartUI() {
    const count = cartCount();
    const total = cartTotal();
    const bar = $('#mobile-cart-bar');
    bar.hidden = count === 0;
    $('#mobile-item-count').textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;
    $('#mobile-total').textContent = formatMoney(orderTotal());
    $('#repeat-order').hidden = !safeRead(LAST_ORDER_KEY);
    renderProducts();
    if ($('#order-dialog').open) renderOrder();
  }

  function changeQuantity(id, delta) {
    if (!productById(id)) return;
    const next = (state.cart[id] || 0) + delta;
    if (next > 0) state.cart[id] = next;
    else {
      delete state.cart[id];
      if (state.customProducts[id]) delete state.customProducts[id];
    }
    saveCart();
    updateCartUI();
  }

  function renderOrder() {
    const entries = Object.entries(state.cart).filter(([id, quantity]) => productById(id) && quantity > 0);
    const empty = entries.length === 0;
    $('#empty-order').hidden = !empty;
    $('#order-items').hidden = empty;
    $('#order-summary').hidden = empty;
    $('#dialog-footer').hidden = empty || state.checkoutView !== 'cart';
    $('#order-items').innerHTML = entries.map(([id, quantity]) => {
      const product = productById(id);
      return `<article class="order-item"><img class="order-item-image" src="${product.image}" alt=""><div><h3>${product.name}</h3>${product.custom ? `<small class="custom-description">${product.description}</small>` : ''}<small>${formatMoney(product.price)} cada</small><div class="quantity-controls"><button type="button" data-quantity="${id}" data-delta="-1" aria-label="Diminuir ${product.name}">−</button><output aria-label="Quantidade">${quantity}</output><button type="button" data-quantity="${id}" data-delta="1" aria-label="Aumentar ${product.name}">+</button><button type="button" class="remove-button" data-remove="${id}">Remover</button></div></div><strong class="order-item-total">${formatMoney(product.price * quantity)}</strong></article>`;
    }).join('');
    $('#subtotal-value').textContent = formatMoney(cartTotal());
    $('#delivery-fee-value').textContent = formatMoney(deliveryFee());
    $('#total-value').textContent = formatMoney(orderTotal());
    $('#cart-service-note').textContent = 'A taxa será calculada após escolher retirada ou entrega.';
  }

  function openOrder() {
    renderOrder();
    showCheckoutView('cart');
    $('#order-dialog').showModal();
  }

  function whatsappUrl(text = '') {
    return `https://wa.me/${data.business.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
  }

  function showCheckoutView(view) {
    state.checkoutView = view;
    $('#cart-view').hidden = view !== 'cart';
    $('#checkout-form').hidden = view !== 'form';
    $('#review-view').hidden = view !== 'review';
    $('#dialog-footer').hidden = view !== 'cart' || cartCount() === 0;
    $('#form-footer').hidden = view !== 'form';
    $('#review-footer').hidden = view !== 'review';
    const titles = { cart: 'Revise seu pedido', form: 'Seus dados e entrega', review: 'Confirme os dados do pedido' };
    $('#order-title').textContent = titles[view];
    $('#dialog-eyebrow').textContent = view === 'cart' ? 'Seu carrinho' : view === 'form' ? 'Finalizar pedido' : 'Revisão final';
  }

  function updateServiceFields() {
    const isDelivery = $('#checkout-form [name="serviceType"][value="delivery"]').checked;
    $('#delivery-fields').hidden = !isDelivery;
    $('#pickup-address').hidden = isDelivery;
    $('#checkout-form').querySelectorAll('[data-required-delivery]').forEach((input) => { input.required = isDelivery; });
    $('#delivery-fee-label').textContent = formatMoney(data.business.deliveryFee);
    $('#delivery-fee-form').textContent = formatMoney(data.business.deliveryFee);
    renderOrder();
    $('#mobile-total').textContent = formatMoney(orderTotal());
  }

  function showValidationErrors() {
    const form = $('#checkout-form');
    form.querySelectorAll('.field-error').forEach((node) => { node.textContent = ''; });
    form.querySelectorAll('[aria-invalid="true"]').forEach((node) => node.removeAttribute('aria-invalid'));
    const requiredInputs = [...form.querySelectorAll('input[required]')];
    const phone = form.elements.customerPhone;
    const phoneDigits = phone.value.replace(/\D/g, '');
    if (phone.value.trim() && (phoneDigits.length < 8 || phoneDigits.length > 15)) phone.setCustomValidity('Informe um telefone com DDD.');
    else phone.setCustomValidity('');
    const invalid = requiredInputs.filter((input) => !input.checkValidity());
    invalid.forEach((input) => {
      input.setAttribute('aria-invalid', 'true');
      const error = form.querySelector(`[data-error="${input.name}"]`);
      if (error) error.textContent = input.validationMessage || 'Este campo é obrigatório.';
    });
    if (invalid.length) { invalid[0].focus(); invalid[0].reportValidity(); return false; }
    return true;
  }

  function customerFromForm() {
    const values = new FormData($('#checkout-form'));
    return Object.fromEntries(values.entries());
  }

  function renderReview(customer) {
    const isDelivery = customer.serviceType === 'delivery';
    $('#review-customer').innerHTML = `<div class="review-block"><strong>Cliente</strong><p>${escapeHtml(customer.customerName)}</p><p>${escapeHtml(customer.customerPhone)}</p></div>`;
    $('#review-items').innerHTML = Object.entries(state.cart).filter(([id, quantity]) => productById(id) && quantity > 0).map(([id, quantity]) => {
      const product = productById(id);
      return `<div class="review-item"><span>${escapeHtml(product.name)} × ${quantity}${product.custom ? `<small>${escapeHtml(product.description)}</small>` : ''}<small>${formatMoney(product.price)} cada</small></span><strong>${formatMoney(product.price * quantity)}</strong></div>`;
    }).join('');
    const deliveryAddress = [
      `Rua: ${customer.street}`,
      `Número: ${customer.houseNumber}`,
      `Bairro: ${customer.neighborhood}`,
      `Referência: ${customer.reference}`,
      customer.complement ? `Complemento: ${customer.complement}` : ''
    ].filter(Boolean).map(escapeHtml).join('<br>');
    $('#review-service').innerHTML = `<div class="review-block"><strong>Atendimento: ${isDelivery ? 'Entrega em casa' : 'Retirada no local'}</strong>${isDelivery ? `<p>${deliveryAddress}</p>` : `<p>${escapeHtml(data.business.address)}</p>`}</div>`;
    $('#review-subtotal').textContent = formatMoney(cartTotal());
    $('#review-fee').textContent = formatMoney(isDelivery ? data.business.deliveryFee : 0);
    $('#review-total').textContent = formatMoney(cartTotal() + (isDelivery ? data.business.deliveryFee : 0));
  }

  function buildOrderMessage(customer) {
    const isDelivery = customer.serviceType === 'delivery';
    const lines = Object.entries(state.cart).filter(([id, quantity]) => productById(id) && quantity > 0).map(([id, quantity]) => {
      const product = productById(id);
      return `- ${product.name}${product.custom ? `\n  Composição: ${product.description}` : ''}\n  Quantidade: ${quantity}\n  Valor unitário: ${formatMoney(product.price)}\n  Subtotal: ${formatMoney(product.price * quantity)}`;
    });
    const address = isDelivery
      ? `Rua: ${customer.street}\nNúmero: ${customer.houseNumber}\nBairro: ${customer.neighborhood}\nReferência: ${customer.reference}\nComplemento: ${customer.complement || 'Não informado'}`
      : `Retirada no local: ${data.business.address}`;
    const fee = isDelivery ? data.business.deliveryFee : 0;
    return `CHURRASQUINHO DO CRISTO\n\nOlá! Gostaria de realizar um pedido.\n\nDADOS DO CLIENTE:\nNome: ${customer.customerName}\nTelefone: ${customer.customerPhone}\n\nPRODUTOS:\n${lines.join('\n\n')}\n\nATENDIMENTO:\n${isDelivery ? 'Entrega em casa' : 'Retirada no local'}\n\nENDEREÇO:\n${address}\n\nRESUMO FINANCEIRO:\nSubtotal: ${formatMoney(cartTotal())}\nTaxa de entrega: ${formatMoney(fee)}\nTOTAL: ${formatMoney(cartTotal() + fee)}`;
  }

  function checkStoreStatus() {
    const status = $('#store-status');
    const now = new Date();
    const day = now.getDay();
    const minutes = now.getHours() * 60 + now.getMinutes();
    const todaysHours = data.business.schedule.find((item) => item.day === day);
    let isOpen = false;
    const hasSchedule = data.business.schedule.length > 0;
    if (todaysHours?.open && todaysHours?.close) {
      const [openHour, openMinute] = todaysHours.open.split(':').map(Number);
      const [closeHour, closeMinute] = todaysHours.close.split(':').map(Number);
      const opening = openHour * 60 + openMinute;
      const closing = closeHour * 60 + closeMinute;
      isOpen = closing > opening ? minutes >= opening && minutes < closing : minutes >= opening || minutes < closing;
    }
    status.classList.toggle('is-open', isOpen);
    status.classList.toggle('is-closed', hasSchedule && !isOpen);
    status.innerHTML = `<span class="status-dot" aria-hidden="true"></span><span>${!hasSchedule ? 'Horário a confirmar' : `Loja ${isOpen ? 'aberta agora' : 'fechada agora'}`}</span>`;
  }

  function initializeBusiness() {
    const addressIsPlaceholder = data.business.address.startsWith('ENDEREÇO A PREENCHER');
    const hoursIsPlaceholder = data.business.hours.startsWith('HORÁRIO A PREENCHER');
    $('#address-value').textContent = addressIsPlaceholder ? 'Endereço a preencher pelo proprietário' : data.business.address;
    $('#pickup-address-value').textContent = addressIsPlaceholder ? 'Endereço a preencher pelo proprietário' : data.business.address;
    $('#hours-value').textContent = hoursIsPlaceholder ? 'Horário a preencher pelo proprietário' : data.business.hours;
    $('#owner-note').textContent = addressIsPlaceholder || hoursIsPlaceholder ? 'Endereço e horário oficiais precisam ser informados pelo proprietário.' : '';
    $('#contact-link').href = whatsappUrl();
    $('#contact-link').target = '_blank';
    $('#contact-link').rel = 'noopener noreferrer';
    checkStoreStatus();
    window.setInterval(checkStoreStatus, 60000);
  }

  function repeatLastOrder() {
    const last = safeRead(LAST_ORDER_KEY);
    if (!last || typeof last !== 'object') return;
    const items = last.items && typeof last.items === 'object' ? last.items : last;
    state.cart = {};
    state.customProducts = last.customProducts && typeof last.customProducts === 'object' ? last.customProducts : {};
    for (const [id, quantity] of Object.entries(items)) if (productById(id) && Number.isInteger(quantity) && quantity > 0) state.cart[id] = quantity;
    saveCart();
    updateCartUI();
    showToast('Seu último pedido foi recuperado. Confira antes de enviar.');
    openOrder();
  }

  $('#category-tabs').addEventListener('click', (event) => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    state.category = button.dataset.category;
    renderCategories();
    renderProducts();
  });
  $('#menu-search').addEventListener('input', (event) => { state.search = event.target.value; renderProducts(); });
  $('#product-grid').addEventListener('click', (event) => {
    const button = event.target.closest('[data-add]');
    const quantityButton = event.target.closest('[data-product-quantity]');
    const detailsButton = event.target.closest('[data-details]');
    if (button) {
      changeQuantity(button.dataset.add, 1);
      showToast('Produto adicionado ao carrinho!');
    }
    if (quantityButton) changeQuantity(quantityButton.dataset.productQuantity, Number(quantityButton.dataset.delta));
    if (detailsButton) {
      const product = productById(detailsButton.dataset.details);
      if (!product) return;
      $('#product-dialog-image').src = product.image;
      $('#product-dialog-image').alt = product.alt;
      $('#product-dialog-category').textContent = data.categories.find((item) => item.id === product.category)?.label || '';
      $('#product-dialog-title').textContent = product.name;
      $('#product-dialog-description').textContent = product.description;
      $('#product-dialog-price').textContent = product.priceFrom ? `A partir de ${formatMoney(product.priceFrom)}` : formatMoney(product.price);
      $('#product-dialog').showModal();
    }
  });
  function renderCustomPlateOptions() {
    const plate = data.customPlate;
    const optionsMarkup = (legend, ids, type, required = false) => `<fieldset class="custom-choice-group"><legend>${legend}</legend><div class="custom-option-list">${ids.map((id) => {
      const product = productById(id);
      return `<label class="custom-option"><input type="${type}" name="${type === 'radio' ? (legend.includes('proteína') ? 'plateProtein' : 'plateBase') : 'plateExtras'}" value="${id}" ${required ? 'required' : ''}><span>${product.name}</span><strong>${formatMoney(product.price)}</strong></label>`;
    }).join('')}</div></fieldset>`;
    $('#custom-plate-options').innerHTML = [
      optionsMarkup('Escolha 1 proteína', plate.proteinIds, 'radio', true),
      optionsMarkup('Escolha 1 base', plate.baseIds, 'radio', true),
      optionsMarkup(`Acompanhamentos extras (até ${plate.maxExtras})`, plate.extraIds, 'checkbox')
    ].join('');
    updateCustomPlateTotal();
  }

  function updateCustomPlateTotal() {
    const selected = [...$('#custom-plate-form').querySelectorAll('input:checked')].map((input) => productById(input.value)).filter(Boolean);
    $('#custom-plate-total').textContent = formatMoney(selected.reduce((sum, product) => sum + product.price, 0));
  }

  function openBeverageOptions(type) {
    state.activeBeverageType = type;
    const options = data.beverages;
    const isSoda = type === 'soda';
    const flavors = isSoda ? options.sodaFlavors : options.juiceFlavors;
    const flavorMarkup = `<fieldset class="custom-choice-group"><legend>Escolha o sabor</legend><div class="custom-option-list">${flavors.map((flavor) => `<label class="custom-option"><input type="radio" name="beverageFlavor" value="${flavor.id}" required><span>${flavor.name}</span></label>`).join('')}</div></fieldset>`;
    const sizeMarkup = isSoda ? `<fieldset class="custom-choice-group"><legend>Escolha o tamanho</legend><div class="custom-option-list">${options.sodaSizes.map((size) => `<label class="custom-option"><input type="radio" name="beverageSize" value="${size.id}" required><span>${size.label}</span><strong>${formatMoney(size.price)}</strong></label>`).join('')}</div></fieldset>` : '';
    $('#beverage-title').textContent = isSoda ? 'Escolha sabor e tamanho' : 'Escolha o sabor do suco';
    $('#beverage-options').innerHTML = flavorMarkup + sizeMarkup;
    $('#beverage-price').textContent = isSoda ? 'Selecione o sabor e o tamanho para ver o preço.' : `Preço: ${formatMoney(options.juicePrice)} por suco.`;
    $('#beverage-dialog').showModal();
  }

  function updateBeveragePrice() {
    if (state.activeBeverageType !== 'soda') return;
    const selectedSize = $('#beverage-form [name="beverageSize"]:checked');
    $('#beverage-price').textContent = selectedSize
      ? `Preço: ${formatMoney(data.beverages.sodaSizes.find((size) => size.id === selectedSize.value).price)}.`
      : 'Selecione o tamanho para ver o preço.';
  }

  $('#create-custom-plate').addEventListener('click', () => {
    renderCustomPlateOptions();
    $('#custom-plate-dialog').showModal();
  });
  $('#product-grid').addEventListener('click', (event) => {
    const beverageButton = event.target.closest('[data-beverage]');
    if (beverageButton) openBeverageOptions(beverageButton.dataset.beverage);
  });
  $('#close-custom-plate').addEventListener('click', () => $('#custom-plate-dialog').close());
  $('#custom-plate-dialog').addEventListener('click', (event) => { if (event.target === $('#custom-plate-dialog')) $('#custom-plate-dialog').close(); });
  $('#custom-plate-form').addEventListener('change', () => {
    $('#custom-extra-error').textContent = '';
    updateCustomPlateTotal();
  });
  $('#custom-plate-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = $('#custom-plate-form');
    if (!form.reportValidity()) return;
    const extras = [...form.querySelectorAll('[name="plateExtras"]:checked')];
    if (extras.length > data.customPlate.maxExtras) {
      $('#custom-extra-error').textContent = `Escolha no máximo ${data.customPlate.maxExtras} acompanhamentos extras.`;
      extras[data.customPlate.maxExtras].focus();
      return;
    }
    const selectedIds = [form.elements.plateProtein.value, form.elements.plateBase.value, ...extras.map((input) => input.value)];
    const selectedProducts = selectedIds.map(productById).filter(Boolean);
    const id = `custom-plate-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const description = selectedProducts.map((product) => product.name).join(' + ');
    state.customProducts[id] = {
      id,
      name: data.customPlate.name,
      description,
      category: 'personalizados',
      price: selectedProducts.reduce((sum, product) => sum + product.price, 0),
      image: selectedProducts[0]?.image || 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=75',
      alt: 'Prato personalizado com os ingredientes escolhidos pelo cliente',
      custom: true
    };
    state.cart[id] = 1;
    saveCart();
    updateCartUI();
    $('#custom-plate-dialog').close();
    form.reset();
    showToast('Prato personalizado adicionado ao carrinho!');
  });
  $('#close-beverage').addEventListener('click', () => $('#beverage-dialog').close());
  $('#beverage-dialog').addEventListener('click', (event) => { if (event.target === $('#beverage-dialog')) $('#beverage-dialog').close(); });
  $('#beverage-form').addEventListener('change', updateBeveragePrice);
  $('#beverage-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = $('#beverage-form');
    if (!form.reportValidity()) return;
    const type = state.activeBeverageType;
    const flavor = data.beverages[type === 'soda' ? 'sodaFlavors' : 'juiceFlavors'].find((option) => option.id === form.elements.beverageFlavor.value);
    const size = type === 'soda' ? data.beverages.sodaSizes.find((option) => option.id === form.elements.beverageSize.value) : null;
    const price = size ? size.price : data.beverages.juicePrice;
    const name = type === 'soda' ? `Refrigerante ${flavor.name} · ${size.label}` : `Suco de ${flavor.name}`;
    const id = `beverage-${type}-${flavor.id}-${size?.id || 'copo'}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    state.customProducts[id] = {
      id,
      name,
      description: type === 'soda' ? `${flavor.name}, ${size.label}.` : `Suco de ${flavor.name}.`,
      category: 'bebidas',
      price,
      image: productById(type === 'soda' ? 'refrigerante' : 'suco').image,
      alt: name,
      custom: true,
      baseBeverage: type === 'soda' ? 'refrigerante' : 'suco'
    };
    state.cart[id] = 1;
    saveCart();
    updateCartUI();
    $('#beverage-dialog').close();
    form.reset();
    showToast(`${name} adicionado ao carrinho!`);
  });
  $('#order-items').addEventListener('click', (event) => {
    const quantityButton = event.target.closest('[data-quantity]');
    const removeButton = event.target.closest('[data-remove]');
    if (quantityButton) changeQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.delta));
    if (removeButton) {
      const id = removeButton.dataset.remove;
      delete state.cart[id];
      if (state.customProducts[id]) delete state.customProducts[id];
      saveCart();
      updateCartUI();
      showToast('Item removido do pedido.');
    }
  });
  $('#mobile-view-order').addEventListener('click', openOrder);
  $('#close-dialog').addEventListener('click', () => $('#order-dialog').close());
  $('#browse-menu').addEventListener('click', () => $('#order-dialog').close());
  $('#continue-shopping').addEventListener('click', () => $('#order-dialog').close());
  $('#close-product-dialog').addEventListener('click', () => $('#product-dialog').close());
  $('#product-dialog').addEventListener('click', (event) => { if (event.target === $('#product-dialog')) $('#product-dialog').close(); });
  $('#order-dialog').addEventListener('click', (event) => { if (event.target === $('#order-dialog')) $('#order-dialog').close(); });
  $('#clear-order').addEventListener('click', () => {
    if (!cartCount()) return;
    if (!window.confirm('Quer mesmo limpar todos os itens do pedido?')) return;
    state.cart = {};
    state.customProducts = {};
    saveCart();
    updateCartUI();
    showToast('Pedido limpo. Você pode escolher outros itens.');
  });
  $('#begin-checkout').addEventListener('click', () => {
    if (!cartCount()) { showToast('Adicione pelo menos um produto antes de finalizar.'); return; }
    updateServiceFields();
    showCheckoutView('form');
    $('#checkout-form').elements.customerName.focus();
  });
  $('#checkout-form').addEventListener('change', (event) => {
    if (event.target.name === 'serviceType') updateServiceFields();
    if (event.target.matches('input')) event.target.removeAttribute('aria-invalid');
  });
  $('#checkout-form').addEventListener('input', (event) => {
    if (event.target.matches('input')) {
      event.target.removeAttribute('aria-invalid');
      const error = $('#checkout-form').querySelector(`[data-error="${event.target.name}"]`);
      if (error) error.textContent = '';
    }
  });
  $('#review-order').addEventListener('click', () => {
    if (!cartCount()) { showToast('Seu carrinho está vazio.'); showCheckoutView('cart'); return; }
    if (!showValidationErrors()) return;
    state.checkout = customerFromForm();
    renderReview(state.checkout);
    showCheckoutView('review');
  });
  $('#cancel-checkout').addEventListener('click', () => showCheckoutView('cart'));
  $('#edit-order').addEventListener('click', () => showCheckoutView('cart'));
  $('#send-order').addEventListener('click', () => {
    if (!cartCount()) { showToast('Adicione pelo menos um produto antes de finalizar.'); showCheckoutView('cart'); return; }
    if (!state.checkout) { showToast('Preencha os dados do pedido antes de confirmar.'); showCheckoutView('form'); return; }
    const snapshot = { items: { ...state.cart }, customProducts: { ...state.customProducts } };
    try { localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(snapshot)); } catch { showToast('Não foi possível salvar o último pedido neste navegador.'); }
    window.open(whatsappUrl(buildOrderMessage(state.checkout)), '_blank', 'noopener,noreferrer');
    $('#order-dialog').close();
    showToast('Pedido pronto! Confira e envie a mensagem pelo WhatsApp.');
  });
  $('#repeat-order').addEventListener('click', repeatLastOrder);
  $('#menu-toggle').addEventListener('click', () => {
    const button = $('#menu-toggle');
    const nav = $('#mobile-nav');
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.setAttribute('aria-label', expanded ? 'Abrir menu' : 'Fechar menu');
    nav.hidden = expanded;
  });
  $('#mobile-nav').addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    $('#mobile-nav').hidden = true;
    $('#menu-toggle').setAttribute('aria-expanded', 'false');
    $('#menu-toggle').setAttribute('aria-label', 'Abrir menu');
  });
  $('#year').textContent = new Date().getFullYear();
  loadCart();
  renderCategories();
  initializeBusiness();
  updateCartUI();
})();
