
function abrirConcepto(concepto) {

    const ventana = document.getElementById("ventanaConcepto");
    const titulo = document.getElementById("tituloConcepto");
    const definicion = document.getElementById("definicionConcepto");
    const sintaxis = document.getElementById("sintaxisConcepto");
    const ejemplo = document.getElementById("ejemploConcepto");

    const idioma = localStorage.getItem("idiomaTagBook") || "es";

    const conceptos = {

        html: {
            titulo: ["HTML", "HTML"],
            definicion: [
                "Lenguaje de marcado que permite crear la estructura de una página web.",
                "Markup language used to create the structure of a web page."
            ],
            sintaxis: "<html> ... </html>",
            ejemplo: "<h1>Hola mundo</h1>"
        },

        encabezados: {
            titulo: ["Encabezados", "Headings"],
            definicion: [
                "Se utilizan para crear títulos y subtítulos en una página web.",
                "They are used to create titles and subtitles on a web page."
            ],
            sintaxis: "<h1>Texto</h1>",
            ejemplo: "<h1>Mi página web</h1>"
        },

        parrafos: {
            titulo: ["Párrafos", "Paragraphs"],
            definicion: [
                "Permiten organizar el contenido en bloques de texto.",
                "They allow you to organize content into blocks of text."
            ],
            sintaxis: "<p>Texto</p>",
            ejemplo: "<p>Bienvenidos a mi página.</p>"
        },

        imagenes: {
            titulo: ["Imágenes", "Images"],
            definicion: [
                "Permiten insertar imágenes dentro de una página web.",
                "They allow you to insert images into a web page."
            ],
            sintaxis: "<img src='imagen.jpg' alt='Descripción'>",
            ejemplo: "<img src='foto.jpg' alt='Mi foto'>"
        },

        css: {
            titulo: ["CSS", "CSS"],
            definicion: [
                "Lenguaje utilizado para definir el diseño y la apariencia de una página web.",
                "Language used to define the design and appearance of a web page."
            ],
            sintaxis: "selector { propiedad: valor; }",
            ejemplo: "h1 { color: purple; }"
        },

        colores: {
            titulo: ["Colores", "Colors"],
            definicion: [
                "La propiedad color permite cambiar el color del texto.",
                "The color property allows you to change the text color."
            ],
            sintaxis: "color: valor;",
            ejemplo: "p { color: blue; }"
        },

        fondos: {
            titulo: ["Fondos", "Backgrounds"],
            definicion: [
                "La propiedad background-color permite cambiar el color de fondo de un elemento.",
                "The background-color property allows you to change an element's background color."
            ],
            sintaxis: "background-color: valor;",
            ejemplo: "body { background-color: lightblue; }"
        },

        margenes: {
            titulo: ["Márgenes", "Margins"],
            definicion: [
                "La propiedad margin establece el espacio exterior de un elemento.",
                "The margin property sets the outer spacing of an element."
            ],
            sintaxis: "margin: valor;",
            ejemplo: "div { margin: 20px; }"
        },

        javascript: {
            titulo: ["JavaScript", "JavaScript"],
            definicion: [
                "Lenguaje de programación que permite agregar interactividad a las páginas web.",
                "Programming language that allows you to add interactivity to web pages."
            ],
            sintaxis: "let nombre = valor;",
            ejemplo: "let mensaje = 'Hola mundo';"
        },

        variables: {
            titulo: ["Variables", "Variables"],
            definicion: [
                "Permiten almacenar datos que pueden utilizarse durante la ejecución del programa.",
                "They allow you to store data that can be used while a program runs."
            ],
            sintaxis: "let nombre = valor;",
            ejemplo: "let edad = 15;"
        },

        funciones: {
            titulo: ["Funciones", "Functions"],
            definicion: [
                "Son bloques de código que realizan una tarea específica.",
                "They are blocks of code that perform a specific task."
            ],
            sintaxis: "function nombre() { }",
            ejemplo: "function saludar() { alert('Hola'); }"
        },

        condicionales: {
            titulo: ["Condicionales", "Conditionals"],
            definicion: [
                "Permiten ejecutar instrucciones dependiendo de si una condición se cumple o no.",
                "They allow instructions to run depending on whether a condition is true or false."
            ],
            sintaxis: "if (condicion) { } else { }",
            ejemplo: "if (edad >= 18) { alert('Mayor de edad'); }"
        }
    };

    const dato = conceptos[concepto];

    if (!dato) return;

    const posicionIdioma = idioma === "en" ? 1 : 0;

    titulo.textContent = dato.titulo[posicionIdioma];
    definicion.textContent = dato.definicion[posicionIdioma];
    sintaxis.textContent = dato.sintaxis;
    ejemplo.textContent = dato.ejemplo;

    // Traducir los títulos de la ventana
    const titulosVentana = ventana.querySelectorAll("h3");

    titulosVentana[0].textContent =
        idioma === "en" ? "Definition" : "Definición";

    titulosVentana[1].textContent =
        idioma === "en" ? "Syntax" : "Sintaxis";

    titulosVentana[2].textContent =
        idioma === "en" ? "Example" : "Ejemplo";

    ventana.showModal();
}

function cerrarConcepto() {
    document.getElementById("ventanaConcepto").close();
}

function buscarConceptos() {

    const busqueda = document.getElementById("buscarConcepto").value.toLowerCase().trim();

    const tarjetas = document.querySelectorAll(".tarjeta-concepto");

    tarjetas.forEach(function(tarjeta) {

        const nombre = tarjeta.querySelector("h3").textContent.toLowerCase();

        if (nombre.includes(busqueda)) {
            tarjeta.style.display = "";
        } else {
            tarjeta.style.display = "none";
        }

    });

    const categorias = document.querySelectorAll(".grupo-conceptos");

    categorias.forEach(function(categoria) {

        const tarjetasVisibles = categoria.querySelectorAll(".tarjeta-concepto:not([style*='display: none'])");

        if (tarjetasVisibles.length > 0) {
            categoria.style.display = "";
        } else {
            categoria.style.display = "none";
        }

    });
}

function seleccionarFondo(fondo) {
    localStorage.setItem("fondoElegido", fondo);
    console.log("Ruta del fondo:", fondo);

    const contenido = document.querySelector(".contenido");

    contenido.style.backgroundImage = `url("${fondo}")`;
    contenido.style.backgroundSize = "cover";
    contenido.style.backgroundPosition = "center";
    contenido.style.backgroundRepeat = "no-repeat";

    alert("¡Fondo seleccionado correctamente!");
}

document.addEventListener("DOMContentLoaded", function() {

    const fondoGuardado = localStorage.getItem("fondoElegido");
    const contenido = document.querySelector(".contenido");

    if (fondoGuardado && contenido) {
        contenido.style.backgroundImage = `url("${fondoGuardado}")`;
        contenido.style.backgroundSize = "cover";
        contenido.style.backgroundPosition = "center";
        contenido.style.backgroundRepeat = "no-repeat";
        contenido.style.backgroundAttachment = "fixed";
    }

});


/* =====================================
   SISTEMA DE APUNTES DE TAGBOOK
===================================== */

let apunteActual = null;

let apuntesGuardados = JSON.parse(
    localStorage.getItem("tagbook_apuntes")
) || [];

let rangoSeleccionado = null;


// ELEMENTOS DEL HTML
const paginaApuntes = document.getElementById("paginaApuntes");
const editorApunte = document.getElementById("editorApunte");
const tituloApunte = document.getElementById("tituloApunte");
const contenidoApunte = document.getElementById("contenidoApunte");
const categoriaApunte = document.getElementById("categoriaApunte");
const listaApuntes = document.getElementById("listaApuntes");
const hojaCuaderno = document.getElementById("hojaCuaderno");


// ABRIR UN CUADERNO NUEVO
function abrirEditor() {

    apunteActual = null;

    tituloApunte.value = "";
    contenidoApunte.innerHTML = "";
    categoriaApunte.value = "HTML";

    hojaCuaderno.style.backgroundColor = "#FFFAFC";
    contenidoApunte.style.color = "#2F3B59";
    contenidoApunte.style.fontFamily = "Arial";
    contenidoApunte.style.fontSize = "16px";

    document.getElementById("tipoLetra").value = "Arial";
    document.getElementById("tamanoLetra").value = "16px";
    document.getElementById("colorLetra").value = "#2F3B59";
    document.getElementById("colorHoja").value = "#FFFAFC";
    document.getElementById("tipoHoja").value = "puntos";

    cambiarFormatoHoja();

    paginaApuntes.hidden = true;
    editorApunte.hidden = false;
}


// VOLVER A LA PAGINA PRINCIPAL
function volverApuntes() {

    editorApunte.hidden = true;
    paginaApuntes.hidden = false;

    renderizarApuntes();
}


// GUARDAR UN APUNTE
function guardarApunte() {

    const titulo = tituloApunte.value.trim();
    const contenido = contenidoApunte.innerHTML.trim();

    if (titulo === "" || contenido === "") {
        alert("Completa el título y el contenido de tu apunte.");
        return;
    }

    const datosApunte = {
        id: apunteActual || Date.now(),
        titulo: titulo,
        contenido: contenido,
        categoria: categoriaApunte.value,
        colorHoja: hojaCuaderno.style.backgroundColor || "#FFFAFC",
        colorLetra: contenidoApunte.style.color || "#2F3B59",
        tipoLetra: contenidoApunte.style.fontFamily || "Arial",
        tamanoLetra: contenidoApunte.style.fontSize || "16px",
        tipoHoja: document.getElementById("tipoHoja").value,
        favorito: false
    };

    if (apunteActual !== null) {

        const indice = apuntesGuardados.findIndex(
            apunte => apunte.id === apunteActual
        );

        if (indice !== -1) {
            datosApunte.favorito =
                apuntesGuardados[indice].favorito;
            apuntesGuardados[indice] = datosApunte;
        }

    } else {

        apuntesGuardados.push(datosApunte);
        apunteActual = datosApunte.id;

    }

    localStorage.setItem(
        "tagbook_apuntes",
        JSON.stringify(apuntesGuardados)
    );

    alert("¡Tu apunte se guardó correctamente! 💗");

    volverApuntes();
}


// MOSTRAR LOS APUNTES GUARDADOS
function renderizarApuntes() {

    listaApuntes.innerHTML = "";

    const busqueda = document
        .getElementById("buscarApunte")
        .value.toLowerCase();

    const resultados = apuntesGuardados.filter(apunte =>
        apunte.titulo.toLowerCase().includes(busqueda)
    );

    if (resultados.length === 0) {

        const mensaje = document.createElement("p");

        mensaje.className = "mensaje-vacio";
        mensaje.textContent = apuntesGuardados.length === 0
            ? "Todavía no tienes apuntes. ¡Crea el primero!"
            : "No encontramos apuntes con ese nombre.";

        listaApuntes.appendChild(mensaje);
        return;
    }

    resultados.forEach(apunte => {

        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta-apunte";

        const titulo = document.createElement("h3");
        titulo.textContent = apunte.titulo;

        const categoria = document.createElement("p");
        categoria.textContent = "Categoría: " + apunte.categoria;

        const favorito = document.createElement("span");
        favorito.textContent = apunte.favorito ? "⭐" : "☆";

        const botonAbrir = document.createElement("button");
        botonAbrir.textContent = "Abrir cuaderno";
        botonAbrir.type = "button";
        botonAbrir.onclick = () => abrirApunte(apunte.id);

        tarjeta.appendChild(favorito);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(categoria);
        tarjeta.appendChild(botonAbrir);

        listaApuntes.appendChild(tarjeta);

    });
}


// ABRIR UN APUNTE EXISTENTE
function abrirApunte(id) {

    const apunte = apuntesGuardados.find(
        elemento => elemento.id === id
    );

    if (!apunte) return;

    apunteActual = apunte.id;

    tituloApunte.value = apunte.titulo;
    contenidoApunte.innerHTML = apunte.contenido;
    categoriaApunte.value = apunte.categoria;

    hojaCuaderno.style.backgroundColor = apunte.colorHoja;
    contenidoApunte.style.color = apunte.colorLetra;
    contenidoApunte.style.fontFamily = apunte.tipoLetra;
    contenidoApunte.style.fontSize = apunte.tamanoLetra;

    document.getElementById("tipoLetra").value = apunte.tipoLetra;
    document.getElementById("tamanoLetra").value = apunte.tamanoLetra;
    document.getElementById("colorLetra").value = apunte.colorLetra;
    document.getElementById("colorHoja").value = apunte.colorHoja;
    document.getElementById("tipoHoja").value = apunte.tipoHoja;

    cambiarFormatoHoja();

    paginaApuntes.hidden = true;
    editorApunte.hidden = false;
}


// ELIMINAR EL APUNTE ACTUAL
function eliminarApunteActual() {

    if (apunteActual === null) return;

    const confirmar = confirm("¿Deseas eliminar este apunte?");

    if (!confirmar) return;

    apuntesGuardados = apuntesGuardados.filter(
        apunte => apunte.id !== apunteActual
    );

    localStorage.setItem(
        "tagbook_apuntes",
        JSON.stringify(apuntesGuardados)
    );

    apunteActual = null;

    volverApuntes();
}


// MARCAR O DESMARCAR FAVORITO
function cambiarFavorito() {

    if (apunteActual === null) return;

    const apunte = apuntesGuardados.find(
        elemento => elemento.id === apunteActual
    );

    if (!apunte) return;

    apunte.favorito = !apunte.favorito;

    localStorage.setItem(
        "tagbook_apuntes",
        JSON.stringify(apuntesGuardados)
    );

    renderizarApuntes();

    alert(apunte.favorito
        ? "¡Apunte agregado a favoritos! ⭐"
        : "Apunte quitado de favoritos.");
}


// CAMBIAR EL FORMATO DE LA HOJA
function cambiarFormatoHoja() {

    const formato = document.getElementById("tipoHoja").value;

    hojaCuaderno.classList.remove(
        "hoja-lineas",
        "hoja-cuadricula",
        "hoja-lisa"
    );

    if (formato === "lineas") {
        hojaCuaderno.classList.add("hoja-lineas");
    }

    if (formato === "cuadricula") {
        hojaCuaderno.classList.add("hoja-cuadricula");
    }

    if (formato === "lisa") {
        hojaCuaderno.classList.add("hoja-lisa");
    }
}


// CAMBIAR EL COLOR DE LA HOJA
function cambiarColorHoja() {

    const color = document.getElementById("colorHoja").value;

    hojaCuaderno.style.backgroundColor = color;
}


// CAMBIAR EL COLOR DE LAS LETRAS
function cambiarColorLetra() {

    const color = document.getElementById("colorLetra").value;

    contenidoApunte.focus();
    restaurarSeleccion();

    document.execCommand("styleWithCSS", false, true);
    document.execCommand("foreColor", false, color);
}


// CAMBIAR LA TIPOGRAFIA
function cambiarTipografia() {
    const fuente = document.getElementById("tipoLetra").value;

    contenidoApunte.style.fontFamily = fuente;

    // Aplicar la tipografía a los textos que ya tienen formato
    contenidoApunte.querySelectorAll("*").forEach(function(elemento) {
        elemento.style.fontFamily = fuente;
    });
}


// CAMBIAR EL TAMAÑO DE LETRA
function cambiarTamano() {

    const tamano = document.getElementById("tamanoLetra").value;

    contenidoApunte.style.fontSize = tamano;
}


// GUARDAR LA SELECCION DE TEXTO
document.addEventListener("selectionchange", function() {

    const seleccion = window.getSelection();

    if (
        seleccion &&
        seleccion.rangeCount > 0 &&
        contenidoApunte.contains(seleccion.anchorNode)
    ) {
        rangoSeleccionado = seleccion.getRangeAt(0).cloneRange();
    }

});


// RECUPERAR LA SELECCION
function restaurarSeleccion() {

    if (!rangoSeleccionado) return;

    const seleccion = window.getSelection();

    seleccion.removeAllRanges();
    seleccion.addRange(rangoSeleccionado);
}


// APLICAR NEGRITA, CURSIVA Y SUBRAYADO
function formatearTexto(formato) {

    contenidoApunte.focus();
    restaurarSeleccion();

    document.execCommand("styleWithCSS", false, true);
    document.execCommand(formato, false, null);
}


// RESALTAR TEXTO
function resaltarTexto() {

    const color = document.getElementById("colorResaltado").value;

    contenidoApunte.focus();
    restaurarSeleccion();

    document.execCommand("styleWithCSS", false, true);
    document.execCommand("hiliteColor", false, color);
}


// INSERTAR EMOJIS
function insertarEmoji(emoji) {

    contenidoApunte.focus();
    restaurarSeleccion();

    document.execCommand("insertText", false, emoji);
}


// BUSCAR APUNTES
document.getElementById("buscarApunte").addEventListener(
    "input",
    renderizarApuntes
);


// CONECTAR LAS HERRAMIENTAS
document.getElementById("tipoHoja").addEventListener(
    "change",
    cambiarFormatoHoja
);

document.getElementById("tipoLetra").addEventListener(
    "change",
    cambiarTipografia
);

document.getElementById("tamanoLetra").addEventListener(
    "change",
    cambiarTamano
);

document.getElementById("colorHoja").addEventListener(
    "input",
    cambiarColorHoja
);

document.getElementById("colorLetra").addEventListener(
    "input",
    cambiarColorLetra
);

document.getElementById("colorResaltado").addEventListener(
    "change",
    resaltarTexto
);


// CONECTAR LOS BOTONES DE FAVORITO Y ELIMINAR
document.querySelector(
    '.encabezado-editor button[title="Destacar"]'
).onclick = cambiarFavorito;

document.querySelector(
    '.encabezado-editor button[title="Eliminar"]'
).onclick = eliminarApunteActual;


// CARGAR LOS APUNTES AL ABRIR LA PAGINA
renderizarApuntes();


/* =================================
   SISTEMA DE IDIOMAS DE TAGBOOK
================================= */

const traducciones = {
    es: {
        inicio: "Inicio",
        perfil: "Perfil",
        glosario: "Glosario",
        apuntes: "Apuntes",
        configuracion: "Configuración",
        apariencia: "Apariencia",
        tituloConfig: "Configuración",
        subtituloConfig: "Personaliza tu experiencia en TagBook.",
        idioma: "Idioma",
        descripcionIdioma: "Selecciona el idioma de tu aplicación.",
        idiomaApp: "Idioma de la aplicación",
        tema: "Apariencia",
        descripcionTema: "Personaliza los colores y fondos de tu espacio.",
        personalizar: "Personalizar apariencia →",
        cuenta: "Cuenta",
        descripcionCuenta: "Consulta tu información personal.",
        verPerfil: "Ver mi perfil →"
    },

    en: {
        inicio: "Home",
        perfil: "Profile",
        glosario: "Glossary",
        apuntes: "Notes",
        configuracion: "Settings",
        apariencia: "Appearance",
        tituloConfig: "Settings",
        subtituloConfig: "Customize your TagBook experience.",
        idioma: "Language",
        descripcionIdioma: "Choose your application language.",
        idiomaApp: "Application language",
        tema: "Appearance",
        descripcionTema: "Customize the colors and backgrounds of your space.",
        personalizar: "Customize appearance →",
        cuenta: "Account",
        descripcionCuenta: "View your personal information.",
        verPerfil: "View my profile →"
    }
};


function cambiarIdioma(idioma) {
    localStorage.setItem("idiomaTagBook", idioma);

    document.documentElement.lang = idioma;

    // Traducir elementos que tengan data-es y data-en
    document.querySelectorAll("[data-es][data-en]").forEach(function(elemento) {
        elemento.textContent = elemento.getAttribute("data-" + idioma);
    });

    // Traducir placeholders
    document.querySelectorAll("[data-es-placeholder][data-en-placeholder]").forEach(function(elemento) {
        elemento.placeholder = elemento.getAttribute("data-" + idioma + "-placeholder");
    });

    // Actualizar el selector si existe
    const selectorIdioma = document.getElementById("idioma");
    if (selectorIdioma) {
        selectorIdioma.value = idioma;
    }
}

document.addEventListener("DOMContentLoaded", function() {
    const selectorIdioma = document.getElementById("idioma");

    const idiomaGuardado = localStorage.getItem("idiomaTagBook") || "es";

    if (selectorIdioma) {
        selectorIdioma.value = idiomaGuardado;
        selectorIdioma.addEventListener("change", function() {
            cambiarIdioma(this.value);
        });
    }

    cambiarIdioma(idiomaGuardado);
});


function aplicarTraducciones() {

    const idioma = localStorage.getItem("idiomaTagBook") || "es";

    document.documentElement.lang = idioma;

    // Traducir textos
    document.querySelectorAll("[data-es][data-en]").forEach(function(elemento) {
        elemento.textContent = elemento.getAttribute("data-" + idioma);
    });

    // Traducir placeholders
    document.querySelectorAll("[data-es-placeholder][data-en-placeholder]").forEach(function(elemento) {
        elemento.placeholder = elemento.getAttribute("data-" + idioma + "-placeholder");
    });
}

// Aplicar el idioma al abrir cualquier página
document.addEventListener("DOMContentLoaded", aplicarTraducciones);

function aplicarTraducciones() {
    const idioma = localStorage.getItem("idiomaTagBook") || "es";

    document.documentElement.lang = idioma;

    document.querySelectorAll("[data-es][data-en]").forEach(function(elemento) {
        elemento.textContent = elemento.getAttribute("data-" + idioma);
    });

    document.querySelectorAll("[data-es-placeholder][data-en-placeholder]").forEach(function(elemento) {
        elemento.placeholder = elemento.getAttribute("data-" + idioma + "-placeholder");
    });
}

document.addEventListener("DOMContentLoaded", aplicarTraducciones);