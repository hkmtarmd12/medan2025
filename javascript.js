document.addEventListener('DOMContentLoaded', () => {
  // --- البيانات ---
  const menuItems = [
      { id: 1, name: "لحم مديني مكبوس", description: "ارز بسمتي ابيض يطبخ بالمرقه وقليل من السمن.", price: "69 ريال", category: "meat", image: "https://i.postimg.cc/k4skRwJT/image.jpg" },
      { id: 2, name: "لحم كابلي", description: "ارز بسمتي احمر يحضر بخلطة اللبن والزعفران وقليل من ماء الكادي.", price: "69 ريال", category: "meat", image: "https://i.postimg.cc/QC2MW6t2/DSC00533.jpg" },
      { id: 3, name: "لحم بخاري", description: "ارز بسمتي احمر يحضر بالطريقه البخاريه التقليدية.", price: "69 ريال", category: "meat", image: "https://i.postimg.cc/Qx7VDQ1Y/1.png" },
      { id: 4, name: "أرز بالحمص لحم", description: "ارز بسمتي ابيض يطبخ بالمرقه وقليل من السمن.", price: "69 ريال", category: "meat", image: "https://i.postimg.cc/ZRF7cjqm/image.png" },
      { id: 5, name: "نص حبة دجاج مديني", description: "دجاج مشوي مع بهارات تقليدية.", price: "25 ريال", category: "chicken", image: "https://i.postimg.cc/Fz2zQfHW/image.png" },
      { id: 6, name: "نص حبة دجاج مندي", description: "دجاج مشوي مع بهارات تقليدية.", price: "24 ريال", category: "chicken", image: "https://i.postimg.cc/XJv9Zkrw/DSC00390.jpg" },
      { id: 7, name: "نص حبة دجاج برياني", description: "دجاج مشوي مع بهارات تقليدية.", price: "25 ريال", category: "chicken", image: "https://i.postimg.cc/Fz2zQfHW/image.png" },
      { id: 8, name: "نص حبة دجاج مضغوط", description: "دجاج مشوي مع بهارات تقليدية.", price: "24 ريال", category: "chicken", image: "https://i.postimg.cc/bYmz8ccC/DSC00406.jpg" },
      { id: 9, name: "نص حبة دجاج مضبي", description: "دجاج مشوي مع بهارات تقليدية.", price: "24 ريال", category: "chicken", image: "https://i.postimg.cc/GtLGD0qg/DSC00405.jpg" },
      { id: 10, name: "نص حبة دجاج كابلي", description: "دجاج مشوي مع بهارات تقليدية.", price: "24 ريال", category: "chicken", image: "https://i.postimg.cc/xCDThKmK/DSC00392.jpg" },
      { id: 11, name: "نص حبة دجاج مثلوثة", description: "دجاج مشوي مع بهارات تقليدية.", price: "28 ريال", category: "chicken", image: "https://i.postimg.cc/59w5ygNF/DSC00540.jpg" },
      { id: 12, name: "نص حبة دجاج شواية", description: "دجاج مشوي مع بهارات تقليدية.", price: "23 ريال", category: "chicken", image: "https://i.postimg.cc/bw04RkTG/DSC00443.jpg" },
      { id: 13, name: "نص حبة دجاج كوزي", description: "دجاج مشوي مع بهارات تقليدية.", price: "25.50 ريال", category: "chicken", image: "https://i.postimg.cc/NGSjTkyQ/DSC00372.jpg" },
      { id: 14, name: "جرجير", description: "السعرات الحرارية 20.", price: "12 ريال", category: "appetizers", image: "https://i.postimg.cc/jd3TBGnH/image.png" },
      { id: 15, name: "تبولة", description: "السعرات الحرارية 20.", price: "8 ريال", category: "appetizers", image: "https://i.postimg.cc/Wpr5JKv2/image.png" },
      { id: 16, name: "حمص", description: "السعرات الحرارية 20.", price: "8 ريال", category: "appetizers", image: "https://i.postimg.cc/WpZmtkPC/image.png" },
      { id: 17, name: "فتوش", description: "السعرات الحرارية 20.", price: "10 ريال", category: "appetizers", image: "https://i.postimg.cc/DzgL2sJs/DSC00493-1.png" },
      { id: 18, name: "جريش", description: "السعرات الحرارية 40.", price: "10 ريال", category: "sides", image: "https://i.postimg.cc/bYxxLs9K/DSC00458.png" },
      { id: 19, name: "قرصان", description: "السعرات الحرارية 35.", price: "10 ريال", category: "sides", image: "https://i.postimg.cc/SsMtsk8c/DSC00465.png" },
      { id: 20, name: "سمبوسك لحم", description: "السعرات الحرارية 15.", price: "1.50 ريال", category: "sides", image: "https://i.postimg.cc/pLvDCN0Z/2025-05-16-144420.png" },
      { id: 21, name: "كنـافة بالقشطة", description: "حلوى كريمية بنكهة الفانيليا والكراميل.", price: "8 ريال", category: "desserts", image: "https://i.postimg.cc/6pR8hhp8/image.png" },
      { id: 22, name: "كنـافة اكسترا", description: "حلوى كريمية بنكهة الفانيليا والكراميل.", price: "10 ريال", category: "desserts", image: "https://i.postimg.cc/YC6wbcSr/DSC00497.png" },
      { id: 23, name: "حلا السرايا", description: "حلوى كريمية بنكهة الفانيليا والكراميل.", price: "8 ريال", category: "desserts", image: "https://i.postimg.cc/MTqQL8xz/DSC00488.png" },
      { id: 24, name: "طرمبة", description: "حلوى كريمية بنكهة الفانيليا والكراميل.", price: "1.50 ريال", category: "desserts", image: "https://i.postimg.cc/1RCZ4c8H/image.png" },
      { id: 25, name: "المشروبات الغازية", description: "بيبسي، دايت بيبسي، سفن أب، ميرندا برتقال، حمضيات.", price: "3 ريال", category: "drinks", image: "https://i.postimg.cc/W1jFMNdN/2025-05-16-143426.png" },
      { id: 26, name: "لبن المراعي", description: "السعرات الحرارية 20.", price: "2 ريال", category: "drinks", image: "https://i.postimg.cc/pTcTRm3X/2025-05-16-135514.png" },
      { id: 27, name: "مياه صحية", description: "السعرات الحرارية 0.", price: "1 ريال", category: "drinks", image: "https://i.postimg.cc/Qx5S8J9F/2025-05-16-144037.png" },
      { id: 28, name: "لبن القرية", description: "السعرات الحرارية 47.", price: "3 ريال", category: "drinks", image: "https://i.postimg.cc/HL19fDvj/2025-05-16-143008.png" }
  ];

  const categories = [
      { key: "all", label: "الصفحة الرئيسية" },
      { key: "meat", label: "اللحوم" },
      { key: "chicken", label: "الدجاج" },
      { key: "appetizers", label: "المقبلات" },
      { key: "sides", label: "الأطباق الجانبية" },
      { key: "desserts", label: "الحلويات" },
      { key: "drinks", label: "المشروبات" }
  ];

  // --- الوصول لعناصر DOM ---
  const grid = document.getElementById('menu-grid' );
  const categoriesNav = document.querySelector('#categories-nav .container');
  const sectionTitle = document.getElementById('section-title');
  const modal = document.getElementById('modal');
  const modalName = document.getElementById('modal-name');
  const modalDesc = document.getElementById('modal-description');
  const modalPrice = document.getElementById('modal-price');
  const modalImage = document.getElementById('modal-image');
  const closeModalBtn = document.getElementById('close-modal-btn');

  let activeCategory = 'all';

  // --- الوظائف ---

  /** إنشاء بطاقة منتج وإضافتها للشبكة */
  const createMenuItemCard = (item) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="card-img" loading="lazy">
      <div class="card-body">
        <h3 class="card-title">${item.name}</h3>
        <p class="card-description">${item.description}</p>
        <div class="card-footer">
          <span class="price">${item.price}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => showModal(item));
    return card;
  };

  /** عرض المنتجات بناءً على الفئة المحددة */
  const renderMenu = () => {
    grid.innerHTML = '';
    const filteredItems = activeCategory === 'all' 
      ? menuItems 
      : menuItems.filter(item => item.category === activeCategory);

    if (filteredItems.length === 0) {
      grid.innerHTML = '<p>لا توجد عناصر في هذه الفئة حالياً.</p>';
    } else {
      filteredItems.forEach(item => {
        grid.appendChild(createMenuItemCard(item));
      });
    }

    const currentCategory = categories.find(c => c.key === activeCategory);
    sectionTitle.textContent = currentCategory.label;
  };

  /** إنشاء أزرار الفئات */
  const createCategoryButtons = () => {
    categories.forEach(cat => {
      const button = document.createElement('button');
      button.className = 'category-btn';
      button.textContent = cat.label;
      button.dataset.category = cat.key;
      if (cat.key === activeCategory) {
        button.classList.add('active');
      }
      button.addEventListener('click', () => {
        activeCategory = cat.key;
        document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        renderMenu();
      });
      categoriesNav.appendChild(button);
    });
  };

  /** إظهار النافذة المنبثقة */
  const showModal = (item) => {
    modalName.textContent = item.name;
    modalDesc.textContent = item.description;
    modalPrice.textContent = item.price;
    modalImage.src = item.image;
    modalImage.alt = item.name;
    modal.style.display = 'flex';
  };

  /** إخفاء النافذة المنبثقة */
  const hideModal = () => {
    modal.style.display = 'none';
  };

  /** تحديث السنة في الفوتر */
  const updateYear = () => {
    document.getElementById('year').textContent = new Date().getFullYear();
  };

  // --- تشغيل الأكواد ---
  updateYear();
  createCategoryButtons();
  renderMenu();

  // --- ربط الأحداث ---
  closeModalBtn.addEventListener('click', hideModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      hideModal();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideModal();
    }
  });
});
