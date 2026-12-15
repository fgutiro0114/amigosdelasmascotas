from fastapi import HTTPException
import sqlite3
import modelo


def revisar(datos, campos):
    for campo in campos:
        if campo not in datos:
            raise HTTPException(status_code=400, detail=f"Falta el campo: {campo}")


# Paseadores
def crear_paseador(datos):
    revisar(datos, ["nombre", "telefono", "zona", "precio"])
    nuevo_id = modelo.guardar_paseador(
        datos["nombre"], datos["telefono"], datos["zona"], datos["precio"]
    )
    return {"mensaje": "Paseador creado correctamente", "id": nuevo_id}


def consultar_paseadores_controlador():
    return modelo.consultar_paseadores_modelo()


def consultar_paseador_controlador(id):
    paseador = modelo.consultar_paseador_modelo(id)
    if paseador is None:
        raise HTTPException(status_code=404, detail="No se encuentra el paseador")
    return paseador


def actualizar_paseador_controlador(id, datos):
    revisar(datos, ["nombre", "telefono", "zona", "precio"])
    modelo.actualizar_paseador_modelo(
        id, datos["nombre"], datos["telefono"], datos["zona"], datos["precio"]
    )
    return {"mensaje": "Datos actualizados"}


def eliminar_paseador_controlador(id):
    modelo.eliminar_paseador_modelo(id)
    return {"mensaje": "Paseador eliminado correctamente"}


# Mascotas
def crear_mascota(datos):
    revisar(datos, ["nombre", "raza", "edad", "dueno"])
    nuevo_id = modelo.guardar_mascota(
        datos["nombre"], datos["raza"], datos["edad"], datos["dueno"]
    )
    return {"mensaje": "Mascota creada correctamente", "id": nuevo_id}


def consultar_mascotas_controlador():
    return modelo.consultar_mascotas_modelo()


def consultar_mascota_controlador(id):
    mascota = modelo.consultar_mascota_modelo(id)
    if mascota is None:
        raise HTTPException(status_code=404, detail="No se encuentra la mascota")
    return mascota


def actualizar_mascota_controlador(id, datos):
    revisar(datos, ["nombre", "raza", "edad", "dueno"])
    modelo.actualizar_mascota_modelo(
        id, datos["nombre"], datos["raza"], datos["edad"], datos["dueno"]
    )
    return {"mensaje": "Datos actualizados"}


def eliminar_mascota_controlador(id):
    modelo.eliminar_mascota_modelo(id)
    return {"mensaje": "Mascota eliminada correctamente"}


# Citas
def crear_citas(datos):
    revisar(datos, ["mascota_id", "paseador_id", "fecha"])
    try:
        nuevo_id = modelo.guardar_citas(
            datos["mascota_id"], datos["paseador_id"], datos["fecha"]
        )
    except sqlite3.IntegrityError:
        raise HTTPException(
            status_code=400, detail="La mascota o el paseador no están registrados"
        )
    return {"mensaje": "Cita creada correctamente", "id": nuevo_id}


def consultar_citas_controlador():
    return modelo.consultar_citas_modelo()


def consultar_cita_controlador(id):
    cita = modelo.consultar_cita_modelo(id)
    if cita is None:
        raise HTTPException(status_code=404, detail="No se encuentra la cita")
    return cita


def actualizar_citas_controlador(id, datos):
    revisar(datos, ["mascota_id", "paseador_id", "fecha"])
    try:
        modelo.actualizar_citas_modelo(
            id, datos["mascota_id"], datos["paseador_id"], datos["fecha"]
        )
    except sqlite3.IntegrityError:
        raise HTTPException(
            status_code=400, detail="La mascota o el paseador no están registrados"
        )
    return {"mensaje": "Datos actualizados"}


def eliminar_cita_controlador(id):
    modelo.eliminar_citas_modelo(id)
    return {"mensaje": "Cita eliminada correctamente"}
