"""
PUPITOS PETSHOP — Backend en Python (Flask + SQLite)
====================================================
Qué hace:
  * Sirve las 2 páginas web (carpeta ../frontend)
  * Expone una API REST que el JavaScript consume con fetch()
  * Guarda turnos, suscriptores y consultas en una base SQLite

Cómo correrlo (desde la carpeta pupitos-petshop):
    python -m venv venv
    venv\\Scripts\\activate          (Windows)   |  source venv/bin/activate (Mac/Linux)
    pip install -r backend/requirements.txt
    python backend/app.py
Luego abrí http://127.0.0.1:5000
"""

import re
import sqlite3
from pathlib import Path

from flask import Flask, g, jsonify, request, send_from_directory

# ---------- Rutas de archivos ----------
BASE = Path(__file__).resolve().parent.parent
FRONTEND = BASE / "frontend"
DB_PATH = BASE / "database" / "pupitos.db"
SCHEMA = BASE / "database" / "schema.sql"
SEED = BASE / "database" / "seed.sql"

app = Flask(__name__, static_folder=None)


# ---------- Base de datos ----------
def crear_base_si_no_existe() -> None:
    """Crea pupitos.db con el esquema y los datos iniciales la primera vez."""
    if DB_PATH.exists():
        return
    with sqlite3.connect(DB_PATH) as con:
        con.executescript(SCHEMA.read_text(encoding="utf-8"))
        con.executescript(SEED.read_text(encoding="utf-8"))
    print("✅ Base de datos creada en", DB_PATH)


def db() -> sqlite3.Connection:
    """Una conexión por petición (patrón recomendado en Flask)."""
    if "db" not in g:
        g.db = sqlite3.connect(DB_PATH)
        g.db.row_factory = sqlite3.Row  # filas como diccionarios
        g.db.execute("PRAGMA foreign_keys = ON")
    return g.db


@app.teardown_appcontext
def cerrar_db(_error):
    con = g.pop("db", None)
    if con is not None:
        con.close()


def filas(sql: str, params: tuple = ()) -> list[dict]:
    return [dict(f) for f in db().execute(sql, params).fetchall()]


# ---------- Páginas ----------
@app.get("/")
def inicio():
    return send_from_directory(FRONTEND, "index.html")


@app.get("/<path:archivo>")
def estaticos(archivo):
    return send_from_directory(FRONTEND, archivo)


# ---------- API: lectura ----------
@app.get("/api/cachorros")
def api_cachorros():
    datos = filas("SELECT * FROM cachorros ORDER BY edad_dias")
    # El frontend dibuja una ilustración si no hay foto: le pasamos los colores
    paleta = {
        "Colorado": {"cuerpo": "#c8662b", "oreja": "#9e4a1c"},
        "Arlequín azul": {"cuerpo": "#3a3a3a", "fuego": "#d98e3f", "oreja": "#262626", "manchas": "#c9c9c9"},
        "Azul y fuego": {"cuerpo": "#46525e", "fuego": "#d98e3f", "oreja": "#3a444e"},
        "Arlequín chocolate": {"cuerpo": "#6b3e26", "oreja": "#4e2b19", "manchas": "#d9b99b"},
        "Negro y fuego": {"cuerpo": "#2b2b2b", "fuego": "#d98e3f", "oreja": "#1d1d1d"},
        "Crema pelo largo": {"cuerpo": "#e9c38a", "oreja": "#c99a5b"},
    }
    for c in datos:
        c["perro"] = paleta.get(c["color"], {"cuerpo": "#c8662b", "oreja": "#9e4a1c"})
    return jsonify(datos)


@app.get("/api/servicios")
def api_servicios():
    return jsonify(filas("SELECT * FROM servicios ORDER BY id"))


@app.get("/api/productos")
def api_productos():
    datos = filas("SELECT * FROM productos WHERE marca = 'Royal Canin' ORDER BY id")
    for p in datos:
        p["beneficios"] = (p["beneficios"] or "").split("|")
    return jsonify(datos)


@app.get("/api/turnos")
def api_listar_turnos():
    return jsonify(filas("""
        SELECT t.id, t.mascota, t.fecha, t.hora, s.nombre AS servicio
        FROM turnos t JOIN servicios s ON s.id = t.servicio_id
        ORDER BY t.fecha DESC, t.hora DESC LIMIT 50
    """))


# ---------- API: escritura (con validación) ----------
@app.post("/api/turnos")
def api_crear_turno():
    d = request.get_json(silent=True) or {}
    obligatorios = ["mascota", "duenio", "telefono", "servicio_id", "fecha", "hora"]
    faltantes = [c for c in obligatorios if not str(d.get(c, "")).strip()]
    if faltantes:
        return jsonify(error=f"Faltan campos: {', '.join(faltantes)}"), 400
    try:
        cur = db().execute(
            """INSERT INTO turnos (mascota, duenio, telefono, servicio_id, fecha, hora, pelo, notas)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",   # ? = parámetros: evita inyección SQL
            (d["mascota"], d["duenio"], d["telefono"], int(d["servicio_id"]),
             d["fecha"], d["hora"], d.get("pelo"), d.get("notas")),
        )
        db().commit()
    except sqlite3.IntegrityError:
        return jsonify(error="Ese horario ya está reservado 🐾 Elegí otro."), 409
    return jsonify(id=cur.lastrowid, mensaje="Turno reservado"), 201


@app.post("/api/newsletter")
def api_newsletter():
    email = ((request.get_json(silent=True) or {}).get("email") or "").strip().lower()
    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        return jsonify(error="Email inválido"), 400
    db().execute("INSERT OR IGNORE INTO suscriptores (email) VALUES (?)", (email,))
    db().commit()
    return jsonify(mensaje="¡Bienvenida/o a la Salchi-Familia!"), 201


@app.post("/api/consultas")
def api_consultas():
    d = request.get_json(silent=True) or {}
    if not all(str(d.get(c, "")).strip() for c in ("nombre", "telefono", "mensaje")):
        return jsonify(error="Completá nombre, teléfono y mensaje"), 400
    cur = db().execute(
        "INSERT INTO consultas (nombre, telefono, mensaje) VALUES (?, ?, ?)",
        (d["nombre"], d["telefono"], d["mensaje"]),
    )
    db().commit()
    return jsonify(id=cur.lastrowid), 201


# ---------- Reporte de marketing ----------
@app.get("/api/reporte-campana")
def api_reporte():
    """KPIs de la campaña #SalchiAmor para el panel interno."""
    return jsonify(
        suscriptores=db().execute("SELECT COUNT(*) FROM suscriptores").fetchone()[0],
        turnos=db().execute("SELECT COUNT(*) FROM turnos").fetchone()[0],
        pedidos_con_cupon=db().execute("SELECT COUNT(*) FROM pedidos WHERE cupon IS NOT NULL").fetchone()[0],
        top_servicios=filas("""
            SELECT s.nombre, COUNT(*) AS reservas
            FROM turnos t JOIN servicios s ON s.id = t.servicio_id
            GROUP BY s.id ORDER BY reservas DESC LIMIT 3
        """),
    )


if __name__ == "__main__":
    crear_base_si_no_existe()
    app.run(debug=True)
