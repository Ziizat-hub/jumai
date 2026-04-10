

    
        /* ================= JS ================= */

        const products = [
            { name: 'Nivea Body Cream', price: '₦9,365', prevPrice: '₦11,635', img: 'https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/26/8523401/1.jpg?1668', category: 'skincare cream body lotion cosmetics' },
            { name: 'itel P65 Phone', price: '₦110,300', prevPrice: '', img: 'https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/80/1253473/1.jpg?0887', category: 'mobile phones gadgets devices' },
            { name: 'Oraimo Boompop pro', price: '₦53,801', prevPrice: '₦69,958', img: 'https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/26/5257114/1.jpg?2630', category: 'Phones accessories gadgets devices' },
            { name: 'Duravolt 16 inches', price: '₦72,200', prevPrice: '₦110,000', img: 'https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/40/8966663/1.jpg?5175', category: 'fans electrical appliances electronics'},
            { name: 'Nivea Black & White', price: '₦4,400', prevPrice: '₦6,125', img: 'https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/94/9523401/1.jpg?6057', category: 'body cream lotion skincare cosmetics' },
            { name: 'Silver Crest 2L Industrial', price: '₦23,500', prevPrice: '₦25,596', img: 'https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/16/9080814/1.jpg?9815', category: 'blender kitchen appliances electrical electronics' },
            { name: 'Itel Smart Watch fit', price: '₦16,005', prevPrice: '₦19,320', img: 'https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/41/6269404/1.jpg?7229', category: 'smart watch devices clock gadgets devices' },
            { name: 'Eageat wireless 2.4Ghz', price: '₦3,520', prevPrice: '₦24,680', img: 'https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/37/0775833/1.jpg?1994', category: 'mouse computer accessories' },
            { name: 'Philip fun101 Wireless', price: '₦11,737', prevPrice: '₦15,600', img: 'https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/01/1991804/1.jpg?7154', category: 'mobile phone torchlight phone' },
            { name: 'Sony playstation 5 PS5 slim', price: '₦832,491', prevPrice: '₦900,000', img: 'https://ng.jumia.is/unsafe/fit-in/300x300/filters:fill(white)/product/40/8966663/1.jpg?5175', category: 'ps5 console game' },
        ];

        const container = document.getElementById('container');
        const searchInput = document.getElementById('search-input');
        const searchForm = document.getElementById('search-form');

        function displayProducts(list) {
            container.innerHTML = '';
            if(list.length === 0){
                container.innerHTML = "<p>Product Not Found</p>";
                return;
            }
            list.forEach(item => {
                container.innerHTML += `
                    <div class="product">
                        <img class="product-img" src="${item.img}" alt="${item.name}">
                        <p class="product-name">${item.name}</p>
                        <p class="price">${item.price}</p>
                        <p class="prev-price">${item.prevPrice}</p>
                    </div>
                `;
            });
        }

        displayProducts(products);

        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = searchInput.value.toLowerCase();
            const filtered = products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
            displayProducts(filtered);
        });

        /* ================= Carousel ================= */
        const carouselImages = [
            'https://ng.jumia.is/cms/0-1-weekly-cps/0-2026/Febuary/Valentine/HOMEPAGESLIDE.gif',
            'https://ng.jumia.is/cms/0-1-weekly-cps/0-2026/Febuary/Valentine/Brand-days/Trendyol/Homepage-slider-712x384-bd.jpg',
            'https://ng.jumia.is/cms/0-1-weekly-cps/0-2026/Awoof-of-the-month/0-2-Feb/712X384.jpg',
            'https://ng.jumia.is/cms/0-1-weekly-cps/0-2026/Febuary/Valentine/Brand-days/EUCERIN/Homepageslider712x384.jpg',
            'https://ng.jumia.is/cms/0-1-weekly-cps/0-2025/Global-mini-Campaigns/0-2-Updated-generic/Artboard1.jpg',
            'https://ng.jumia.is/cms/0-1-weekly-cps/0-2026/Febuary/TrendyShoes/Updated/DesktopHomepageSlider_712x384_trndyshoe.jpg',
            'https://ng.jumia.is/cms/0-1-initiatives/Jumia-delivery/update/712x384.jpg',
        ];

        const carouselImg = document.getElementById('carousel-img');
        const prevBtn = document.getElementById('prev');
        const nextBtn = document.getElementById('next');
        const dotsContainer = document.getElementById('dots');
        let currentIndex = 0;

        function updateCarousel() {
            carouselImg.src = carouselImages[currentIndex];
            document.querySelectorAll('.dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        carouselImages.forEach((_, i) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if(i===0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentIndex = i;
                updateCarousel();
            });
            dotsContainer.appendChild(dot);
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex -1 + carouselImages.length)%carouselImages.length;
            updateCarousel();
        });
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex +1)%carouselImages.length;
            updateCarousel();
        });

        setInterval(() => {
            currentIndex = (currentIndex +1)%carouselImages.length;
            updateCarousel();
        }, 3000);
    
