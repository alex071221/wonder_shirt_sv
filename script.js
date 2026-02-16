let currentLang = 'es';
let currentProductName = "";
let currentImages = []; // Array para manejar las fotos
let currentImgIndex = 0; // Índice de la foto actual

// Tu número configurado
const miNumeroWA = "50360581776"; 

const translations = {
    es: {
        eyebrow: "La Camisa Que Buscas",
        heroTitle: "A Tu Comodidad",
        heroDesc: "Descubre El Estilo Inolvidable Para Ti En Wonder Print",
        btnHero: "Ver Colección",
        catalogTitle: "Colección Exclusiva",
        search: "Buscar estilo...",
        lblFabric: "TELA", lblFit: "TALLA", lblCollar: "CUELLO", lblCare: "CUIDADO",
        btnWA: "Consultar por WhatsApp",
        waMsg: "¡Hola! quisiera saber donde estan ubicados y mas informacion sobre las camisas de "
    },
    en: {
        eyebrow: "The Shirt You're Looking For",
        heroTitle: "At Your Comfort",
        heroDesc: "Discover Your Unforgettable Style At Wonder Print",
        btnHero: "View Collection",
        catalogTitle: "Exclusive Collection",
        search: "Search style...",
        lblFabric: "FABRIC", lblFit: "SIZE", lblCollar: "COLLAR", lblCare: "CARE",
        btnWA: "Inquire via WhatsApp",
        waMsg: "Hello! I'm interested in the shirt: "
    }
};

// Función mejorada para abrir el modal (Soporta una imagen o un array de imágenes)
function openModal(name, price, fabric, fit, collar, care, imgData) {
    currentProductName = name;
    
    // Configurar textos
    document.getElementById("m-title").innerText = name;
    document.getElementById("m-price").innerText = price;
    document.getElementById("m-fabric").innerText = fabric;
    document.getElementById("m-fit").innerText = fit;
    document.getElementById("m-collar").innerText = collar;
    document.getElementById("m-care").innerText = care;

    // Lógica de Imágenes (Galería)
    if (Array.isArray(imgData)) {
        currentImages = imgData;
    } else {
        currentImages = [imgData];
    }
    
    currentImgIndex = 0;
    updateModalImage();

    // Mostrar/Ocultar flechas según cantidad de imágenes
    const arrows = document.querySelectorAll('.nav-arrow');
    arrows.forEach(arrow => {
        arrow.style.display = currentImages.length > 1 ? "block" : "none";
    });

    document.getElementById("productModal").style.display = "block";
    document.body.style.overflow = "hidden";
}

// Función para cambiar de imagen (Flechitas)
function changeModalImg(step) {
    currentImgIndex += step;
    if (currentImgIndex >= currentImages.length) currentImgIndex = 0;
    if (currentImgIndex < 0) currentImgIndex = currentImages.length - 1;
    updateModalImage();
}

function updateModalImage() {
    document.getElementById("m-img").src = currentImages[currentImgIndex];
}

function closeModal() {
    document.getElementById("productModal").style.display = "none";
    document.body.style.overflow = "auto";
}

function contactWA() {
    const msg = translations[currentLang].waMsg + (currentProductName || "Wonder Shirt");
    window.open(`https://wa.me/${miNumeroWA}?text=${encodeURIComponent(msg)}`, '_blank');
}

function changeLang(lang) {
    currentLang = lang;
    document.getElementById('btn-es').classList.toggle('active', lang === 'es');
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    
    document.getElementById('txt-eyebrow').innerText = translations[lang].eyebrow;
    document.getElementById('txt-hero-title').innerText = translations[lang].heroTitle;
    document.getElementById('txt-hero-desc').innerText = translations[lang].heroDesc;
    document.getElementById('txt-btn-hero').innerHTML = `${translations[lang].btnHero} <i class="fa-solid fa-chevron-down"></i>`;
    document.getElementById('txt-catalog-title').innerText = translations[lang].catalogTitle;
    document.getElementById('searchInput').placeholder = translations[lang].search;
    
    document.getElementById('lbl-fabric').innerHTML = `<i class="fa-solid fa-scroll"></i> ${translations[lang].lblFabric}`;
    document.getElementById('lbl-fit').innerHTML = `<i class="fa-solid fa-shirt"></i> ${translations[lang].lblFit}`;
    document.getElementById('lbl-collar').innerHTML = `<i class="fa-solid fa-tie"></i> ${translations[lang].lblCollar}`;
    document.getElementById('lbl-care').innerHTML = `<i class="fa-solid fa-soap"></i> ${translations[lang].lblCare}`;
    document.getElementById('txt-btn-wa').innerHTML = `<i class="fab fa-whatsapp"></i> ${translations[lang].btnWA}`;
}

function filterProducts() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let cards = document.getElementsByClassName('product-card');
    for (let i = 0; i < cards.length; i++) {
        let name = cards[i].querySelector('h3').innerText.toLowerCase();
        cards[i].style.display = name.includes(input) ? "block" : "none";
    }
}