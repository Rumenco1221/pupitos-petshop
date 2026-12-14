-- =========================================================
-- PUPITOS PETSHOP — Esquema de base de datos (SQLite)
-- Compatible casi 1:1 con PostgreSQL / MySQL (ver comentarios)
-- =========================================================

PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS detalle_pedido;
DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS turnos;
DROP TABLE IF EXISTS consultas;
DROP TABLE IF EXISTS suscriptores;
DROP TABLE IF EXISTS productos;
DROP TABLE IF EXISTS servicios;
DROP TABLE IF EXISTS cachorros;

-- Cachorros disponibles (45 días a 1 año)
CREATE TABLE cachorros (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,   -- PostgreSQL: SERIAL
    nombre       TEXT    NOT NULL,
    edad_dias    INTEGER NOT NULL CHECK (edad_dias BETWEEN 45 AND 365),
    color        TEXT    NOT NULL,
    es_arlequin  INTEGER NOT NULL DEFAULT 0,          -- 0 = no, 1 = sí (BOOLEAN en PostgreSQL)
    sexo         TEXT    NOT NULL CHECK (sexo IN ('Macho', 'Hembra')),
    estado       TEXT    NOT NULL,
    descripcion  TEXT,
    foto         TEXT,
    fondo        TEXT
);

-- Servicios de peluquería
CREATE TABLE servicios (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre      TEXT    NOT NULL UNIQUE,
    categoria   TEXT    NOT NULL CHECK (categoria IN ('baño', 'estética', 'salud')),
    icono       TEXT,
    precio      INTEGER NOT NULL CHECK (precio > 0),   -- en pesos, sin decimales
    minutos     INTEGER NOT NULL,
    color       TEXT,
    descripcion TEXT
);

-- Alimentos Royal Canin línea Dachshund + complementos
CREATE TABLE productos (
    id          INTEGER PRIMARY KEY,
    nombre      TEXT    NOT NULL,
    marca       TEXT    NOT NULL,
    etapa       TEXT,                    -- Cachorro / Adulto / NULL (complementos)
    edad        TEXT,
    tipo        TEXT,
    precio      INTEGER NOT NULL CHECK (precio > 0),
    stock       INTEGER NOT NULL DEFAULT 0,
    color1      TEXT,
    color2      TEXT,
    beneficios  TEXT                     -- lista separada por '|'
);

-- Turnos de peluquería
CREATE TABLE turnos (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    mascota      TEXT NOT NULL,
    duenio       TEXT NOT NULL,
    telefono     TEXT NOT NULL,
    servicio_id  INTEGER NOT NULL REFERENCES servicios(id),
    fecha        TEXT NOT NULL,          -- 'AAAA-MM-DD' (DATE en PostgreSQL)
    hora         TEXT NOT NULL,          -- 'HH:MM'
    pelo         TEXT,
    notas        TEXT,
    creado_en    TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE (fecha, hora)                 -- un turno por horario
);

-- Newsletter de la campaña #SalchiAmor
CREATE TABLE suscriptores (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    email      TEXT NOT NULL UNIQUE,
    origen     TEXT NOT NULL DEFAULT 'web',   -- web / instagram / tienda
    creado_en  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Consultas del formulario de contacto
CREATE TABLE consultas (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre     TEXT NOT NULL,
    telefono   TEXT NOT NULL,
    mensaje    TEXT NOT NULL,
    creado_en  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Pedidos (para practicar JOIN y reportes de ventas)
CREATE TABLE pedidos (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente    TEXT NOT NULL,
    cupon      TEXT,
    fecha      TEXT NOT NULL DEFAULT (date('now'))
);

CREATE TABLE detalle_pedido (
    pedido_id    INTEGER NOT NULL REFERENCES pedidos(id),
    producto_id  INTEGER NOT NULL REFERENCES productos(id),
    cantidad     INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unit  INTEGER NOT NULL,
    PRIMARY KEY (pedido_id, producto_id)
);

-- Índices para acelerar las búsquedas más comunes
CREATE INDEX idx_turnos_fecha     ON turnos(fecha);
CREATE INDEX idx_productos_etapa  ON productos(etapa);
