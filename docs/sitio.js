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
