# 📣 Campaña #SalchiAmor — Pupitos Petshop

## 1. Objetivo
Convertir a Pupitos en **el petshop de referencia para familias con perros salchicha** del barrio.

| Meta (1 mes) | KPI | Cómo se mide |
|---|---|---|
| Atraer clientes nuevos de peluquería | 40 turnos con código `SALCHIAMOR` | Tabla `turnos` + cupón |
| Vender alimento por raza | 30 bolsas Royal Canin Dachshund | `detalle_pedido` |
| Crear comunidad | 300 suscriptores al newsletter | Tabla `suscriptores` |
| Visibilidad | 100 fotos con #SalchiAmor | Instagram |

## 2. Público (buyer persona)
**"Caro, 34 años"** — vive con su pareja y un hijo de 6. Acaba de adoptar un salchicha. Busca en Instagram, se preocupa por la espalda del perro, valora la atención personalizada más que el precio. Compra por WhatsApp.

## 3. Mensaje central
> **"Pequeños de patas, gigantes de amor."**
> Pupitos cuida al salchicha como a un integrante de la familia: con paciencia, con nutrición específica y pensando siempre en su columna.

**Tono:** alegre, cálido, familiar, con humor salchichero. Nunca alarmista.

## 4. Ofertas
| Oferta | Código | Para qué sirve |
|---|---|---|
| 20 % OFF primer baño | `SALCHIAMOR` | Captar clientes nuevos de peluquería |
| Kit Bienvenida Cachorro (Royal Canin Puppy + pretal + chapita) | `KITPUPI` | Vender alimento desde el día 1 y fidelizar |
| Concurso de fotos #SalchiAmor | — | Contenido generado por usuarios (UGC) |
| Sorteo cama ortopédica | — | Crecer el newsletter |

## 5. Calendario de 4 semanas
| Semana | Tema | Instagram / TikTok | WhatsApp / Email |
|---|---|---|---|
| 1 | Lanzamiento | Reel "Un día en el Salchi-Spa" + carrusel de cachorros | Anuncio de la campaña |
| 2 | Cuidado de la espalda | Carrusel "5 errores que lastiman su columna" | Tip + código `SALCHIAMOR` |
| 3 | Nutrición | Video "¿Puppy o Adult? Te ayudamos a elegir" | Kit Bienvenida `KITPUPI` |
| 4 | Comunidad | Votación del concurso + sorteo en vivo | Ganadores + "últimos días" |

## 6. Copys listos para publicar

**Post lanzamiento (Instagram)**
> 🐶 ¡Arrancó el Mes Salchichero en Pupitos! 🎉
> Si tu salchi viene por primera vez a nuestro Salchi-Spa, tiene **20% OFF** con el código **SALCHIAMOR**.
> Mesas bajas, alzamos siempre en horizontal y secado suave. Porque su espalda vale oro 💛
> 📍 Reservá desde la web o por WhatsApp.
> #SalchiAmor #PerroSalchicha #Dachshund #Teckel #Pupitos

**Historia con encuesta**
> ¿Tu salchi sube solo al sillón? 🛋️ — "Sí, salta 😬" / "Usa rampa 😎"
> (Respuesta: ¡la rampa le cuida la columna! Tenemos en tienda.)

**Anuncio pago (Meta Ads, 125 caracteres)**
> Salchi-Spa para tu Dachshund 🛁 Peluquería con paciencia + 20% OFF primer baño. Reservá hoy en Pupitos.

**Mensaje de WhatsApp**
> ¡Hola! 🐾 Somos Pupitos. Este mes tu salchi tiene 20% OFF en su primer baño y te regalamos una guía de cuidados de la espalda. ¿Te guardamos un turno?

## 7. Presupuesto sugerido (ejemplo)
| Canal | % |
|---|---|
| Meta Ads (Instagram + Facebook) segmentado a 5 km | 50 % |
| Premios del concurso y sorteo | 25 % |
| Impresos en tienda (stickers, imanes con QR) | 15 % |
| Colaboración con veterinaria del barrio | 10 % |

## 8. Medición
- Consultas SQL en `database/consultas_reportes.sql` (consulta 7 y 10).
- Endpoint `GET /api/reporte-campana` en el backend.
- Revisión semanal: si un canal no trae turnos, se pasa su presupuesto al que mejor funciona.
