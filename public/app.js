'use strict';

const FUEL_GRADES = [
  { id: 'regular', name: 'Regular', octane: '87', cash: 3.199, credit: 3.299, badge: 'TriCLEAN®' },
  { id: 'plus', name: 'Plus', octane: '89', cash: 3.599, credit: 3.699, badge: 'TriCLEAN®' },
  { id: 'super', name: 'Super', octane: '93', cash: 3.999, credit: 4.099, badge: 'TOP TIER™' },
  { id: 'diesel', name: 'Diesel', octane: 'DSL', cash: 3.649, credit: 3.749, badge: 'High-Flow', isDiesel: true },
];

const DRIVE_THRU_MENU = [
  {
    id: 'house-coffee-20',
    name: 'Fresh Roast House Coffee (20 oz)',
    category: 'coffee',
    categoryLabel: 'Coffee & Iced',
    price: 2.29,
    meta: 'Hot · Dark or Colombian',
    desc: 'Freshly ground bean-to-cup brew served piping hot with your choice of cream and sweetener.',
  },
  {
    id: 'vanilla-cold-brew',
    name: 'Sweet Cream Vanilla Cold Brew (24 oz)',
    category: 'coffee',
    categoryLabel: 'Coffee & Iced',
    price: 3.79,
    meta: 'Iced · Window Favorite',
    desc: 'Slow-steeped smooth cold brew over crystal ice finished with velvety vanilla sweet cream.',
  },
  {
    id: 'caramel-macchiato',
    name: 'Iced Caramel Espresso Latte (20 oz)',
    category: 'coffee',
    categoryLabel: 'Coffee & Iced',
    price: 4.19,
    meta: 'Iced or Hot',
    desc: 'Double shot of espresso poured over chilled milk with rich buttery caramel drizzle.',
  },
  {
    id: 'bacon-brioche',
    name: 'Bacon, Egg & Cheddar Brioche',
    category: 'hot',
    categoryLabel: 'Hot Grab & Go',
    price: 4.69,
    meta: 'Hot · Served Until 11:30 AM',
    desc: 'Crisp hardwood-smoked bacon, fluffy folded egg, and sharp cheddar on a toasted butter brioche bun.',
  },
  {
    id: 'chicken-roller',
    name: 'Crispy Buffalo Chicken Rollers (2 pc)',
    category: 'hot',
    categoryLabel: 'Hot Grab & Go',
    price: 3.99,
    meta: 'Hot · Ready at Window',
    desc: 'Golden crispy tortilla rollers filled with tender seasoned chicken and tangy mild buffalo sauce.',
  },
  {
    id: 'pepperoni-slice',
    name: 'Jumbo Brick-Oven Pepperoni Slice',
    category: 'hot',
    categoryLabel: 'Hot Grab & Go',
    price: 3.49,
    meta: 'Hot · Fresh Hourly',
    desc: 'Crisp hand-tossed crust layered with vine-ripened tomato sauce, whole-milk mozzarella, and pepperoni.',
  },
  {
    id: 'polar-fountain',
    name: '32 oz Chilled Fountain Drink',
    category: 'cold',
    categoryLabel: 'Cold Drinks',
    price: 1.59,
    meta: 'Crushed Nugget Ice',
    desc: 'Pick cola, citrus soda, sweet tea, or cherry lemonade poured over fresh chewable nugget ice.',
  },
  {
    id: 'energy-can',
    name: 'Zero-Sugar Citrus Energy (16 oz)',
    category: 'cold',
    categoryLabel: 'Cold Drinks',
    price: 3.19,
    meta: '34°F Cave Chilled',
    desc: 'Ice-cold crisp sparkling energy boost pulled straight from our walk-in beverage cooler.',
  },
  {
    id: 'water-case',
    name: 'Purified Bottled Water (24-Pack)',
    category: 'cold',
    categoryLabel: 'Cold Drinks',
    price: 5.49,
    meta: 'Loaded Through Window',
    desc: 'Convenient 16.9 oz bottled water case — we hand it right to your passenger seat or back row.',
  },
  {
    id: 'ice-bag-10',
    name: 'Crystal-Clear Bagged Ice (10 lb)',
    category: 'essentials',
    categoryLabel: 'Snacks & Essentials',
    price: 2.99,
    meta: 'Solid Cube Ice',
    desc: 'Freshly bagged solid ice cubes ready for coolers, tailgates, or backyard gatherings.',
  },
  {
    id: 'trail-mix',
    name: 'Roasted Sea Salt Almond & Fruit Mix',
    category: 'essentials',
    categoryLabel: 'Snacks & Essentials',
    price: 3.29,
    meta: 'Resealable Pouch',
    desc: 'Crunchy roasted almonds, cashews, dark chocolate gems, and tart cranberries for the road.',
  },
  {
    id: 'washer-fluid',
    name: 'All-Season Windshield Washer Fluid (1 Gal)',
    category: 'essentials',
    categoryLabel: 'Snacks & Essentials',
    price: 4.49,
    meta: 'Bug & Frost Formula',
    desc: 'Streak-free visibility cleaner formulated for road grime, summer bugs, and freezing mornings.',
  },
];

const TAX_RATE = 0.07;

const state = {
  payMode: 'cash',
  selectedGradeId: 'regular',
  gallons: 14,
  clubDiscount: 0.05,
  activeCategory: 'all',
  searchQuery: '',
  bag: new Map(),
};

function formatPumpPrice(price) {
  const fixed = price.toFixed(3);
  const main = fixed.slice(0, -1);
  const tenth = fixed.slice(-1);
  return `$${main}<sup>${tenth}</sup>`;
}

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

function getFuelPrice(grade) {
  return state.payMode === 'cash' ? grade.cash : grade.credit;
}

/* ---------- Fuel Board & Estimator Rendering ---------- */

function renderFuelBoards() {
  const heroBoard = document.getElementById('hero-fuel-board');
  const cardsContainer = document.getElementById('fuel-grade-cards');

  if (heroBoard) {
    heroBoard.innerHTML = FUEL_GRADES.map((grade) => {
      const price = getFuelPrice(grade);
      return `
        <div class="totem-row ${grade.isDiesel ? 'totem-row-diesel' : ''}">
          <div class="grade-meta">
            <span class="grade-tag ${grade.isDiesel ? 'grade-diesel' : ''}">${grade.octane}</span>
            <span class="grade-name">${grade.name}</span>
          </div>
          <div class="led-price ${grade.isDiesel ? 'led-green' : ''}">${formatPumpPrice(price)}</div>
        </div>
      `;
    }).join('');
  }

  if (cardsContainer) {
    cardsContainer.innerHTML = FUEL_GRADES.map((grade) => {
      const price = getFuelPrice(grade);
      const selected = grade.id === state.selectedGradeId ? 'is-selected' : '';
      return `
        <button type="button" class="fuel-card ${selected}" data-select-grade="${grade.id}">
          <div class="fuel-card-top">
            <span class="fuel-octane ${grade.isDiesel ? 'is-diesel' : ''}">${grade.octane}</span>
            <span class="fuel-badge">${grade.badge}</span>
          </div>
          <span class="fuel-card-name">${grade.name}</span>
          <span class="fuel-card-price ${grade.isDiesel ? 'is-diesel' : ''}">${formatPumpPrice(price)}</span>
        </button>
      `;
    }).join('');
  }

  document.querySelectorAll('[data-pay-mode]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.payMode === state.payMode);
  });

  updateEstimator();
}

function updateEstimator() {
  const grade = FUEL_GRADES.find((g) => g.id === state.selectedGradeId) || FUEL_GRADES[0];
  const basePrice = getFuelPrice(grade);
  const netPrice = Math.max(0, basePrice - state.clubDiscount);
  const savings = state.clubDiscount * state.gallons;
  const total = netPrice * state.gallons;

  const gradeSelect = document.getElementById('calc-grade');
  const gallonsDisplay = document.getElementById('calc-gallons-display');
  const unitPriceEl = document.getElementById('calc-unit-price');
  const savingsEl = document.getElementById('calc-savings');
  const totalEl = document.getElementById('calc-total');

  if (gradeSelect && gradeSelect.value !== state.selectedGradeId) {
    gradeSelect.value = state.selectedGradeId;
  }
  if (gallonsDisplay) gallonsDisplay.textContent = `${state.gallons} gal`;
  if (unitPriceEl) unitPriceEl.textContent = `$${basePrice.toFixed(3)}`;
  if (savingsEl) savingsEl.textContent = savings > 0 ? `-${formatCurrency(savings)}` : '$0.00';
  if (totalEl) totalEl.textContent = formatCurrency(total);
}

/* ---------- Drive-Thru Menu & Express Bag ---------- */

function renderMenu() {
  const grid = document.getElementById('drivethru-menu-grid');
  const emptyMsg = document.getElementById('empty-menu-msg');
  if (!grid) return;

  const query = state.searchQuery.trim().toLowerCase();
  const filtered = DRIVE_THRU_MENU.filter((item) => {
    const matchesCat = state.activeCategory === 'all' || item.category === state.activeCategory;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (emptyMsg) emptyMsg.hidden = false;
    return;
  }

  if (emptyMsg) emptyMsg.hidden = true;

  grid.innerHTML = filtered
    .map((item) => {
      const qty = state.bag.get(item.id) || 0;
      const actionHtml =
        qty > 0
          ? `
            <div class="qty-stepper" aria-label="Quantity for ${item.name}">
              <button type="button" class="qty-btn" data-qty-delta="-1" data-item-id="${item.id}" aria-label="Decrease quantity">&minus;</button>
              <span class="qty-value">${qty}</span>
              <button type="button" class="qty-btn" data-qty-delta="1" data-item-id="${item.id}" aria-label="Increase quantity">+</button>
            </div>
          `
          : `<button type="button" class="add-item-btn" data-qty-delta="1" data-item-id="${item.id}">+ Add to Bag</button>`;

      return `
        <article class="menu-item-card">
          <div>
            <span class="menu-item-cat">${item.categoryLabel}</span>
            <div class="menu-item-top">
              <h4 class="menu-item-title">${item.name}</h4>
              <span class="menu-item-price">${formatCurrency(item.price)}</span>
            </div>
            <p class="menu-item-desc">${item.desc}</p>
          </div>
          <div class="menu-item-actions">
            <span class="item-meta-tag">${item.meta}</span>
            ${actionHtml}
          </div>
        </article>
      `;
    })
    .join('');
}

function updateBagItem(itemId, delta) {
  const current = state.bag.get(itemId) || 0;
  const next = Math.max(0, Math.min(20, current + delta));
  if (next === 0) {
    state.bag.delete(itemId);
  } else {
    state.bag.set(itemId, next);
  }

  const item = DRIVE_THRU_MENU.find((entry) => entry.id === itemId);
  if (delta > 0 && item) {
    showToast(`Added ${item.name} to your Drive-Thru Bag`);
  }

  renderMenu();
  renderBag();
}

function getBagSummary() {
  let count = 0;
  let subtotal = 0;
  const lines = [];

  state.bag.forEach((qty, id) => {
    const item = DRIVE_THRU_MENU.find((entry) => entry.id === id);
    if (!item) return;
    count += qty;
    const lineTotal = item.price * qty;
    subtotal += lineTotal;
    lines.push({ item, qty, lineTotal });
  });

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  const prepSeconds = count === 0 ? 0 : Math.min(180, 45 + count * 15);
  return { count, subtotal, tax, total, prepSeconds, lines };
}

function renderBag() {
  const { count, subtotal, tax, total, prepSeconds, lines } = getBagSummary();

  const headerCount = document.getElementById('header-bag-count');
  const container = document.getElementById('bag-items-container');
  const prepEl = document.getElementById('bag-prep-time');
  const subtotalEl = document.getElementById('bag-subtotal');
  const taxEl = document.getElementById('bag-tax');
  const totalEl = document.getElementById('bag-total');
  const ticketBtn = document.getElementById('generate-ticket-btn');
  const clearBtn = document.getElementById('clear-bag-btn');

  if (headerCount) headerCount.textContent = String(count);
  if (prepEl) prepEl.textContent = count === 0 ? '—' : prepSeconds < 90 ? `~${prepSeconds} sec` : '~2 min';
  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  if (taxEl) taxEl.textContent = formatCurrency(tax);
  if (totalEl) totalEl.textContent = formatCurrency(total);
  if (ticketBtn) ticketBtn.disabled = count === 0;
  if (clearBtn) clearBtn.hidden = count === 0;

  if (!container) return;

  if (lines.length === 0) {
    container.innerHTML = `
      <div class="bag-empty">
        <p>Your Drive-Thru Express Bag is empty.</p>
        <button type="button" class="btn btn-outline-dark btn-sm" id="browse-menu-btn">Browse Drive-Thru Menu</button>
      </div>
    `;
    const browseBtn = document.getElementById('browse-menu-btn');
    if (browseBtn) {
      browseBtn.addEventListener('click', () => {
        closeBagDrawer();
        document.getElementById('drive-thru')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
    return;
  }

  container.innerHTML = lines
    .map(
      ({ item, qty, lineTotal }) => `
        <div class="bag-item">
          <div class="bag-item-info">
            <strong>${item.name}</strong>
            <span>${qty} &times; ${formatCurrency(item.price)} = ${formatCurrency(lineTotal)}</span>
          </div>
          <div class="qty-stepper">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-item-id="${item.id}" aria-label="Remove one">&minus;</button>
            <span class="qty-value">${qty}</span>
            <button type="button" class="qty-btn" data-qty-delta="1" data-item-id="${item.id}" aria-label="Add one">+</button>
          </div>
        </div>
      `
    )
    .join('');
}

function openBagDrawer() {
  const drawer = document.getElementById('bag-drawer');
  const backdrop = document.getElementById('bag-backdrop');
  showBagEditorView();
  if (drawer) drawer.hidden = false;
  if (backdrop) backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeBagDrawer() {
  const drawer = document.getElementById('bag-drawer');
  const backdrop = document.getElementById('bag-backdrop');
  if (drawer) drawer.hidden = true;
  if (backdrop) backdrop.hidden = true;
  document.body.style.overflow = '';
}

function showBagEditorView() {
  const itemsBox = document.getElementById('bag-items-container');
  const footer = document.getElementById('bag-footer');
  const ticket = document.getElementById('window-ticket');
  if (itemsBox) itemsBox.hidden = false;
  if (footer) footer.hidden = false;
  if (ticket) ticket.hidden = true;
}

function showWindowTicket() {
  const { subtotal, tax, total, lines } = getBagSummary();
  if (lines.length === 0) return;

  const code = `DT-${Math.floor(100 + Math.random() * 900)}`;
  const codeEl = document.getElementById('ticket-code');
  const listEl = document.getElementById('ticket-items-list');
  const subtotalEl = document.getElementById('ticket-subtotal-amount');
  const taxEl = document.getElementById('ticket-tax-amount');
  const totalEl = document.getElementById('ticket-total-amount');
  const itemsBox = document.getElementById('bag-items-container');
  const footer = document.getElementById('bag-footer');
  const ticket = document.getElementById('window-ticket');

  if (codeEl) codeEl.textContent = code;
  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  if (taxEl) taxEl.textContent = formatCurrency(tax);
  if (totalEl) totalEl.textContent = formatCurrency(total);
  if (listEl) {
    listEl.innerHTML = lines
      .map(
        ({ item, qty, lineTotal }) => `
          <li>
            <span><strong>${qty}&times;</strong> ${item.name}</span>
            <span class="mono-value">${formatCurrency(lineTotal)}</span>
          </li>
        `
      )
      .join('');
  }

  if (itemsBox) itemsBox.hidden = true;
  if (footer) footer.hidden = true;
  if (ticket) ticket.hidden = false;
}

/* ---------- Toast Helper ---------- */

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

/* ---------- Live Drive-Thru Status ---------- */

function updateDriveThruStatus() {
  const statusEl = document.getElementById('drivethru-status-text');
  if (!statusEl) return;
  const hour = new Date().getHours();
  const isOpen = hour >= 5 && hour < 23;
  statusEl.textContent = isOpen
    ? 'Drive-Thru Window Open Now (Until 11:00 PM)'
    : 'Drive-Thru Opens at 5:00 AM · Walk-In Market Open Now';
}

/* ---------- Event Wiring ---------- */

function init() {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  updateDriveThruStatus();
  renderFuelBoards();
  renderMenu();
  renderBag();

  // Payment mode toggles (Hero totem + Fuel section synced)
  document.addEventListener('click', (event) => {
    const payBtn = event.target.closest('[data-pay-mode]');
    if (payBtn) {
      state.payMode = payBtn.dataset.payMode;
      renderFuelBoards();
      return;
    }

    const gradeCard = event.target.closest('[data-select-grade]');
    if (gradeCard) {
      state.selectedGradeId = gradeCard.dataset.selectGrade;
      renderFuelBoards();
      return;
    }

    const tierBtn = event.target.closest('[data-discount]');
    if (tierBtn) {
      state.clubDiscount = Number(tierBtn.dataset.discount) || 0;
      document.querySelectorAll('[data-discount]').forEach((btn) => {
        btn.classList.toggle('is-active', btn === tierBtn);
      });
      updateEstimator();
      return;
    }

    const qtyBtn = event.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const id = qtyBtn.dataset.itemId;
      const delta = Number(qtyBtn.dataset.qtyDelta);
      updateBagItem(id, delta);
      return;
    }

    const catTab = event.target.closest('[data-category]');
    if (catTab) {
      state.activeCategory = catTab.dataset.category;
      document.querySelectorAll('[data-category]').forEach((tab) => {
        const active = tab === catTab;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      renderMenu();
    }
  });

  // Estimator inputs
  const gradeSelect = document.getElementById('calc-grade');
  if (gradeSelect) {
    gradeSelect.addEventListener('change', (e) => {
      state.selectedGradeId = e.target.value;
      renderFuelBoards();
    });
  }

  const gallonsInput = document.getElementById('calc-gallons');
  if (gallonsInput) {
    gallonsInput.addEventListener('input', (e) => {
      state.gallons = Number(e.target.value);
      updateEstimator();
    });
  }

  // Menu search
  const searchInput = document.getElementById('menu-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderMenu();
    });
  }

  // Drawer controls
  document.getElementById('open-bag-btn')?.addEventListener('click', openBagDrawer);
  document.getElementById('close-bag-btn')?.addEventListener('click', closeBagDrawer);
  document.getElementById('bag-backdrop')?.addEventListener('click', closeBagDrawer);
  document.getElementById('generate-ticket-btn')?.addEventListener('click', showWindowTicket);
  document.getElementById('edit-bag-btn')?.addEventListener('click', showBagEditorView);
  document.getElementById('clear-bag-btn')?.addEventListener('click', () => {
    state.bag.clear();
    renderMenu();
    renderBag();
    showToast('Drive-Thru Bag cleared');
  });

  document.getElementById('copy-ticket-btn')?.addEventListener('click', () => {
    const code = document.getElementById('ticket-code')?.textContent || 'DT-ORDER';
    const { lines, total } = getBagSummary();
    const text = [
      `CITGO Express Mart Drive-Thru List (${code})`,
      ...lines.map(({ item, qty }) => `- ${qty}x ${item.name}`),
      `Est. Total: ${formatCurrency(total)}`,
    ].join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast('Order list copied to clipboard'),
        () => showToast('Ready to show at the drive-thru window')
      );
    } else {
      showToast('Ready to show at the drive-thru window');
    }
  });

  // Mobile nav toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const nextHidden = !mobileNav.hidden;
      mobileNav.hidden = nextHidden;
      mobileBtn.setAttribute('aria-expanded', String(!nextHidden));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Close drawer on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBagDrawer();
  });
}

document.addEventListener('DOMContentLoaded', init);
