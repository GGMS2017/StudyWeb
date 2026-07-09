const mockProducts = [
  {
    id: 1,
    title: "[특가] 시원한 여름 홑이불 / 쿨매트 모음전",
    image: "./images/bedding.jpg",
    originalPrice: "24,500",
    finalPrice: "15,900",
    discount: "35",
    badge: "무료배송",
    badgeType: "shipping", // shipping | timer
    reviewCount: "1,245",
    skPayPoint: true
  },
  {
    id: 2,
    title: "제주 삼다수 2L x 12병 세트 무라벨 당일출고",
    image: "./images/water.jpg",
    originalPrice: "14,300",
    finalPrice: "11,500",
    discount: "20",
    badge: "남은시간 12:45",
    badgeType: "timer",
    reviewCount: "9,999+",
    skPayPoint: false
  },
  {
    id: 3,
    title: "크리넥스 3겹 데코앤소프트 30m x 30롤 화장지",
    image: "./images/toilet_paper.jpg",
    originalPrice: "25,200",
    finalPrice: "18,900",
    discount: "25",
    badge: "무료배송",
    badgeType: "shipping",
    reviewCount: "852",
    skPayPoint: true
  },
  {
    id: 4,
    title: "삼성 갤럭시 S24 울트라 자급제 256GB 티타늄 그레이",
    image: "./images/phone.jpg",
    originalPrice: "1,655,000",
    finalPrice: "1,490,000",
    discount: "10",
    badge: "남은시간 04:30",
    badgeType: "timer",
    reviewCount: "3,402",
    skPayPoint: true
  },
  {
    id: 5,
    title: "무지 반팔 티셔츠 남녀공용 오버핏 특가 빅사이즈",
    image: "./images/t-shirt.jpg",
    originalPrice: "15,000",
    finalPrice: "9,900",
    discount: "34",
    badge: "무료배송",
    badgeType: "shipping",
    reviewCount: "410",
    skPayPoint: false
  },
  {
    id: 6,
    title: "LG 퓨리케어 360 공기청정기 특가 할인",
    image: "./images/air_purifier.jpg",
    originalPrice: "475,000",
    finalPrice: "450,000",
    discount: "5",
    badge: "남은시간 08:15",
    badgeType: "timer",
    reviewCount: "128",
    skPayPoint: true
  },
  {
    id: 7,
    title: "나이키 에어포스 1 '07 화이트 스니커즈 남녀공용",
    image: "./images/shoes.jpg",
    originalPrice: "139,000",
    finalPrice: "139,000",
    discount: "0",
    badge: "무료배송",
    badgeType: "shipping",
    reviewCount: "5,550",
    skPayPoint: true
  },
  {
    id: 8,
    title: "햇사과 5kg 가정용 흠과 특가 산지직송 달콤한 꿀사과",
    image: "./images/apple.jpg",
    originalPrice: "23,500",
    finalPrice: "19,900",
    discount: "15",
    badge: "무료배송",
    badgeType: "shipping",
    reviewCount: "2,041",
    skPayPoint: false
  }
];

function renderShockingDeals() {
  const container = document.getElementById('shocking-product-list');
  if (!container) return;

  const html = mockProducts.map(product => {
    // Discount template
    const discountHtml = parseInt(product.discount) > 0 
      ? `<span class="discount">${product.discount}%</span>` 
      : '';
      
    // Original price template
    const originalPriceHtml = parseInt(product.discount) > 0 
      ? `<p class="original-price">${product.originalPrice}원</p>` 
      : '';
      
    // Point icon template
    const pointHtml = product.skPayPoint 
      ? `<span class="point-badge">SK pay</span>` 
      : '';

    return `
      <div class="shocking-card" onclick="location.href='product_detail.html'">
        <div class="thumb" style="background-image: url('${product.image}');">
          <div class="thumb-badge ${product.badgeType}">${product.badge}</div>
        </div>
        <div class="info">
          <div class="price-wrap">
            ${discountHtml}
            <span class="final-price">${product.finalPrice}<span class="unit">원</span></span>
          </div>
          ${originalPriceHtml}
          <p class="title">${product.title}</p>
          <div class="bottom-badges">
            <span class="review">
              <span class="material-icons">star</span> ${product.reviewCount}
            </span>
            ${pointHtml}
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

function setupDropdown() {
  const shockingCatBtn = document.querySelector('.shocking-category-btn');
  const shockingCatDropdown = document.querySelector('.shocking-category-dropdown');

  if (shockingCatBtn && shockingCatDropdown) {
    shockingCatBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      shockingCatDropdown.classList.toggle('active');
      
      const arrow = shockingCatBtn.querySelector('.arrow');
      if (arrow) {
        arrow.textContent = shockingCatDropdown.classList.contains('active') ? '▲' : '▼';
      }
    });

    document.addEventListener('click', (e) => {
      if (!shockingCatDropdown.contains(e.target) && !shockingCatBtn.contains(e.target)) {
        shockingCatDropdown.classList.remove('active');
        const arrow = shockingCatBtn.querySelector('.arrow');
        if (arrow) {
          arrow.textContent = '▼';
        }
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderShockingDeals();
  setupDropdown();
});
