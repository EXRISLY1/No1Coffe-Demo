/* ==========================================================================
   NO1 COFFEE ADANA - Main JS
   Minimal & High-Performance Scripts
   ========================================================================== */

   document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Preloader ---
    const preloader = document.getElementById("preloader");
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = "0";
            setTimeout(() => {
                preloader.style.display = "none";
            }, 500);
        }, 800); // Kısa ve akıcı bir loading süresi
    }

    // --- 2. Header Scroll ---
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }, { passive: true });

    // --- 3. Mobile Menu ---
    const burger = document.getElementById("burger");
    const mobMenu = document.getElementById("mobMenu");
    const mobClose = document.getElementById("mobClose");
    
    if (burger && mobMenu && mobClose) {
        burger.addEventListener("click", () => {
            mobMenu.classList.add("open");
            document.body.style.overflow = "hidden";
            burger.setAttribute("aria-expanded", "true");
        });
        
        mobClose.addEventListener("click", () => {
            mobMenu.classList.remove("open");
            document.body.style.overflow = "";
            burger.setAttribute("aria-expanded", "false");
        });
        
        // Menü linklerine tıklanınca kapat
        mobMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mobMenu.classList.remove("open");
                document.body.style.overflow = "";
                burger.setAttribute("aria-expanded", "false");
            });
        });
    }

    // --- 4. Intersection Observer Animations ---
    const observerOptions = {
        root: null,
        rootMargin: "0px 0px -50px 0px",
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.anim-fade-up, .anim-slide-up').forEach(el => {
        observer.observe(el);
    });

    // --- 5. Menu Filtering ---
    const filterBtns = document.querySelectorAll('.m-filter');
    const menuItems = document.querySelectorAll('.ml-item');

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Aktif class'ı değiştir
            filterBtns.forEach(f => {
                f.classList.remove("active");
                f.setAttribute("aria-selected", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");

            const filterValue = btn.getAttribute("data-filter");

            // Filtreleme işlemi
            menuItems.forEach(item => {
                if (filterValue === "all" || item.getAttribute("data-cat") === filterValue) {
                    item.style.display = "flex";
                    // Kısa bir animasyon için
                    item.style.opacity = "0";
                    setTimeout(() => {
                        item.style.opacity = "1";
                    }, 50);
                } else {
                    item.style.display = "none";
                }
            });
        });
    });

    // --- 6. Menu Search ---
    const menuSearch = document.getElementById("menuSearch");
    if(menuSearch) {
        menuSearch.addEventListener("input", (e) => {
            const term = e.target.value.toLowerCase();
            // Arama yapıldığında filtreleri sıfırla (hepsini aktif yap ki arama tümünde çalışsın)
            filterBtns.forEach(f => f.classList.remove("active"));
            document.querySelector('.m-filter[data-filter="all"]').classList.add("active");

            menuItems.forEach(item => {
                const text = item.innerText.toLowerCase();
                if(text.includes(term)) {
                    item.style.display = "flex";
                } else {
                    item.style.display = "none";
                }
            });
        });
    }

});
