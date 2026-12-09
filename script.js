
"use strict";

// ============================================
// SISTEMA LA SIEMBRA
// Agronegocios La Siembra - Chepén 2026
// ============================================

// Cuentas provisionales para las pruebas
const usuariosIniciales = [
    {
        usuario: "admin",
        password: "Admin123",
        nombre: "Administrador",
        rol: "Administrador"
    },
    {
        usuario: "vendedor",
        password: "Vendedor123",
        nombre: "Vendedor",
        rol: "Vendedor"
    },
    {
        usuario: "almacenero",
        password: "Almacen123",
        nombre: "Almacenero",
        rol: "Almacenero"
    },
    {
        usuario: "gerente",
        password: "Gerente123",
        nombre: "Gerente",
        rol: "Gerente"
    }
];

// Elemento principal
const app = document.getElementById("app");

// Inicializar sistema


document.addEventListener("DOMContentLoaded", () => {
    console.log("Sistema La Siembra iniciado.");

    inicializarUsuarios();
    inicializarProductos();
    inicializarMovimientos();
    inicializarVentas();
    inicializarComprobantes();
    eliminarVentasNoIdentificadas();
    mostrarLogin();
});


// ============================================
// ALMACENAMIENTO DE USUARIOS
// ============================================

function inicializarUsuarios() {
    const usuariosGuardados = localStorage.getItem("usuarios");

    if (!usuariosGuardados) {
        const usuariosPreparados = usuariosIniciales.map(usuario => ({
            ...usuario,
            estado: "Activo"
        }));

        localStorage.setItem(
            "usuarios",
            JSON.stringify(usuariosPreparados)
        );
    }
}

function obtenerUsuarios() {
    return JSON.parse(localStorage.getItem("usuarios")) || [];
}

function guardarUsuarios(usuarios) {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}


// ============================================
// MOSTRAR INICIO DE SESIÓN
// ============================================

function mostrarLogin() {
    app.innerHTML = `
        <section class="login-container">
            <div class="login-brand">
                <div class="brand-icon">LS</div>
                <h1>LA SIEMBRA</h1>
                <p>Sistema de ventas e inventario</p>
            </div>

            <div class="login-card">
                <h2>Bienvenido</h2>
                <p class="login-description">
                    Ingresa tus credenciales para acceder al sistema.
                </p>

                <form id="loginForm">
                    <div class="form-group">
                        <label for="usuario">Usuario</label>
                        <input
                            type="text"
                            id="usuario"
                            placeholder="Ingresa tu usuario"
                            autocomplete="username"
                            required
                        >
                    </div>

                    <div class="form-group">
                        <label for="password">Contraseña</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Ingresa tu contraseña"
                            autocomplete="current-password"
                            required
                        >
                    </div>

                    <p id="loginMessage" class="message"
                       role="alert"></p>

                    <button type="submit" class="btn-primary">
                        Iniciar sesión
                    </button>
                </form>

                <p class="login-footer">
                    Agronegocios La Siembra · Chepén 2026
                </p>
            </div>
        </section>
    `;

    const formulario = document.getElementById("loginForm");

    formulario.addEventListener("submit", iniciarSesion);
}

// ============================================
// VALIDAR CREDENCIALES
// ============================================


function iniciarSesion(event) {
    event.preventDefault();

    const usuarioIngresado =
        document.getElementById("usuario").value.trim();

    const passwordIngresada =
        document.getElementById("password").value;

    const mensaje = document.getElementById("loginMessage");

    const usuarios = obtenerUsuarios();

    const usuarioEncontrado = usuarios.find(usuario =>
        usuario.usuario === usuarioIngresado &&
        usuario.password === passwordIngresada
    );

    if (!usuarioEncontrado) {
        mensaje.textContent = "Usuario o contraseña incorrectos.";
        return;
    }

    if (usuarioEncontrado.estado !== "Activo") {
        mensaje.textContent = "Esta cuenta se encuentra desactivada.";
        return;
    }

    const sesion = {
        usuario: usuarioEncontrado.usuario,
        nombre: usuarioEncontrado.nombre,
        rol: usuarioEncontrado.rol
    };

    sessionStorage.setItem(
        "usuarioActual",
        JSON.stringify(sesion)
    );



// ============================================
// REGISTRAR ACCESO AL SISTEMA
// ============================================

const historialAccesos = JSON.parse(
    localStorage.getItem("historialAccesos") || "[]"
);

const ahora = new Date();

historialAccesos.push({
    usuario: usuarioEncontrado.usuario,
    nombre: usuarioEncontrado.nombre,
    rol: usuarioEncontrado.rol,
    fecha: ahora.toLocaleDateString("es-PE"),
    hora: ahora.toLocaleTimeString("es-PE"),
    accion: "Inicio de sesión"
});

localStorage.setItem(
    "historialAccesos",
    JSON.stringify(historialAccesos)
);







    mostrarPanel(sesion);
}

// ============================================
// MOSTRAR PANEL SEGÚN EL ROL
// ============================================


// ============================================
// MÓDULOS DISPONIBLES SEGÚN EL ROL
// ============================================

const modulosPorRol = {
    Administrador: [
        {
            id: "usuarios",
            titulo: "Gestión de usuarios",
            descripcion: "Administrar las cuentas de los trabajadores."
        },
        
        {
            id: "accesos",
            titulo: "Historial de accesos",
            descripcion: "Consultar el historial de ingreso al sistema."
        }
    ],

    Vendedor: [
        {
            id: "catalogo",
            titulo: "Consultar productos",
            descripcion: "Consultar productos, precios y existencias."
        },
        {
            id: "ventas",
            titulo: "Registrar ventas",
            descripcion: "Registrar operaciones de venta y pagos."
        },
        {
            id: "comprobantes",
            titulo: "Comprobantes internos",
            descripcion: "Consultar los comprobantes de las ventas."
        },
        {
            id: "historial",
            titulo: "Historial de ventas",
            descripcion: "Consultar las ventas realizadas por el usuario."
        }
    ],

    Almacenero: [
        {
            id: "productos",
            titulo: "Gestión de productos",
            descripcion: "Registrar y modificar productos."
        },
        {
            id: "categorias",
            titulo: "Categorías",
            descripcion: "Organizar los productos por categorías."
        },
        {
            id: "entradas",
            titulo: "Entradas de inventario",
            descripcion: "Registrar ingresos de productos al inventario."
        },
        {
            id: "ajustes",
            titulo: "Ajustes de inventario",
            descripcion: "Registrar pérdidas, daños y discrepancias."
        },
        {
            id: "movimientos",
            titulo: "Movimientos de inventario",
            descripcion: "Consultar los movimientos registrados."
        },
        {
            id: "stock",
            titulo: "Control de existencias",
            descripcion: "Identificar productos con stock bajo o agotado."
        }
    ],

    Gerente: [
        {
            id: "indicadores",
            titulo: "Indicadores generales",
            descripcion: "Consultar los indicadores del negocio."
        },
        {
            id: "productos",
            titulo: "Productos y existencias",
            descripcion: "Consultar el estado general del inventario."
        },
        {
            id: "ventas",
            titulo: "Ventas generales",
            descripcion: "Consultar las ventas de todos los vendedores."
        },
        {
            id: "vendedores",
            titulo: "Ventas por vendedor",
            descripcion: "Analizar los resultados de cada vendedor."
        },
        {
            id: "movimientos",
            titulo: "Movimientos de inventario",
            descripcion: "Consultar las entradas y salidas."
        },
        {
            id: "reportes",
            titulo: "Reportes generales",
            descripcion: "Consultar información consolidada del negocio."
        }
    ]
};

// ============================================
// MOSTRAR PANEL PRINCIPAL
// ============================================

function mostrarPanel(usuario) {

    const modulos = modulosPorRol[usuario.rol] || [];

    app.innerHTML = `
        <div class="dashboard">

            <aside class="sidebar">

                <div class="sidebar-brand">
                    <h2>LA SIEMBRA</h2>
                    <p>Sistema de ventas e inventario</p>
                </div>

                <p class="sidebar-label">Menú principal</p>

                <nav class="sidebar-menu">
                    <button class="menu-button active"
                            data-module="inicio">
                        Inicio
                    </button>

                    ${modulos.map(modulo => `
                        <button class="menu-button"
                                data-module="${modulo.id}">
                            ${modulo.titulo}
                        </button>
                    `).join("")}
                </nav>

                <div class="sidebar-user">
                    <strong>${usuario.nombre}</strong>
                    <span>${usuario.rol}</span>

                    <button id="cerrarSesion"
                            class="btn-logout">
                        Cerrar sesión
                    </button>
                </div>

            </aside>

            <main class="dashboard-main">

                <header class="topbar">
                    <h2 id="tituloPagina">Panel principal</h2>
                    <span>Agronegocios La Siembra · 2026</span>
                </header>

                <section id="dashboardContent"
                         class="dashboard-content">
                </section>

            </main>

        </div>
    `;

    // Eventos de navegación
    document.querySelectorAll(".menu-button")
        .forEach(boton => {
            boton.addEventListener("click", () => {

                const moduloId = boton.dataset.module;

                document.querySelectorAll(".menu-button")
                    .forEach(item =>
                        item.classList.remove("active")
                    );

                boton.classList.add("active");

                mostrarContenidoModulo(moduloId, usuario);
            });
        });

    // Evento para cerrar sesión
    document.getElementById("cerrarSesion")
        .addEventListener("click", cerrarSesion);

    // Mostrar pantalla inicial
    mostrarContenidoModulo("inicio", usuario);
}

// ============================================
// MOSTRAR CONTENIDO DE CADA MÓDULO
// ============================================

function mostrarContenidoModulo(moduloId, usuario) {

    const contenido = document.getElementById("dashboardContent");
    const tituloPagina = document.getElementById("tituloPagina");

    if (moduloId === "inicio") {

        tituloPagina.textContent = "Panel principal";

        const modulos = modulosPorRol[usuario.rol] || [];

        contenido.innerHTML = `
            <div class="welcome-section">
                <h1>Bienvenido, ${usuario.nombre}</h1>

                <p>
                    Has ingresado al sistema como
                    <strong>${usuario.rol}</strong>.
                    Selecciona uno de los módulos disponibles
                    para comenzar a trabajar.
                </p>
            </div>

            <h2 style="color:#174D35; font-size:18px;">
                Módulos disponibles
            </h2>

            <div class="module-grid">

                ${modulos.map(modulo => `
                    <button class="module-card"
                            data-open-module="${modulo.id}">

                        <h3>${modulo.titulo}</h3>
                        <p>${modulo.descripcion}</p>

                    </button>
                `).join("")}

            </div>
        `;

        // Eventos de las tarjetas
        document.querySelectorAll("[data-open-module]")
            .forEach(tarjeta => {
                tarjeta.addEventListener("click", () => {

                    const id = tarjeta.dataset.openModule;

                    document.querySelector(
                        `[data-module="${id}"]`
                    ).click();

                });
            });

        return;
    }




    // Abrir la gestión de usuarios
    if (moduloId === "usuarios" ||
        moduloId === "trabajadores" ||
        moduloId === "roles") {

        if (usuario.rol !== "Administrador") {
            contenido.innerHTML = `
                <div class="content-panel">
                    <h2>Acceso no autorizado</h2>
                    <p>No tienes permiso para administrar usuarios.</p>
                </div>
            `;
            return;
        }

        tituloPagina.textContent = "Gestión de usuarios";
        mostrarGestionUsuarios();
        return;
    }





    // Abrir el módulo de productos
    if (moduloId === "productos") {

        if (!["Almacenero", "Gerente"].includes(usuario.rol)) {
            contenido.innerHTML = `
                <div class="content-panel">
                    <h2>Acceso no autorizado</h2>
                    <p>No tienes permiso para consultar productos.</p>
                </div>
            `;
            return;
        }

        tituloPagina.textContent = "Gestión de productos";

        mostrarGestionProductos(usuario);
        return;
    }



// ============================================
// GESTIÓN DE CATEGORÍAS
// ============================================

function obtenerCategorias() {
    return JSON.parse(localStorage.getItem("categorias") || "[]");
}

function guardarCategorias(categorias) {
    localStorage.setItem("categorias", JSON.stringify(categorias));
}

function registrarCategoria(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombreCategoria").value.trim();
    const descripcion = document.getElementById("descripcionCategoria").value.trim();

    if (!nombre) {
        alert("Ingresa el nombre de la categoría.");
        return;
    }

    const categorias = obtenerCategorias();

    const existe = categorias.some(categoria =>
        categoria.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (existe) {
        alert("Esta categoría ya está registrada.");
        return;
    }

    categorias.push({
        id: Date.now(),
        nombre: nombre,
        descripcion: descripcion,
        estado: "Activo"
    });

    guardarCategorias(categorias);

    document.getElementById("formCategoria").reset();

    mostrarCategorias();

    alert("Categoría registrada correctamente.");
}



// ============================================
// ACTIVAR Y DESACTIVAR CATEGORÍAS
// ============================================

function cambiarEstadoCategoria(indice) {

    const categorias = obtenerCategorias();
    const categoria = categorias[indice];

    if (!categoria) return;

    // Evitar desactivar una categoría que esté siendo utilizada
    if (categoria.estado === "Activo") {

        const productos = obtenerProductos();

        const categoriaEnUso = productos.some(producto =>
            String(producto.categoria || "").trim().toLowerCase() ===
            categoria.nombre.trim().toLowerCase()
        );

        if (categoriaEnUso) {
            alert("No puedes desactivar esta categoría porque está asignada a uno o más productos.");
            return;
        }

        categoria.estado = "Inactivo";

    } else {
        categoria.estado = "Activo";
    }

    guardarCategorias(categorias);

    mostrarCategorias();

    alert(
        categoria.estado === "Activo"
            ? "Categoría activada correctamente."
            : "Categoría desactivada correctamente."
    );
}






function mostrarCategorias() {
    const contenedor = document.getElementById("listaCategorias");

    if (!contenedor) return;

    const categorias = obtenerCategorias();

    if (categorias.length === 0) {
        contenedor.innerHTML = "<p>No hay categorías registradas.</p>";
        return;
    }

    contenedor.innerHTML = `
    <div style="overflow-x: auto; margin-top: 20px;">
        <table style="
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            background: white;
        ">
            <thead>
                <tr style="background: #f1f5f2;">
                    <th style="border: 1px solid #cbd5cb; padding: 14px;">Nombre</th>
                    <th style="border: 1px solid #cbd5cb; padding: 14px;">Descripción</th>
                    <th style="border: 1px solid #cbd5cb; padding: 14px;">Estado</th>
                    <th style="border: 1px solid #cbd5cb; padding: 14px;">Acciones</th>
                </tr>
            </thead>

            <tbody>
                ${categorias.map((categoria, indice) => `
                    <tr>
                        <td style="border: 1px solid #cbd5cb; padding: 14px;">
                            ${escaparHTML(categoria.nombre)}
                        </td>

                        <td style="border: 1px solid #cbd5cb; padding: 14px;">
                            ${escaparHTML(categoria.descripcion || "-")}
                        </td>

                        <td style="border: 1px solid #cbd5cb; padding: 14px;">
                            ${escaparHTML(categoria.estado)}
                        </td>

                        <td style="border: 1px solid #cbd5cb; padding: 14px;">
    <div style="display: flex; gap: 8px; align-items: center;">

        <button
            type="button"
            class="btn-accion-categoria"
            data-accion="editar"
            data-indice="${indice}">
            Editar
        </button>

        <button
            type="button"
            class="btn-accion-categoria"
            data-accion="estado"
            data-indice="${indice}">
            ${categoria.estado === "Activo" ? "Desactivar" : "Activar"}
        </button>

    </div>
</td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    </div>
   `;

    contenedor.querySelectorAll(".btn-accion-categoria").forEach(boton => {
        boton.addEventListener("click", function () {
            const indice = Number(this.dataset.indice);

            if (this.dataset.accion === "editar") {
                editarCategoria(indice);
            }

            if (this.dataset.accion === "estado") {
                cambiarEstadoCategoria(indice);
            }
        });
    });
}











// ============================================
// EDITAR CATEGORÍA
// ============================================

function editarCategoria(indice) {

    const categorias = obtenerCategorias();
    const categoria = categorias[indice];

    if (!categoria) return;

    const nuevoNombre = prompt(
        "Nuevo nombre de la categoría:",
        categoria.nombre
    );

    if (nuevoNombre === null) return;

    const nombreLimpio = nuevoNombre.trim();

    if (!nombreLimpio) {
        alert("El nombre de la categoría no puede estar vacío.");
        return;
    }

    const nuevaDescripcion = prompt(
        "Nueva descripción:",
        categoria.descripcion || ""
    );

    if (nuevaDescripcion === null) return;

    const duplicada = categorias.some((item, i) =>
        i !== indice &&
        item.nombre.toLowerCase() === nombreLimpio.toLowerCase()
    );

    if (duplicada) {
        alert("Ya existe una categoría con ese nombre.");
        return;
    }

    categorias[indice].nombre = nombreLimpio;
    categorias[indice].descripcion = nuevaDescripcion.trim();

    guardarCategorias(categorias);

    mostrarCategorias();

    alert("Categoría actualizada correctamente.");
}




// ============================================
// CONSULTAR PRODUCTOS - VENDEDOR
// ============================================

if (moduloId === "catalogo") {

    if (usuario.rol !== "Vendedor") {
        contenido.innerHTML = `
            <div class="panel">
                <h3>Acceso restringido</h3>
                <p>No tienes permisos para consultar este catálogo.</p>
            </div>
        `;
        return;
    }

    tituloPagina.textContent = "Consultar productos";
    mostrarCatalogoConsulta();
    return;
}



// ============================================
// VENTAS GENERALES - GERENTE
// ============================================

if (moduloId === "ventas" && usuario.rol === "Gerente") {

    tituloPagina.textContent = "Ventas generales";

    mostrarVentasGenerales(contenido);

    return;
}


// ============================================
// VENTAS POR VENDEDOR - GERENTE
// ============================================

if (moduloId === "vendedores" && usuario.rol === "Gerente") {

    tituloPagina.textContent = "Ventas por vendedor";

    mostrarVentasPorVendedor(contenido);

    return;
}



// ============================================
// REGISTRAR VENTAS - VENDEDOR
// ============================================

if (moduloId === "ventas") {

    if (usuario.rol !== "Vendedor") {
        contenido.innerHTML = `
            <div class="panel">
                <h3>Acceso restringido</h3>
                <p>No tienes permisos para registrar ventas.</p>
            </div>
        `;
        return;
    }

    tituloPagina.textContent = "Registro de ventas";
    mostrarModuloVentas(usuario);
    return;
}



// ============================================
// COMPROBANTES INTERNOS - VENDEDOR
// ============================================

if (moduloId === "comprobantes") {

    if (usuario.rol !== "Vendedor") {
        contenido.innerHTML = `
            <div class="panel">
                <h3>Acceso restringido</h3>
                <p>No tienes permisos para consultar los comprobantes.</p>
            </div>
        `;
        return;
    }

    tituloPagina.textContent = "Comprobantes internos";

    mostrarComprobantesInternos(contenido);

    return;
}





    // Buscar el módulo dentro de los permisos del usuario
    const modulo = (modulosPorRol[usuario.rol] || [])
        .find(item => item.id === moduloId);



    // ============================================
    // MÓDULOS DE MOVIMIENTOS Y CONTROL DE EXISTENCIAS
    // ============================================

    if (["entradas", "ajustes", "movimientos", "stock"].includes(moduloId)) {

        const rolesPermitidos = ["Almacenero", "Gerente"];

        if (!rolesPermitidos.includes(usuario.rol)) {
            contenido.innerHTML = `
                <div class="content-panel">
                    <h2>Acceso no autorizado</h2>
                    <p>No tienes permiso para acceder a este módulo.</p>
                </div>
            `;
            return;
        }

        if (["entradas", "ajustes"].includes(moduloId) &&
            usuario.rol !== "Almacenero") {

            contenido.innerHTML = `
                <div class="content-panel">
                    <h2>Acceso no autorizado</h2>
                    <p>Solo el almacenero puede registrar movimientos.</p>
                </div>
            `;
            return;
        }

        const titulos = {
            entradas: "Entradas de inventario",
            ajustes: "Ajustes de inventario",
            movimientos: "Movimientos de inventario",
            stock: "Control de existencias"
        };

        tituloPagina.textContent = titulos[moduloId];

        mostrarModuloInventario(moduloId, usuario);
        return;
    }



// ============================================
// HISTORIAL DE VENTAS - VENDEDOR
// ============================================

if (moduloId === "historial") {

    if (usuario.rol !== "Vendedor") {

        contenido.innerHTML = `
            <div class="content-panel">

                <h2>Acceso no autorizado</h2>

                <p>
                    No tienes permiso para consultar el historial de ventas.
                </p>

            </div>
        `;

        return;
    }

    tituloPagina.textContent = "Historial de ventas";

    mostrarHistorialVentas(contenido, usuario);

    return;
}



// ============================================
// HISTORIAL DE ACCESOS - ADMINISTRADOR
// ============================================

if (moduloId === "accesos") {

    if (usuario.rol !== "Administrador") {

        contenido.innerHTML = `
            <div class="content-panel">

                <h2>Acceso no autorizado</h2>

                <p>
                    No tienes permiso para consultar el historial de accesos.
                </p>

            </div>
        `;

        return;
    }

    tituloPagina.textContent = "Historial de accesos";

    mostrarHistorialAccesos(contenido);

    return;
}






    // Verificar que el usuario tenga acceso
    if (!modulo) {
        tituloPagina.textContent = "Acceso no autorizado";

        contenido.innerHTML = `
            <div class="content-panel">
                <h2>Acceso no autorizado</h2>
                <p>No tienes permiso para ingresar a este módulo.</p>
            </div>
        `;

        return;
    }

    tituloPagina.textContent = modulo.titulo;


// ============================================
// CATEGORÍAS - ALMACENERO
// ============================================

if (moduloId === "categorias") {

    if (usuario.rol !== "Almacenero") {
        contenido.innerHTML = `
            <div class="content-panel">
                <h2>Acceso no autorizado</h2>
                <p>No tienes permiso para gestionar las categorías.</p>
            </div>
        `;
        return;
    }

    tituloPagina.textContent = "Categorías";

    contenido.innerHTML = `
    <div class="content-panel">

        <h2>Categorías</h2>
        <p>Organizar los productos por categorías.</p>

        <div class="form-panel">
            <h3>Registrar nueva categoría</h3>

            <form id="formCategoria">

                <div class="form-group">
                    <label for="nombreCategoria">Nombre de la categoría</label>
                    <input
                        type="text"
                        id="nombreCategoria"
                        placeholder="Ej. Fertilizantes"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="descripcionCategoria">Descripción</label>
                    <textarea
                        id="descripcionCategoria"
                        placeholder="Describe la categoría"
                    ></textarea>
                </div>

                <button type="submit" class="btn-primary">Registrar categoría</button>

            </form>
        </div>

        <div class="table-panel" style="margin-top: 35px;">
            <h3>Categorías registradas</h3>
            <div id="listaCategorias"></div>
        </div>

    </div>
`;


document.getElementById("formCategoria").addEventListener("submit", registrarCategoria);

mostrarCategorias();

    return;
}


// ============================================
// INDICADORES GENERALES - GERENTE
// ============================================

if (moduloId === "indicadores") {

    if (usuario.rol !== "Gerente") {
        contenido.innerHTML = `
            <div class="content-panel">
                <h2>Acceso no autorizado</h2>
                <p>No tienes permiso para consultar los indicadores generales.</p>
            </div>
        `;
        return;
    }

    tituloPagina.textContent = "Indicadores generales";

    mostrarPanelIndicadoresGenerales(contenido);

    return;
}



// ============================================
// REPORTES GENERALES - GERENTE
// ============================================

if (moduloId === "reportes") {

    if (usuario.rol !== "Gerente") {
        contenido.innerHTML = `
            <div class="content-panel">
                <h2>Acceso no autorizado</h2>
                <p>No tienes permiso para consultar los reportes generales.</p>
            </div>
        `;
        return;
    }

    tituloPagina.textContent = "Reportes generales";

    mostrarReportesGenerales(contenido);

    return;
}








    contenido.innerHTML = `
        <div class="content-panel">

            <h2>${modulo.titulo}</h2>

            <p>${modulo.descripcion}</p>

            <div class="module-notice">
                <strong>Módulo seleccionado</strong>
                <br>
                El apartado está incorporado a la navegación
                del sistema. En la siguiente etapa implementaremos
                sus formularios, operaciones y almacenamiento
                de información.
            </div>

        </div>
    `;
}


// ============================================
// CERRAR SESIÓN
// ============================================

function cerrarSesion() {
    sessionStorage.removeItem("usuarioActual");
    mostrarLogin();
}





// ============================================
// MÓDULO: GESTIÓN DE USUARIOS
// ============================================

function escaparHTML(valor) {
    return String(valor).replace(/[&<>"']/g, caracter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caracter]);
}

function mostrarGestionUsuarios() {

    const contenido = document.getElementById("dashboardContent");

    const usuarios = obtenerUsuarios();

    contenido.innerHTML = `
        <div class="welcome-section">
            <h1>Gestión de usuarios</h1>
            <p>
                Registra, consulta y administra las cuentas
                de los trabajadores de Agronegocios La Siembra.
            </p>
        </div>

        <div class="content-panel" style="margin-bottom:22px;">
            <h2>Registrar nuevo usuario</h2>

            <form id="formUsuario">

                <div class="form-group">
                    <label for="nombreUsuario">Nombre completo</label>
                    <input
                        type="text"
                        id="nombreUsuario"
                        placeholder="Ejemplo: Juan Pérez"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="nuevoUsuario">Nombre de usuario</label>
                    <input
                        type="text"
                        id="nuevoUsuario"
                        placeholder="Ejemplo: juan.perez"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="rolUsuario">Rol del trabajador</label>
                    <select id="rolUsuario" required>
                        <option value="">Seleccionar rol</option>
                        <option value="Administrador">Administrador</option>
                        <option value="Vendedor">Vendedor</option>
                        <option value="Almacenero">Almacenero</option>
                        <option value="Gerente">Gerente</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="passwordUsuario">Contraseña inicial</label>
                    <input
                        type="password"
                        id="passwordUsuario"
                        placeholder="Mínimo 6 caracteres"
                        minlength="6"
                        required
                    >
                </div>




<!-- DURACIÓN DEL CONTRATO -->
<div class="form-group">
    <label for="duracionContrato">Duración del contrato</label>
    <select id="duracionContrato" required>
        <option value="">Seleccionar duración</option>
        <option value="1">1 mes</option>
        <option value="3">3 meses</option>
        <option value="6">6 meses</option>
        <option value="12">12 meses</option>
    </select>
</div>

<!-- FECHA DE INICIO -->
<div class="form-group">
    <label for="fechaInicioContrato">Fecha de inicio del contrato</label>
    <input
        type="date"
        id="fechaInicioContrato"
        required
    >
</div>



                <button type="submit" class="btn-primary">
                    Registrar usuario
                </button>

                <p id="mensajeUsuario" class="message"
                   role="alert"></p>

            </form>
        </div>

        <div class="content-panel">
            <h2>Usuarios registrados</h2>

            <p style="margin-bottom:18px;">
                Total de cuentas: ${usuarios.length}
            </p>

            <div style="overflow-x:auto;">
                <table style="
                    width:100%;
                    border-collapse:collapse;
                    font-size:13px;
                ">
                    <thead>
                        <tr style="background:#EAF4ED;">
                            <th style="padding:12px;text-align:left;">Nombre</th>
<th style="padding:12px;text-align:left;">Usuario</th>
<th style="padding:12px;text-align:left;">Rol</th>
<th style="padding:12px;text-align:left;">Estado</th>
<th style="padding:12px;text-align:left;">Fecha inicio</th>
<th style="padding:12px;text-align:left;">Fecha final</th>
<th style="padding:12px;text-align:left;">Días restantes</th>
<th style="padding:12px;text-align:left;">Acciones</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${usuarios.map((usuario, indice) => `
                            <tr style="border-bottom:1px solid #DCE5DE;">
                                <td style="padding:12px;">
                                    ${escaparHTML(usuario.nombre)}
                                </td>

                                <td style="padding:12px;">
                                    ${escaparHTML(usuario.usuario)}
                                </td>

                                <td style="padding:12px;">
                                    ${escaparHTML(usuario.rol)}
                                </td>

                                
<td style="padding:12px;">
    ${usuario.estado === "Activo"
        ? '<span style="color:#16A34A;font-weight:bold;">Activo</span>'
        : '<span style="color:#DC2626;font-weight:bold;">Inactivo</span>'}
</td>

<td style="padding:12px;">
    ${usuario.fechaInicioContrato
        ? (() => {
            const [a, m, d] = usuario.fechaInicioContrato.split("-").map(Number);
            return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${a}`;
        })()
        : "Sin fecha"}
</td>

<td style="padding:12px;">
    ${usuario.fechaVencimientoContrato
        ? (() => {
            const [a, m, d] = usuario.fechaVencimientoContrato.split("-").map(Number);
            return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${a}`;
        })()
        : "Sin fecha"}
</td>

<td style="padding:12px;">
    ${usuario.fechaVencimientoContrato
        ? (() => {
            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);

            const [a, m, d] = usuario.fechaVencimientoContrato.split("-").map(Number);
            const vencimiento = new Date(a, m - 1, d);

            const diferencia = Math.ceil(
                (vencimiento - hoy) / (1000 * 60 * 60 * 24)
            );

            if (diferencia < 0) {
                return "Vencido";
            }

            if (diferencia === 0) {
                return "Vence hoy";
            }

            return `${diferencia} días restantes`;
        })()
        : "Sin contrato"}
</td>


<td style="padding:12px;">
    <button
        type="button"
        class="accion-usuario"
        data-accion="editar"
                                        data-indice="${indice}">
                                        Editar
                                    </button>

                                    <button
                                        type="button"
                                        class="accion-usuario"
                                        data-accion="estado"
                                        data-indice="${indice}">
                                        ${usuario.estado === "Activo"
                                            ? "Desactivar"
                                            : "Activar"}
                                    </button>

                                    <button
                                        type="button"
                                        class="accion-usuario"
                                        data-accion="password"
                                        data-indice="${indice}">
                                        Restablecer contraseña
                                    </button>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    // Registrar un nuevo usuario
    document.getElementById("formUsuario")
        .addEventListener("submit", registrarUsuario);

    // Acciones de cada usuario
    document.querySelectorAll(".accion-usuario")
        .forEach(boton => {
            boton.addEventListener("click", () => {

                const indice = Number(boton.dataset.indice);
                const accion = boton.dataset.accion;

                if (accion === "editar") {
                    editarUsuario(indice);
                }

                if (accion === "estado") {
                    cambiarEstadoUsuario(indice);
                }

                if (accion === "password") {
                    restablecerPassword(indice);
                }
            });
        });
}

// ============================================
// REGISTRAR USUARIO
// ============================================


function registrarUsuario(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombreUsuario")
        .value.trim();

    const usuario = document.getElementById("nuevoUsuario")
        .value.trim();

    const rol = document.getElementById("rolUsuario").value;

    const password = document.getElementById("passwordUsuario").value;

    const duracion = Number(
        document.getElementById("duracionContrato").value
    );

    const fechaInicio = document.getElementById("fechaInicioContrato").value;

    const mensaje = document.getElementById("mensajeUsuario");

    const usuarios = obtenerUsuarios();

    if (usuarios.some(item =>
        item.usuario.toLowerCase() === usuario.toLowerCase()
    )) {
        mensaje.textContent =
            "Ese nombre de usuario ya se encuentra registrado.";
        return;
    }

    if (password.length < 6) {
        mensaje.textContent =
            "La contraseña debe tener al menos 6 caracteres.";
        return;
    }

    if (!duracion || !fechaInicio) {
        mensaje.textContent =
            "Debes seleccionar la duración y fecha de inicio del contrato.";
        return;
    }

    // Calcular fecha de vencimiento
    const [anio, mes, dia] = fechaInicio.split("-").map(Number);

    const fechaVencimiento = new Date(
        anio,
        mes - 1 + duracion,
        1
    );

    const ultimoDiaMes = new Date(
        fechaVencimiento.getFullYear(),
        fechaVencimiento.getMonth() + 1,
        0
    ).getDate();

    fechaVencimiento.setDate(
        Math.min(dia, ultimoDiaMes)
    );

    const fechaFin = [
        fechaVencimiento.getFullYear(),
        String(fechaVencimiento.getMonth() + 1).padStart(2, "0"),
        String(fechaVencimiento.getDate()).padStart(2, "0")
    ].join("-");

    usuarios.push({
        nombre,
        usuario,
        password,
        rol,
        estado: "Activo",

        // Datos del contrato
        fechaInicioContrato: fechaInicio,
        duracionContratoMeses: duracion,
        fechaVencimientoContrato: fechaFin
    });

    guardarUsuarios(usuarios);

    alert("El usuario fue registrado correctamente.");

    mostrarGestionUsuarios();
}



// ============================================
// EDITAR USUARIO
// ============================================

function editarUsuario(indice) {

    const usuarios = obtenerUsuarios();
    const usuario = usuarios[indice];

    if (!usuario) return;

    // EDITAR NOMBRE
    const nuevoNombre = prompt(
        "Ingrese el nuevo nombre completo:",
        usuario.nombre
    );

    if (nuevoNombre === null) return;

    const nombreLimpio = nuevoNombre.trim();

    if (!nombreLimpio) {
        alert("El nombre no puede estar vacío.");
        return;
    }

    // EDITAR ROL
    const nuevoRol = prompt(
        "Ingrese el nuevo rol: Administrador, Vendedor, Almacenero o Gerente",
        usuario.rol
    );

    if (nuevoRol === null) return;

    const rolesPermitidos = [
        "Administrador",
        "Vendedor",
        "Almacenero",
        "Gerente"
    ];

    const rolValido = rolesPermitidos.find(
        rol => rol.toLowerCase() === nuevoRol.trim().toLowerCase()
    );

    if (!rolValido) {
        alert("El rol ingresado no es válido.");
        return;
    }

    // EDITAR FECHA DE INICIO
    const fechaActual = usuario.fechaInicioContrato || "";

    const nuevaFechaInicio = prompt(
        "Ingrese la nueva fecha de inicio del contrato (AAAA-MM-DD):",
        fechaActual
    );

    if (nuevaFechaInicio === null) return;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(nuevaFechaInicio.trim())) {
        alert("La fecha debe tener el formato AAAA-MM-DD.");
        return;
    }

    const fechaLimpia = nuevaFechaInicio.trim();
    const partesFecha = fechaLimpia.split("-").map(Number);
    const fechaValidar = new Date(
        partesFecha[0],
        partesFecha[1] - 1,
        partesFecha[2]
    );

    if (
        fechaValidar.getFullYear() !== partesFecha[0] ||
        fechaValidar.getMonth() !== partesFecha[1] - 1 ||
        fechaValidar.getDate() !== partesFecha[2]
    ) {
        alert("La fecha ingresada no es válida.");
        return;
    }

    // EDITAR DURACIÓN DEL CONTRATO
    const duracionActual = usuario.duracionContratoMeses ?? "";

    const nuevaDuracion = prompt(
        "Ingrese la duración del contrato en meses:",
        duracionActual
    );

    if (nuevaDuracion === null) return;

    const duracionMeses = Number(nuevaDuracion);

    if (
        !Number.isInteger(duracionMeses) ||
        duracionMeses <= 0
    ) {
        alert("La duración debe ser un número entero mayor que cero.");
        return;
    }

    // CALCULAR NUEVA FECHA DE VENCIMIENTO
    const fechaFin = new Date(
        partesFecha[0],
        partesFecha[1] - 1 + duracionMeses,
        partesFecha[2]
    );

    // Ajustar fechas cuando el mes de vencimiento tiene menos días
    if (fechaFin.getDate() !== partesFecha[2]) {
        fechaFin.setDate(0);
    }

    const fechaVencimiento =
        `${fechaFin.getFullYear()}-${String(fechaFin.getMonth() + 1).padStart(2, "0")}-${String(fechaFin.getDate()).padStart(2, "0")}`;

    // GUARDAR CAMBIOS
    usuarios[indice].nombre = nombreLimpio;
    usuarios[indice].rol = rolValido;
    usuarios[indice].fechaInicioContrato = fechaLimpia;
    usuarios[indice].duracionContratoMeses = duracionMeses;
    usuarios[indice].fechaVencimientoContrato = fechaVencimiento;

    guardarUsuarios(usuarios);

    alert("Los datos del usuario y su contrato fueron actualizados.");

    mostrarGestionUsuarios();
}


// ============================================
// ACTIVAR O DESACTIVAR USUARIO
// ============================================

function cambiarEstadoUsuario(indice) {

    const usuarios = obtenerUsuarios();
    const usuario = usuarios[indice];

    if (!usuario) return;

    const sesion = JSON.parse(
        sessionStorage.getItem("usuarioActual")
    );

    if (sesion && sesion.usuario === usuario.usuario) {
        alert("No puedes desactivar tu propia cuenta mientras estás conectado.");
        return;
    }

    const nuevoEstado =
        usuario.estado === "Activo" ? "Inactivo" : "Activo";

    const confirmar = confirm(
        `¿Deseas cambiar el estado de ${usuario.nombre} a ${nuevoEstado}?`
    );

    if (!confirmar) return;

    usuarios[indice].estado = nuevoEstado;

    guardarUsuarios(usuarios);

    mostrarGestionUsuarios();
}

// ============================================
// RESTABLECER CONTRASEÑA
// ============================================

function restablecerPassword(indice) {

    const usuarios = obtenerUsuarios();
    const usuario = usuarios[indice];

    if (!usuario) return;

    const nuevaPassword = prompt(
        `Ingrese la nueva contraseña para ${usuario.usuario} (mínimo 6 caracteres):`
    );

    if (nuevaPassword === null) return;

    if (nuevaPassword.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres.");
        return;
    }

    usuarios[indice].password = nuevaPassword;

    guardarUsuarios(usuarios);

    alert("La contraseña fue restablecida correctamente.");
}




function inicializarProductos() {
    if (localStorage.getItem("productos") === null) {
        localStorage.setItem("productos", JSON.stringify([]));
    }
}

function obtenerProductos() {
    return JSON.parse(localStorage.getItem("productos")) || [];
}

function guardarProductos(productos) {
    localStorage.setItem("productos", JSON.stringify(productos));
}




// ============================================
// MÓDULO: GESTIÓN DE PRODUCTOS
// ============================================

function mostrarGestionProductos(usuario) {

    const contenido = document.getElementById("dashboardContent");
    const productos = obtenerProductos();

    const puedeEditar = usuario.rol === "Almacenero";

    contenido.innerHTML = `
        <div class="welcome-section">
            <h1>Gestión de productos</h1>
            <p>
                Consulta y administra el catálogo de productos
                y sus existencias.
            </p>
        </div>

        ${puedeEditar ? `
            <div class="content-panel" style="margin-bottom:22px;">
                <h2>Registrar nuevo producto</h2>

                <form id="formProducto">

                    <div class="form-group">
                        <label for="nombreProducto">Nombre del producto</label>
                        <input
                            type="text"
                            id="nombreProducto"
                            placeholder="Ejemplo: Fertilizante NPK"
                            required
                        >
                    </div>

                    <div class="form-group">
                        <label for="categoriaProducto">Categoría</label>
                        <input
                            type="text"
                            id="categoriaProducto"
                            placeholder="Ejemplo: Fertilizantes"
                            required
                        >
                    </div>

                    <div class="form-group">
                        <label for="descripcionProducto">Descripción</label>
                        <input
                            type="text"
                            id="descripcionProducto"
                            placeholder="Descripción del producto"
                        >
                    </div>

                    <div class="form-group">
                        <label for="precioProducto">Precio de venta (S/)</label>
                        <input
                            type="number"
                            id="precioProducto"
                            min="0.01"
                            step="0.01"
                            placeholder="0.00"
                            required
                        >
                    </div>

                    <div class="form-group">
                        <label for="stockProducto">Stock inicial</label>
                        <input
                            type="number"
                            id="stockProducto"
                            min="0"
                            step="1"
                            placeholder="Cantidad inicial"
                            required
                        >
                    </div>

                    <div class="form-group">
                        <label for="stockMinimoProducto">Stock mínimo</label>
                        <input
                            type="number"
                            id="stockMinimoProducto"
                            min="0"
                            step="1"
                            placeholder="Cantidad mínima"
                            required
                        >
                    </div>

                    <button type="submit" class="btn-primary">
                        Registrar producto
                    </button>

                    <p id="mensajeProducto" class="message"
                       role="alert"></p>

                </form>
            </div>
        ` : ""}

        <div class="content-panel">

            <h2>Catálogo de productos</h2>

            <p style="margin:12px 0 18px;">
                Total de productos registrados: ${productos.length}
            </p>

            <div style="overflow-x:auto;">
                <table style="
                    width:100%;
                    border-collapse:collapse;
                    font-size:13px;
                ">
                    <thead>
                        <tr style="background:#EAF4ED;">
                            <th style="padding:12px;text-align:left;">Producto</th>
                            <th style="padding:12px;text-align:left;">Categoría</th>
                            <th style="padding:12px;text-align:left;">Precio</th>
                            <th style="padding:12px;text-align:left;">Stock</th>
                            <th style="padding:12px;text-align:left;">Stock mínimo</th>
                            <th style="padding:12px;text-align:left;">Estado</th>

${puedeEditar ? `
    <th style="padding:12px;text-align:left;">Acciones</th>
` : ""}
                        </tr>
                    </thead>

                    <tbody>
                        ${productos.length === 0 ? `
                            <tr>
                                <td colspan="${puedeEditar ? 7 : 6}"
                                    style="padding:20px;text-align:center;">
                                    Todavía no hay productos registrados.
                                </td>
                            </tr>
                        ` : productos.map((producto, indice) => `
                            <tr style="border-bottom:1px solid #DCE5DE;">
                                <td style="padding:12px;">
                                    ${escaparHTML(producto.nombre)}
                                </td>

                                <td style="padding:12px;">
                                    ${escaparHTML(producto.categoria)}
                                </td>

                                <td style="padding:12px;">
                                    S/ ${Number(producto.precio).toFixed(2)}
                                </td>

                                <td style="padding:12px;">
                                    ${producto.stock}
                                </td>

                                <td style="padding:12px;">
                                    ${producto.stockMinimo}
                                </td>

                                <td style="padding:12px;">
                                    ${escaparHTML(producto.estado)}
                                    ${producto.stock <= producto.stockMinimo
                                        ? '<br><strong style="color:#C0392B;">Stock bajo</strong>'
                                        : ""}
                                </td>

                                ${puedeEditar ? `
                                    <td style="padding:12px;">
                                        <button
                                            type="button"
                                            class="accion-producto"
                                            data-accion="editar"
                                            data-indice="${indice}">
                                            Editar
                                        </button>

                                        <button
                                            type="button"
                                            class="accion-producto"
                                            data-accion="estado"
                                            data-indice="${indice}">
                                            ${producto.estado === "Activo"
                                                ? "Desactivar"
                                                : "Activar"}
                                        </button>
                                    </td>
                                ` : ""}
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    if (puedeEditar) {

        document.getElementById("formProducto")
            .addEventListener("submit", registrarProducto);

        document.querySelectorAll(".accion-producto")
            .forEach(boton => {
                boton.addEventListener("click", () => {

                    const indice = Number(boton.dataset.indice);
                    const accion = boton.dataset.accion;

                    if (accion === "editar") {
                        editarProducto(indice);
                    }

                    if (accion === "estado") {
                        cambiarEstadoProducto(indice);
                    }
                });
            });
    }
}

// ============================================
// REGISTRAR PRODUCTO
// ============================================

function registrarProducto(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombreProducto")
        .value.trim();

    const categoria = document.getElementById("categoriaProducto")
        .value.trim();

    const descripcion = document.getElementById("descripcionProducto")
        .value.trim();

    const precio = Number(
        document.getElementById("precioProducto").value
    );

    const stock = Number(
        document.getElementById("stockProducto").value
    );

    const stockMinimo = Number(
        document.getElementById("stockMinimoProducto").value
    );

    const mensaje = document.getElementById("mensajeProducto");

    if (!nombre || !categoria || !Number.isFinite(precio) ||
        !Number.isInteger(stock) || !Number.isInteger(stockMinimo) ||
        precio <= 0 || stock < 0 || stockMinimo < 0) {

        mensaje.textContent =
            "Verifica los datos. El precio debe ser mayor que cero y las existencias no pueden ser negativas.";
        return;
    }

    const productos = obtenerProductos();

    const existe = productos.some(producto =>
        producto.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (existe) {
        mensaje.textContent =
            "Ya existe un producto con ese nombre.";
        return;
    }

    productos.push({
        id: Date.now(),
        nombre,
        categoria,
        descripcion,
        precio,
        stock,
        stockMinimo,
        estado: "Activo"
    });

    guardarProductos(productos);

    alert("Producto registrado correctamente.");

    const sesion = JSON.parse(
        sessionStorage.getItem("usuarioActual")
    );

    mostrarGestionProductos(sesion);
}

// ============================================
// EDITAR PRODUCTO
// ============================================

function editarProducto(indice) {

    const productos = obtenerProductos();
    const producto = productos[indice];

    if (!producto) return;

    const nombre = prompt("Nombre del producto:", producto.nombre);
    if (nombre === null) return;

    const categoria = prompt("Categoría:", producto.categoria);
    if (categoria === null) return;

    const descripcion = prompt(
        "Descripción:",
        producto.descripcion
    );
    if (descripcion === null) return;

    const precioTexto = prompt(
        "Precio de venta (S/):",
        producto.precio
    );
    if (precioTexto === null) return;

    const stockMinimoTexto = prompt(
        "Stock mínimo:",
        producto.stockMinimo
    );
    if (stockMinimoTexto === null) return;

    const precio = Number(precioTexto);
    const stockMinimo = Number(stockMinimoTexto);

    if (!nombre.trim() || !categoria.trim() ||
        !Number.isFinite(precio) || precio <= 0 ||
        !Number.isInteger(stockMinimo) || stockMinimo < 0) {

        alert("Los datos ingresados no son válidos.");
        return;
    }

    const duplicado = productos.some((item, i) =>
        i !== indice &&
        item.nombre.toLowerCase() === nombre.trim().toLowerCase()
    );

    if (duplicado) {
        alert("Ya existe otro producto con ese nombre.");
        return;
    }

    productos[indice].nombre = nombre.trim();
    productos[indice].categoria = categoria.trim();
    productos[indice].descripcion = descripcion.trim();
    productos[indice].precio = precio;
    productos[indice].stockMinimo = stockMinimo;

    guardarProductos(productos);

    alert("Producto actualizado correctamente.");

    const sesion = JSON.parse(
        sessionStorage.getItem("usuarioActual")
    );

    mostrarGestionProductos(sesion);
}

// ============================================
// ACTIVAR O DESACTIVAR PRODUCTO
// ============================================

function cambiarEstadoProducto(indice) {

    const productos = obtenerProductos();
    const producto = productos[indice];

    if (!producto) return;

    const nuevoEstado =
        producto.estado === "Activo" ? "Inactivo" : "Activo";

    if (!confirm(
        `¿Deseas cambiar el estado de "${producto.nombre}" a ${nuevoEstado}?`
    )) {
        return;
    }

    productos[indice].estado = nuevoEstado;

    guardarProductos(productos);

    const sesion = JSON.parse(
        sessionStorage.getItem("usuarioActual")
    );

    mostrarGestionProductos(sesion);
}



// ============================================
// ALMACENAMIENTO DE MOVIMIENTOS
// ============================================

function inicializarMovimientos() {
    if (localStorage.getItem("movimientos") === null) {
        localStorage.setItem("movimientos", JSON.stringify([]));
    }
}

function obtenerMovimientos() {
    return JSON.parse(localStorage.getItem("movimientos")) || [];
}

function guardarMovimientos(movimientos) {
    localStorage.setItem("movimientos", JSON.stringify(movimientos));
}





// ============================================
// MÓDULO: MOVIMIENTOS DE INVENTARIO
// ============================================

function mostrarModuloInventario(moduloId, usuario) {

    const contenido = document.getElementById("dashboardContent");
    const productos = obtenerProductos();
    const movimientos = obtenerMovimientos();

    // Pantalla de entradas y ajustes
    if (moduloId === "entradas" || moduloId === "ajustes") {

        const esEntrada = moduloId === "entradas";

        contenido.innerHTML = `
            <div class="welcome-section">
                <h1>${esEntrada ? "Entradas de inventario" : "Ajustes de inventario"}</h1>
                <p>
                    ${esEntrada
                        ? "Registra el ingreso de productos al inventario."
                        : "Registra pérdidas, daños o discrepancias en las existencias."}
                </p>
            </div>

            <div class="content-panel">
                <h2>${esEntrada ? "Registrar entrada" : "Registrar ajuste"}</h2>

                <form id="formMovimiento">

                    <div class="form-group">
                        <label for="productoMovimiento">Producto</label>

                        <select id="productoMovimiento" required>
                            <option value="">Seleccionar producto</option>

                            ${productos
                                .filter(producto => producto.estado === "Activo")
                                .map(producto => `
                                    <option value="${producto.id}">
                                        ${escaparHTML(producto.nombre)}
                                        (Stock actual: ${producto.stock})
                                    </option>
                                `).join("")}
                        </select>
                    </div>

                    ${!esEntrada ? `
                        <div class="form-group">
                            <label for="tipoAjuste">Tipo de ajuste</label>
                            <select id="tipoAjuste" required>
                                <option value="">Seleccionar tipo</option>
                                <option value="Disminución">Disminución de stock</option>
                                <option value="Incremento">Incremento de stock</option>
                            </select>
                        </div>
                    ` : ""}

                    <div class="form-group">
                        <label for="cantidadMovimiento">Cantidad</label>
                        <input
                            type="number"
                            id="cantidadMovimiento"
                            min="1"
                            step="1"
                            placeholder="Ingrese la cantidad"
                            required
                        >
                    </div>

                    <div class="form-group">
                        <label for="observacionMovimiento">
                            ${esEntrada ? "Observación de la entrada" : "Motivo del ajuste"}
                        </label>

                        <input
                            type="text"
                            id="observacionMovimiento"
                            placeholder="${esEntrada
                                ? "Ejemplo: Ingreso de mercadería"
                                : "Ejemplo: Producto dañado o pérdida"}"
                            required
                        >
                    </div>

                    <button type="submit" class="btn-primary">
                        ${esEntrada ? "Registrar entrada" : "Registrar ajuste"}
                    </button>

                    <p id="mensajeMovimiento" class="message"
                       role="alert"></p>

                </form>
            </div>
        `;

        document.getElementById("formMovimiento")
            .addEventListener("submit", event => {
                registrarMovimiento(event, moduloId, usuario);
            });

        return;
    }

    // Pantalla del historial
    if (moduloId === "movimientos") {
        mostrarHistorialMovimientos(contenido, movimientos);
        return;
    }

    // Pantalla de control de existencias
    if (moduloId === "stock") {
        mostrarControlExistencias(contenido, productos);
    }
}

// ============================================
// REGISTRAR ENTRADAS Y AJUSTES
// ============================================

function registrarMovimiento(event, moduloId, usuario) {

    event.preventDefault();

    if (usuario.rol !== "Almacenero") {
        alert("No tienes permiso para registrar movimientos.");
        return;
    }

    const productoId = Number(
        document.getElementById("productoMovimiento").value
    );

    const cantidad = Number(
        document.getElementById("cantidadMovimiento").value
    );

    const observacion = document.getElementById(
        "observacionMovimiento"
    ).value.trim();

    const esEntrada = moduloId === "entradas";

    const tipoAjuste = esEntrada
        ? "Entrada"
        : document.getElementById("tipoAjuste").value;

    const productos = obtenerProductos();
    const movimientos = obtenerMovimientos();

    const indiceProducto = productos.findIndex(
        producto => producto.id === productoId
    );

    if (indiceProducto === -1) {
        alert("Selecciona un producto válido.");
        return;
    }

    const producto = productos[indiceProducto];

    if (producto.estado !== "Activo") {
        alert("No se pueden registrar movimientos para productos inactivos.");
        return;
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        alert("La cantidad debe ser un número entero mayor que cero.");
        return;
    }

    if (!observacion) {
        alert("Debes ingresar una observación o motivo.");
        return;
    }

    let variacion = cantidad;
    let tipoMovimiento = "Entrada";

    if (!esEntrada) {

        if (!["Disminución", "Incremento"].includes(tipoAjuste)) {
            alert("Selecciona un tipo de ajuste válido.");
            return;
        }

        if (tipoAjuste === "Disminución") {
            variacion = -cantidad;
            tipoMovimiento = "Ajuste por disminución";
        } else {
            tipoMovimiento = "Ajuste por incremento";
        }
    }

    const stockAnterior = producto.stock;
    const nuevoStock = stockAnterior + variacion;

    if (nuevoStock < 0) {
        alert(
            `Stock insuficiente. Existencias actuales: ${stockAnterior}.`
        );
        return;
    }

    if (!confirm(
        `Producto: ${producto.nombre}\n` +
        `Movimiento: ${tipoMovimiento}\n` +
        `Cantidad: ${cantidad}\n` +
        `Stock anterior: ${stockAnterior}\n` +
        `Stock nuevo: ${nuevoStock}\n\n` +
        "¿Deseas confirmar esta operación?"
    )) {
        return;
    }

    // Actualizar existencias
    productos[indiceProducto].stock = nuevoStock;

    // Guardar el movimiento
    movimientos.push({
        id: Date.now(),
        productoId: producto.id,
        producto: producto.nombre,
        tipo: tipoMovimiento,
        cantidad: cantidad,
        variacion: variacion,
        stockAnterior: stockAnterior,
        stockNuevo: nuevoStock,
        observacion: observacion,
        usuario: usuario.usuario,
        fecha: new Date().toISOString()
    });

    guardarProductos(productos);
    guardarMovimientos(movimientos);

    alert("Movimiento registrado correctamente.");

    mostrarModuloInventario(moduloId, usuario);
}

// ============================================
// HISTORIAL DE MOVIMIENTOS
// ============================================


function mostrarHistorialMovimientos(contenido, movimientos) {

    const ordenados = [...movimientos].sort(
        (a, b) => new Date(b.fecha) - new Date(a.fecha)
    );

    const productosUnicos = [...new Set(
        movimientos.map(m => m.producto).filter(Boolean)
    )];

    const tiposUnicos = [...new Set(
        movimientos.map(m => m.tipo).filter(Boolean)
    )];

    contenido.innerHTML = `
        <div class="welcome-section">
            <h1>Movimientos de inventario</h1>
            <p>Consulta y filtra el historial de entradas y ajustes registrados.</p>
        </div>

        <div class="content-panel">
            <h2>Historial de movimientos</h2>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:15px;margin:20px 0;">

                <div class="form-group">
                    <label for="filtroProducto">Producto</label>
                    <select id="filtroProducto">
                        <option value="">Todos los productos</option>
                        ${productosUnicos.map(producto => `
                            <option value="${escaparHTML(producto)}">${escaparHTML(producto)}</option>
                        `).join("")}
                    </select>
                </div>

                <div class="form-group">
                    <label for="filtroTipo">Tipo de movimiento</label>
                    <select id="filtroTipo">
                        <option value="">Todos los tipos</option>
                        ${tiposUnicos.map(tipo => `
                            <option value="${escaparHTML(tipo)}">${escaparHTML(tipo)}</option>
                        `).join("")}
                    </select>
                </div>

                <div class="form-group">
                    <label for="filtroFechaDesde">Fecha desde</label>
                    <input type="date" id="filtroFechaDesde">
                </div>

                <div class="form-group">
                    <label for="filtroFechaHasta">Fecha hasta</label>
                    <input type="date" id="filtroFechaHasta">
                </div>

            </div>

            <button type="button" class="btn-primary" id="limpiarFiltrosMovimientos">
                Limpiar filtros
            </button>

            <p id="totalMovimientosFiltrados" style="margin:18px 0;">
                Total de movimientos: ${movimientos.length}
            </p>

            <div style="overflow-x:auto;">
                <table style="width:100%;border-collapse:collapse;font-size:13px;">
                    <thead>
                        <tr style="background:#EAF4ED;">
                            <th style="padding:12px;text-align:left;">Fecha</th>
                            <th style="padding:12px;text-align:left;">Producto</th>
                            <th style="padding:12px;text-align:left;">Tipo</th>
                            <th style="padding:12px;text-align:left;">Cantidad</th>
                            <th style="padding:12px;text-align:left;">Stock anterior</th>
                            <th style="padding:12px;text-align:left;">Stock nuevo</th>
                            <th style="padding:12px;text-align:left;">Observación</th>
                            <th style="padding:12px;text-align:left;">Usuario</th>
                        </tr>
                    </thead>

                    <tbody id="tablaMovimientos">
                    </tbody>
                </table>
            </div>
        </div>
    `;

    function aplicarFiltros() {

        const productoSeleccionado = document.getElementById("filtroProducto").value;
        const tipoSeleccionado = document.getElementById("filtroTipo").value;
        const fechaDesde = document.getElementById("filtroFechaDesde").value;
        const fechaHasta = document.getElementById("filtroFechaHasta").value;

        const filtrados = ordenados.filter(movimiento => {

            const fechaMovimiento = new Date(movimiento.fecha);

            const fechaLocal = new Date(
                fechaMovimiento.getFullYear(),
                fechaMovimiento.getMonth(),
                fechaMovimiento.getDate()
            );

            if (productoSeleccionado && movimiento.producto !== productoSeleccionado) {
                return false;
            }

            if (tipoSeleccionado && movimiento.tipo !== tipoSeleccionado) {
                return false;
            }

            if (fechaDesde && fechaLocal < new Date(fechaDesde + "T00:00:00")) {
                return false;
            }

            if (fechaHasta && fechaLocal > new Date(fechaHasta + "T00:00:00")) {
                return false;
            }

            return true;
        });

        document.getElementById("totalMovimientosFiltrados").textContent =
            `Movimientos encontrados: ${filtrados.length}`;

        const tabla = document.getElementById("tablaMovimientos");

        tabla.innerHTML = filtrados.length === 0 ? `
            <tr>
                <td colspan="8" style="padding:20px;text-align:center;">
                    No se encontraron movimientos con esos filtros.
                </td>
            </tr>
        ` : filtrados.map(movimiento => `
            <tr style="border-bottom:1px solid #DCE5DE;">
                <td style="padding:12px;">
                    ${new Date(movimiento.fecha).toLocaleString("es-PE")}
                </td>
                <td style="padding:12px;">
                    ${escaparHTML(movimiento.producto)}
                </td>
                <td style="padding:12px;">
                    ${escaparHTML(movimiento.tipo)}
                </td>
                <td style="padding:12px;">${movimiento.cantidad}</td>
                <td style="padding:12px;">${movimiento.stockAnterior}</td>
                <td style="padding:12px;">${movimiento.stockNuevo}</td>
                <td style="padding:12px;">
                    ${escaparHTML(movimiento.observacion)}
                </td>
                <td style="padding:12px;">
                    ${escaparHTML(movimiento.usuario)}
                </td>
            </tr>
        `).join("");
    }

    document.getElementById("filtroProducto").addEventListener("change", aplicarFiltros);
    document.getElementById("filtroTipo").addEventListener("change", aplicarFiltros);
    document.getElementById("filtroFechaDesde").addEventListener("change", aplicarFiltros);
    document.getElementById("filtroFechaHasta").addEventListener("change", aplicarFiltros);

    document.getElementById("limpiarFiltrosMovimientos").addEventListener("click", () => {
        document.getElementById("filtroProducto").value = "";
        document.getElementById("filtroTipo").value = "";
        document.getElementById("filtroFechaDesde").value = "";
        document.getElementById("filtroFechaHasta").value = "";

        aplicarFiltros();
    });

    aplicarFiltros();
}


// ============================================
// CONTROL DE EXISTENCIAS
// ============================================

function mostrarControlExistencias(contenido, productos) {

    const activos = productos.filter(
        producto => producto.estado === "Activo"
    );

    const stockBajo = activos.filter(
        producto => producto.stock <= producto.stockMinimo
    );

    const agotados = activos.filter(
        producto => producto.stock === 0
    );

    contenido.innerHTML = `
        <div class="welcome-section">
            <h1>Control de existencias</h1>
            <p>
                Consulta las cantidades disponibles e identifica
                los productos que necesitan reposición.
            </p>
        </div>

        <div class="module-grid">

            <div class="module-card">
                <h3>Productos activos</h3>
                <p style="font-size:25px;color:#174D35;font-weight:bold;">
                    ${activos.length}
                </p>
            </div>

            <div class="module-card">
                <h3>Stock bajo</h3>
                <p style="font-size:25px;color:#C0392B;font-weight:bold;">
                    ${stockBajo.length}
                </p>
            </div>

            <div class="module-card">
                <h3>Agotados</h3>
                <p style="font-size:25px;color:#C0392B;font-weight:bold;">
                    ${agotados.length}
                </p>
            </div>

        </div>

        <div class="content-panel" style="margin-top:22px;">

            <h2>Productos que requieren atención</h2>

            <div style="overflow-x:auto;margin-top:18px;">
                <table style="width:100%;border-collapse:collapse;font-size:13px;">
                    <thead>
                        <tr style="background:#EAF4ED;">
                            <th style="padding:12px;text-align:left;">Producto</th>
                            <th style="padding:12px;text-align:left;">Stock actual</th>
                            <th style="padding:12px;text-align:left;">Stock mínimo</th>
                            <th style="padding:12px;text-align:left;">Situación</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${stockBajo.length === 0 ? `
                            <tr>
                                <td colspan="4" style="padding:20px;text-align:center;">
                                    No hay productos con stock bajo.
                                </td>
                            </tr>
                        ` : stockBajo.map(producto => `
                            <tr style="border-bottom:1px solid #DCE5DE;">
                                <td style="padding:12px;">
                                    ${escaparHTML(producto.nombre)}
                                </td>
                                <td style="padding:12px;">
                                    ${producto.stock}
                                </td>
                                <td style="padding:12px;">
                                    ${producto.stockMinimo}
                                </td>
                                <td style="padding:12px;">
                                    <strong style="color:#C0392B;">
                                        ${producto.stock === 0
                                            ? "Agotado"
                                            : "Stock bajo"}
                                    </strong>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}



// ============================================
// ALMACENAMIENTO DE VENTAS Y COMPROBANTES
// ============================================

function inicializarVentas() {
    if (localStorage.getItem("ventas") === null) {
        localStorage.setItem("ventas", JSON.stringify([]));
    }
}

function obtenerVentas() {
    return JSON.parse(localStorage.getItem("ventas")) || [];
}

function guardarVentas(ventas) {
    localStorage.setItem("ventas", JSON.stringify(ventas));
}




// ============================================
// CALCULAR INDICADORES GENERALES - GERENTE
// ============================================


function calcularIndicadoresGenerales() {

    const ventas = obtenerVentas();
    const productos = obtenerProductos();
    const usuarios = obtenerUsuarios();
    const movimientos = obtenerMovimientos();

    const ventasConfirmadas = ventas.filter(
        venta => venta.estado === "Confirmada"
    );

    const ventasTotales = ventasConfirmadas.reduce(
        (total, venta) => total + Number(venta.total || 0),
        0
    );

    const productosActivos = productos.filter(
        producto => producto.estado === "Activo"
    );

    const productosStockBajo = productosActivos.filter(
        producto =>
            Number(producto.stock) > 0 &&
            Number(producto.stock) <= Number(producto.stockMinimo)
    );

    const productosAgotados = productosActivos.filter(
        producto => Number(producto.stock) === 0
    );

    const vendedoresActivos = usuarios.filter(
        usuario =>
            usuario.rol === "Vendedor" &&
            usuario.estado === "Activo"
    );

    // Ventas acumuladas por vendedor
    const ventasPorVendedor = {};

    ventasConfirmadas.forEach(venta => {

        const nombreVendedor = venta.vendedor || "Vendedor anterior";

        ventasPorVendedor[nombreVendedor] =
            (ventasPorVendedor[nombreVendedor] || 0) +
            Number(venta.total || 0);

    }); // ESTA LLAVE CIERRA EL FOREACH

    const mejorVendedor = Object.entries(ventasPorVendedor)
        .sort((a, b) => b[1] - a[1])[0];

    // Cantidad vendida por producto
    const cantidadesPorProducto = {};

    ventasConfirmadas.forEach(venta => {

        (venta.detalles || []).forEach(detalle => {

            const nombre = detalle.nombre || "Producto sin nombre";

            cantidadesPorProducto[nombre] =
                (cantidadesPorProducto[nombre] || 0) +
                Number(detalle.cantidad || 0);

        });

    });

    const productoMasVendido = Object.entries(cantidadesPorProducto)
        .sort((a, b) => b[1] - a[1])[0];

    return {
        ventasTotales,
        cantidadVentas: ventasConfirmadas.length,
        productosActivos: productosActivos.length,
        stockBajo: productosStockBajo.length,
        agotados: productosAgotados.length,
        vendedoresActivos: vendedoresActivos.length,
        totalMovimientos: movimientos.length,
        mejorVendedor: mejorVendedor || null,
        productoMasVendido: productoMasVendido || null
    };
}





function inicializarComprobantes() {
    if (localStorage.getItem("comprobantes") === null) {
        localStorage.setItem("comprobantes", JSON.stringify([]));
    }
}

function obtenerComprobantes() {
    return JSON.parse(localStorage.getItem("comprobantes")) || [];
}

function guardarComprobantes(comprobantes) {
    localStorage.setItem("comprobantes", JSON.stringify(comprobantes));
}



// ============================================
// ELIMINAR VENTAS ANTIGUAS SIN VENDEDOR
// ============================================

function eliminarVentasNoIdentificadas() {

    const claveLimpieza = "limpieza_ventas_no_identificadas_v1";

    // Evitar ejecutar la eliminación más de una vez
    if (localStorage.getItem(claveLimpieza) === "completada") {
        return;
    }

    const idsEliminar = [
        "1794604275915",
        "1794604343245"
    ];

    const ventas = obtenerVentas();
    const movimientos = obtenerMovimientos();
    const comprobantes = obtenerComprobantes();
    const productos = obtenerProductos();

    // Identificar los movimientos generados por esas ventas
    const movimientosEliminar = movimientos.filter(movimiento =>
        idsEliminar.some(id =>
            String(movimiento.observacion || "").includes(id)
        )
    );

    // Restaurar al stock las cantidades descontadas
    movimientosEliminar.forEach(movimiento => {

        const producto = productos.find(producto =>
            String(producto.id) === String(movimiento.productoId)
        );

        if (producto) {
            producto.stock =
                Number(producto.stock || 0) -
                Number(movimiento.variacion || 0);
        }
    });

    // Eliminar las dos ventas
    const ventasRestantes = ventas.filter(venta =>
        !idsEliminar.includes(String(venta.id))
    );

    // Eliminar sus comprobantes
    const comprobantesRestantes = comprobantes.filter(comprobante =>
        !idsEliminar.includes(String(comprobante.idVenta))
    );

    // Eliminar sus movimientos de inventario
    const movimientosRestantes = movimientos.filter(movimiento =>
        !idsEliminar.some(id =>
            String(movimiento.observacion || "").includes(id)
        )
    );

    guardarProductos(productos);
    guardarVentas(ventasRestantes);
    guardarComprobantes(comprobantesRestantes);
    guardarMovimientos(movimientosRestantes);

    // Marcar la limpieza como completada
    localStorage.setItem(claveLimpieza, "completada");
}



// ============================================
// MOSTRAR COMPROBANTES INTERNOS
// ============================================

function mostrarComprobantesInternos(contenido) {

    const comprobantes = obtenerComprobantes();
    const ventas = obtenerVentas();

    const ordenados = [...comprobantes].sort(
        (a, b) => new Date(b.fecha) - new Date(a.fecha)
    );

    contenido.innerHTML = `
        <div class="welcome-section">

            <h1>Comprobantes internos</h1>

            <p>
                Consulta los comprobantes generados por las ventas registradas.
            </p>

        </div>

        <div class="content-panel">

            <div style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                margin-bottom:18px;
            ">

                <div>
                    <h2 style="margin:0;">
                        Comprobantes registrados
                    </h2>

                    <p style="margin:8px 0 0;">
                        Total de comprobantes:
                        <strong>${ordenados.length}</strong>
                    </p>
                </div>

            </div>

            <div style="overflow-x:auto;">

                <table style="
                    width:100%;
                    border-collapse:collapse;
                    font-size:13px;
                ">

                    <thead>

                        <tr style="background:#EAF4ED;">

                            <th style="padding:12px;text-align:left;">
                                N.° Comprobante
                            </th>

                            <th style="padding:12px;text-align:left;">
                                Fecha
                            </th>

                            <th style="padding:12px;text-align:left;">
                                Cliente
                            </th>

                            <th style="padding:12px;text-align:left;">
                                Vendedor
                            </th>

                            <th style="padding:12px;text-align:left;">
                                Método de pago
                            </th>

                            <th style="padding:12px;text-align:left;">
                                Total
                            </th>

                            <th style="padding:12px;text-align:left;">
                                Acción
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        ${
                            ordenados.length === 0
                            ?

                            `
                            <tr>

                                <td
                                    colspan="8"
                                    style="
                                        padding:30px;
                                        text-align:center;
                                    "
                                >
                                    No hay comprobantes registrados.
                                </td>

                            </tr>
                            `

                            :

                            ordenados.map(comprobante => {

                                const venta = ventas.find(
                                    v =>
                                        String(v.id) ===
                                        String(comprobante.idVenta)
                                );

                                const nombreCliente =
                                    venta?.cliente?.nombre ||
                                    "No identificado";

                                return `

                                    <tr style="
                                        border-bottom:1px solid #DCE5DE;
                                    ">

                                        <td style="padding:12px;">
                                            <strong>
                                                ${comprobante.numero}
                                            </strong>
                                        </td>

                                        <td style="padding:12px;">
                                            ${new Date(
                                                comprobante.fecha
                                            ).toLocaleString("es-PE")}
                                        </td>

                                        <td style="padding:12px;">
                                            ${escaparHTML(nombreCliente)}
                                        </td>

                                        <td style="padding:12px;">
                                            ${escaparHTML(
                                                comprobante.vendedor ||
                                                "No identificado"
                                            )}
                                        </td>

                                        <td style="padding:12px;">
                                            ${escaparHTML(
                                                comprobante.metodoPago || "-"
                                            )}
                                        </td>

                                        <td style="padding:12px;">
                                            <strong>
                                                S/
                                                ${Number(
                                                    comprobante.importeTotal
                                                ).toFixed(2)}
                                            </strong>
                                        </td>

                                        <td style="padding:12px;">

                                            <button
                                                class="btn-primary"
                                                type="button"
                                                onclick="verComprobanteInterno(${comprobante.idVenta})"
                                            >
                                                Ver comprobante
                                            </button>

                                        </td>

                                    </tr>

                                `;
                            }).join("")
                        }

                    </tbody>

                </table>

            </div>

        </div>
    `;
}


// ============================================
// VER DETALLE DEL COMPROBANTE
// ============================================

function verComprobanteInterno(idVenta) {

    const ventas = obtenerVentas();
    const comprobantes = obtenerComprobantes();

    const venta = ventas.find(
        v => String(v.id) === String(idVenta)
    );

    const comprobante = comprobantes.find(
        c => String(c.idVenta) === String(idVenta)
    );

    if (!venta || !comprobante) {
        alert("No se encontró la información del comprobante.");
        return;
    }

    const cliente =
    venta.cliente?.nombre ||
    "No identificado";

const telefono =
    venta.cliente?.telefono ||
    "No registrado";

    const detalles = venta.detalles || [];

    const productosHTML = detalles.map(item => `
        <tr style="border-bottom:1px solid #DCE5DE;">

            <td style="padding:10px;">
                ${escaparHTML(item.nombre)}
            </td>

            <td style="padding:10px;text-align:center;">
                ${item.cantidad}
            </td>

            <td style="padding:10px;text-align:right;">
                S/ ${Number(item.precio).toFixed(2)}
            </td>

            <td style="padding:10px;text-align:right;">
                S/ ${Number(item.subtotal).toFixed(2)}
            </td>

        </tr>
    `).join("");

    const contenido =
        document.getElementById("dashboardContent");

    contenido.innerHTML = `

        <div class="content-panel">

            <div style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                margin-bottom:20px;
            ">

                <div>

                    <h2 style="margin:0;">
                        Comprobante interno
                    </h2>

                    <p style="margin:8px 0 0;">
                        ${comprobante.numero}
                    </p>

                </div>

                <button
                    type="button"
                    class="btn-secondary"
                    onclick="mostrarComprobantesInternos(document.getElementById('dashboardContent'))"
                >
                    Volver
                </button>

            </div>

            <div style="
                border:1px solid #DCE5DE;
                border-radius:10px;
                padding:20px;
                background:#FFFFFF;
            ">

                <div style="
                    display:grid;
                    grid-template-columns:repeat(2, 1fr);
                    gap:18px;
                    margin-bottom:25px;
                ">

                    <div>
                        <strong>Comprobante:</strong><br>
                        ${comprobante.numero}
                    </div>

                    <div>
                        <strong>Fecha:</strong><br>
                        ${new Date(
                            comprobante.fecha
                        ).toLocaleString("es-PE")}
                    </div>

                    <div>
    <strong>Cliente:</strong><br>
    ${escaparHTML(cliente)}
</div>

<div>
    <strong>Teléfono:</strong><br>
    ${escaparHTML(telefono)}
</div>

                    <div>
                        <strong>Vendedor:</strong><br>
                        ${escaparHTML(
                            comprobante.vendedor ||
                            "No identificado"
                        )}
                    </div>

                    <div>
                        <strong>Método de pago:</strong><br>
                        ${escaparHTML(
                            comprobante.metodoPago || "-"
                        )}
                    </div>

                </div>

                <h3 style="color:#174D35;">
                    Productos vendidos
                </h3>

                <div style="overflow-x:auto;">

                    <table style="
                        width:100%;
                        border-collapse:collapse;
                        margin-top:12px;
                    ">

                        <thead>

                            <tr style="background:#EAF4ED;">

                                <th style="padding:10px;text-align:left;">
                                    Producto
                                </th>

                                <th style="padding:10px;text-align:center;">
                                    Cantidad
                                </th>

                                <th style="padding:10px;text-align:right;">
                                    Precio unitario
                                </th>

                                <th style="padding:10px;text-align:right;">
                                    Subtotal
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            ${productosHTML}

                        </tbody>

                    </table>

                </div>

                <div style="
                    margin-top:25px;
                    text-align:right;
                    font-size:18px;
                ">

                    <strong>
                        Total:
                        S/
                        ${Number(venta.total).toFixed(2)}
                    </strong>

                </div>

                <div style="
    margin-top:20px;
    padding:15px;
    background:#F5F9F6;
    border-radius:8px;
">

    <h3 style="
        margin:0 0 15px 0;
        color:#174D35;
    ">
        Detalle del pago
    </h3>

    <div style="overflow-x:auto;">

        <table style="
            width:100%;
            border-collapse:collapse;
            background:#FFFFFF;
        ">

            <thead>

                <tr style="background:#EAF4ED;">

                    <th style="
                        padding:12px;
                        text-align:left;
                        border-bottom:1px solid #DCE5DE;
                    ">
                        Dato
                    </th>

                    <th style="
                        padding:12px;
                        text-align:left;
                        border-bottom:1px solid #DCE5DE;
                    ">
                        Información
                    </th>

                </tr>

            </thead>

            <tbody>

                ${
                    Object.entries(comprobante.datosPago || {})
                        .map(([clave, valor]) => {

                            const nombres = {
                                metodo: "Método de pago",
                                bancoReceptor: "Banco receptor",
                                bancoOrigen: "Banco de origen",
                                numeroOperacion: "Número de operación",
                                montoTransferido: "Monto transferido",
                                codigoYape: "Código de operación",
                                referenciaYape: "Referencia del pago",
                                celularYape: "Celular del cliente",
                                referenciaTransferencia: "Referencia de la transferencia"
                            };

                            const nombreCampo =
                                nombres[clave] || clave;

                            let valorMostrar = valor;

                            if (
                                clave === "montoTransferido" ||
                                clave === "montoPagado"
                            ) {
                                valorMostrar =
                                    `S/ ${Number(valor).toFixed(2)}`;
                            }

                            return `
                                <tr>

                                    <td style="
                                        padding:12px;
                                        border-bottom:1px solid #DCE5DE;
                                        font-weight:600;
                                    ">
                                        ${escaparHTML(nombreCampo)}
                                    </td>

                                    <td style="
                                        padding:12px;
                                        border-bottom:1px solid #DCE5DE;
                                    ">
                                        ${escaparHTML(
                                            String(valorMostrar)
                                        )}
                                    </td>

                                </tr>
                            `;
                        })
                        .join("")
                }

            </tbody>

        </table>

    </div>

</div>

            </div>

        </div>
    `;
}







// ============================================
// MÓDULO DE REGISTRO DE VENTAS
// ============================================

let carritoVenta = [];

function mostrarModuloVentas(usuario) {
    carritoVenta = [];

    const contenido = document.getElementById("dashboardContent");

    contenido.innerHTML = `
        <div class="panel">
            <h2>Catálogo de productos</h2>
            <p>Selecciona los productos que deseas agregar a la venta.</p>

            <div class="tabla-contenedor">
                <table>
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Categoría</th>
                            <th>Precio</th>
                            <th>Stock disponible</th>
                            <th>Cantidad</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody id="tablaCatalogoVentas"></tbody>
                </table>
            </div>
        </div>


<div class="panel">
    <h2>Datos del cliente</h2>

    <div class="form-group">
        <label for="nombreCliente">
            Nombre completo del cliente
        </label>

        <input
            type="text"
            id="nombreCliente"
            placeholder="Ingrese el nombre completo del cliente"
            maxlength="100"
        >
    </div>

    <div class="form-group">
        <label for="telefonoCliente">
            Teléfono del cliente
        </label>


        <input
            type="tel"
            id="telefonoCliente"
            placeholder="Ingrese el número de teléfono"
            maxlength="9"
        >
    </div>
</div>




        <div class="panel">
            <h2>Carrito de venta</h2>

            <div class="tabla-contenedor">
                <table>
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Precio unitario</th>
                            <th>Cantidad</th>
                            <th>Subtotal</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody id="tablaCarritoVenta"></tbody>
                </table>
            </div>

            <h3 id="totalVenta">Total: S/ 0.00</h3>

            <div class="form-group">
    <label for="metodoPagoVenta">Método de pago</label>

    <select id="metodoPagoVenta" onchange="mostrarDatosPago()">
        <option value="">Seleccionar método</option>
        <option value="Efectivo">Efectivo</option>
        <option value="Yape">Yape</option>
        <option value="Transferencia">Transferencia bancaria</option>
    </select>
</div>

<div id="datosPagoAdicional"></div>

            <button class="btn-primary" onclick="confirmarVenta()">
                Confirmar venta
            </button>

            <p id="mensajeVenta" class="message"></p>
        </div>
    `;

        mostrarCatalogoVentas();
    mostrarCarritoVenta();
}




function mostrarCatalogoVentas() {
    const tabla = document.getElementById("tablaCatalogoVentas");
    const productos = obtenerProductos().filter(producto =>
        producto.estado === "Activo"
    );

    if (productos.length === 0) {
        tabla.innerHTML = `
            <tr><td colspan="6">No hay productos disponibles.</td></tr>
        `;
        return;
    }

    tabla.innerHTML = productos.map(producto => `
        <tr>
            <td>${escaparHTML(producto.nombre)}</td>
            <td>${escaparHTML(producto.categoria)}</td>
            <td>S/ ${Number(producto.precio).toFixed(2)}</td>
            <td>${producto.stock}</td>
            <td>
                <input type="number" min="1"
                    max="${producto.stock}"
                    id="cantidadVenta_${producto.id}"
                    value="1"
                    style="width:70px;">
            </td>
            <td>
                <button class="accion-producto"
                    onclick="agregarAlCarrito(${producto.id})">
                    Agregar
                </button>
            </td>
        </tr>
    `).join("");
}

function agregarAlCarrito(idProducto) {
    const productos = obtenerProductos();
    const producto = productos.find(p => p.id === idProducto);

    if (!producto || producto.estado !== "Activo") {
        alert("El producto no está disponible.");
        return;
    }

    const campoCantidad = document.getElementById(
        `cantidadVenta_${idProducto}`
    );

    const cantidad = Number(campoCantidad.value);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        alert("Ingresa una cantidad válida.");
        return;
    }

    const existente = carritoVenta.find(item =>
        item.idProducto === idProducto
    );

    const cantidadActual = existente ? existente.cantidad : 0;

    if (cantidadActual + cantidad > producto.stock) {
        alert("La cantidad supera el stock disponible.");
        return;
    }

    if (existente) {
        existente.cantidad += cantidad;
    } else {
        carritoVenta.push({
            idProducto: producto.id,
            nombre: producto.nombre,
            precio: Number(producto.precio),
            cantidad: cantidad
        });
    }

    mostrarCarritoVenta();
    campoCantidad.value = 1;
}

function mostrarCarritoVenta() {
    const tabla = document.getElementById("tablaCarritoVenta");
    const totalElemento = document.getElementById("totalVenta");

    if (!tabla || !totalElemento) return;

    if (carritoVenta.length === 0) {
        tabla.innerHTML = `
            <tr><td colspan="5">El carrito está vacío.</td></tr>
        `;
        totalElemento.textContent = "Total: S/ 0.00";
        return;
    }

    tabla.innerHTML = carritoVenta.map((item, indice) => `
        <tr>
            <td>${escaparHTML(item.nombre)}</td>
            <td>S/ ${item.precio.toFixed(2)}</td>
            <td>${item.cantidad}</td>
            <td>S/ ${(item.precio * item.cantidad).toFixed(2)}</td>
            <td>
                <button class="accion-producto"
                    onclick="quitarDelCarrito(${indice})">
                    Quitar
                </button>
            </td>
        </tr>
    `).join("");

    const total = carritoVenta.reduce(
        (suma, item) => suma + item.precio * item.cantidad, 0
    );

    totalElemento.textContent = `Total: S/ ${total.toFixed(2)}`;
}

function quitarDelCarrito(indice) {
    carritoVenta.splice(indice, 1);
    mostrarCarritoVenta();
}




// ============================================
// HISTORIAL DE VENTAS - VENDEDOR
// ============================================

function mostrarHistorialVentas(contenido, usuario) {

    const ventas = obtenerVentas();

    // Mostrar solamente las ventas realizadas
    // por el vendedor que inició sesión
    const misVentas = ventas.filter(venta =>
        String(venta.vendedor || "").toLowerCase() ===
        String(usuario.nombre || "").toLowerCase()
    );

    contenido.innerHTML = `

        <div class="panel">

            <h2>Historial de ventas</h2>

            <p>
                Consulta las ventas realizadas por el usuario.
            </p>

        </div>


        <div class="panel">

            <h2>Buscar ventas</h2>

            <div style="
                display:grid;
                grid-template-columns:1fr 1fr auto;
                gap:15px;
                align-items:end;
            ">

                <div class="form-group">

                    <label for="buscarFechaVenta">
                        Fecha
                    </label>

                    <input
                        type="date"
                        id="buscarFechaVenta"
                    >

                </div>


                <div class="form-group">

                    <label for="buscarCodigoVenta">
                        Código de venta
                    </label>

                    <input
                        type="text"
                        id="buscarCodigoVenta"
                        placeholder="Ingrese el código de venta"
                    >

                </div>


                <button
                    class="btn-primary"
                    onclick="filtrarHistorialVentas()"
                >
                    Buscar
                </button>

            </div>

        </div>


        <div class="panel">

            <h2>Ventas realizadas</h2>


<div style="
    margin:15px 0;
    text-align:right;
">

    <button
        type="button"
        class="btn-primary"
        onclick="exportarVentasPDF()"
    >
        Exportar ventas a PDF
    </button>

</div>





            <div
                id="resultadoHistorialVentas"
                class="tabla-contenedor"
            ></div>

        </div>
    `;

    renderizarHistorialVentas(misVentas);
}


// ============================================
// HISTORIAL DE ACCESOS - ADMINISTRADOR
// ============================================

function mostrarHistorialAccesos(contenido) {

    const accesos = JSON.parse(
        localStorage.getItem("historialAccesos") || "[]"
    );

    contenido.innerHTML = `

        <div class="panel">

            <h2>Historial de accesos</h2>

            <p>
                Consulta el historial de ingreso al sistema.
            </p>

        </div>


        <div class="panel">

            <h2>Accesos registrados</h2>

            <div style="overflow-x:auto;">

                <table style="
                    width:100%;
                    border-collapse:collapse;
                ">

                    <thead>

                        <tr style="
                            background:#EAF4ED;
                        ">

                            <th style="padding:12px;text-align:left;">
                                Usuario
                            </th>

                            <th style="padding:12px;text-align:left;">
                                Rol
                            </th>

                            <th style="padding:12px;text-align:left;">
                                Fecha
                            </th>

                            <th style="padding:12px;text-align:left;">
                                Hora
                            </th>

                            <th style="padding:12px;text-align:left;">
                                Acción
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        ${
                            accesos.length > 0
                                ? accesos.map(acceso => `

                                    <tr style="
                                        border-bottom:1px solid #DCE5DE;
                                    ">

                                        <td style="padding:12px;">
                                            ${acceso.usuario || "-"}
                                        </td>

                                        <td style="padding:12px;">
                                            ${acceso.rol || "-"}
                                        </td>

                                        <td style="padding:12px;">
                                            ${acceso.fecha || "-"}
                                        </td>

                                        <td style="padding:12px;">
                                            ${acceso.hora || "-"}
                                        </td>

                                        <td style="padding:12px;">
                                            ${acceso.accion || "Inicio de sesión"}
                                        </td>

                                    </tr>

                                `).join("")

                                : `

                                    <tr>

                                        <td
                                            colspan="5"
                                            style="
                                                padding:20px;
                                                text-align:center;
                                            "
                                        >
                                            No hay accesos registrados.
                                        </td>

                                    </tr>

                                `
                        }

                    </tbody>

                </table>

            </div>

        </div>
    `;
}







// ============================================
// MOSTRAR TABLA DEL HISTORIAL
// ============================================

function renderizarHistorialVentas(ventas) {

    const contenedor = document.getElementById(
        "resultadoHistorialVentas"
    );

    if (!contenedor) {
        return;
    }

    if (ventas.length === 0) {

        contenedor.innerHTML = `
            <div class="content-panel">

                <p>
                    No se encontraron ventas registradas.
                </p>

            </div>
        `;

        return;
    }

    contenedor.innerHTML = `

        <div style="overflow-x:auto;">

            <table style="
                width:100%;
                border-collapse:collapse;
            ">

                <thead>

                    <tr style="
                        background:#EAF4ED;
                    ">

                        <th style="padding:12px;text-align:left;">
                            Código
                        </th>

                        <th style="padding:12px;text-align:left;">
                            Fecha
                        </th>

                        <th style="padding:12px;text-align:left;">
                            Cliente
                        </th>

                        <th style="padding:12px;text-align:left;">
                            Productos
                        </th>

                        <th style="padding:12px;text-align:left;">
                            Total
                        </th>

                        <th style="padding:12px;text-align:left;">
                            Método de pago
                        </th>

                        <th style="padding:12px;text-align:center;">
                            Estado
                        </th>

                    </tr>

                </thead>

                <tbody>

                    ${
                        ventas.map(venta => {

                            const cliente =
                                venta.cliente?.nombre ||
                                "No identificado";

                            const cantidadProductos =
                                (venta.detalles || []).reduce(
                                    (total, item) =>
                                        total + Number(
                                            item.cantidad || 0
                                        ),
                                    0
                                );

                            return `

                                <tr style="
                                    border-bottom:1px solid #DCE5DE;
                                ">

                                    <td style="padding:12px;">
                                        ${escaparHTML(
                                            String(venta.id)
                                        )}
                                    </td>

                                    <td style="padding:12px;">
                                        ${new Date(
                                            venta.fecha
                                        ).toLocaleString("es-PE")}
                                    </td>

                                    <td style="padding:12px;">
                                        ${escaparHTML(
                                            cliente
                                        )}
                                    </td>

                                    <td style="padding:12px;">
                                        ${cantidadProductos}
                                    </td>

                                    <td style="padding:12px;">
                                        <strong>
                                            S/
                                            ${Number(
                                                venta.total
                                            ).toFixed(2)}
                                        </strong>
                                    </td>

                                    <td style="padding:12px;">
                                        ${escaparHTML(
                                            venta.metodoPago || "-"
                                        )}
                                    </td>

                                    <td style="
                                        padding:12px;
                                        text-align:center;
                                    ">

                                        <span style="
                                            display:inline-block;
                                            padding:5px 10px;
                                            border-radius:15px;
                                            background:#EAF4ED;
                                        ">
                                            ${escaparHTML(
                                                venta.estado ||
                                                "Completada"
                                            )}
                                        </span>

                                    </td>

                                </tr>

                            `;

                        }).join("")

                    }

                </tbody>

            </table>

        </div>
    `;
}



// ============================================
// FILTRAR HISTORIAL DE VENTAS
// ============================================

function filtrarHistorialVentas() {

    const campoFecha = document.getElementById(
        "buscarFechaVenta"
    );

    const campoCodigo = document.getElementById(
        "buscarCodigoVenta"
    );

    const fechaBuscada = campoFecha
        ? campoFecha.value
        : "";

    const codigoBuscado = campoCodigo
        ? campoCodigo.value.trim()
        : "";

    const usuario = JSON.parse(
        sessionStorage.getItem("usuarioActual")
    );

    if (!usuario) {
        return;
    }

    const ventas = obtenerVentas();

    // Primero mostramos solamente
    // las ventas del vendedor actual.
    let resultados = ventas.filter(venta =>
        String(venta.vendedor || "").toLowerCase() ===
        String(usuario.nombre || "").toLowerCase()
    );

    // ============================================
    // FILTRAR POR FECHA
    // ============================================

    if (fechaBuscada !== "") {

        resultados = resultados.filter(venta => {

            if (!venta.fecha) {
                return false;
            }

            const fechaVenta = new Date(venta.fecha);

            const año = fechaVenta.getFullYear();
            const mes = String(
                fechaVenta.getMonth() + 1
            ).padStart(2, "0");

            const dia = String(
                fechaVenta.getDate()
            ).padStart(2, "0");

            const fechaVentaFormato =
                `${año}-${mes}-${dia}`;

            return fechaVentaFormato === fechaBuscada;
        });
    }

    // ============================================
    // FILTRAR POR CÓDIGO
    // ============================================

    if (codigoBuscado !== "") {

        resultados = resultados.filter(venta =>
            String(venta.id || "").toLowerCase() ===
            codigoBuscado.toLowerCase()
        );
    }

    // ============================================
    // MOSTRAR RESULTADOS
    // ============================================

    renderizarHistorialVentas(resultados);
}


// ============================================
// MOSTRAR DATOS SEGÚN MÉTODO DE PAGO
// ============================================

function mostrarDatosPago() {

    const metodo = document.getElementById("metodoPagoVenta").value;
    const contenedor = document.getElementById("datosPagoAdicional");

    const total = carritoVenta.reduce(
        (suma, item) => suma + item.precio * item.cantidad,
        0
    );

    contenedor.innerHTML = "";

    if (metodo === "Efectivo") {

        contenedor.innerHTML = `
            <div class="payment-information">

                <h3>Pago en efectivo</h3>

                <div class="form-group">
                    <label>
                        Total a pagar
                    </label>

                    <input
                        type="text"
                        value="S/ ${total.toFixed(2)}"
                        readonly
                    >
                </div>

                <div class="form-group">
                    <label for="montoRecibido">
                        Monto recibido
                    </label>

                    <input
                        type="number"
                        id="montoRecibido"
                        min="${total}"
                        step="0.01"
                        placeholder="Ingrese el dinero recibido"
                        oninput="calcularVuelto()"
                    >
                </div>

                <div class="payment-result">
                    <strong>Vuelto:</strong>
                    <span id="vueltoVenta">S/ 0.00</span>
                </div>

            </div>
        `;

        } else if (metodo === "Yape") {

        contenedor.innerHTML = `
            <div class="payment-information">

                <h3>Pago mediante Yape</h3>

                <p>
                    El cliente debe realizar el pago al número
                    de Yape de Agronegocios La Siembra.
                    Verifica el pago antes de confirmar la venta.
                </p>

                <div class="form-group">
                    <label>
                        Número de Yape de la empresa
                    </label>

                    <input
                        type="text"
                        value="9XXXXXXXX"
                        readonly
                    >
                </div>

                <div class="form-group">
                    <label>
                        Nombre del titular
                    </label>

                    <input
                        type="text"
                        value="Agronegocios La Siembra"
                        readonly
                    >
                </div>

                <div class="form-group">
                    <label>
                        Monto a pagar
                    </label>

                    <input
                        type="text"
                        value="S/ ${total.toFixed(2)}"
                        readonly
                    >
                </div>

                <div class="form-group">
                    <label for="codigoYape">
                        Código de operación
                    </label>

                    <input
                        type="text"
                        id="codigoYape"
                        placeholder="Ejemplo: 458721963"
                        maxlength="50"
                    >
                </div>

                <div class="form-group">
                    <label for="referenciaYape">
                        Número o referencia del pago
                    </label>

                    <input
                        type="text"
                        id="referenciaYape"
                        placeholder="Ejemplo: Pago de fertilizantes - pedido 001"
                        maxlength="100"
                    >
                </div>

                <p style="font-size:13px; color:#66756d;">
                    <strong>¿Qué colocar aquí?</strong><br>
                    Puedes registrar una referencia que ayude a identificar
                    el pago, por ejemplo:
                    "Pago de fertilizantes - pedido 001".
                </p>

            </div>
        `;

        } else if (metodo === "Transferencia") {

        contenedor.innerHTML = `
            <div class="payment-information">

                <h3>Transferencia bancaria</h3>

                <p>
                    El cliente debe realizar la transferencia a la
                    cuenta de Agronegocios La Siembra.
                    Verifica que el importe haya sido recibido
                    antes de confirmar la venta.
                </p>

                <div class="form-group">
                    <label for="bancoReceptor">
                        Banco receptor
                    </label>

                    <select id="bancoReceptor">
                        <option value="">Seleccionar banco</option>
                        <option value="BCP">BCP</option>
                        <option value="BBVA">BBVA</option>
                        <option value="Interbank">Interbank</option>
                        <option value="Scotiabank">Scotiabank</option>
                        <option value="Otro">Otro</option>
                    </select>
                </div>

                <div class="form-group">
                    <label>
                        Titular de la cuenta
                    </label>

                    <input
                        type="text"
                        value="Agronegocios La Siembra"
                        readonly
                    >
                </div>

                <div class="form-group">
                    <label>
                        Número de cuenta
                    </label>

                    <input
                        type="text"
                        value="000-0000000000"
                        readonly
                    >
                </div>

                <div class="form-group">
                    <label>
                        CCI
                    </label>

                    <input
                        type="text"
                        value="00000000000000000000"
                        readonly
                    >
                </div>

                <div class="form-group">
                    <label>
                        Monto a transferir
                    </label>

                    <input
                        type="text"
                        value="S/ ${total.toFixed(2)}"
                        readonly
                    >
                </div>

                <div class="form-group">
                    <label for="bancoOrigen">
                        Banco de origen
                    </label>

                    <select id="bancoOrigen">
                        <option value="">Seleccionar banco</option>
                        <option value="BCP">BCP</option>
                        <option value="BBVA">BBVA</option>
                        <option value="Interbank">Interbank</option>
                        <option value="Scotiabank">Scotiabank</option>
                        <option value="Otro">Otro</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="operacionTransferencia">
                        Código de operación
                    </label>

                    <input
                        type="text"
                        id="operacionTransferencia"
                        placeholder="Ejemplo: 00145872963"
                        maxlength="50"
                    >
                </div>

                <div class="form-group">
                    <label for="referenciaTransferencia">
                        Referencia adicional
                    </label>

                    <input
                        type="text"
                        id="referenciaTransferencia"
                        placeholder="Ejemplo: Pago de fertilizantes - pedido 001"
                        maxlength="100"
                    >
                </div>

                <p style="font-size:13px; color:#66756d;">
                    <strong>¿Qué colocar aquí?</strong><br>
                    Puedes registrar una referencia que ayude a identificar
                    el pago, por ejemplo:
                    "Pago de fertilizantes - pedido 001".
                </p>

            </div>
        `;
   }
}
// ============================================
// CALCULAR VUELTO EN EFECTIVO
// ============================================

function calcularVuelto() {

    const montoRecibido = Number(
        document.getElementById("montoRecibido").value
    );

    const total = carritoVenta.reduce(
        (suma, item) => suma + item.precio * item.cantidad,
        0
    );

    const elementoVuelto = document.getElementById("vueltoVenta");

    if (!elementoVuelto) return;

    const vuelto = montoRecibido - total;

    elementoVuelto.textContent =
        `S/ ${Number.isFinite(vuelto) && vuelto >= 0
            ? vuelto.toFixed(2)
            : "0.00"}`;
}

// ============================================
// CATÁLOGO DE CONSULTA DEL VENDEDOR
// ============================================

function mostrarCatalogoConsulta() {

    const contenido = document.getElementById("dashboardContent");

    const productos = obtenerProductos().filter(producto =>
        producto.estado === "Activo"
    );

    contenido.innerHTML = `
        <div class="content-panel">
            <h2>Catálogo de productos</h2>

            <p>
                Consulta los productos disponibles,
                sus precios y las existencias actuales.
            </p>

            <div class="form-group">
                <label for="buscarProductoConsulta">
                    Buscar producto
                </label>

                <input
                    type="text"
                    id="buscarProductoConsulta"
                    placeholder="Escribe el nombre del producto..."
                    oninput="filtrarCatalogoConsulta()"
                >
            </div>

            <div class="tabla-contenedor">
                <table>
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Categoría</th>
                            <th>Descripción</th>
                            <th>Precio</th>
                            <th>Existencias</th>
                            <th>Disponibilidad</th>
                        </tr>
                    </thead>

                    <tbody id="tablaConsultaProductos">
                    </tbody>
                </table>
            </div>
        </div>
    `;

    filtrarCatalogoConsulta();
}

// ============================================
// FILTRAR PRODUCTOS DEL CATÁLOGO
// ============================================

function filtrarCatalogoConsulta() {

    const busqueda = document.getElementById(
        "buscarProductoConsulta"
    ).value.toLowerCase().trim();

    const productos = obtenerProductos().filter(producto =>
        producto.estado === "Activo" &&
        producto.nombre.toLowerCase().includes(busqueda)
    );

    const tabla = document.getElementById(
        "tablaConsultaProductos"
    );

    if (productos.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="6">
                    No se encontraron productos disponibles.
                </td>
            </tr>
        `;
        return;
    }

    tabla.innerHTML = productos.map(producto => `
        <tr>
            <td>${escaparHTML(producto.nombre)}</td>
            <td>${escaparHTML(producto.categoria)}</td>
            <td>${escaparHTML(producto.descripcion || "Sin descripción")}</td>
            <td>S/ ${Number(producto.precio).toFixed(2)}</td>
            <td>${producto.stock}</td>
            <td>
                ${producto.stock > 0
                    ? "Disponible"
                    : "Agotado"}
            </td>
        </tr>
    `).join("");
}



// ============================================
// CALCULAR VUELTO EN EFECTIVO
// ============================================

function calcularVuelto() {

    const montoRecibido = Number(
        document.getElementById("montoRecibido").value
    );

    const total = carritoVenta.reduce(
        (suma, item) => suma + item.precio * item.cantidad,
        0
    );

    const elementoVuelto = document.getElementById("vueltoVenta");

    if (!elementoVuelto) return;

    const vuelto = montoRecibido - total;

    elementoVuelto.textContent =
        `S/ ${Number.isFinite(vuelto) && vuelto >= 0
            ? vuelto.toFixed(2)
            : "0.00"}`;
}





// ============================================
// CONFIRMAR VENTA Y ACTUALIZAR INVENTARIO
// ============================================

function confirmarVenta() {

    const metodoElemento = document.getElementById("metodoPagoVenta");

    if (!metodoElemento) {
        alert("No se encontró el método de pago.");
        return;
    }

    if (carritoVenta.length === 0) {
        alert("Agrega productos al carrito antes de confirmar la venta.");
        return;
    }

    const metodo = metodoElemento.value;

    if (!metodo) {
        alert("Selecciona un método de pago.");
        return;
    }

    // ============================================
    // DATOS DEL CLIENTE
    // ============================================

    const nombreCliente = document
        .getElementById("nombreCliente")
        ?.value.trim();

    const telefonoCliente = document
        .getElementById("telefonoCliente")
        ?.value.trim() || "";


    if (!nombreCliente) {
        alert("Ingresa el nombre completo del cliente.");
        return;
    }

    // ============================================
    // OBTENER PRODUCTOS
    // ============================================

    const productos = obtenerProductos();

    // Verificar nuevamente el stock
    for (const item of carritoVenta) {

        const producto = productos.find(
            p => String(p.id) === String(item.idProducto)
        );

        if (!producto || producto.estado !== "Activo") {
            alert(`El producto ${item.nombre} ya no está disponible.`);
            return;
        }

        if (Number(producto.stock) < item.cantidad) {
            alert(
                `Stock insuficiente para ${item.nombre}. ` +
                `Stock actual: ${producto.stock}.`
            );
            return;
        }
    }

    // ============================================
    // CALCULAR TOTAL
    // ============================================

    const total = carritoVenta.reduce(
        (suma, item) =>
            suma + item.precio * item.cantidad,
        0
    );

    // ============================================
    // VALIDAR PAGO
    // ============================================

    let datosPago = {};
    let vuelto = 0;

    // --------------------------------------------
    // EFECTIVO
    // --------------------------------------------

    if (metodo === "Efectivo") {

        const campoMonto =
            document.getElementById("montoRecibido");

        if (!campoMonto || campoMonto.value.trim() === "") {
            alert("Ingresa el monto recibido.");
            return;
        }

        const montoRecibido =
            Number(campoMonto.value);

        if (
            !Number.isFinite(montoRecibido) ||
            montoRecibido < total
        ) {
            alert(
                "El monto recibido no puede ser menor al total."
            );
            return;
        }

        vuelto = montoRecibido - total;

        datosPago = {
            metodo: "Efectivo",
            montoRecibido,
            vuelto
        };
    }

    // --------------------------------------------
    // YAPE
    // --------------------------------------------

    else if (metodo === "Yape") {

        const codigo =
            document.getElementById("codigoYape")
                ?.value.trim();

        const celular =
            document.getElementById("celularYape")
                ?.value.trim() || "";

        if (!codigo) {
            alert("Ingresa el código de operación de Yape.");
            return;
        }

        if (
            celular &&
            !/^9\d{8}$/.test(celular)
        ) {
            alert(
                "El número de celular debe tener 9 dígitos y comenzar con 9."
            );
            return;
        }

        if (
            !confirm(
                "¿Has verificado que el pago de Yape por " +
                `S/ ${total.toFixed(2)} ` +
                "fue recibido correctamente?"
            )
        ) {
            return;
        }

        datosPago = {
            metodo: "Yape",
            codigoOperacion: codigo,
            celularCliente: celular,
            montoPagado: total
        };
    }

    // --------------------------------------------
    // TRANSFERENCIA
    // --------------------------------------------

    else if (metodo === "Transferencia") {

        const bancoReceptor =
            document.getElementById("bancoReceptor")
                ?.value;

        const bancoOrigen =
            document.getElementById("bancoOrigen")
                ?.value;

        const operacion =
            document.getElementById(
                "operacionTransferencia"
            )?.value.trim();

        if (!bancoReceptor) {
            alert("Selecciona el banco receptor.");
            return;
        }

        if (!bancoOrigen) {
            alert("Selecciona el banco de origen.");
            return;
        }

        if (!operacion) {
            alert(
                "Ingresa el código de operación de la transferencia."
            );
            return;
        }

        if (
            !confirm(
                "¿Has verificado que la transferencia por " +
                `S/ ${total.toFixed(2)} ` +
                "fue recibida correctamente?"
            )
        ) {
            return;
        }

        datosPago = {
            metodo: "Transferencia",
            bancoReceptor,
            bancoOrigen,
            numeroOperacion: operacion,
            montoTransferido: total
        };
    }

    else {
        alert(
            "El método de pago seleccionado no es válido."
        );
        return;
    }

    // ============================================
    // OBTENER USUARIO DE LA SESIÓN
    // ============================================

    const usuario = JSON.parse(
        sessionStorage.getItem("usuarioActual")
    );

    // ============================================
    // PREPARAR VENTA
    // ============================================

    const fecha = new Date().toISOString();
    const idVenta = Date.now();

    const detalles = carritoVenta.map(item => ({
        idProducto: item.idProducto,
        nombre: item.nombre,
        precio: item.precio,
        cantidad: item.cantidad,
        subtotal: item.precio * item.cantidad
    }));

    const venta = {
        id: idVenta,
        fecha,

        cliente: {
    nombre: nombreCliente,
    telefono: telefonoCliente
},

        detalles,
        total,
        metodoPago: metodo,
        datosPago,
        vuelto,

        vendedor: usuario
            ? usuario.nombre
            : "No identificado",

        estado: "Confirmada"
    };

    // ============================================
    // DESCONTAR STOCK
    // ============================================

    const movimientos = obtenerMovimientos();

    carritoVenta.forEach(item => {

        const producto = productos.find(
            p => String(p.id) === String(item.idProducto)
        );

        if (!producto) {
            return;
        }

        const stockAnterior =
            Number(producto.stock);

        const stockNuevo =
            stockAnterior - item.cantidad;

        producto.stock = stockNuevo;

        movimientos.push({
            id:
                Date.now() +
                Math.floor(Math.random() * 100000),

            productoId: producto.id,
            producto: producto.nombre,

            tipo: "SALIDA",

            cantidad: item.cantidad,

            variacion: -item.cantidad,

            stockAnterior,

            stockNuevo,

            observacion:
                `Salida por venta N.° ${idVenta}`,

            usuario: usuario
                ? usuario.usuario
                : "No identificado",

            fecha
        });
    });

    // ============================================
    // GUARDAR PRODUCTOS Y MOVIMIENTOS
    // ============================================

    guardarProductos(productos);
    guardarMovimientos(movimientos);

    // ============================================
    // GUARDAR VENTA
    // ============================================

    const ventas = obtenerVentas();

    ventas.push(venta);

    guardarVentas(ventas);

    // ============================================
    // COMPROBANTE INTERNO
    // ============================================

    const comprobantes =
        obtenerComprobantes();

    comprobantes.push({
    idComprobante: idVenta,
    numero:
        `B001-${String(idVenta).slice(-8)}`,

    idVenta,
    fecha,

    cliente: {
        nombre: nombreCliente,
        telefono: telefonoCliente
    },

    vendedor: usuario
        ? usuario.nombre
        : "No identificado",

    importeTotal: total,
    metodoPago: metodo,
    datosPago
});

    guardarComprobantes(comprobantes);

    // ============================================
    // LIMPIAR CARRITO
    // ============================================

    carritoVenta.length = 0;

    // ============================================
    // MENSAJE DE CONFIRMACIÓN
    // ============================================

    alert(
        `¡Venta registrada correctamente!\n\n` +
        `Cliente: ${nombreCliente}\n` +
        `Total: S/ ${total.toFixed(2)}\n` +
        `Método de pago: ${metodo}\n` +
        `Vuelto: S/ ${vuelto.toFixed(2)}`
    );

    // ============================================
    // ACTUALIZAR PANTALLA
    // ============================================

    if (
        typeof mostrarModuloVentas === "function" &&
        usuario
    ) {

        mostrarModuloVentas(usuario);

    } else {

        mostrarCatalogoVentas();
        mostrarCarritoVenta();
    }
}



// ============================================
// EXPORTAR VENTAS DEL VENDEDOR A PDF
// ============================================

function exportarVentasPDF() {

    const usuario = JSON.parse(
        sessionStorage.getItem("usuarioActual")
    );

    if (!usuario || usuario.rol !== "Vendedor") {
        alert("No tienes permiso para exportar estas ventas.");
        return;
    }

    const ventas = obtenerVentas();

    const misVentas = ventas.filter(venta =>
        String(venta.vendedor || "").toLowerCase() ===
        String(usuario.nombre || "").toLowerCase()
    );

    if (misVentas.length === 0) {
        alert("No hay ventas registradas para exportar.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
    });

    // ============================================
    // ENCABEZADO
    // ============================================

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("AGRONEGOCIOS LA SIEMBRA", 15, 18);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Reporte de ventas", 15, 26);

    doc.line(15, 30, 282, 30);

    // ============================================
    // DATOS DEL VENDEDOR
    // ============================================

    doc.setFontSize(10);

    doc.text(
        `Vendedor: ${usuario.nombre}`,
        15,
        40
    );

    doc.text(
        `Rol: ${usuario.rol}`,
        15,
        47
    );

    doc.text(
        `Fecha de generación: ${new Date().toLocaleString("es-PE")}`,
        15,
        54
    );

    doc.text(
        `Total de ventas: ${misVentas.length}`,
        15,
        61
    );

    // ============================================
    // TABLA
    // ============================================

    const filas = misVentas.map(venta => {

        const cliente =
            venta.cliente?.nombre ||
            venta.nombreCliente ||
            "No identificado";

        const productos =
    (venta.productos || venta.items || venta.detalles || venta.detalleVenta || [])
        .reduce((total, producto) => {
            return total + Number(producto.cantidad || 0);
        }, 0);

        return [
    venta.codigoVenta || venta.codigo || venta.numero || venta.id || "-",

    new Date(venta.fecha)
        .toLocaleString("es-PE"),

            cliente,

            String(productos),

            venta.metodoPago || "-",

            `S/ ${Number(venta.total || 0).toFixed(2)}`,

            venta.estado || "Confirmada"
        ];
    });

    doc.autoTable({
        startY: 70,

        head: [[
            "Código",
            "Fecha",
            "Cliente",
            "Productos",
            "Método de pago",
            "Total",
            "Estado"
        ]],

        body: filas,

        theme: "grid",

        styles: {
            fontSize: 8,
            cellPadding: 3
        },

        headStyles: {
            fillColor: [234, 244, 237],
            textColor: [23, 63, 44],
            fontStyle: "bold"
        }
    });

    // ============================================
    // TOTAL VENDIDO
    // ============================================

    const totalVentas = misVentas.reduce(
        (suma, venta) =>
            suma + Number(venta.total || 0),
        0
    );

    const posicionFinal =
        doc.lastAutoTable.finalY + 10;

    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");

    doc.text(
        `Total vendido: S/ ${totalVentas.toFixed(2)}`,
        282,
        posicionFinal,
        { align: "right" }
    );

    // ============================================
    // PIE
    // ============================================

    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");

    doc.text(
        "Agronegocios La Siembra - Chepén 2026",
        148,
        200,
        { align: "center" }
    );

    // ============================================
    // DESCARGAR PDF
    // ============================================

    const fechaArchivo =
        new Date()
            .toISOString()
            .slice(0, 10);

    doc.save(
        `Reporte_Ventas_${fechaArchivo}.pdf`
    );
}




// ============================================
// MOSTRAR INDICADORES GENERALES - GERENTE
// ============================================

function mostrarPanelIndicadoresGenerales(contenido) {

    const indicadores = calcularIndicadoresGenerales();

    contenido.innerHTML = `
        <div class="welcome-section">
            <h1>Indicadores generales</h1>
            <p>Resumen general del negocio.</p>
        </div>

        <div class="content-panel panel-indicadores">
            <h2>Resumen del negocio</h2>

            <table style="width:100%; border-collapse:collapse; margin-top:20px;">
                <thead>
                    <tr>
                        <th style="border:1px solid #ccc; padding:12px; text-align:left;">Indicador</th>
                        <th style="border:1px solid #ccc; padding:12px; text-align:left;">Resultado</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td style="border:1px solid #ccc; padding:12px;">Ventas totales</td><td style="border:1px solid #ccc; padding:12px;">S/ ${indicadores.ventasTotales.toFixed(2)}</td></tr>
                    <tr><td style="border:1px solid #ccc; padding:12px;">Ventas realizadas</td><td style="border:1px solid #ccc; padding:12px;">${indicadores.cantidadVentas}</td></tr>
                    <tr><td style="border:1px solid #ccc; padding:12px;">Productos activos</td><td style="border:1px solid #ccc; padding:12px;">${indicadores.productosActivos}</td></tr>
                    <tr><td style="border:1px solid #ccc; padding:12px;">Stock bajo</td><td style="border:1px solid #ccc; padding:12px;">${indicadores.stockBajo}</td></tr>
                    <tr><td style="border:1px solid #ccc; padding:12px;">Productos agotados</td><td style="border:1px solid #ccc; padding:12px;">${indicadores.agotados}</td></tr>
                    <tr><td style="border:1px solid #ccc; padding:12px;">Vendedores activos</td><td style="border:1px solid #ccc; padding:12px;">${indicadores.vendedoresActivos}</td></tr>
                    <tr><td style="border:1px solid #ccc; padding:12px;">Movimientos de inventario</td><td style="border:1px solid #ccc; padding:12px;">${indicadores.totalMovimientos}</td></tr>
                </tbody>
            </table>

            <div style="margin-top:30px;">
                <h2>Rendimiento del negocio</h2>

                <h3 style="margin-top:20px;">Vendedor con mayores ventas</h3>

                <table style="width:100%; border-collapse:collapse; margin-top:10px;">
                    <thead>
                        <tr>
                            <th style="border:1px solid #ccc; padding:12px; text-align:left;">Vendedor</th>
                            <th style="border:1px solid #ccc; padding:12px; text-align:left;">Total de ventas</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border:1px solid #ccc; padding:12px;">
                                ${indicadores.mejorVendedor ? escaparHTML(indicadores.mejorVendedor[0]) : "Sin ventas registradas"}
                            </td>
                            <td style="border:1px solid #ccc; padding:12px;">
                                ${indicadores.mejorVendedor ? `S/ ${indicadores.mejorVendedor[1].toFixed(2)}` : "-"}
                            </td>
                        </tr>
                    </tbody>
                </table>

                <h3 style="margin-top:25px;">Producto más vendido</h3>

                <table style="width:100%; border-collapse:collapse; margin-top:10px;">
                    <thead>
                        <tr>
                            <th style="border:1px solid #ccc; padding:12px; text-align:left;">Producto</th>
                            <th style="border:1px solid #ccc; padding:12px; text-align:left;">Cantidad vendida</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="border:1px solid #ccc; padding:12px;">
                                ${indicadores.productoMasVendido ? escaparHTML(indicadores.productoMasVendido[0]) : "Sin ventas registradas"}
                            </td>
                            <td style="border:1px solid #ccc; padding:12px;">
                                ${indicadores.productoMasVendido ? `${indicadores.productoMasVendido[1]} unidades` : "-"}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}







// ============================================
// REPORTES GENERALES - GERENTE
// ============================================

function mostrarReportesGenerales(contenido) {

    const ventas = obtenerVentas().filter(
        venta => venta.estado === "Confirmada"
    );

    const movimientos = obtenerMovimientos();
    const productos = obtenerProductos();

    const totalVendido = ventas.reduce(
        (total, venta) => total + Number(venta.total || 0),
        0
    );

    const cantidadVentas = ventas.length;

    const totalEntradas = movimientos
        .filter(movimiento =>
            movimiento.tipo === "Entrada"
        )
        .reduce((total, movimiento) =>
            total + Number(movimiento.cantidad || 0), 0
        );

    const totalSalidas = movimientos
        .filter(movimiento =>
            Number(movimiento.variacion || 0) < 0
        )
        .reduce((total, movimiento) =>
            total + Math.abs(Number(movimiento.variacion || 0)), 0
        );

    contenido.innerHTML = `
        <div class="welcome-section">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:15px; flex-wrap:wrap;">
        <div>
            <h1>Reportes generales</h1>
            <p>Análisis consolidado de ventas e inventario.</p>
        </div>

        <button type="button" class="btn-primary"
            onclick="exportarReportesGeneralesPDF()">
            <i class="fas fa-file-pdf"></i> Exportar PDF
        </button>
    </div>
</div>

        <div class="content-panel">

            <h2>Resumen general</h2>

            
<div class="reportes-resumen-tabla">

    <table class="tabla-resumen-general">

        <thead>
            <tr>
                <th>Indicador</th>
                <th>Resultado</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>Total vendido</td>
                <td>
                    <strong class="valor-resumen destacado">
                        S/ ${totalVendido.toFixed(2)}
                    </strong>
                </td>
            </tr>

            <tr>
                <td>Ventas confirmadas</td>
                <td>
                    <strong class="valor-resumen">${cantidadVentas}</strong>
                </td>
            </tr>

            <tr>
                <td>Productos registrados</td>
                <td>
                    <strong class="valor-resumen">${productos.length}</strong>
                </td>
            </tr>

            <tr>
                <td>Unidades ingresadas</td>
                <td>
                    <strong class="valor-resumen">${totalEntradas}</strong>
                </td>
            </tr>

            <tr>
                <td>Unidades retiradas</td>
                <td>
                    <strong class="valor-resumen">${totalSalidas}</strong>
                </td>
            </tr>
        </tbody>

    </table>

</div>


            </div>

            <div class="table-panel" style="margin-top:25px;">

    <h2>Gráficos y análisis</h2>

    <div class="reportes-graficos">

    <!-- VENTAS POR FECHA -->
    <div class="form-panel reporte-grafico">
        <div class="reporte-grafico-cabecera">
            <h3>Ventas por fecha</h3>
            <button type="button" class="btn-filtro-reporte"
                onclick="alternarFiltroReporte('filtroVentasFecha')"
                title="Buscar por filtros">⌕</button>
        </div>

        <div id="filtroVentasFecha" class="filtro-reporte" style="display:none;">
            <label>Fecha desde</label>
            <input type="date" id="fechaDesdeVentasFecha">

            <label>Fecha hasta</label>
            <input type="date" id="fechaHastaVentasFecha">

            <label>Agrupar por</label>
            <select id="agrupacionVentasFecha">
                <option value="dia">Día</option>
                <option value="mes">Mes</option>
            </select>

            <button type="button" class="btn-primary"
                onclick="filtrarGraficoVentasFecha()">Buscar</button>
            <button type="button" class="btn-secondary"
                onclick="limpiarGraficoVentasFecha()">Limpiar</button>
        </div>

        <canvas id="graficoVentasFecha"></canvas>
<div id="resumenGraficoVentasFecha" class="resumen-grafico">
    <h4>Detalle de ventas</h4>
    <div class="resumen-grafico-datos"></div>
</div>

    </div>

    <!-- MÉTODOS DE PAGO -->
    <div class="form-panel reporte-grafico">
        <div class="reporte-grafico-cabecera">
            <h3>Métodos de pago</h3>
            <button type="button" class="btn-filtro-reporte"
                onclick="alternarFiltroReporte('filtroMetodosPago')"
                title="Buscar por filtros">⌕</button>
        </div>

        <div id="filtroMetodosPago" class="filtro-reporte" style="display:none;">
            <label>Fecha desde</label>
            <input type="date" id="fechaDesdeMetodos">

            <label>Fecha hasta</label>
            <input type="date" id="fechaHastaMetodos">

            <label>Método de pago</label>
            <select id="metodoPagoReporte">
                <option value="">Todos</option>
                <option value="Efectivo">Efectivo</option>
                <option value="Yape">Yape</option>
                <option value="Transferencia">Transferencia</option>
            </select>

            <button type="button" class="btn-primary"
                onclick="filtrarGraficoMetodosPago()">Buscar</button>
            <button type="button" class="btn-secondary"
                onclick="limpiarGraficoMetodosPago()">Limpiar</button>
        </div>

<canvas id="graficoMetodosPago"></canvas>

<div id="resumenGraficoMetodosPago" class="resumen-grafico">
    <h4>Detalle por método de pago</h4>
    <div class="resumen-grafico-datos"></div>
</div>
</div>

    <!-- VENTAS POR VENDEDOR -->
    <div class="form-panel reporte-grafico">
        <div class="reporte-grafico-cabecera">
            <h3>Ventas por vendedor</h3>
            <button type="button" class="btn-filtro-reporte"
                onclick="alternarFiltroReporte('filtroVentasVendedor')"
                title="Buscar por filtros">⌕</button>
        </div>

        <div id="filtroVentasVendedor" class="filtro-reporte" style="display:none;">
            <label>Fecha desde</label>
            <input type="date" id="fechaDesdeVendedor">

            <label>Fecha hasta</label>
            <input type="date" id="fechaHastaVendedor">

            <label>Vendedor</label>
            <select id="vendedorReporte">
                <option value="">Todos</option>
            </select>

            <button type="button" class="btn-primary"
                onclick="filtrarGraficoVentasVendedor()">Buscar</button>
            <button type="button" class="btn-secondary"
                onclick="limpiarGraficoVentasVendedor()">Limpiar</button>
        </div>

        <canvas id="graficoVentasVendedor"></canvas>
<div id="resumenGraficoVentasVendedor" class="resumen-grafico">
    <h4>Detalle de ventas por vendedor</h4>
    <div class="resumen-grafico-datos"></div>
</div>
    </div>

    <!-- PRODUCTOS MÁS VENDIDOS -->
    <div class="form-panel reporte-grafico">
        <div class="reporte-grafico-cabecera">
            <h3>Productos más vendidos</h3>
            <button type="button" class="btn-filtro-reporte"
                onclick="alternarFiltroReporte('filtroProductosVendidos')"
                title="Buscar por filtros">⌕</button>
        </div>

        <div id="filtroProductosVendidos" class="filtro-reporte" style="display:none;">
            <label>Fecha desde</label>
            <input type="date" id="fechaDesdeProductos">

            <label>Fecha hasta</label>
            <input type="date" id="fechaHastaProductos">

            <label>Producto</label>
            <select id="productoReporte">
                <option value="">Todos</option>
            </select>

            <button type="button" class="btn-primary"
                onclick="filtrarGraficoProductos()">Buscar</button>
            <button type="button" class="btn-secondary"
                onclick="limpiarGraficoProductos()">Limpiar</button>
        </div>

        <canvas id="graficoProductosVendidos"></canvas>
<div id="resumenGraficoProductosVendidos" class="resumen-grafico">
    <h4>Detalle de productos vendidos</h4>
    <div class="resumen-grafico-datos"></div>
</div>
    </div>

    <!-- MOVIMIENTOS DE INVENTARIO -->
    <div class="form-panel reporte-grafico">
        <div class="reporte-grafico-cabecera">
            <h3>Movimientos de inventario</h3>
            <button type="button" class="btn-filtro-reporte"
                onclick="alternarFiltroReporte('filtroMovimientos')"
                title="Buscar por filtros">⌕</button>
        </div>

        <div id="filtroMovimientos" class="filtro-reporte" style="display:none;">
            <label>Fecha desde</label>
            <input type="date" id="fechaDesdeMovimientos">

            <label>Fecha hasta</label>
            <input type="date" id="fechaHastaMovimientos">

            <label>Tipo de movimiento</label>
            <select id="tipoMovimientoReporte">
                <option value="">Todos</option>
                <option value="Entrada">Entradas</option>
                <option value="Salida">Salidas</option>
            </select>

            <label>Producto</label>
            <select id="productoMovimientoReporte">
                <option value="">Todos</option>
            </select>

            <button type="button" class="btn-primary"
                onclick="filtrarGraficoMovimientos()">Buscar</button>
            <button type="button" class="btn-secondary"
                onclick="limpiarGraficoMovimientos()">Limpiar</button>
        </div>

        <canvas id="graficoMovimientos"></canvas>
<div id="resumenGraficoMovimientos" class="resumen-grafico">
    <h4>Detalle de movimientos</h4>
    <div class="resumen-grafico-datos"></div>
</div>
    </div>

</div>

            </div>

        </div>
    `;

    generarGraficosReportes();
    cargarOpcionesFiltrosReportes();

}






// ============================================
// CARGAR OPCIONES DE LOS FILTROS DE REPORTES
// ============================================

function cargarOpcionesFiltrosReportes() {

    const ventas = obtenerVentas().filter(
        venta => venta.estado === "Confirmada"
    );

    const productos = obtenerProductos().filter(
        producto => producto.estado !== "Inactivo"
    );

    // Cargar vendedores
    const vendedores = [...new Set(
        ventas.map(venta => venta.vendedor).filter(Boolean)
    )];

    const selectVendedor = document.getElementById("vendedorReporte");

    if (selectVendedor) {
        selectVendedor.innerHTML = '<option value="">Todos</option>';

        vendedores.forEach(vendedor => {
            selectVendedor.innerHTML +=
                `<option value="${vendedor}">${vendedor}</option>`;
        });
    }

    // Cargar productos registrados
    const nombresProductos = [...new Set(
        productos.map(producto => producto.nombre).filter(Boolean)
    )];

    const selectProducto = document.getElementById("productoReporte");
    const selectMovimiento = document.getElementById("productoMovimientoReporte");

    [selectProducto, selectMovimiento].forEach(select => {

        if (!select) return;

        select.innerHTML = '<option value="">Todos</option>';

        nombresProductos.forEach(nombre => {
            select.innerHTML +=
                `<option value="${nombre}">${nombre}</option>`;
        });
    });
}





// ============================================
// GENERAR GRÁFICOS DE REPORTES GENERALES
// ============================================

function generarGraficosReportes() {

    if (typeof Chart === "undefined") {
        console.error("Chart.js no está cargado.");
        return;
    }

    const ventas = obtenerVentas().filter(
        venta => venta.estado === "Confirmada"
    );

    const movimientos = obtenerMovimientos();

    const agrupar = (lista, obtenerClave, obtenerValor) => {
        return lista.reduce((resultado, elemento) => {
            const clave = obtenerClave(elemento);
            resultado[clave] = (resultado[clave] || 0) +
                obtenerValor(elemento);
            return resultado;
        }, {});
    };

    // VENTAS POR FECHA
    const ventasFecha = agrupar(
        ventas,
        venta => {
            const fecha = new Date(venta.fecha);
            return isNaN(fecha.getTime())
                ? "Sin fecha"
                : fecha.toLocaleDateString("es-PE");
        },
        venta => Number(venta.total || 0)
    );

    // VENTAS POR MÉTODO DE PAGO
    const metodosPago = agrupar(
        ventas,
        venta => venta.metodoPago || "No especificado",
        venta => Number(venta.total || 0)
    );

    // VENTAS POR VENDEDOR
    const ventasVendedor = agrupar(
        ventas,
        venta => venta.vendedor || "Vendedor anterior",
        venta => Number(venta.total || 0)
    );

    // PRODUCTOS MÁS VENDIDOS
    const productosVendidos = {};

    ventas.forEach(venta => {
        (venta.productos || []).forEach(producto => {
            const nombre = producto.nombre || producto.producto || "Producto";
            const cantidad = Number(producto.cantidad || 0);

            productosVendidos[nombre] =
                (productosVendidos[nombre] || 0) + cantidad;
        });
    });

    const productosOrdenados = Object.entries(productosVendidos)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    // ENTRADAS Y SALIDAS DE INVENTARIO
    const totalEntradas = movimientos
        .filter(movimiento => movimiento.tipo === "Entrada")
        .reduce((total, movimiento) =>
            total + Number(movimiento.cantidad || 0), 0
        );

    const totalSalidas = movimientos
        .filter(movimiento =>
            Number(movimiento.variacion || 0) < 0
        )
        .reduce((total, movimiento) =>
            total + Math.abs(Number(movimiento.variacion || 0)), 0
        );

    // DESTRUIR GRÁFICOS ANTERIORES
    if (window.graficosReportes) {
        window.graficosReportes.forEach(grafico => grafico.destroy());
    }

    window.graficosReportes = [];

    function crearGrafico(id, tipo, etiquetas, valores, etiqueta) {

        const canvas = document.getElementById(id);

        if (!canvas) return;

        const grafico = new Chart(canvas, {
            type: tipo,
            data: {
                labels: etiquetas,
                datasets: [{
                    label: etiqueta,
                    data: valores,
                    borderWidth: 2,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: tipo === "doughnut"
                    }
                }
            }
        });

        window.graficosReportes.push(grafico);
    }

    crearGrafico(
        "graficoVentasFecha",
        "line",
        Object.keys(ventasFecha),
        Object.values(ventasFecha),
        "Ventas (S/)"
    );


actualizarResumenVentasFecha(
    Object.keys(ventasFecha),
    Object.values(ventasFecha)
);


crearGrafico(
    "graficoMetodosPago",
    "doughnut",
    Object.keys(metodosPago),
    Object.values(metodosPago),
    "Ventas por método"
);

actualizarResumenMetodosPago(
    Object.keys(metodosPago),
    Object.values(metodosPago)
);

    crearGrafico(
        "graficoVentasVendedor",
        "bar",
        Object.keys(ventasVendedor),
        Object.values(ventasVendedor),
        "Ventas (S/)"
    );


actualizarResumenVentasVendedor(
    Object.keys(ventasVendedor),
    Object.values(ventasVendedor)
);

    crearGrafico(
        "graficoProductosVendidos",
        "bar",
        productosOrdenados.map(producto => producto[0]),
        productosOrdenados.map(producto => producto[1]),
        "Unidades vendidas"
    );

actualizarResumenProductosVendidos(
    productosOrdenados.map(producto => producto[0]),
    productosOrdenados.map(producto => producto[1])
);

    crearGrafico(
        "graficoMovimientos",
        "bar",
        ["Entradas", "Salidas"],
        [totalEntradas, totalSalidas],
        "Unidades"
    );

actualizarResumenMovimientos(
    totalEntradas,
    totalSalidas
);

}




// ============================================
// EXPORTAR REPORTES GENERALES A PDF
// ============================================

function exportarReportesGeneralesPDF() {

    if (typeof window.jspdf === "undefined") {
        alert("No se encontró la biblioteca jsPDF.");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF("p", "mm", "a4");

    const graficos = window.graficosReportes || [];

    doc.setFontSize(18);
    doc.text("AGRONEGOCIOS LA SIEMBRA", 14, 18);

    doc.setFontSize(14);
    doc.text("Reporte general de ventas e inventario", 14, 28);

    doc.setFontSize(9);
    doc.text(
        "Fecha de generación: " + new Date().toLocaleString("es-PE"),
        14,
        35
    );

    let y = 45;

    const titulos = [
        "Ventas por fecha",
        "Métodos de pago",
        "Ventas por vendedor",
        "Productos más vendidos",
        "Movimientos de inventario"
    ];

    graficos.forEach((grafico, indice) => {

        if (!grafico) return;

        if (y > 220) {
            doc.addPage();
            y = 20;
        }

        doc.setFontSize(12);
        doc.text(titulos[indice], 14, y);

        y += 7;


// Agregar imagen del gráfico al PDF
const imagenGrafico = grafico.toBase64Image();

if (y > 170) {
    doc.addPage();
    y = 20;
}

doc.addImage(
    imagenGrafico,
    "PNG",
    14,
    y,
    180,
    75
);

y += 82;


        const filas = grafico.data.labels.map((etiqueta, i) => [
            String(etiqueta),
            String(grafico.data.datasets[0].data[i] ?? 0)
        ]);

        if (doc.autoTable) {
            doc.autoTable({
                startY: y,
                head: [["Concepto", "Cantidad / Importe"]],
                body: filas.length ? filas : [["Sin datos", "-"]],
                theme: "grid",
                styles: { fontSize: 8 },
                headStyles: { fillColor: [39, 89, 55] },
                margin: { left: 14, right: 14 }
            });

            y = doc.lastAutoTable.finalY + 12;
        }

    });

    doc.save("Reporte_General_Agronegocios_La_Siembra.pdf");
}



// ============================================
// FILTROS DEL GRÁFICO: MÉTODOS DE PAGO
// ============================================

function filtrarGraficoMetodosPago() {

    const fechaDesde = document.getElementById("fechaDesdeMetodos").value;
    const fechaHasta = document.getElementById("fechaHastaMetodos").value;
    const metodoSeleccionado = document.getElementById("metodoPagoReporte").value;

    const ventas = obtenerVentas().filter(venta => {

        if (venta.estado !== "Confirmada") return false;

        const fecha = new Date(venta.fecha);

        if (isNaN(fecha.getTime())) return false;

        const fechaVenta = fecha.toISOString().split("T")[0];

        if (fechaDesde && fechaVenta < fechaDesde) return false;
        if (fechaHasta && fechaVenta > fechaHasta) return false;

        if (metodoSeleccionado && venta.metodoPago !== metodoSeleccionado) {
            return false;
        }

        return true;
    });

    const agrupados = {};

    ventas.forEach(venta => {
        const metodo = venta.metodoPago || "No especificado";

        agrupados[metodo] =
            (agrupados[metodo] || 0) +
            Number(venta.total || 0);
    });

    const grafico = window.graficosReportes?.[1];

    if (!grafico) return;

    grafico.data.labels = Object.keys(agrupados);
    grafico.data.datasets[0].data = Object.values(agrupados);
    grafico.update();

actualizarResumenMetodosPago(
    Object.keys(agrupados),
    Object.values(agrupados)
);

}


// ============================================
// LIMPIAR FILTROS: MÉTODOS DE PAGO
// ============================================

function limpiarGraficoMetodosPago() {

    document.getElementById("fechaDesdeMetodos").value = "";
    document.getElementById("fechaHastaMetodos").value = "";
    document.getElementById("metodoPagoReporte").value = "";

    filtrarGraficoMetodosPago();
}




// ============================================
// RESUMEN NUMÉRICO: MÉTODOS DE PAGO
// ============================================

function actualizarResumenMetodosPago(labels, valores) {

    const contenedor = document.querySelector(
        "#resumenGraficoMetodosPago .resumen-grafico-datos"
    );

    if (!contenedor) return;

    const total = valores.reduce(
        (suma, valor) => suma + Number(valor || 0),
        0
    );

    contenedor.innerHTML = `
        <p><strong>Total vendido:</strong> S/ ${total.toFixed(2)}</p>
        ${labels.map((label, i) => `
            <p>${label}: <strong>S/ ${Number(valores[i] || 0).toFixed(2)}</strong></p>
        `).join("")}
    `;
}




// ============================================
// FILTROS DEL GRÁFICO: VENTAS POR VENDEDOR
// ============================================

function filtrarGraficoVentasVendedor() {

    const fechaDesde = document.getElementById("fechaDesdeVendedor").value;
    const fechaHasta = document.getElementById("fechaHastaVendedor").value;
    const vendedorSeleccionado = document.getElementById("vendedorReporte").value;

    const ventas = obtenerVentas().filter(venta => {

        if (venta.estado !== "Confirmada") return false;

        const fecha = new Date(venta.fecha);

        if (isNaN(fecha.getTime())) return false;

        const fechaVenta = fecha.toISOString().split("T")[0];

        if (fechaDesde && fechaVenta < fechaDesde) return false;
        if (fechaHasta && fechaVenta > fechaHasta) return false;

        if (
            vendedorSeleccionado &&
            (venta.vendedor || "Vendedor anterior") !== vendedorSeleccionado
        ) {
            return false;
        }

        return true;
    });

    const agrupados = {};

    ventas.forEach(venta => {

        const vendedor = venta.vendedor || "Vendedor anterior";

        agrupados[vendedor] =
            (agrupados[vendedor] || 0) +
            Number(venta.total || 0);
    });

    const grafico = window.graficosReportes?.[2];

    if (!grafico) return;

    grafico.data.labels = Object.keys(agrupados);
    grafico.data.datasets[0].data = Object.values(agrupados);
    grafico.update();

actualizarResumenVentasVendedor(
    Object.keys(agrupados),
    Object.values(agrupados)
);
}


// ============================================
// LIMPIAR FILTROS: VENTAS POR VENDEDOR
// ============================================

function limpiarGraficoVentasVendedor() {

    document.getElementById("fechaDesdeVendedor").value = "";
    document.getElementById("fechaHastaVendedor").value = "";
    document.getElementById("vendedorReporte").value = "";

    filtrarGraficoVentasVendedor();
}




// ============================================
// RESUMEN NUMÉRICO: VENTAS POR VENDEDOR
// ============================================

function actualizarResumenVentasVendedor(labels, valores) {

    const contenedor = document.querySelector(
        "#resumenGraficoVentasVendedor .resumen-grafico-datos"
    );

    if (!contenedor) return;

    const total = valores.reduce(
        (suma, valor) => suma + Number(valor || 0),
        0
    );

    contenedor.innerHTML = `
        <p><strong>Total vendido:</strong> S/ ${total.toFixed(2)}</p>
        <p><strong>Vendedores:</strong> ${labels.length}</p>
        ${labels.map((label, i) => `
            <p>${label}: <strong>S/ ${Number(valores[i] || 0).toFixed(2)}</strong></p>
        `).join("")}
    `;
}




// ============================================
// FILTROS DEL GRÁFICO: PRODUCTOS MÁS VENDIDOS
// ============================================

function filtrarGraficoProductos() {

    const fechaDesde = document.getElementById("fechaDesdeProductos").value;
    const fechaHasta = document.getElementById("fechaHastaProductos").value;
    const productoSeleccionado = document.getElementById("productoReporte").value;

    const ventas = obtenerVentas().filter(venta => {

        if (venta.estado !== "Confirmada") return false;

        const fecha = new Date(venta.fecha);

        if (isNaN(fecha.getTime())) return false;

        const fechaVenta = fecha.toISOString().split("T")[0];

        if (fechaDesde && fechaVenta < fechaDesde) return false;
        if (fechaHasta && fechaVenta > fechaHasta) return false;

        return true;
    });

    const agrupados = {};

    ventas.forEach(venta => {

        (venta.productos || venta.detalles || venta.items || []).forEach(producto => {

    const nombre =
        producto.nombre ||
        producto.producto ||
        producto.descripcion ||
        producto.nombreProducto ||
        "Producto";

    const cantidad = Number(
        producto.cantidad ||
        producto.cant ||
        producto.unidades ||
        producto.quantity ||
        0
    );

    if (productoSeleccionado && nombre !== productoSeleccionado) {
        return;
    }

    agrupados[nombre] = (agrupados[nombre] || 0) + cantidad;
});
    });

    const productosOrdenados = Object.entries(agrupados)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    const grafico = window.graficosReportes?.[3];

    if (!grafico) return;

    grafico.data.labels = productosOrdenados.map(producto => producto[0]);
    grafico.data.datasets[0].data = productosOrdenados.map(producto => producto[1]);
    grafico.update();

actualizarResumenProductosVendidos(
    productosOrdenados.map(producto => producto[0]),
    productosOrdenados.map(producto => producto[1])
);
}


// ============================================
// LIMPIAR FILTROS: PRODUCTOS MÁS VENDIDOS
// ============================================

function limpiarGraficoProductos() {

    document.getElementById("fechaDesdeProductos").value = "";
    document.getElementById("fechaHastaProductos").value = "";
    document.getElementById("productoReporte").value = "";

    filtrarGraficoProductos();
}




// ============================================
// RESUMEN NUMÉRICO: PRODUCTOS MÁS VENDIDOS
// ============================================

function actualizarResumenProductosVendidos(labels, valores) {

    const contenedor = document.querySelector(
        "#resumenGraficoProductosVendidos .resumen-grafico-datos"
    );

    if (!contenedor) return;

    const total = valores.reduce(
        (suma, valor) => suma + Number(valor || 0),
        0
    );

    contenedor.innerHTML = `
        <p><strong>Total de unidades vendidas:</strong> ${total}</p>
        <p><strong>Productos:</strong> ${labels.length}</p>
        ${labels.map((label, i) => `
            <p>${label}: <strong>${Number(valores[i] || 0)} unidades</strong></p>
        `).join("")}
    `;
}



// ============================================
// FILTROS DEL GRÁFICO: MOVIMIENTOS DE INVENTARIO
// ============================================

function filtrarGraficoMovimientos() {

    const fechaDesde = document.getElementById("fechaDesdeMovimientos").value;
    const fechaHasta = document.getElementById("fechaHastaMovimientos").value;
    const tipoSeleccionado = document.getElementById("tipoMovimientoReporte").value;
    const productoSeleccionado = document.getElementById("productoMovimientoReporte").value;

    const movimientos = obtenerMovimientos().filter(movimiento => {

        const fecha = new Date(movimiento.fecha);

        if (isNaN(fecha.getTime())) return false;

        const fechaMovimiento = fecha.toISOString().split("T")[0];

        if (fechaDesde && fechaMovimiento < fechaDesde) return false;
        if (fechaHasta && fechaMovimiento > fechaHasta) return false;

        if (tipoSeleccionado && movimiento.tipo !== tipoSeleccionado) {
            return false;
        }

        if (productoSeleccionado && movimiento.producto !== productoSeleccionado) {
            return false;
        }

        return true;
    });

    let entradas = 0;
    let salidas = 0;

    movimientos.forEach(movimiento => {

        const cantidad = Math.abs(Number(movimiento.cantidad || 0));

        if (movimiento.tipo === "Entrada") {
            entradas += cantidad;
        } else if (
            movimiento.tipo === "Ajuste" &&
            Number(movimiento.variacion || 0) < 0
        ) {
            salidas += cantidad;
        } else if (movimiento.tipo === "Salida") {
            salidas += cantidad;
        }
    });

    const grafico = window.graficosReportes?.[4];

    if (!grafico) return;

    grafico.data.labels = ["Entradas", "Salidas"];
    grafico.data.datasets[0].data = [entradas, salidas];
    grafico.update();

actualizarResumenMovimientos(entradas, salidas);
}


// ============================================
// LIMPIAR FILTROS: MOVIMIENTOS DE INVENTARIO
// ============================================

function limpiarGraficoMovimientos() {

    document.getElementById("fechaDesdeMovimientos").value = "";
    document.getElementById("fechaHastaMovimientos").value = "";
    document.getElementById("tipoMovimientoReporte").value = "";
    document.getElementById("productoMovimientoReporte").value = "";

    filtrarGraficoMovimientos();
}




// ============================================
// RESUMEN NUMÉRICO: MOVIMIENTOS DE INVENTARIO
// ============================================

function actualizarResumenMovimientos(entradas, salidas) {

    const contenedor = document.querySelector(
        "#resumenGraficoMovimientos .resumen-grafico-datos"
    );

    if (!contenedor) return;

    const total = Number(entradas || 0) + Number(salidas || 0);

    contenedor.innerHTML = `
        <p>Unidades ingresadas: <strong>${entradas}</strong></p>
        <p>Unidades retiradas: <strong>${salidas}</strong></p>
        <p>Total de movimientos: <strong>${total}</strong></p>
    `;
}



// ============================================
// ABRIR Y CERRAR FILTROS DE REPORTES
// ============================================

function alternarFiltroReporte(id) {

    const filtro = document.getElementById(id);

    if (!filtro) return;

    if (filtro.style.display === "none") {
        filtro.style.display = "block";
    } else {
        filtro.style.display = "none";
    }
}




// ============================================
// FILTROS DEL GRÁFICO: VENTAS POR FECHA
// ============================================

function filtrarGraficoVentasFecha() {

    const fechaDesde = document.getElementById("fechaDesdeVentasFecha").value;
    const fechaHasta = document.getElementById("fechaHastaVentasFecha").value;
    const agrupacion = document.getElementById("agrupacionVentasFecha").value;

    const ventas = obtenerVentas().filter(venta => {
        if (venta.estado !== "Confirmada") return false;

        const fecha = new Date(venta.fecha);

        if (isNaN(fecha.getTime())) return false;

        const fechaVenta = fecha.toISOString().split("T")[0];

        if (fechaDesde && fechaVenta < fechaDesde) return false;
        if (fechaHasta && fechaVenta > fechaHasta) return false;

        return true;
    });

    const ventasAgrupadas = {};

    ventas.forEach(venta => {

        const fecha = new Date(venta.fecha);
        let clave;

        if (agrupacion === "mes") {
            clave = fecha.getFullYear() + "-" +
                String(fecha.getMonth() + 1).padStart(2, "0");
        } else {
            clave = fecha.toLocaleDateString("es-PE");
        }

        ventasAgrupadas[clave] =
            (ventasAgrupadas[clave] || 0) +
            Number(venta.total || 0);
    });

    const grafico = window.graficosReportes?.[0];

    if (!grafico) {
        console.error("No se encontró el gráfico de ventas por fecha.");
        return;
    }

    const etiquetas = Object.keys(ventasAgrupadas);
    const valores = Object.values(ventasAgrupadas);

    grafico.data.labels = etiquetas;
    grafico.data.datasets[0].data = valores;
    grafico.update();

actualizarResumenVentasFecha(
    Object.keys(ventasAgrupadas),
    Object.values(ventasAgrupadas)
);
}


// ============================================
// LIMPIAR FILTROS: VENTAS POR FECHA
// ============================================

function limpiarGraficoVentasFecha() {

    document.getElementById("fechaDesdeVentasFecha").value = "";
    document.getElementById("fechaHastaVentasFecha").value = "";
    document.getElementById("agrupacionVentasFecha").value = "dia";

    filtrarGraficoVentasFecha();
}




// ============================================
// RESUMEN NUMÉRICO: VENTAS POR FECHA
// ============================================

function actualizarResumenVentasFecha(labels, valores) {

    const contenedor = document.querySelector(
        "#resumenGraficoVentasFecha .resumen-grafico-datos"
    );

    if (!contenedor) return;

    const total = valores.reduce(
        (suma, valor) => suma + Number(valor || 0),
        0
    );

    contenedor.innerHTML = `
        <p><strong>Total vendido:</strong> S/ ${total.toFixed(2)}</p>
        <p><strong>Períodos registrados:</strong> ${labels.length}</p>
        ${labels.map((label, i) => `
            <p>${label}: <strong>S/ ${Number(valores[i] || 0).toFixed(2)}</strong></p>
        `).join("")}
    `;
}




// ============================================
// VENTAS GENERALES - GERENTE
// ============================================



function mostrarVentasGenerales(contenido) {

    const ventas = obtenerVentas();

    const totalVentas = ventas.reduce(
        (suma, venta) => suma + Number(venta.total || 0),
        0
    );

    contenido.innerHTML = `

        <style>
            .ventas-generales {
                color: #173f2c;
            }

            .ventas-generales .filtros-panel {
                background: #ffffff;
                border: 1px solid #d5e3d9;
                border-radius: 10px;
                padding: 22px;
                margin-top: 22px;
            }

            .ventas-generales .filtros-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                gap: 20px;
                margin-top: 20px;
            }

            .ventas-generales .campo-filtro {
                display: flex;
                flex-direction: column;
                gap: 9px;
                min-width: 0;
            }

            .ventas-generales .campo-filtro label {
                font-weight: 600;
                color: #244b35;
                font-size: 14px;
            }

            .ventas-generales .campo-filtro input,
            .ventas-generales .campo-filtro select {
                width: 100%;
                box-sizing: border-box;
                padding: 12px;
                border: 1px solid #cbd8ce;
                border-radius: 7px;
                background: #ffffff;
                color: #263b2e;
                font-size: 14px;
                min-height: 43px;
                outline: none;
            }

            .ventas-generales .campo-filtro input:focus,
            .ventas-generales .campo-filtro select:focus {
                border-color: #216b49;
                box-shadow: 0 0 0 3px rgba(33,107,73,0.12);
            }

            .ventas-generales .acciones-filtros {
                display: flex;
                gap: 12px;
                flex-wrap: wrap;
                margin-top: 22px;
            }

            .ventas-generales .boton-ventas {
                border: none;
                border-radius: 7px;
                padding: 12px 22px;
                background: #18543a;
                color: white;
                font-weight: 600;
                font-size: 14px;
                cursor: pointer;
                width: auto;
                min-width: 145px;
                transition: background 0.2s;
            }

            .ventas-generales .boton-ventas:hover {
                background: #24764f;
            }

            .ventas-generales .boton-limpiar {
                background: #347653;
            }

            .ventas-generales .boton-limpiar:hover {
                background: #438b63;
            }

            .ventas-generales .acciones-pdf {
                margin-top: 20px;
                margin-bottom: 22px;
            }

            .ventas-generales .resumen-ventas {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                gap: 18px;
                margin: 20px 0;
            }

            .ventas-generales .resumen-item {
                background: #edf5ef;
                border: 1px solid #cbded0;
                border-left: 5px solid #18543a;
                border-radius: 8px;
                padding: 18px;
            }

            .ventas-generales .resumen-item h3 {
                font-size: 14px;
                margin: 0 0 10px;
                color: #42634d;
            }

            .ventas-generales .resumen-item p {
                font-size: 22px;
                font-weight: bold;
                margin: 0;
                color: #18543a;
            }

            .ventas-generales .tabla-ventas-contenedor {
                overflow-x: auto;
                margin-top: 20px;
                border-radius: 8px;
            }

            .ventas-generales .tabla-ventas {
                width: 100%;
                min-width: 950px;
                border-collapse: collapse;
                background: #ffffff;
            }

            .ventas-generales .tabla-ventas th {
                background: #18543a;
                color: #ffffff;
                padding: 15px 12px;
                text-align: left;
                border: 1px solid #18543a;
                font-size: 13px;
                white-space: nowrap;
            }

            .ventas-generales .tabla-ventas td {
                padding: 13px 12px;
                border: 1px solid #d5e0d8;
                font-size: 13px;
                color: #34483a;
            }

            .ventas-generales .tabla-ventas tbody tr:nth-child(even) {
                background: #f1f6f2;
            }

            .ventas-generales .tabla-ventas tbody tr:hover {
                background: #e3f0e6;
            }

            .ventas-generales .tabla-vacia {
                text-align: center;
                padding: 25px !important;
                color: #718176 !important;
            }
        </style>

        <div class="content-panel ventas-generales">

            <div class="welcome-section">
                <h1>Ventas generales</h1>
                <p>Consulta y administra las ventas registradas por todos los vendedores.</p>
            </div>

            <!-- FILTROS -->

            <div class="filtros-panel">

                <h2>Filtros de búsqueda</h2>

                <p>Selecciona uno o varios criterios para encontrar las ventas.</p>

                <div class="filtros-grid">

                    <div class="campo-filtro">
                        <label for="filtroCodigoVenta">Código de venta</label>
                        <input
                            type="text"
                            id="filtroCodigoVenta"
                            placeholder="Ej. 1794604275915"
                        >
                    </div>

                    <div class="campo-filtro">
                        <label for="filtroClienteVenta">Cliente</label>
                        <input
                            type="text"
                            id="filtroClienteVenta"
                            placeholder="Nombre del cliente"
                        >
                    </div>

                    <div class="campo-filtro">
                        <label for="filtroVendedorVenta">Vendedor</label>
                        <input
                            type="text"
                            id="filtroVendedorVenta"
                            placeholder="Nombre del vendedor"
                        >
                    </div>

                    <div class="campo-filtro">
                        <label for="filtroMetodoVenta">Método de pago</label>
                        <select id="filtroMetodoVenta">
                            <option value="">Todos los métodos</option>
                            <option value="Efectivo">Efectivo</option>
                            <option value="Yape">Yape</option>
                            <option value="Transferencia">Transferencia</option>
                        </select>
                    </div>

                    <div class="campo-filtro">
                        <label for="filtroFechaDesde">Fecha desde</label>
                        <input type="date" id="filtroFechaDesde">
                    </div>

                    <div class="campo-filtro">
                        <label for="filtroFechaHasta">Fecha hasta</label>
                        <input type="date" id="filtroFechaHasta">
                    </div>

                </div>

                <div class="acciones-filtros">

                    <button
                        type="button"
                        class="boton-ventas"
                        onclick="filtrarVentasGenerales()"
                    >
                        Buscar ventas
                    </button>

                    <button
                        type="button"
                        class="boton-ventas boton-limpiar"
                        onclick="limpiarFiltrosVentas()"
                    >
                        Limpiar filtros
                    </button>

                </div>

            </div>

            <!-- EXPORTAR PDF -->

            <div class="acciones-pdf">
                <button
                    type="button"
                    class="boton-ventas"
                    onclick="exportarVentasGeneralesPDF()"
                >
                    Exportar PDF
                </button>
            </div>

            <!-- RESUMEN -->

            <div class="resumen-ventas">

                <div class="resumen-item">
                    <h3>Ventas encontradas</h3>
                    <p id="cantidadVentasFiltradas">${ventas.length}</p>
                </div>

                <div class="resumen-item">
                    <h3>Total vendido</h3>
                    <p id="totalVentasFiltradas">S/ ${totalVentas.toFixed(2)}</p>
                </div>

            </div>

            <!-- TABLA -->

            <h2>Registro de ventas</h2>

            <div class="tabla-ventas-contenedor">

                <table class="tabla-ventas">

                    <thead>
                        <tr>
                            <th>Código</th>
                            <th>Fecha</th>
                            <th>Cliente</th>
                            <th>Productos</th>
                            <th>Método de pago</th>
                            <th>Total</th>
                            <th>Vendedor</th>
                            <th>Estado</th>
                        </tr>
                    </thead>

                    <tbody id="tablaVentasGenerales"></tbody>

                </table>

            </div>

        </div>
    `;

    window.ventasGeneralesFiltradas = ventas;

    mostrarTablaVentasGenerales(ventas);
}









function exportarVentasGeneralesPDF() {

    const usuario = JSON.parse(sessionStorage.getItem("usuarioActual"));

    if (!usuario || usuario.rol !== "Gerente") {
        alert("No tienes permiso para exportar este reporte.");
        return;
    }

    // Usar solamente las ventas que aparecen en la tabla
    const ventas = window.ventasGeneralesFiltradas || obtenerVentas();

    if (ventas.length === 0) {
        alert("No hay ventas para exportar.");
        return;
    }

    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("No se encontró la librería jsPDF.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
    });

    const totalVentas = ventas.reduce(
        (suma, venta) => suma + Number(venta.total || 0),
        0
    );

    doc.setFontSize(16);
    doc.text("AGRONEGOCIOS LA SIEMBRA", 14, 15);

    doc.setFontSize(12);
    doc.text("REPORTE GENERAL DE VENTAS", 14, 23);

    doc.setFontSize(10);
    doc.text(`Cantidad de ventas: ${ventas.length}`, 14, 32);
    doc.text(`Total vendido: S/ ${totalVentas.toFixed(2)}`, 14, 39);

    const filas = ventas.map(venta => {

        const cantidadProductos = (venta.detalles || []).reduce(
            (total, detalle) =>
                total + Number(detalle.cantidad || 0),
            0
        );

        return [
            String(venta.codigoVenta || venta.codigo || venta.numero || venta.id || "-"),
            venta.fecha
                ? new Date(venta.fecha).toLocaleString("es-PE")
                : "-",
            venta.cliente?.nombre || venta.nombreCliente || "No identificado",
            String(cantidadProductos),
            venta.metodoPago || "-",
            `S/ ${Number(venta.total || 0).toFixed(2)}`,
            venta.vendedor || "No identificado",
            venta.estado || "Confirmada"
        ];
    });

    doc.autoTable({
        startY: 45,
        head: [[
            "Código",
            "Fecha",
            "Cliente",
            "Productos",
            "Método de pago",
            "Total",
            "Vendedor",
            "Estado"
        ]],
        body: filas,
        styles: {
            fontSize: 8,
            cellPadding: 3
        },
        headStyles: {
            fillColor: [40, 90, 50]
        }
    });

    doc.save("Reporte_Ventas_Generales_La_Siembra.pdf");
}









// ============================================
// FILTROS DE VENTAS GENERALES - GERENTE
// ============================================

function mostrarTablaVentasGenerales(ventas) {

    const tabla = document.getElementById("tablaVentasGenerales");

    if (!tabla) return;

    const totalVentas = ventas.reduce(
        (suma, venta) => suma + Number(venta.total || 0),
        0
    );

    document.getElementById("cantidadVentasFiltradas").textContent =
        `Ventas encontradas: ${ventas.length}`;

    document.getElementById("totalVentasFiltradas").textContent =
        `Total vendido: S/ ${totalVentas.toFixed(2)}`;

    if (ventas.length === 0) {
        tabla.innerHTML = `
            <tr>
                <td colspan="8" style="border:1px solid #ccc; padding:15px; text-align:center;">
                    No se encontraron ventas con esos filtros.
                </td>
            </tr>
        `;
        return;
    }

    tabla.innerHTML = ventas.map(venta => {

        const cantidadProductos = (venta.detalles || []).reduce(
            (total, detalle) =>
                total + Number(detalle.cantidad || 0),
            0
        );

        return `
            <tr>
                <td>${escaparHTML(String(venta.id || "-"))}</td>
                <td>${venta.fecha ? new Date(venta.fecha).toLocaleString("es-PE") : "-"}</td>
                <td>${escaparHTML(venta.cliente?.nombre || "No identificado")}</td>
                <td>${cantidadProductos}</td>
                <td>${escaparHTML(venta.metodoPago || "-")}</td>
                <td>S/ ${Number(venta.total || 0).toFixed(2)}</td>
                <td>${escaparHTML(venta.vendedor || "No identificado")}</td>
                <td>${escaparHTML(venta.estado || "Confirmada")}</td>
            </tr>
        `;
    }).join("");
}


function filtrarVentasGenerales() {

    const ventas = obtenerVentas();

    const codigo = document.getElementById("filtroCodigoVenta").value.trim().toLowerCase();
    const cliente = document.getElementById("filtroClienteVenta").value.trim().toLowerCase();
    const vendedor = document.getElementById("filtroVendedorVenta").value.trim().toLowerCase();
    const metodo = document.getElementById("filtroMetodoVenta").value.toLowerCase();
    const desde = document.getElementById("filtroFechaDesde").value;
    const hasta = document.getElementById("filtroFechaHasta").value;

    const resultados = ventas.filter(venta => {

        const codigoVenta = String(
            venta.codigoVenta || venta.codigo || venta.numero || venta.id || ""
        ).toLowerCase();

        const nombreCliente = String(
            venta.cliente?.nombre || venta.nombreCliente || ""
        ).toLowerCase();

        const nombreVendedor = String(
            venta.vendedor || ""
        ).toLowerCase();

        const metodoPago = String(
            venta.metodoPago || ""
        ).toLowerCase();

        const fechaVenta = venta.fecha
            ? new Date(venta.fecha)
            : null;

        let cumpleFecha = true;

        if (desde) {
            cumpleFecha = cumpleFecha &&
                fechaVenta &&
                fechaVenta >= new Date(desde + "T00:00:00");
        }

        if (hasta) {
            cumpleFecha = cumpleFecha &&
                fechaVenta &&
                fechaVenta <= new Date(hasta + "T23:59:59");
        }

        return (
            codigoVenta.includes(codigo) &&
            nombreCliente.includes(cliente) &&
            nombreVendedor.includes(vendedor) &&
            metodoPago.includes(metodo) &&
            cumpleFecha
        );
    });

    window.ventasGeneralesFiltradas = resultados;

    mostrarTablaVentasGenerales(resultados);
}


// ============================================
// LIMPIAR FILTROS DE VENTAS
// ============================================

function limpiarFiltrosVentas() {

    document.getElementById("filtroCodigoVenta").value = "";
    document.getElementById("filtroClienteVenta").value = "";
    document.getElementById("filtroVendedorVenta").value = "";
    document.getElementById("filtroMetodoVenta").value = "";
    document.getElementById("filtroFechaDesde").value = "";
    document.getElementById("filtroFechaHasta").value = "";

    const ventas = obtenerVentas();

    window.ventasGeneralesFiltradas = ventas;

    mostrarTablaVentasGenerales(ventas);
}




// ============================================
// VENTAS POR VENDEDOR - GERENTE
// ============================================

function mostrarVentasPorVendedor(contenido) {

    const ventas = obtenerVentas();

    const totalVendido = ventas.reduce(
        (suma, venta) => suma + Number(venta.total || 0),
        0
    );

    const vendedores = [...new Set(
    ventas.map(venta => venta.vendedor || "Vendedor anterior")
)];

    contenido.innerHTML = `
        <div class="content-panel">

            <h2>Ventas por vendedor</h2>

            <p>Analizar los resultados de cada vendedor.</p>

            <div class="form-panel" style="margin-top:20px;">

                <h3>Indicadores generales</h3>

                <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:15px;">

                    <div class="form-panel">
                        <h4>Vendedores con ventas</h4>
                        <h2>${vendedores.length}</h2>
                    </div>

                    <div class="form-panel">
                        <h4>Ventas registradas</h4>
                        <h2>${ventas.length}</h2>
                    </div>

                    <div class="form-panel">
                        <h4>Total vendido</h4>
                        <h2>S/ ${totalVendido.toFixed(2)}</h2>
                    </div>

                </div>

            </div>

            <div class="form-panel" style="margin-top:25px;">

                <h3>Resumen por vendedor</h3>

                <div style="overflow-x:auto;">

                    <table style="width:100%; border-collapse:collapse;">

                        <thead>
                            <tr>
                                <th style="border:1px solid #ccc; padding:12px;">Vendedor</th>
                                <th style="border:1px solid #ccc; padding:12px;">Cantidad de ventas</th>
                                <th style="border:1px solid #ccc; padding:12px;">Productos vendidos</th>
                                <th style="border:1px solid #ccc; padding:12px;">Total vendido</th>
<th style="border:1px solid #ccc; padding:12px;">Detalle</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${
                                vendedores.map(nombre => {

                                    const ventasVendedor = ventas.filter(
                                        venta => venta.vendedor === nombre
                                    );

                                    const cantidadProductos = ventasVendedor.reduce(
                                        (total, venta) =>
                                            total + (venta.detalles || []).reduce(
                                                (suma, detalle) =>
                                                    suma + Number(detalle.cantidad || 0),
                                                0
                                            ),
                                        0
                                    );

                                    const totalVendedor = ventasVendedor.reduce(
                                        (suma, venta) =>
                                            suma + Number(venta.total || 0),
                                        0
                                    );

                                    return `
                                        <tr>
                                            <td style="border:1px solid #ccc; padding:12px;">
                                                ${escaparHTML(nombre)}
                                            </td>

                                            <td style="border:1px solid #ccc; padding:12px; text-align:center;">
                                                ${ventasVendedor.length}
                                            </td>

                                            <td style="border:1px solid #ccc; padding:12px; text-align:center;">
                                                ${cantidadProductos}
                                            </td>

                                            <td style="border:1px solid #ccc; padding:12px;">
                                                S/ ${totalVendedor.toFixed(2)}
                                            </td>

<td style="border:1px solid #ccc; padding:12px; text-align:center;">
    <button class="btn-primary"
        onclick="verDetalleVendedor('${escaparHTML(nombre)}')">
        Ver detalle
    </button>
</td>

                                        </tr>
                                    `;
                                }).join("")
                                ||
                                `<tr>
                                    <td colspan="4" style="padding:15px; text-align:center;">
                                        Todavía no hay ventas registradas por vendedores.
                                    </td>
                                </tr>`
                            }
                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    `;
}








function verDetalleVendedor(nombreVendedor) {

    const ventas = obtenerVentas().filter(venta => {
        const nombre = venta.vendedor || "No identificado";
        return nombre === nombreVendedor;
    });

    if (ventas.length === 0) {
        alert("No se encontraron ventas para este vendedor.");
        return;
    }

    const ventana = window.open("", "_blank");

    if (!ventana) {
        alert("Permite las ventanas emergentes para este sitio.");
        return;
    }

    ventana.document.write(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Detalle de ventas - ${escaparHTML(nombreVendedor)}</title>

            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 25px;
                    color: #333;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 15px;
                }

                th, td {
                    border: 1px solid #ccc;
                    padding: 10px;
                    text-align: left;
                }

                th {
                    background: #e8eee9;
                }

                .filtros {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                    gap: 12px;
                    margin: 20px 0;
                }

                input, select, button {
                    padding: 10px;
                    box-sizing: border-box;
                }

                button {
                    cursor: pointer;
                    margin-right: 8px;
                }

                .botones {
                    margin-bottom: 20px;
                }

                .venta {
                    margin-top: 25px;
                }

                @media print {
                    .filtros, .botones {
                        display: none;
                    }
                }
            </style>
        </head>

        <body>

            <h2>Detalle de ventas por vendedor</h2>

            <h3>Vendedor: ${escaparHTML(nombreVendedor)}</h3>

            <div class="filtros">

                <input type="text" id="filtroCodigo"
                    placeholder="Buscar código de venta">

                <input type="text" id="filtroProducto"
                    placeholder="Buscar producto">

                <select id="filtroMetodo">
                    <option value="">Todos los métodos de pago</option>
                    <option value="Efectivo">Efectivo</option>
                    <option value="Yape">Yape</option>
                    <option value="Transferencia">Transferencia</option>
                </select>

                <input type="date" id="filtroDesde">
                <input type="date" id="filtroHasta">

            </div>

            <div class="botones">
                <button onclick="filtrarDetalle()">
                    Buscar
                </button>

                <button onclick="limpiarDetalle()">
                    Limpiar filtros
                </button>

                <button onclick="exportarDetallePDF()">
                    Exportar PDF
                </button>
            </div>

            <div id="resumen"></div>

            <div id="resultados"></div>

        </body>
        </html>
    `);

    ventana.document.close();

    const codigoVentas = ventas.map(venta => ({
        ...venta,
        _codigoReporte: String(
            venta.codigoVenta || venta.codigo || venta.numero || venta.id || "-"
        )
    }));

    ventana.ventasDetalleOriginales = codigoVentas;
    ventana.ventasDetalleFiltradas = codigoVentas;

    ventana.filtrarDetalle = function() {

        const codigo = ventana.document.getElementById("filtroCodigo").value.trim().toLowerCase();
        const producto = ventana.document.getElementById("filtroProducto").value.trim().toLowerCase();
        const metodo = ventana.document.getElementById("filtroMetodo").value.toLowerCase();
        const desde = ventana.document.getElementById("filtroDesde").value;
        const hasta = ventana.document.getElementById("filtroHasta").value;

        const resultados = ventana.ventasDetalleOriginales.filter(venta => {

            const codigoVenta = venta._codigoReporte.toLowerCase();

            const detalles = venta.detalles || [];

            const contieneProducto = detalles.some(detalle => {
                const nombre = String(
                    detalle.producto ||
                    detalle.nombre ||
                    detalle.nombreProducto ||
                    ""
                ).toLowerCase();

                return nombre.includes(producto);
            });

            const fecha = venta.fecha ? new Date(venta.fecha) : null;

            let cumpleFecha = true;

            if (desde) {
                cumpleFecha = cumpleFecha &&
                    fecha &&
                    fecha >= new Date(desde + "T00:00:00");
            }

            if (hasta) {
                cumpleFecha = cumpleFecha &&
                    fecha &&
                    fecha <= new Date(hasta + "T23:59:59");
            }

            return (
                codigoVenta.includes(codigo) &&
                contieneProducto &&
                String(venta.metodoPago || "").toLowerCase().includes(metodo) &&
                cumpleFecha
            );
        });

        ventana.ventasDetalleFiltradas = resultados;

        ventana.mostrarResultadosDetalle();
    };

    ventana.mostrarResultadosDetalle = function() {

        const resultados = ventana.ventasDetalleFiltradas;

        const total = resultados.reduce(
            (suma, venta) => suma + Number(venta.total || 0),
            0
        );

        ventana.document.getElementById("resumen").innerHTML = `
            <h3>Ventas encontradas: ${resultados.length}</h3>
            <h3>Total vendido: S/ ${total.toFixed(2)}</h3>
        `;

        if (resultados.length === 0) {
            ventana.document.getElementById("resultados").innerHTML =
                "<p>No se encontraron ventas con esos filtros.</p>";
            return;
        }

        ventana.document.getElementById("resultados").innerHTML =
            resultados.map(venta => {

                const filasProductos = (venta.detalles || []).map(detalle => {

                    const nombreProducto =
                        detalle.producto ||
                        detalle.nombre ||
                        detalle.nombreProducto ||
                        "Producto no identificado";

                    const cantidad = Number(detalle.cantidad || 0);

                    const precio = Number(
                        detalle.precioUnitario ||
                        detalle.precio ||
                        detalle.precioVenta ||
                        0
                    );

                    const subtotal = Number(
                        detalle.subtotal || cantidad * precio
                    );

                    return `
                        <tr>
                            <td>${escaparHTML(nombreProducto)}</td>
                            <td>${cantidad}</td>
                            <td>S/ ${precio.toFixed(2)}</td>
                            <td>S/ ${subtotal.toFixed(2)}</td>
                        </tr>
                    `;
                }).join("");

                return `
                    <div class="venta">

                        <h3>Venta: ${escaparHTML(venta._codigoReporte)}</h3>

                        <p>
                            <strong>Fecha:</strong>
                            ${venta.fecha ? new Date(venta.fecha).toLocaleString("es-PE") : "-"}
                        </p>

                        <p>
                            <strong>Cliente:</strong>
                            ${escaparHTML(venta.cliente?.nombre || "No identificado")}
                        </p>

                        <p>
                            <strong>Método de pago:</strong>
                            ${escaparHTML(venta.metodoPago || "-")}
                        </p>

                        <table>
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>Cantidad</th>
                                    <th>Precio unitario</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>

                            <tbody>
                                ${filasProductos || `
                                    <tr>
                                        <td colspan="4">Sin detalles de productos.</td>
                                    </tr>
                                `}
                            </tbody>
                        </table>

                        <h3>Total de la venta: S/ ${Number(venta.total || 0).toFixed(2)}</h3>

                    </div>
                `;
            }).join("");
    };

    ventana.limpiarDetalle = function() {

        ventana.document.getElementById("filtroCodigo").value = "";
        ventana.document.getElementById("filtroProducto").value = "";
        ventana.document.getElementById("filtroMetodo").value = "";
        ventana.document.getElementById("filtroDesde").value = "";
        ventana.document.getElementById("filtroHasta").value = "";

        ventana.ventasDetalleFiltradas = ventana.ventasDetalleOriginales;

        ventana.mostrarResultadosDetalle();
    };

    ventana.exportarDetallePDF = function() {

        const resultados = ventana.ventasDetalleFiltradas;

        if (resultados.length === 0) {
            alert("No hay ventas para exportar.");
            return;
        }

        if (!window.jspdf || !window.jspdf.jsPDF) {
            alert("No se encontró la librería jsPDF.");
            return;
        }

        const { jsPDF } = window.jspdf;

        const doc = new jsPDF({
            orientation: "landscape",
            unit: "mm",
            format: "a4"
        });

        const total = resultados.reduce(
            (suma, venta) => suma + Number(venta.total || 0),
            0
        );

        doc.setFontSize(16);
        doc.text("AGRONEGOCIOS LA SIEMBRA", 14, 15);

        doc.setFontSize(12);
        doc.text("DETALLE DE VENTAS POR VENDEDOR", 14, 23);

        doc.setFontSize(11);
        doc.text(`Vendedor: ${nombreVendedor}`, 14, 31);
        doc.text(`Ventas encontradas: ${resultados.length}`, 14, 38);
        doc.text(`Total vendido: S/ ${total.toFixed(2)}`, 14, 45);

        const filas = [];

        resultados.forEach(venta => {

            (venta.detalles || []).forEach(detalle => {

                const cantidad = Number(detalle.cantidad || 0);

                const precio = Number(
                    detalle.precioUnitario ||
                    detalle.precio ||
                    detalle.precioVenta ||
                    0
                );

                const subtotal = Number(
                    detalle.subtotal || cantidad * precio
                );

                filas.push([
                    venta._codigoReporte,
                    venta.fecha
                        ? new Date(venta.fecha).toLocaleString("es-PE")
                        : "-",
                    detalle.producto || detalle.nombre || detalle.nombreProducto || "Producto no identificado",
                    String(cantidad),
                    `S/ ${precio.toFixed(2)}`,
                    `S/ ${subtotal.toFixed(2)}`,
                    venta.metodoPago || "-",
                    `S/ ${Number(venta.total || 0).toFixed(2)}`
                ]);
            });
        });

        doc.autoTable({
            startY: 52,
            head: [[
                "Código",
                "Fecha",
                "Producto",
                "Cantidad",
                "Precio unitario",
                "Subtotal",
                "Método de pago",
                "Total venta"
            ]],
            body: filas,
            styles: {
                fontSize: 8,
                cellPadding: 3
            },
            headStyles: {
                fillColor: [40, 90, 50]
            }
        });

        doc.save("Detalle_Ventas_" + nombreVendedor.replace(/\s+/g, "_") + ".pdf");
    };

    ventana.mostrarResultadosDetalle();
}




