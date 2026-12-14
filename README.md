# 🐶 Pupitos Petshop — #SalchiAmor

Sitio web full stack de un petshop familiar especializado en **perros salchicha**: carrusel de cachorros (45 días a 1 año, incluidos arlequín), peluquería con reserva de turnos, alimentos **Royal Canin línea Dachshund**, reflexión sobre su cuidado y una campaña de marketing completa.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white) ![Flask](https://img.shields.io/badge/Flask-000000?logo=flask) ![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite)

## ✨ Funcionalidades
| Página | Qué tiene |
|---|---|
| `index.html` | Hero animado, **carrusel** (flechas, puntos, teclado, swipe, autoplay), fotos reales de cachorros, **galería** con visor, campaña con **cuenta regresiva**, cupones copiables, newsletter con confeti, contadores animados, **reflexión y 6 tarjetas de cuidados**, formulario de contacto |
| `servicios.html` | **Peluquería** con filtros por categoría, **reserva de turnos** (valida domingos y fechas pasadas), **Royal Canin Dachshund** con recomendador por edad, complementos para la espalda, **carrito** lateral que envía el pedido por WhatsApp |

## 🗂️ Estructura
```
pupitos-petshop/
├── frontend/
│   ├── index.html          ← Página 1: inicio, cachorros, campaña, cuidados
│   ├── servicios.html      ← Página 2: peluquería, turnos, alimentos
│   ├── css/styles.css      ← Diseño (Flexbox, Grid, animaciones, responsive)
│   ├── js/data.js          ← Datos de respaldo (igual que seed.sql)
│   ├── js/main.js          ← Lógica: DOM, eventos, fetch, carrito
│   └── images/cachorros/   ← Poné acá tus fotos (canela.jpg, oreo.jpg…)
├── backend/
│   ├── app.py              ← API REST con Flask
│   └── requirements.txt
├── database/
│   ├── schema.sql          ← Tablas
│   ├── seed.sql            ← Datos iniciales
│   └── consultas_reportes.sql ← 10 consultas: JOIN, CTE, CASE, RANK()…
├── marketing/campana_salchiamor.md ← Plan de marketing completo
└── README.md
```

## 🚀 Cómo verlo
**Opción rápida (solo frontend):** doble clic en `frontend/index.html`. Funciona sin servidor con los datos de `data.js`.

**Opción completa (con Python + base de datos):**
```bash
cd pupitos-petshop
python -m venv venv
venv\Scripts\activate            # Windows
pip install -r backend/requirements.txt
python backend/app.py
```
Abrí http://127.0.0.1:5000 — los turnos y suscriptores se guardan en `database/pupitos.db`.

## 🔌 API
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/cachorros` | Lista de cachorros |
| GET | `/api/servicios` | Servicios de peluquería |
| GET | `/api/productos` | Alimentos Royal Canin Dachshund |
| GET/POST | `/api/turnos` | Ver / reservar turnos |
| POST | `/api/newsletter` | Suscribirse |
| POST | `/api/consultas` | Formulario de contacto |
| GET | `/api/reporte-campana` | KPIs de marketing |

## 📸 Fotos y logo
- **Logo:** la foto de perfil de GitHub de la autora (`frontend/images/logo.jpg`).
- **Cachorros, portada y galería:** fotos reales con licencia libre de [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Dachshund_puppies). Las licencias Creative Commons piden nombrar al autor: los créditos están al pie de la página de inicio y en `frontend/js/data.js`.
- Para usar fotos propias, reemplazá los archivos de `frontend/images/cachorros/` manteniendo los nombres. Si falta una foto, el sitio dibuja un salchicha en SVG con su color.

## 🧠 Aprendizajes
- Carrusel accesible sin librerías y con soporte táctil
- `fetch` + `async/await` con **respaldo offline** si la API no responde
- API REST en Flask con **consultas parametrizadas** (evitan inyección SQL)
- Modelado relacional y reportes de negocio con SQL
- Diseño de una campaña con objetivos medibles (KPIs)

> Proyecto de portfolio. Precios de ejemplo. Royal Canin® es marca de su titular.
