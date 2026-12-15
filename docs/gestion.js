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
// MOSTRAR EL AÑO ACTUAL EN EL PIE DE PÁGINA
// ==========================================

document.getElementById("anioActual").textContent = new Date().getFullYear()


// ==========================================
