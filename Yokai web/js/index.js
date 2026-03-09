function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'es',
        includedLanguages: 'en,fr,it,pt,de,ja,zh-CN',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false
    }, 'google_translate_element');
}

function actualizarContenidoIdioma() {
    const selectorGoogle = document.querySelector('.goog-te-combo');
    const imagenBandera = document.getElementById('lang-flag');
    const textoSigla = document.getElementById('lang-label');

    if (!selectorGoogle || !imagenBandera) return;

    const codigoIdioma = selectorGoogle.value;
    
    // Configuración de rutas y siglas
    let nombreImagen = "espana.png";
    let sigla = "ES";

    // Mapeo según tus archivos en la carpeta 'banderas'
    switch (codigoIdioma) {
        case 'en': 
            nombreImagen = "suiza.png"; // Usando suiza para inglés como pediste
            sigla = "EN"; 
            break;
        case 'fr': 
            nombreImagen = "francia.png"; 
            sigla = "FR"; 
            break;
        case 'ja': 
            nombreImagen = "japon.png"; 
            sigla = "JP"; 
            break;
        case 'pt': 
            nombreImagen = "portugal.png"; 
            sigla = "PT"; 
            break;
        case 'zh-CN': 
            nombreImagen = "china.png"; 
            sigla = "CH"; 
            break;
        case 'de': 
            nombreImagen = "suiza.png"; // Si no tienes alemania.png, usamos suiza
            sigla = "AL"; 
            break;
        case 'it': 
            nombreImagen = "suiza.png"; 
            sigla = "IT"; 
            break;
        default:
            nombreImagen = "espana.png";
            sigla = "ES";
    }

    // CONSTRUCCIÓN DE LA RUTA (Exactamente como tu HTML)
    const rutaFinal = "banderas/" + nombreImagen;
    
    // Solo actualizamos si la ruta ha cambiado para evitar parpadeos
    if (imagenBandera.getAttribute('src') !== rutaFinal) {
        imagenBandera.src = rutaFinal;
        if (textoSigla) textoSigla.innerText = sigla;
    }
}

// Escuchar cuando el usuario cambia el idioma en el selector
document.addEventListener('change', function(event) {
    if (event.target.classList.contains('goog-te-combo')) {
        actualizarContenidoIdioma();
    }
});

// Comprobación constante para asegurar que la bandera siempre coincida
setInterval(actualizarContenidoIdioma, 1000);