const restaurants = [
  {
    name: 'ไก่ย่างระเบียบ เขาสวนกวาง',
    zone: 'central',
    zoneLabel: 'ถนนศรีจันทร์ · ในเมือง',
    category: 'somtam',
    categoryLabel: 'ส้มตำ · ไก่ย่าง',
    menu: 'ไก่ย่าง · ส้มตำ · ข้าวเหนียว',
    description: 'มองหาไก่ย่างสไตล์เขาสวนกวางและเมนูอีสานกินคู่กันในย่านตัวเมือง',
    mapQuery: 'ไก่ย่างระเบียบ เขาสวนกวาง ขอนแก่น'
  },
  {
    name: 'ร้านส้มตำย่านกังสดาล',
    zone: 'kangsadan',
    zoneLabel: 'กังสดาล · หลัง มข.',
    category: 'somtam',
    categoryLabel: 'ส้มตำ · ไก่ย่าง',
    menu: 'ตำปูปลาร้า · ตำไทย · ไก่ย่าง',
    description: 'รวมตัวเลือกส้มตำและไก่ย่างย่านกังสดาล เหมาะกับมื้อแซ่บใกล้มหาวิทยาลัย',
    mapQuery: 'ร้านส้มตำ ไก่ย่าง กังสดาล ขอนแก่น'
  },
  {
    name: 'ลาบ · ก้อย ย่านหลัง มข.',
    zone: 'kangsadan',
    zoneLabel: 'หลัง มข. · กังสดาล',
    category: 'traditional',
    categoryLabel: 'อีสานพื้นบ้าน',
    menu: 'ลาบ · ก้อย · ต้มแซ่บ · ข้าวเหนียว',
    description: 'ค้นหาร้านลาบและอาหารอีสานพื้นบ้านในย่านนักศึกษา เลือกร้านที่ถูกใจจากแผนที่',
    mapQuery: 'ร้านลาบ ก้อย หลังมหาวิทยาลัยขอนแก่น'
  },
  {
    name: 'แจ่วฮ้อนย่านกังสดาล',
    zone: 'kangsadan',
    zoneLabel: 'กังสดาล · หลัง มข.',
    category: 'hotpot',
    categoryLabel: 'จิ้มจุ่ม · แจ่วฮ้อน',
    menu: 'แจ่วฮ้อน · เนื้อ/หมู · ผักสด',
    description: 'ค้นหาร้านแจ่วฮ้อนหม้อร้อน ๆ สำหรับแบ่งกันกินกับหมู่เพื่อนในย่านกังสดาล',
    mapQuery: 'ร้านแจ่วฮ้อน กังสดาล ขอนแก่น'
  },
  {
    name: 'จิ้มจุ่มย่านบึงแก่นนคร',
    zone: 'bueng',
    zoneLabel: 'บึงแก่นนคร · ในเมือง',
    category: 'hotpot',
    categoryLabel: 'จิ้มจุ่ม · แจ่วฮ้อน',
    menu: 'จิ้มจุ่ม · น้ำจิ้มแจ่ว · ต้มแซ่บ',
    description: 'ลองค้นหาร้านจิ้มจุ่มและเมนูหม้อไฟอีสานแถวบึงแก่นนคร เหมาะกับมื้อเย็น',
    mapQuery: 'ร้านจิ้มจุ่ม บึงแก่นนคร ขอนแก่น'
  },
  {
    name: 'อาหารอีสานพื้นบ้าน ถนนมิตรภาพ',
    zone: 'mittraphap',
    zoneLabel: 'ถนนมิตรภาพ · ในเมือง',
    category: 'traditional',
    categoryLabel: 'อีสานพื้นบ้าน',
    menu: 'ลาบ · ต้มอ่อม · แกงหน่อไม้',
    description: 'ค้นหาร้านอาหารอีสานรสบ้าน ๆ ที่เดินทางสะดวกในย่านถนนมิตรภาพ',
    mapQuery: 'ร้านอาหารอีสาน ถนนมิตรภาพ อำเภอเมืองขอนแก่น'
  }
];

const grid = document.querySelector('#restaurant-grid');
const searchInput = document.querySelector('#search-input');
const zoneFilter = document.querySelector('#zone-filter');
const categoryFilters = document.querySelector('#category-filters');
const resultsCount = document.querySelector('#results-count');
const emptyState = document.querySelector('#empty-state');
const resetButton = document.querySelector('#reset-filters');
let activeCategory = 'all';

function renderRestaurants() {
  const query = searchInput.value.trim().toLocaleLowerCase('th');
  const zone = zoneFilter.value;
  const filtered = restaurants.filter((restaurant) => {
    const searchableText = [restaurant.name, restaurant.menu, restaurant.zoneLabel, restaurant.description, restaurant.categoryLabel]
      .join(' ')
      .toLocaleLowerCase('th');
    return (activeCategory === 'all' || restaurant.category === activeCategory)
      && (zone === 'all' || restaurant.zone === zone)
      && (!query || searchableText.includes(query));
  });

  grid.innerHTML = filtered.map((restaurant, index) => {
    const mapUrl = new URL('https://www.google.com/maps/search/');
    mapUrl.searchParams.set('api', '1');
    mapUrl.searchParams.set('query', restaurant.mapQuery);
    return `
      <article class="restaurant-card">
        <a href="${mapUrl.href}" target="_blank" rel="noopener noreferrer" aria-label="${restaurant.name} เปิดใน Google Maps แท็บใหม่">
          <div class="card-topline">
            <span class="card-category">${restaurant.categoryLabel}</span>
            <span class="card-number">${String(index + 1).padStart(2, '0')} / ${String(filtered.length).padStart(2, '0')}</span>
          </div>
          <h3>${restaurant.name}</h3>
          <p class="card-description">${restaurant.description}</p>
          <p class="card-menu">เมนูที่มัก · ${restaurant.menu}</p>
          <div class="card-bottom">
            <span class="card-zone"><span aria-hidden="true">⌖</span>${restaurant.zoneLabel}</span>
            <span class="map-link">ดูแผนที่ <span aria-hidden="true">↗</span></span>
          </div>
        </a>
      </article>`;
  }).join('');

  resultsCount.textContent = `พบ ${filtered.length} จุดค้นหาร้านจากทั้งหมด ${restaurants.length} รายการ`;
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
}

categoryFilters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-category]');
  if (!button) return;
  activeCategory = button.dataset.category;
  categoryFilters.querySelectorAll('button[data-category]').forEach((item) => {
    const isActive = item === button;
    item.classList.toggle('is-active', isActive);
    item.setAttribute('aria-pressed', String(isActive));
  });
  renderRestaurants();
});

searchInput.addEventListener('input', renderRestaurants);
zoneFilter.addEventListener('change', renderRestaurants);
resetButton.addEventListener('click', () => {
  searchInput.value = '';
  zoneFilter.value = 'all';
  activeCategory = 'all';
  categoryFilters.querySelectorAll('button[data-category]').forEach((button) => {
    const isActive = button.dataset.category === 'all';
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  searchInput.focus();
  renderRestaurants();
});

document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderRestaurants();
