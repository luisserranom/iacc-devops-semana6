
"use strict";

/* =========================================
   1. REFERENCIAS A ELEMENTOS HTML
========================================= */

const elementos = {
    estadoApi: document.getElementById("estado-api"),
    totalDocumentos: document.getElementById("total-documentos"),
    busqueda: document.getElementById("busqueda"),
    categoria: document.getElementById("categoria"),
    mensaje: document.getElementById("mensaje"),
    listaDocumentos: document.getElementById("lista-documentos")
};

// Almacenamos los datos recibidos desde Flask.
let documentos = [];


/* =========================================
   2. COMPROBAR ESTADO DE LA API
========================================= */

async function comprobarEstadoApi() {
    try {
        const respuesta = await fetch("/health", {
            cache: "no-store"
        });

        if (!respuesta.ok) {
            throw new Error("La API no responde correctamente");
        }

        const datos = await respuesta.json();

        if (datos.status !== "ok") {
            throw new Error("La API no está saludable");
        }

        elementos.estadoApi.textContent = "API operativa";
        elementos.estadoApi.className = "estado-api estado-api--ok";

    } catch (error) {
        console.error("Error al comprobar la API:", error);

        elementos.estadoApi.textContent = "API no disponible";
        elementos.estadoApi.className = "estado-api estado-api--error";
    }
}


/* =========================================
   3. CONSULTAR DOCUMENTOS DE LA API
========================================= */

async function cargarDocumentos() {
    elementos.mensaje.textContent = "Cargando documentos...";

    try {
        const respuesta = await fetch("/api/documentos", {
            cache: "no-store"
        });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos.documentos)) {
            throw new Error("Formato de respuesta incorrecto");
        }

        documentos = datos.documentos;

        elementos.totalDocumentos.textContent = documentos.length;

        cargarCategorias();
        aplicarFiltros();

    } catch (error) {
        console.error("Error al cargar documentos:", error);

        elementos.totalDocumentos.textContent = "—";
        elementos.listaDocumentos.replaceChildren();

        elementos.mensaje.textContent =
            "No fue posible obtener los documentos desde la API.";

        elementos.mensaje.className = "mensaje-error";
    }
}


/* =========================================
   4. CARGAR CATEGORÍAS
========================================= */

function cargarCategorias() {
    // Eliminamos opciones anteriores.
    elementos.categoria.replaceChildren();

    const opcionTodas = document.createElement("option");
    opcionTodas.value = "";
    opcionTodas.textContent = "Todas las categorías";

    elementos.categoria.appendChild(opcionTodas);

    // Obtenemos categorías sin repetir.
    const categorias = [
        ...new Set(documentos.map(doc => doc.categoria))
    ].filter(Boolean).sort((a, b) => a.localeCompare(b, "es"));

    categorias.forEach(categoria => {
        const opcion = document.createElement("option");

        opcion.value = categoria;
        opcion.textContent = categoria;

        elementos.categoria.appendChild(opcion);
    });
}


/* =========================================
   5. CREAR UNA TARJETA DE DOCUMENTO
========================================= */

function crearTarjeta(documento) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-documento";

    const categoria = document.createElement("span");
    categoria.className = "documento-categoria";
    categoria.textContent = documento.categoria;

    const titulo = document.createElement("h3");
    titulo.textContent = documento.titulo;

    const descripcion = document.createElement("p");
    descripcion.textContent = documento.descripcion;

    const codigo = document.createElement("span");
    codigo.className = "documento-codigo";
    codigo.textContent = `Código: ${documento.codigo}`;

    tarjeta.appendChild(categoria);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(descripcion);
    tarjeta.appendChild(codigo);

    return tarjeta;
}


/* =========================================
   6. MOSTRAR DOCUMENTOS EN EL HTML
========================================= */

function mostrarDocumentos(lista) {
    elementos.listaDocumentos.replaceChildren();

    elementos.mensaje.className = "";

    if (lista.length === 0) {
        elementos.mensaje.textContent =
            "No se encontraron documentos con esos filtros.";
        return;
    }

    elementos.mensaje.textContent = "";

    const fragmento = document.createDocumentFragment();

    lista.forEach(documento => {
        fragmento.appendChild(crearTarjeta(documento));
    });

    elementos.listaDocumentos.appendChild(fragmento);
}


/* =========================================
   7. NORMALIZAR TEXTO PARA BÚSQUEDAS
========================================= */

function normalizarTexto(valor) {
    return String(valor ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}


/* =========================================
   8. FILTRAR DOCUMENTOS
========================================= */

function aplicarFiltros() {
    const texto = normalizarTexto(elementos.busqueda.value);
    const categoria = elementos.categoria.value;

    const resultado = documentos.filter(documento => {
        const contenido = normalizarTexto(
            `${documento.titulo} ${documento.descripcion} ${documento.codigo}`
        );

        const coincideTexto = contenido.includes(texto);

        const coincideCategoria =
            categoria === "" || documento.categoria === categoria;

        return coincideTexto && coincideCategoria;
    });

    mostrarDocumentos(resultado);
}


/* =========================================
   9. EVENTOS DE LA INTERFAZ
========================================= */

elementos.busqueda.addEventListener("input", aplicarFiltros);

elementos.categoria.addEventListener("change", aplicarFiltros);


/* =========================================
   10. INICIALIZAR APLICACIÓN
========================================= */

comprobarEstadoApi();
cargarDocumentos();
