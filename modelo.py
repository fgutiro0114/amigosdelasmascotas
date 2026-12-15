import os
import sqlite3

def conectar():
    ruta_db = os.environ.get("DATABASE_PATH", "paseadores.db")
    conexion = sqlite3.connect(ruta_db)
    conexion.row_factory = sqlite3.Row
    conexion.execute("PRAGMA foreign_keys = ON")
    return conexion


def crear_tablas():
    conexion = conectar()
    conexion.execute("""
        CREATE TABLE IF NOT EXISTS paseadores (
            id       INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre   TEXT    NOT NULL,
            telefono TEXT    NOT NULL,
            zona     TEXT    NOT NULL,
            precio   INTEGER NOT NULL
        )
    """)
    conexion.execute("""
        CREATE TABLE IF NOT EXISTS mascotas (
            id     INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT    NOT NULL,
            raza   TEXT    NOT NULL,
            edad   INTEGER NOT NULL,
            dueno  TEXT    NOT NULL
        )
    """)
    conexion.execute("""
        CREATE TABLE IF NOT EXISTS citas (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            mascota_id  INTEGER NOT NULL,
            paseador_id INTEGER NOT NULL,
            fecha       TEXT    NOT NULL,
            estado      TEXT    NOT NULL DEFAULT 'pendiente',
            FOREIGN KEY (mascota_id)  REFERENCES mascotas(id),
            FOREIGN KEY (paseador_id) REFERENCES paseadores(id)
        )
    """)
    conexion.close()


# =====================================
# FUNCIONES DE PASEADORES
# =====================================

def guardar_paseador(nombre, telefono, zona, precio):
    conexion = conectar()
    cursor = conexion.execute(
        "INSERT INTO paseadores(nombre,telefono,zona,precio) VALUES(?,?,?,?)",
        (nombre, telefono, zona, precio)
    )
    conexion.commit()
    conexion.close()
    return cursor.lastrowid


def consultar_paseadores_modelo():
    conexion = conectar()
    registro_paseadores = conexion.execute("SELECT * FROM paseadores").fetchall()
    conexion.close()
    lista_paseadores = []
    for rp in registro_paseadores:
        lista_paseadores.append(dict(rp))
    return lista_paseadores


def consultar_paseador_modelo(id):
    conexion = conectar()
    registro_paseador = conexion.execute(
        "SELECT * FROM paseadores WHERE id = ?",
        (id,)
    ).fetchone()
    conexion.close()
    if registro_paseador is None:
        return None
    return dict(registro_paseador)


def actualizar_paseador_modelo(id, nombre, telefono, zona, precio):
    conexion = conectar()
    conexion.execute(
        "UPDATE paseadores SET nombre=?,telefono=?,zona=?,precio=? WHERE id=?",
        (nombre, telefono, zona, precio, id)
    )
    conexion.commit()
    conexion.close()


def eliminar_paseador_modelo(id):
    conexion = conectar()
    conexion.execute("DELETE FROM citas WHERE paseador_id=?", (id,))
    conexion.execute("DELETE FROM paseadores WHERE id=?", (id,))
    conexion.commit()
    conexion.close()


# =====================================
# FUNCIONES DE MASCOTAS
# =====================================

def guardar_mascota(nombre, raza, edad, dueno):
    conexion = conectar()
    cursor = conexion.execute(
        "INSERT INTO mascotas(nombre, raza, edad, dueno) VALUES(?,?,?,?)",
        (nombre, raza, edad, dueno)
    )
    conexion.commit()
    conexion.close()
    return cursor.lastrowid


def consultar_mascotas_modelo():
    conexion = conectar()
    registro_mascotas = conexion.execute("SELECT * FROM mascotas").fetchall()
    conexion.close()
    lista_mascotas = []
    for rm in registro_mascotas:
        lista_mascotas.append(dict(rm))
    return lista_mascotas


def consultar_mascota_modelo(id):
    conexion = conectar()
    registro_mascota = conexion.execute(
        "SELECT * FROM mascotas WHERE id = ?",
        (id,)
    ).fetchone()
    conexion.close()
    if registro_mascota is None:
        return None
    return dict(registro_mascota)


def actualizar_mascota_modelo(id, nombre, raza, edad, dueno):
    conexion = conectar()
    conexion.execute(
        "UPDATE mascotas SET nombre=?,raza=?,edad=?,dueno=? WHERE id=?",
        (nombre, raza, edad, dueno, id)
    )
    conexion.commit()
    conexion.close()


def eliminar_mascota_modelo(id):
    conexion = conectar()
    conexion.execute("DELETE FROM citas WHERE mascota_id=?", (id,))
    conexion.execute("DELETE FROM mascotas WHERE id=?", (id,))
    conexion.commit()
    conexion.close()


# =====================================
# FUNCIONES DE CITAS
# =====================================

def guardar_citas(mascota_id, paseador_id, fecha):
    conexion = conectar()
    cursor = conexion.execute(
        "INSERT INTO citas (mascota_id, paseador_id, fecha) VALUES(?,?,?)",
        (mascota_id, paseador_id, fecha)
    )
    conexion.commit()
    conexion.close()
    return cursor.lastrowid


def actualizar_citas_modelo(id, mascota_id, paseador_id, fecha):
    conexion = conectar()
    conexion.execute(
        "UPDATE citas SET mascota_id=?, paseador_id=?, fecha=? WHERE id=?",
        (mascota_id, paseador_id, fecha, id)
    )
    conexion.commit()
    conexion.close()

def consultar_cita_modelo(cita_id):
    conexion = conectar()
    registro_cita = conexion.execute(
        "SELECT * FROM citas WHERE id = ?",
        (cita_id,)
    ).fetchone()
    conexion.close()
    if registro_cita is None:
        return None
    return dict(registro_cita)


def consultar_citas_modelo():
    conexion = conectar()
    registro_mascotas = conexion.execute("""
                    SELECT citas.id,citas.mascota_id,citas.paseador_id,citas.fecha,citas.estado,
                            mascotas.nombre As mascota,
                            mascotas.dueno As dueno,
                            paseadores.nombre As paseador
                    FROM  citas
                    JOIN mascotas ON citas.mascota_id = mascotas.id
                    JOIN paseadores ON citas.paseador_id= paseadores.id """).fetchall()

    conexion.close()
    lista_citas = []
    for rc in registro_mascotas:
        lista_citas.append(dict(rc))

    return lista_citas


def eliminar_citas_modelo(id):
    conexion = conectar()
    conexion.execute("DELETE FROM citas  WHERE id=?", (id,))
    conexion.commit()
    conexion.close()
