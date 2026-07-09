// State
let selectedItems = [];
const UNIT_PRICE = 29900;

function formatPrice(price) {
  return price.toLocaleString();
}

document.addEventListener('DOMContentLoaded', () => {
  const colorSelect = document.getElementById('color-select');
  const sizeSelect = document.getElementById('size-select');
  const selectedItemsList = document.getElementById('selected-items-list');
  const totalPriceText = document.getElementById('total-price-text');

  if (!colorSelect || !sizeSelect) return;

  // Handle color selection -> enable size select
  colorSelect.addEventListener('change', () => {
    if (colorSelect.value) {
      sizeSelect.disabled = false;
    }
  });

  // Handle size selection -> add to list
  sizeSelect.addEventListener('change', () => {
    const color = colorSelect.value;
    const size = sizeSelect.value;
    
    if (color && size) {
      addItem(color, size);
      
      // Reset dropdowns
      colorSelect.value = '';
      sizeSelect.value = '';
      sizeSelect.disabled = true;
    }
  });

  function addItem(color, size) {
    const itemId = `${color}-${size}`;
    const existingItem = selectedItems.find(item => item.id === itemId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      selectedItems.push({
        id: itemId,
        color: color,
        size: size,
        quantity: 1,
        price: UNIT_PRICE
      });
    }
    
    renderItems();
  }

  window.updateQuantity = function(id, change) {
    const item = selectedItems.find(item => item.id === id);
    if (!item) return;

    item.quantity += change;
    
    if (item.quantity <= 0) {
      // Remove item if quantity becomes 0
      removeItem(id);
      return;
    }

    renderItems();
  };

  window.removeItem = function(id) {
    selectedItems = selectedItems.filter(item => item.id !== id);
    renderItems();
  };

  window.handleQuantityInput = function(id, event) {
    const val = parseInt(event.target.value);
    const item = selectedItems.find(item => item.id === id);
    if (!item) return;

    if (isNaN(val) || val <= 0) {
      item.quantity = 1;
    } else {
      item.quantity = val;
    }
    renderItems();
  };

  function renderItems() {
    selectedItemsList.innerHTML = '';
    let total = 0;

    selectedItems.forEach(item => {
      const itemTotal = item.quantity * item.price;
      total += itemTotal;

      const itemBox = document.createElement('div');
      itemBox.className = 'selected-item-box';
      itemBox.innerHTML = `
        <div class="item-name">[특가] 여름맞이 베스트 상품 기획전 단독할인<br>- 색상: ${item.color} / 사이즈: ${item.size}</div>
        <button class="btn-remove" onclick="removeItem('${item.id}')">&times;</button>
        <div class="item-controls">
          <div class="quantity-control">
            <button onclick="updateQuantity('${item.id}', -1)">-</button>
            <input type="text" value="${item.quantity}" onchange="handleQuantityInput('${item.id}', event)">
            <button onclick="updateQuantity('${item.id}', 1)">+</button>
          </div>
          <div class="item-price">${formatPrice(itemTotal)}원</div>
        </div>
      `;
      selectedItemsList.appendChild(itemBox);
    });

    totalPriceText.textContent = formatPrice(total);
  }

  // Handle Tab Switching
  const tabLinks = document.querySelectorAll('.tab-menu a');
  const tabContents = document.querySelectorAll('.tab-content');

  tabLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Remove active from all links and contents
      tabLinks.forEach(l => l.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      
      // Add active to clicked link
      link.classList.add('active');
      
      // Show corresponding content
      const targetId = link.getAttribute('data-tab');
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
});
