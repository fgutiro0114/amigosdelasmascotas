from pathlib import Path

from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import modelo
import controlador

app = FastAPI()
modelo.crear_tablas()
app.add_middleware(CORSMiddleware,allow_origins=["*"],allow_methods=["*"], allow_headers=["*"])


# =====================================
# RUTAS DE PASEADORES
# =====================================

@app.post("/paseadores")
def crear_paseador(datos: dict = Body()):
    return controlador.crear_paseador(datos)


@app.get("/paseadores")
def consultar_paseadores():
    return controlador.consultar_paseadores_controlador()


@app.get("/paseadores/{id}")
def consultar_paseador(id: int):
    return controlador.consultar_paseador_controlador(id)


@app.put("/paseadores/{id}")
def actualizar_paseador(id: int, datos: dict = Body()):
    return controlador.actualizar_paseador_controlador(id, datos)


@app.delete("/paseadores/{id}")
def eliminar_paseador(id: int):
    return controlador.eliminar_paseador_controlador(id)


# =====================================
# RUTAS DE MASCOTAS
# =====================================

@app.post("/mascotas")
def crear_mascota(datos: dict = Body()):
    return controlador.crear_mascota(datos)


@app.get("/mascotas")
def consultar_mascotas():
    return controlador.consultar_mascotas_controlador()


@app.get("/mascotas/{id}")
def consultar_mascota(id: int):
    return controlador.consultar_mascota_controlador(id)


@app.put("/mascotas/{id}")
def actualizar_mascotas(id: int, datos: dict = Body()):
    return controlador.actualizar_mascota_controlador(id, datos)


@app.delete("/mascotas/{id}")
def eliminar_mascota(id: int):
    return controlador.eliminar_mascota_controlador(id)


# =====================================
# RUTAS DE CITAS
# =====================================

@app.post("/citas")
def crear_citas(datos: dict = Body()):
    return controlador.crear_citas(datos)

@app.get("/citas")
def consultar_citas():
    return controlador.consultar_citas_controlador()


@app.get("/citas/{id}")
def consultar_cita(id: int):
    return controlador.consultar_cita_controlador(id)


@app.put("/citas/{id}")
def actualizar_cita(id: int, datos: dict = Body()):
    return controlador.actualizar_citas_controlador(id, datos)


@app.delete("/citas/{id}")
def eliminar_cita(id: int):
    return controlador.eliminar_cita_controlador(id)


# Servir el sitio estático junto con la API desde el mismo origen.
app.mount(
    "/",
    StaticFiles(directory=Path(__file__).parent / "docs", html=True),
    name="sitio",
)
