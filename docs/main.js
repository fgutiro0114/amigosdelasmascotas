// ==========================================
// CONFIGURACIÃ“N DE LA API
// ==========================================

let urlApi = window.location.hostname.endsWith(".app.github.dev")
        || window.location.hostname.endsWith(".onrender.com")
    ? ""
    : "http://127.0.0.1:8000"


// ==========================================
// VARIABLES GLOBALES
// ==========================================

let paseadorEditar = null
let mascotasEditar = null
let citaEditar = null


// ==========================================
// CONSULTAR TODOS LOS PASEADORES
// ==========================================

async function consultarPaseadores() {

    let respuesta = await fetch(urlApi + "/paseadores")
    let paseadores = await respuesta.json()

    let tarjetas = ""
    let opciones = '    <option value="">Paseador</option>'

    for (let p of paseadores) {

        tarjetas += `
            <article class="tarjeta">
                <p>${p.nombre}</p>
                <p>${p.zona}</p>
                <p>${p.telefono}</p>
                <p>${p.precio}</p>

                <button type="button" data-action="editar" data-id="${p.id}">Editar</button>
                <button type="button" data-action="borrar" data-id="${p.id}">Borrar</button>
            </article>`

        opciones += `<option value="${p.id}">${p.nombre}</option>`
    }

    document.getElementById("paseadores").innerHTML = tarjetas
    document.getElementById("citaPaseador").innerHTML = opciones

    // document.getElementById("seleccionPaseador").innerHTML = opciones
}


// ==========================================
// CREAR UN NUEVO PASEADOR
// ==========================================

async function crearPaseador() {

    let datos = {
        nombre: document.getElementById("paseadorNombre").value,
        telefono: document.getElementById("paseadorTelefono").value,
        zona: document.getElementById("paseadorZona").value,
        precio: Number(document.getElementById("paseadorPrecio").value)
    }

    let respuesta = await fetch(urlApi + "/paseadores", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(datos)
    })

    console.log(respuesta)

    if (!respuesta.ok) {
        let error = await respuesta.json()
        alert(error.detail)
        return
    }

    document.getElementById("formPaseador").reset()
    consultaTodo()
}


// ==========================================
// EVENTOS DEL FORMULARIO Y BOTONES
// ==========================================

document.getElementById("formPaseador").addEventListener("submit", function (evento) {

    
    evento.preventDefault()

    if (paseadorEditar) {
        actualizarPaseador()
    }
    else {
        crearPaseador()
    }
})


document.getElementById("paseadores").addEventListener("click", function (evento) {

    let boton = evento.target
    let id = boton.dataset.id

    if (boton.dataset.action == "editar") {
        editarPaseador(id)
    }

    if (boton.dataset.action == "borrar") {
        eliminarPaseador(id)
    }
})


// ==========================================
// ACTUALIZAR LOS DATOS DE UN PASEADOR
// ==========================================

async function actualizarPaseador() {

    let datos = {
        nombre: document.getElementById("paseadorNombre").value,
        telefono: document.getElementById("paseadorTelefono").value,
        zona: document.getElementById("paseadorZona").value,
        precio: Number(document.getElementById("paseadorPrecio").value)
    }

    let respuesta = await fetch(urlApi + "/paseadores/" + paseadorEditar, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(datos)
    })

    if (!respuesta.ok) {
        let error = await respuesta.json()
        alert(error.detail)
        return
    }

    document.getElementById("formPaseador").reset()
    document.getElementById("btnPaseador").textContent = "Guardar"
    paseadorEditar = null

    consultaTodo()
}


// ==========================================
// CONSULTAR UN PASEADOR Y CARGARLO EN EL FORMULARIO
// ==========================================

async function editarPaseador(id) {

    let respuesta = await fetch(urlApi + "/paseadores/" + id)
    let p = await respuesta.json()

    console.log(p)

    document.getElementById("paseadorNombre").value = p.nombre
    document.getElementById("paseadorTelefono").value = p.telefono
    document.getElementById("paseadorZona").value = p.zona
    document.getElementById("paseadorPrecio").value = p.precio

    document.getElementById("btnPaseador").textContent = "Actualizar"

    paseadorEditar = id
}


// ==========================================
// ELIMINAR UN PASEADOR
// ==========================================

async function eliminarPaseador(id) {

    let respuesta = await fetch(urlApi + "/paseadores/" + id, {
        method: "DELETE"
    })

    if (!respuesta.ok) {
        let error = await respuesta.json()
        alert(error.detail)
        return
    }

    consultaTodo()
}


// ==========================================
// CONSULTAR TODAS LAS MASCOTAS
// ==========================================

async function consultarMascotas() {

    let respuesta = await fetch(urlApi + "/mascotas")
    let mascotas = await respuesta.json()

    let tarjetas = ""
    let opciones = '<option value="">Mascota</option>'

    for (let m of mascotas) {

        tarjetas += `
            <article class="tarjeta">
                <p>${m.nombre}</p>
                <p>${m.raza}</p>
                <p>${m.edad}</p>
                <p>${m.dueno}</p>

                <button type="button" data-action="editar" data-id="${m.id}">Editar</button>
                <button type="button" data-action="borrar" data-id="${m.id}">Borrar</button>
            </article>`

        opciones += `<option value="${m.id}">${m.nombre}</option>`
    }

    document.getElementById("mascotas").innerHTML = tarjetas
    document.getElementById("citaMascota").innerHTML = opciones
}


// ==========================================
// CREAR UNA NUEVA MASCOTA
// ==========================================

async function crearMascota() {

    let datos = {
        nombre: document.getElementById("mascotaNombre").value,
        raza: document.getElementById("mascotaRaza").value,
        edad: Number(document.getElementById("mascotaEdad").value),
        dueno: document.getElementById("mascotaDueno").value
    }

    let respuesta = await fetch(urlApi + "/mascotas", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(datos)
    })

    if (!respuesta.ok) {
        let error = await respuesta.json()
        alert(error.detail)
        return
    }

    document.getElementById("formMascota").reset()
    consultaTodo()
}


// ==========================================
// EVENTOS DEL FORMULARIO Y BOTONES DE MASCOTAS
// ==========================================

document.getElementById("formMascota").addEventListener("submit", function (evento) {

    evento.preventDefault()

    if (mascotasEditar) {
        actualizarMascota()
    }
    else {
        crearMascota()
    }
})


document.getElementById("mascotas").addEventListener("click", function (evento) {

    let boton = evento.target
    let id = boton.dataset.id

    if (boton.dataset.action == "editar") {
        editarMascota(id)
    }

    if (boton.dataset.action == "borrar") {
        eliminarMascota(id)
    }
})


// ==========================================
// ACTUALIZAR LOS DATOS DE UNA MASCOTA
// ==========================================

async function actualizarMascota() {

    let datos = {
        nombre: document.getElementById("mascotaNombre").value,
        raza: document.getElementById("mascotaRaza").value,
        edad: Number(document.getElementById("mascotaEdad").value),
        dueno: document.getElementById("mascotaDueno").value
    }

    let respuesta = await fetch(urlApi + "/mascotas/" + mascotasEditar, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(datos)
    })

    if (!respuesta.ok) {
        let error = await respuesta.json()
        alert(error.detail)
        return
    }

    document.getElementById("formMascota").reset()
    document.getElementById("btnMascota").textContent = "Guardar"
    mascotasEditar = null

    consultaTodo()
}


// ==========================================
// CONSULTAR UNA MASCOTA Y CARGARLA EN EL FORMULARIO
// ==========================================

async function editarMascota(id) {

    let respuesta = await fetch(urlApi + "/mascotas/" + id)
    let m = await respuesta.json()

    document.getElementById("mascotaNombre").value = m.nombre
    document.getElementById("mascotaRaza").value = m.raza
    document.getElementById("mascotaEdad").value = m.edad
    document.getElementById("mascotaDueno").value = m.dueno

    document.getElementById("btnMascota").textContent = "Actualizar"

    mascotasEditar = id
}


// ==========================================
// ELIMINAR UNA MASCOTA
// ==========================================

async function eliminarMascota(id) {

    let respuesta = await fetch(urlApi + "/mascotas/" + id, {
        method: "DELETE"
    })

    if (!respuesta.ok) {
        let error = await respuesta.json()
        alert(error.detail)
        return
    }

    consultaTodo()
}


// ==========================================
// CONSULTAR TODAS LAS CITAS
// ==========================================

async function consultarCitas() {

    let respuesta = await fetch(urlApi + "/citas")
    let citas = await respuesta.json()

    let tarjetas = ""

    for (let c of citas) {

        tarjetas += `
            <article class="tarjeta">
                <p>${c.mascota}</p>
                <p>${c.paseador}</p>
                <p>${c.dueno}</p>
                <p>${c.fecha}</p>
                <p>${c.estado}</p>

                <button type="button" data-action="editar" data-id="${c.id}">Editar</button>
                <button type="button" data-action="borrar" data-id="${c.id}">Borrar</button>
            </article>`
    }

    document.getElementById("citas").innerHTML = tarjetas
}


// ==========================================
// CREAR UNA NUEVA CITA
// ==========================================

async function crearCita() {

    let datos = {
        mascota_id: Number(document.getElementById("citaMascota").value),
        paseador_id: Number(document.getElementById("citaPaseador").value),
        fecha: document.getElementById("citaFecha").value
    }

    let respuesta = await fetch(urlApi + "/citas", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(datos)
    })

    if (!respuesta.ok) {
        let error = await respuesta.json()
        alert(error.detail)
        return
    }

    document.getElementById("formCita").reset()
    consultaTodo()
}


// ==========================================
// EVENTOS DEL FORMULARIO Y BOTONES DE CITAS
// ==========================================

document.getElementById("formCita").addEventListener("submit", function (evento) {

    evento.preventDefault()

    if (citaEditar) {
        actualizarCita()
    }
    else {
        crearCita()
    }
})


document.getElementById("citas").addEventListener("click", function (evento) {

    let boton = evento.target
    let id = boton.dataset.id

    if (boton.dataset.action == "editar") {
        editarCita(id)
    }

    if (boton.dataset.action == "borrar") {
        eliminarCita(id)
    }
})


// ==========================================
// ACTUALIZAR LOS DATOS DE UNA CITA
// ==========================================

async function actualizarCita() {

    let datos = {
        mascota_id: Number(document.getElementById("citaMascota").value),
        paseador_id: Number(document.getElementById("citaPaseador").value),
        fecha: document.getElementById("citaFecha").value
    }

    let respuesta = await fetch(urlApi + "/citas/" + citaEditar, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(datos)
    })

    if (!respuesta.ok) {
        let error = await respuesta.json()
        alert(error.detail)
        return
    }

    document.getElementById("formCita").reset()
    document.getElementById("btnCita").textContent = "Agendar"
    citaEditar = null

    consultaTodo()
}


// ==========================================
// CONSULTAR UNA CITA Y CARGARLA EN EL FORMULARIO
// ==========================================

async function editarCita(id) {

    let respuesta = await fetch(urlApi + "/citas/" + id)
    let c = await respuesta.json()

    document.getElementById("citaMascota").value = c.mascota_id
    document.getElementById("citaPaseador").value = c.paseador_id
    document.getElementById("citaFecha").value = c.fecha

    document.getElementById("btnCita").textContent = "Actualizar"

    citaEditar = id
}


// ==========================================
// ELIMINAR UNA CITA
// ==========================================

async function eliminarCita(id) {

    let respuesta = await fetch(urlApi + "/citas/" + id, {
        method: "DELETE"
    })

    if (!respuesta.ok) {
        let error = await respuesta.json()
        alert(error.detail)
        return
    }

    consultaTodo()
}


// ==========================================
// CONSULTAR Y ACTUALIZAR TODA LA INFORMACIÃ“N
// ==========================================

async function consultaTodo() {

    try {
        await consultarPaseadores()
        await consultarMascotas()
        await consultarCitas()
    }

    catch (error) {
        alert("No se pudo conectar a la API")
    }
}


// ==========================================
// EJECUCIÃ“N INICIAL DEL PROGRAMA
// ==========================================

consultaTodo()


// ==========================================
// MENÚ MÓVIL Y CABECERA AL DESPLAZARSE
// ==========================================

function iniciarNavegacion() {

    let cabecera = document.querySelector(".cabecera")
    let botonMenu = document.getElementById("menuToggle")
    let menu = document.getElementById("menuPrincipal")

    window.addEventListener("scroll", function () {
        cabecera.classList.toggle("cabecera--compacta", window.scrollY > 30)
        document.getElementById("volverArriba").classList.toggle("volver-arriba--visible", window.scrollY > 450)
        document.querySelector(".hero").style.setProperty("--parallax", `${Math.min(window.scrollY * 0.12, 75)}px`)
    })

    botonMenu.addEventListener("click", function () {
        let abierto = botonMenu.getAttribute("aria-expanded") == "true"
        botonMenu.setAttribute("aria-expanded", !abierto)
        botonMenu.setAttribute("aria-label", abierto ? "Abrir menú" : "Cerrar menú")
        menu.classList.toggle("menu--abierto", !abierto)
        document.body.classList.toggle("menu-abierto", !abierto)
    })

    menu.querySelectorAll("a").forEach(function (enlace) {
        enlace.addEventListener("click", function () {
            botonMenu.setAttribute("aria-expanded", "false")
            botonMenu.setAttribute("aria-label", "Abrir menú")
            menu.classList.remove("menu--abierto")
            document.body.classList.remove("menu-abierto")
        })
    })

    document.getElementById("volverArriba").addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" })
    })

    let secciones = document.querySelectorAll("main section[id]")
    let enlacesMenu = document.querySelectorAll(".menu a[href^='#']")
    let observadorMenu = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                enlacesMenu.forEach(function (enlace) {
                    enlace.classList.toggle("activo", enlace.getAttribute("href") == "#" + entrada.target.id)
                })
            }
        })
    }, { rootMargin: "-25% 0px -65% 0px" })

    secciones.forEach(function (seccion) { observadorMenu.observe(seccion) })
}


// ==========================================
// SLIDER DE LA PORTADA
// ==========================================

function iniciarSlider() {

    let diapositivas = document.querySelectorAll(".diapositiva")
    let fondos = document.querySelectorAll(".hero__fondo")
    let puntos = document.querySelectorAll(".slider-punto")
    let indiceActual = 0
    let intervaloSlider

    function mostrarDiapositiva(indice) {
        indiceActual = (indice + diapositivas.length) % diapositivas.length
        diapositivas.forEach(function (diapositiva, posicion) {
            diapositiva.classList.toggle("diapositiva--activa", posicion == indiceActual)
        })
        fondos.forEach(function (fondo, posicion) {
            fondo.classList.toggle("hero__fondo--activo", posicion == indiceActual)
        })
        puntos.forEach(function (punto, posicion) {
            punto.classList.toggle("slider-punto--activo", posicion == indiceActual)
        })
        document.getElementById("slideActual").textContent = String(indiceActual + 1).padStart(2, "0")
    }

    function reiniciarIntervalo() {
        clearInterval(intervaloSlider)
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            intervaloSlider = setInterval(function () { mostrarDiapositiva(indiceActual + 1) }, 6000)
        }
    }

    document.getElementById("sliderAnterior").addEventListener("click", function () {
        mostrarDiapositiva(indiceActual - 1)
        reiniciarIntervalo()
    })
    document.getElementById("sliderSiguiente").addEventListener("click", function () {
        mostrarDiapositiva(indiceActual + 1)
        reiniciarIntervalo()
    })
    puntos.forEach(function (punto, indice) {
        punto.addEventListener("click", function () {
            mostrarDiapositiva(indice)
            reiniciarIntervalo()
        })
    })

    let inicioDeslizamiento = 0
    document.querySelector(".hero").addEventListener("touchstart", function (evento) {
        inicioDeslizamiento = evento.changedTouches[0].screenX
    }, { passive: true })
    document.querySelector(".hero").addEventListener("touchend", function (evento) {
        let finDeslizamiento = evento.changedTouches[0].screenX
        if (Math.abs(finDeslizamiento - inicioDeslizamiento) > 45) {
            mostrarDiapositiva(indiceActual + (finDeslizamiento < inicioDeslizamiento ? 1 : -1))
            reiniciarIntervalo()
        }
    }, { passive: true })

    reiniciarIntervalo()
}


// ==========================================
// ACORDEÓN DE PREGUNTAS
// ==========================================

function iniciarAcordeon() {

    let preguntas = document.querySelectorAll("#acordeon details")

    preguntas.forEach(function (pregunta) {
        pregunta.addEventListener("toggle", function () {
            if (pregunta.open) {
                preguntas.forEach(function (otraPregunta) {
                    if (otraPregunta != pregunta) otraPregunta.open = false
                })
            }
        })
    })
}


// ==========================================
// VALIDAR EL FORMULARIO DE RESERVA
// ==========================================

function validarFormulario() {

    let formulario = document.getElementById("formReserva")

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault()

        let campos = formulario.querySelectorAll("input[required], select[required]")
        let formularioValido = true

        campos.forEach(function (campo) {
            let mensaje = ""
            if (!campo.value.trim()) mensaje = "Completa este campo."
            else if (campo.type == "email" && !campo.validity.valid) mensaje = "Escribe un correo válido."
            else if (campo.type == "tel" && campo.value.replace(/\D/g, "").length < 7) mensaje = "Revisa el número de teléfono."

            campo.setAttribute("aria-invalid", mensaje ? "true" : "false")
            campo.parentElement.querySelector(".error-campo").textContent = mensaje
            if (mensaje) formularioValido = false
        })

        if (!formularioValido) {
            formulario.querySelector('[aria-invalid="true"]').focus()
            return
        }

        document.getElementById("mensajeExito").textContent = "¡Solicitud recibida! Te contactaremos para confirmar disponibilidad."
        formulario.reset()
        campos.forEach(function (campo) {
            campo.setAttribute("aria-invalid", "false")
            campo.parentElement.querySelector(".error-campo").textContent = ""
        })
    })

    formulario.querySelectorAll("input, select, textarea").forEach(function (campo) {
        campo.addEventListener("input", function () {
            let error = campo.parentElement.querySelector(".error-campo")
            if (error) {
                error.textContent = ""
                campo.setAttribute("aria-invalid", "false")
            }
            document.getElementById("mensajeExito").textContent = ""
        })
    })
}


// ==========================================
// ANIMACIONES AL DESPLAZARSE Y CONTADORES
// ==========================================

function iniciarAnimaciones() {

    let reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let elementos = document.querySelectorAll(".aparece")

    if (reducirMovimiento || !("IntersectionObserver" in window)) {
        elementos.forEach(function (elemento) { elemento.classList.add("visible") })
    }
    else {
        let observador = new IntersectionObserver(function (entradas, observadorActual) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible")
                    observadorActual.unobserve(entrada.target)
                }
            })
        }, { threshold: 0.13 })
        elementos.forEach(function (elemento) { observador.observe(elemento) })
    }

    let contadores = document.querySelectorAll(".contador")
    let observadorContadores = new IntersectionObserver(function (entradas, observadorActual) {
        entradas.forEach(function (entrada) {
            if (!entrada.isIntersecting) return
            let contador = entrada.target
            let meta = Number(contador.dataset.meta)
            let inicio = performance.now()
            let duracion = reducirMovimiento ? 0 : 900

            function contar(tiempo) {
                let progreso = Math.min((tiempo - inicio) / duracion, 1)
                contador.textContent = Math.round(meta * progreso)
                if (progreso < 1) requestAnimationFrame(contar)
                else contador.textContent = meta
            }

            if (duracion == 0) contador.textContent = meta
            else requestAnimationFrame(contar)
            observadorActual.unobserve(contador)
        })
    }, { threshold: 0.6 })

    contadores.forEach(function (contador) { observadorContadores.observe(contador) })
}


// ==========================================
// INCLINACIÓN SUAVE DE TARJETAS
// ==========================================

function iniciarTarjetas3D() {

    let tarjetas = document.querySelectorAll(".tarjeta-servicio")
    let reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducirMovimiento) return

    tarjetas.forEach(function (tarjeta) {
        tarjeta.addEventListener("mousemove", function (evento) {
            let limites = tarjeta.getBoundingClientRect()
            let x = (evento.clientX - limites.left) / limites.width - .5
            let y = (evento.clientY - limites.top) / limites.height - .5
            tarjeta.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-4px)`
        })
        tarjeta.addEventListener("mouseleave", function () { tarjeta.style.transform = "" })
    })
}


// ==========================================
// ENLACES DE CONTACTO Y AÑO DEL PIE
// ==========================================

function iniciarContacto() {

    document.getElementById("anioActual").textContent = new Date().getFullYear()

    // Escribe aquí el número con código de país, sin espacios, para activar WhatsApp.
    let numeroWhatsApp = ""
    if (numeroWhatsApp) {
        document.getElementById("botonWhatsApp").href = "https://wa.me/" + numeroWhatsApp
    }
}


// ==========================================
// INICIAR LOS ELEMENTOS DE LA PÁGINA
// ==========================================

iniciarNavegacion()
iniciarSlider()
iniciarAcordeon()
validarFormulario()
iniciarAnimaciones()
iniciarTarjetas3D()
iniciarContacto()
