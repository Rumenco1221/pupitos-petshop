-- =========================================================
-- PUPITOS — Consultas para practicar SQL (de fácil a avanzado)
-- Ejecutalas con:  sqlite3 database/pupitos.db < database/consultas_reportes.sql
-- =========================================================

-- 1) SELECT + WHERE: cachorros arlequín
SELECT nombre, edad_dias, color FROM cachorros WHERE es_arlequin = 1;

-- 2) ORDER BY: cachorros del más chiquito al más grande
SELECT nombre, edad_dias FROM cachorros ORDER BY edad_dias ASC;

-- 3) CASE: etapa de vida y alimento recomendado
SELECT nombre,
       edad_dias,
       CASE
         WHEN edad_dias < 60  THEN 'Con su mamá (lactancia)'
         WHEN edad_dias < 300 THEN 'Royal Canin Dachshund Puppy'
         ELSE                      'Royal Canin Dachshund Adult'
       END AS alimento_recomendado
FROM cachorros;

-- 4) GROUP BY + HAVING: categorías de peluquería con precio promedio > 10.000
SELECT categoria, COUNT(*) AS cantidad, ROUND(AVG(precio)) AS precio_promedio
FROM servicios
GROUP BY categoria
HAVING AVG(precio) > 10000;

-- 5) JOIN: agenda de turnos con nombre y precio del servicio
SELECT t.fecha, t.hora, t.mascota, s.nombre AS servicio, s.precio
FROM turnos t
JOIN servicios s ON s.id = t.servicio_id
ORDER BY t.fecha, t.hora;

-- 6) Subconsulta: servicios más caros que el promedio
SELECT nombre, precio FROM servicios
WHERE precio > (SELECT AVG(precio) FROM servicios);

-- 7) CTE: facturación por pedido y efecto de los cupones de la campaña
WITH totales AS (
  SELECT p.id, p.cliente, p.cupon, SUM(d.cantidad * d.precio_unit) AS bruto
  FROM pedidos p JOIN detalle_pedido d ON d.pedido_id = p.id
  GROUP BY p.id
)
SELECT cliente, cupon, bruto,
       CASE WHEN cupon IS NOT NULL THEN 'Vino por la campaña #SalchiAmor' ELSE 'Orgánico' END AS canal
FROM totales;

-- 8) Window function: ranking de productos más vendidos
SELECT pr.nombre,
       SUM(d.cantidad) AS unidades,
       RANK() OVER (ORDER BY SUM(d.cantidad) DESC) AS ranking
FROM detalle_pedido d
JOIN productos pr ON pr.id = d.producto_id
GROUP BY pr.id;

-- 9) UNION: todos los contactos de marketing (suscriptores + clientes con turno)
SELECT email AS contacto, 'newsletter' AS fuente FROM suscriptores
UNION
SELECT telefono, 'turnos' FROM turnos;

-- 10) KPI de la campaña: % de pedidos que usaron cupón
SELECT ROUND(100.0 * SUM(cupon IS NOT NULL) / COUNT(*), 1) AS porcentaje_con_cupon
FROM pedidos;
