/* =========================================================
   HEYCAT COFFEE SHOP
   SCRIPT.JS
   VERSION — FINAL / COHERENT WITH INDEX.HTML
========================================================= */

"use strict";


/* =========================================================
   1. DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       2. ELEMENTS
    ====================================================== */

    const header =
        document.getElementById("header");

    const menuToggle =
        document.getElementById("menuToggle");

    const nav =
        document.getElementById("nav");


    /* =====================================================
       3. CATS CAROUSEL ELEMENTS
    ====================================================== */

    const catCarousel =
        document.getElementById("catCarousel");

    const catPrev =
        document.getElementById("catPrev");

    const catNext =
        document.getElementById("catNext");

    const catDots =
        document.getElementById("catDots");

    const catCards =
        Array.from(
            document.querySelectorAll(".cat-card")
        );


    /* =====================================================
       4. LIGHTBOX ELEMENTS
    ====================================================== */

    const lightbox =
        document.getElementById("lightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const closeLightbox =
        document.getElementById("closeLightbox");

    const galleryImages =
        document.querySelectorAll(
            ".gallery-grid img"
        );


    /* =====================================================
       5. CAT MODAL ELEMENTS
    ====================================================== */

    const catModal =
        document.getElementById("catModal");

    const catModalBackdrop =
        document.getElementById("catModalBackdrop");

    const closeCatModal =
        document.getElementById("closeCatModal");

    const modalCatImage =
        document.getElementById("modalCatImage");

    const catModalName =
        document.getElementById("catModalName");

    const catInfoList =
        document.getElementById("catInfoList");


    /* =====================================================
       6. MENU MODAL ELEMENTS
    ====================================================== */

    const menuModal =
        document.getElementById("menuModal");

    const menuModalBackdrop =
        document.getElementById("menuModalBackdrop");

    const closeMenuModal =
        document.getElementById("closeMenuModal");

    const menuModalTitle =
        document.getElementById("menuModalTitle");

    const menuModalIcon =
        document.getElementById("menuModalIcon");

    const menuProducts =
        document.getElementById("menuProducts");

    const menuCategoryButtons =
        Array.from(
            document.querySelectorAll(
                ".menu-category-btn"
            )
        );


    /* =====================================================
       7. BODY SCROLL LOCK
    ====================================================== */

    function updateBodyScroll() {

        const modalOpen =
            lightbox?.classList.contains("active") ||
            catModal?.classList.contains("active") ||
            menuModal?.classList.contains("active");

        document.body.classList.toggle(
            "no-scroll",
            Boolean(modalOpen)
        );

    }


    /* =====================================================
       8. HEADER ON SCROLL
    ====================================================== */

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 30
        );

    }


    updateHeader();


    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );


    /* =====================================================
       9. MOBILE NAVIGATION
    ====================================================== */

    function closeMobileMenu() {

        if (!nav || !menuToggle) return;

        nav.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.textContent = "☰";

    }


    function toggleMobileMenu() {

        if (!nav || !menuToggle) return;

        const isOpen =
            nav.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

        menuToggle.textContent =
            isOpen
                ? "×"
                : "☰";

    }


    if (menuToggle && nav) {

        menuToggle.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

                toggleMobileMenu();

            }
        );

    }


    /* CLOSE NAV WHEN LINK IS CLICKED */

    if (nav) {

        nav.querySelectorAll("a").forEach(
            (link) => {

                link.addEventListener(
                    "click",
                    () => {

                        closeMobileMenu();

                    }
                );

            }
        );

    }


    /* CLOSE NAV WHEN RESIZING TO DESKTOP */

    window.addEventListener(
        "resize",
        () => {

            if (window.innerWidth > 800) {

                closeMobileMenu();

            }

        }
    );


    /* =====================================================
       10. SMOOTH INTERNAL LINKS
    ====================================================== */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(
        (link) => {

            link.addEventListener(
                "click",
                function (event) {

                    const targetId =
                        this.getAttribute("href");

                    if (
                        !targetId ||
                        targetId === "#"
                    ) {
                        return;
                    }

                    const target =
                        document.querySelector(
                            targetId
                        );

                    if (!target) {
                        return;
                    }

                    event.preventDefault();

                    const headerHeight =
                        header
                            ? header.offsetHeight
                            : 0;

                    const targetPosition =
                        target.getBoundingClientRect().top +
                        window.scrollY -
                        headerHeight;

                    window.scrollTo({
                        top:
                            Math.max(
                                targetPosition,
                                0
                            ),
                        behavior: "smooth"
                    });

                }
            );

        }
    );


    /* =====================================================
       11. CATS CAROUSEL
    ====================================================== */

    if (
        catCarousel &&
        catCards.length
    ) {


        /* =================================================
           GET CARD STEP
        ================================================= */

        function getCarouselStep() {

            const firstCard =
                catCards[0];

            if (!firstCard) {
                return 300;
            }

            const cardWidth =
                firstCard.getBoundingClientRect()
                    .width;

            const style =
                window.getComputedStyle(
                    catCarousel
                );

            const gap =
                parseFloat(
                    style.columnGap ||
                    style.gap ||
                    "0"
                ) || 0;

            return cardWidth + gap;

        }


        /* =================================================
           CREATE DOTS
        ================================================= */

        function createCatDots() {

            if (!catDots) return;

            catDots.innerHTML = "";

            catCards.forEach(
                (card, index) => {

                    const dot =
                        document.createElement(
                            "button"
                        );

                    dot.type = "button";

                    dot.className =
                        "cat-dot";

                    dot.setAttribute(
                        "aria-label",
                        `Go to ${card.dataset.name || "cat"}`
                    );

                    dot.addEventListener(
                        "click",
                        () => {

                            scrollToCat(index);

                        }
                    );

                    catDots.appendChild(
                        dot
                    );

                }
            );

            updateCatDots();

        }


        /* =================================================
           SCROLL TO SPECIFIC CAT
        ================================================= */

        function scrollToCat(index) {

            const card =
                catCards[index];

            if (!card) return;

            catCarousel.scrollTo({
                left: card.offsetLeft,
                behavior: "smooth"
            });

        }


        /* =================================================
           FIND ACTIVE CAT
        ================================================= */

        function getClosestCatIndex() {

            const carouselCenter =
                catCarousel.scrollLeft +
                catCarousel.clientWidth / 2;

            let closestIndex = 0;

            let smallestDistance =
                Infinity;

            catCards.forEach(
                (card, index) => {

                    const cardCenter =
                        card.offsetLeft +
                        card.offsetWidth / 2;

                    const distance =
                        Math.abs(
                            carouselCenter -
                            cardCenter
                        );

                    if (
                        distance <
                        smallestDistance
                    ) {

                        smallestDistance =
                            distance;

                        closestIndex =
                            index;

                    }

                }
            );

            return closestIndex;

        }


        /* =================================================
           UPDATE DOTS
        ================================================= */

        function updateCatDots() {

            if (!catDots) return;

            const dots =
                catDots.querySelectorAll(
                    ".cat-dot"
                );

            if (!dots.length) return;

            const activeIndex =
                getClosestCatIndex();

            dots.forEach(
                (dot, index) => {

                    dot.classList.toggle(
                        "active",
                        index === activeIndex
                    );

                }
            );

        }


        /* =================================================
           PREVIOUS
        ================================================= */

        catPrev?.addEventListener(
            "click",
            () => {

                catCarousel.scrollBy({
                    left:
                        -getCarouselStep(),
                    behavior:
                        "smooth"
                });

            }
        );


        /* =================================================
           NEXT
        ================================================= */

        catNext?.addEventListener(
            "click",
            () => {

                catCarousel.scrollBy({
                    left:
                        getCarouselStep(),
                    behavior:
                        "smooth"
                });

            }
        );


        /* =================================================
           CAROUSEL SCROLL
        ================================================= */

        let scrollTimer = null;

        catCarousel.addEventListener(
            "scroll",
            () => {

                clearTimeout(
                    scrollTimer
                );

                scrollTimer =
                    setTimeout(
                        updateCatDots,
                        50
                    );

            },
            { passive: true }
        );


        /* =================================================
           RESIZE
        ================================================= */

        window.addEventListener(
            "resize",
            () => {

                updateCatDots();

            }
        );


        createCatDots();

    }


    /* =====================================================
       12. CAT PROFILE DATA LABELS
    ====================================================== */

    const catFieldLabels = {

        breed: {
            icon: "🐱",
            title: "Breed"
        },

        race: {
            icon: "🐱",
            title: "Breed"
        },

        gender: {
            icon: "💗",
            title: "Gender"
        },

        color: {
            icon: "🎨",
            title: "Color"
        },

        personality: {
            icon: "💭",
            title: "Personality"
        },

        vibes: {
            icon: "✨",
            title: "Vibes"
        },

        loves: {
            icon: "💕",
            title: "Loves"
        },

        "best-at": {
            icon: "⭐",
            title: "Best at"
        },

        "best-friend": {
            icon: "🐾",
            title: "Best friend"
        },

        "favorite-treat": {
            icon: "🍗",
            title: "Favorite treat"
        },

        "favorite-spot": {
            icon: "🛏️",
            title: "Favorite spot"
        },

        "special-trait": {
            icon: "💎",
            title: "Special trait"
        },

        "special-talent": {
            icon: "🌟",
            title: "Special talent"
        },

        "known-for": {
            icon: "👀",
            title: "Known for"
        },

        looks: {
            icon: "🤍",
            title: "Looks"
        },

        social: {
            icon: "👥",
            title: "Social"
        },

        "son-of": {
            icon: "👶",
            title: "Family"
        },

        "fun-fact": {
            icon: "🎉",
            title: "Fun fact"
        }

    };


    /* =====================================================
       13. FORMAT DATA TITLE
    ====================================================== */

    function formatDataTitle(key) {

        return key
            .replace(/-/g, " ")
            .replace(
                /\b\w/g,
                letter =>
                    letter.toUpperCase()
            );

    }


    /* =====================================================
       14. CREATE CAT INFO ITEM
    ====================================================== */

    function createCatInfoItem(
        icon,
        title,
        text
    ) {

        const item =
            document.createElement("div");

        item.className =
            "cat-info-item";


        const iconElement =
            document.createElement("span");

        iconElement.className =
            "cat-info-icon";

        iconElement.textContent =
            icon;


        const content =
            document.createElement("div");


        const titleElement =
            document.createElement("span");

        titleElement.className =
            "cat-info-title";

        titleElement.textContent =
            title;


        const paragraph =
            document.createElement("p");

        paragraph.textContent =
            text;


        content.appendChild(
            titleElement
        );

        content.appendChild(
            paragraph
        );


        item.appendChild(
            iconElement
        );

        item.appendChild(
            content
        );


        return item;

    }


    /* =====================================================
       15. OPEN CAT MODAL
    ====================================================== */

    function openCatModal(card) {

        if (
            !catModal ||
            !catModalName ||
            !modalCatImage ||
            !catInfoList ||
            !card
        ) {
            return;
        }


        const data =
            card.dataset;


        const name =
            data.name ||
            "HEYCAT Resident";


        const image =
            data.image ||
            card.querySelector("img")?.getAttribute("src") ||
            "";


        catModalName.textContent =
            name;


        modalCatImage.src =
            image;


        modalCatImage.alt =
            `${name} from HEYCAT Coffee Shop`;


        catInfoList.innerHTML =
            "";


        Object.entries(data).forEach(
            ([key, value]) => {

                if (
                    key === "name" ||
                    key === "image" ||
                    !value
                ) {
                    return;
                }


                const field =
                    catFieldLabels[key] || {
                        icon: "🐾",
                        title:
                            formatDataTitle(
                                key
                            )
                    };


                const item =
                    createCatInfoItem(
                        field.icon,
                        field.title,
                        value
                    );


                catInfoList.appendChild(
                    item
                );

            }
        );


        catModal.classList.add(
            "active"
        );


        catModal.setAttribute(
            "aria-hidden",
            "false"
        );


        updateBodyScroll();


        requestAnimationFrame(
            () => {

                closeCatModal?.focus();

            }
        );

    }


    /* =====================================================
       16. CLOSE CAT MODAL
    ====================================================== */

    function closeCatProfile() {

        if (!catModal) return;

        catModal.classList.remove(
            "active"
        );

        catModal.setAttribute(
            "aria-hidden",
            "true"
        );


        if (modalCatImage) {

            modalCatImage.removeAttribute(
                "src"
            );

        }


        updateBodyScroll();

    }


    /* =====================================================
       17. CAT CARD EVENTS
    ====================================================== */

    catCards.forEach(
        (card) => {

            card.addEventListener(
                "click",
                () => {

                    openCatModal(card);

                }
            );


            card.addEventListener(
                "keydown",
                (event) => {

                    if (
                        event.key === "Enter" ||
                        event.key === " "
                    ) {

                        event.preventDefault();

                        openCatModal(card);

                    }

                }
            );

        }
    );


    closeCatModal?.addEventListener(
        "click",
        closeCatProfile
    );


    catModalBackdrop?.addEventListener(
        "click",
        closeCatProfile
    );


    /* =====================================================
       18. LIGHTBOX
    ====================================================== */

    function openLightbox(image) {

        if (
            !lightbox ||
            !lightboxImage ||
            !image
        ) {
            return;
        }


        const source =
            image.currentSrc ||
            image.getAttribute("src");


        if (!source) return;


        lightboxImage.src =
            source;


        lightboxImage.alt =
            image.alt ||
            "HEYCAT gallery image";


        lightbox.classList.add(
            "active"
        );


        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );


        updateBodyScroll();


        requestAnimationFrame(
            () => {

                closeLightbox?.focus();

            }
        );

    }


    /* =====================================================
       19. CLOSE LIGHTBOX
    ====================================================== */

    function closeGalleryLightbox() {

        if (!lightbox) return;


        lightbox.classList.remove(
            "active"
        );


        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );


        if (lightboxImage) {

            lightboxImage.removeAttribute(
                "src"
            );

            lightboxImage.alt =
                "";

        }


        updateBodyScroll();

    }


    /* =====================================================
       20. GALLERY EVENTS
    ====================================================== */

    galleryImages.forEach(
        (image) => {

            image.addEventListener(
                "click",
                () => {

                    openLightbox(image);

                }
            );

        }
    );


    closeLightbox?.addEventListener(
        "click",
        closeGalleryLightbox
    );


    lightbox?.addEventListener(
        "click",
        (event) => {

            if (
                event.target === lightbox
            ) {

                closeGalleryLightbox();

            }

        }
    );


    /* =====================================================
       21. MENU MODAL
       
       IMPORTANT:
       Les images sont récupérées directement depuis
       .menu-category-data dans ton HTML.
       
       Cela évite les erreurs de noms de fichiers.
    ====================================================== */

    function createMenuProductCard(
        imageElement,
        index
    ) {

        const card =
            document.createElement("article");

        card.className =
            "menu-product-card";


        const imageWrap =
            document.createElement("div");

        imageWrap.className =
            "menu-product-image";


        const image =
            document.createElement("img");


        const source =
            imageElement.getAttribute("src");


        image.src =
            source;


        image.alt =
            imageElement.alt ||
            `HEYCAT menu item ${index + 1}`;


        image.loading =
            "lazy";


        image.addEventListener(
            "error",
            () => {

                card.remove();

            }
        );


        imageWrap.appendChild(
            image
        );


        card.appendChild(
            imageWrap
        );


        return card;

    }


    /* =====================================================
       22. OPEN MENU MODAL
    ====================================================== */

    function openMenuModal(button) {

        if (
            !menuModal ||
            !menuProducts ||
            !button
        ) {
            return;
        }


        const categoryKey =
            button.dataset.menuCategory ||
            "";


        const title =
            button.dataset.menuTitle ||
            "Menu";


        const icon =
            button.dataset.menuIcon ||
            "🐾";


        const dataContainer =
            button.querySelector(
                ".menu-category-data"
            );


        if (menuModalTitle) {

            menuModalTitle.textContent =
                title;

        }


        if (menuModalIcon) {

            menuModalIcon.textContent =
                icon;

        }


        menuProducts.innerHTML =
            "";


        if (!dataContainer) {

            const empty =
                document.createElement("div");

            empty.className =
                "menu-empty";

            empty.textContent =
                "Our menu is being updated. Come back soon 🐾";

            menuProducts.appendChild(
                empty
            );

        } else {

            const images =
                Array.from(
                    dataContainer.querySelectorAll(
                        "img"
                    )
                );


            if (!images.length) {

                const empty =
                    document.createElement("div");

                empty.className =
                    "menu-empty";

                empty.textContent =
                    "Our menu is being updated. Come back soon 🐾";

                menuProducts.appendChild(
                    empty
                );

            } else {

                images.forEach(
                    (image, index) => {

                        const product =
                            createMenuProductCard(
                                image,
                                index
                            );

                        menuProducts.appendChild(
                            product
                        );

                    }
                );

            }

        }


        menuModal.dataset.category =
            categoryKey;


        menuModal.classList.add(
            "active"
        );


        menuModal.setAttribute(
            "aria-hidden",
            "false"
        );


        updateBodyScroll();


        requestAnimationFrame(
            () => {

                closeMenuModal?.focus();

            }
        );

    }


    /* =====================================================
       23. CLOSE MENU MODAL
    ====================================================== */

    function closeMenuPopup() {

        if (!menuModal) return;


        menuModal.classList.remove(
            "active"
        );


        menuModal.setAttribute(
            "aria-hidden",
            "true"
        );


        if (menuProducts) {

            menuProducts.innerHTML =
                "";

        }


        updateBodyScroll();

    }


    /* =====================================================
       24. MENU BUTTON EVENTS
    ====================================================== */

    menuCategoryButtons.forEach(
        (button) => {

            button.addEventListener(
                "click",
                (event) => {

                    /*
                     * Empêche les clics internes
                     * de créer des comportements
                     * inattendus.
                     */

                    event.preventDefault();

                    openMenuModal(button);

                }
            );

        }
    );


    closeMenuModal?.addEventListener(
        "click",
        closeMenuPopup
    );


    menuModalBackdrop?.addEventListener(
        "click",
        closeMenuPopup
    );


    /* =====================================================
       25. ESCAPE KEY
    ====================================================== */

    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key !== "Escape"
            ) {
                return;
            }


            if (
                menuModal?.classList.contains(
                    "active"
                )
            ) {

                closeMenuPopup();

                return;

            }


            if (
                catModal?.classList.contains(
                    "active"
                )
            ) {

                closeCatProfile();

                return;

            }


            if (
                lightbox?.classList.contains(
                    "active"
                )
            ) {

                closeGalleryLightbox();

                return;

            }


            if (
                nav?.classList.contains(
                    "open"
                )
            ) {

                closeMobileMenu();

            }

        }
    );


    /* =====================================================
       26. CLOSE MOBILE NAV OUTSIDE
    ====================================================== */

    document.addEventListener(
        "click",
        (event) => {

            if (
                window.innerWidth > 800 ||
                !nav ||
                !menuToggle
            ) {
                return;
            }


            if (
                !nav.classList.contains(
                    "open"
                )
            ) {
                return;
            }


            const insideNav =
                nav.contains(
                    event.target
                );


            const insideToggle =
                menuToggle.contains(
                    event.target
                );


            if (
                !insideNav &&
                !insideToggle
            ) {

                closeMobileMenu();

            }

        }
    );


    /* =====================================================
       27. ACCESSIBILITY INITIAL STATE
    ====================================================== */

    if (catModal) {

        catModal.setAttribute(
            "aria-hidden",
            "true"
        );

    }


    if (menuModal) {

        menuModal.setAttribute(
            "aria-hidden",
            "true"
        );

    }


    if (lightbox) {

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );

    }


    /* =====================================================
       28. PREVENT MODAL CONTENT CLICKS FROM PROPAGATING
    ====================================================== */

    document
        .querySelector(
            ".cat-modal-content"
        )
        ?.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

            }
        );


    document
        .querySelector(
            ".menu-modal-content"
        )
        ?.addEventListener(
            "click",
            (event) => {

                event.stopPropagation();

            }
        );


    /* =====================================================
       29. FINAL MESSAGE
    ====================================================== */

    console.log(
        "HEYCAT Coffee Shop — JavaScript loaded successfully 🐾"
    );

});
