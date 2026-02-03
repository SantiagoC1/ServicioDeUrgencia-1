document.addEventListener("DOMContentLoaded", () => {
    // --- LÓGICA DEL MENÚ MÓVIL ---
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            // Alternar visibilidad (mostrar/ocultar)
            mobileMenu.classList.toggle('hidden');
        });
        
        // Cerrar menú al hacer clic en un enlace
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // --- CARGA DE DATOS DE CONFIGURACIÓN ---
    if (typeof clientConfig === 'undefined') {
        console.error("Falta config.js");
        return;
    }

    const updateText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.innerText = text;
    };
    
    const updateLink = (id, href) => {
        const el = document.getElementById(id);
        if (el) el.href = href;
    };

    // 1. Textos
    updateText("page-title", clientConfig.pageTitle);
    updateText("nav-brand", clientConfig.brandName);
    updateText("footer-brand", clientConfig.brandName);
    updateText("hero-location", clientConfig.heroLocation);
    updateText("hero-badge", clientConfig.heroBadge);
    updateText("matricula-badge", clientConfig.matricula);
    updateText("footer-location", clientConfig.location);
    updateText("footer-phone", "+" + clientConfig.phoneNumber);
    
    // Texto "Sobre mi"
    updateText("exp-years", clientConfig.yearsExp);
    updateText("about-cert", clientConfig.matricula);
    
    const aboutText = `Mi nombre es ${clientConfig.name}, electricista matriculado con amplia trayectoria en ${clientConfig.heroLocation}.`;
    updateText("about-text-1", aboutText);

    // 2. Enlaces (Teléfono y WhatsApp)
    const waLink = `https://wa.me/${clientConfig.phoneNumber}?text=${encodeURIComponent(clientConfig.whatsappMessage)}`;
    const telLink = `tel:+${clientConfig.phoneNumber}`;

    updateLink("nav-btn-call", telLink);
    updateLink("hero-cta-call", telLink);
    
    updateLink("hero-cta-whatsapp", waLink);
    updateLink("guarantee-btn", waLink);
    updateLink("float-whatsapp-btn", waLink);

    console.log("⚡ Sistema eléctrico cargado para: " + clientConfig.brandName);
});