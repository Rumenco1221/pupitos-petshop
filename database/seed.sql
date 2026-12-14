-- =========================================================
-- PUPITOS — Datos iniciales (precios de EJEMPLO)
-- =========================================================

INSERT INTO cachorros (nombre, edad_dias, color, es_arlequin, sexo, estado, descripcion, foto, fondo) VALUES
('Canela',   45,  'Colorado',               0, 'Hembra', 'Con su mamá · Reservable', 'La más dormilona de la camada. Se reserva hoy y viaja a su nuevo hogar a partir de los 60 días, con vacunas y desparasitación al día.', 'images/cachorros/canela.jpg', '#ffd93d'),
('Oreo',     60,  'Arlequín azul',          1, 'Macho',  'Listo para su familia',   'Curioso, juguetón y con manchitas plateadas únicas.', 'images/cachorros/oreo.jpg', '#a0e7ff'),
('Luna',     90,  'Azul y fuego',           0, 'Hembra', 'Lista para su familia',   'Dulce y compañera. Ama las siestas al sol.', 'images/cachorros/luna.jpg', '#ffc6e0'),
('Toto',     70,  'Negro y fuego',          0, 'Macho',  'Listo para su familia',   'Un guardián de bolsillo que se derrite con una caricia en la panza.', 'images/cachorros/toto.jpg', '#c7f9cc'),
('Mostaza',  165, 'Crema pelo largo',       0, 'Macho',  'Listo para su familia',   'Tranquilo y sociable con otros perros y con gatos.', 'images/cachorros/mostaza.jpg', '#e2d4ff'),
('Pimienta', 365, 'Arlequín chocolate',         1, 'Hembra', 'Lista para su familia',   'Cumple su primer añito. Camina perfecto con pretal.', 'images/cachorros/pimienta.jpg', '#ffe0b3');

INSERT INTO servicios (nombre, categoria, icono, precio, minutos, color, descripcion) VALUES
('Baño Salchi-Spa',             'baño',     '🛁', 18000, 50,  '#a0e7ff', 'Shampoo neutro para piel sensible, secado suave y perfume de vainilla.'),
('Primer Baño Cachorro',        'baño',     '🐣', 14000, 40,  '#fff3b0', 'Experiencia sin estrés. Solo con vacunas completas y OK del veterinario.'),
('Deslanado pelo largo / duro', 'estética', '✂️', 22000, 70,  '#e2d4ff', 'Retiramos el pelo muerto para que la piel respire.'),
('Corte higiénico',             'estética', '🎀', 9000,  25,  '#ffc6e0', 'Prolijidad en patitas, zona íntima y almohadillas.'),
('Uñas + limado',               'salud',    '🐾', 6000,  15,  '#c7f9cc', 'Uñas cortas = mejor apoyo = menos carga en la columna.'),
('Limpieza de orejas',          'salud',    '👂', 6500,  15,  '#ffe0b3', 'Solución suave para prevenir otitis en orejas largas.'),
('Cepillado dental',            'salud',    '🦷', 7000,  15,  '#d4f1f4', 'Pasta enzimática apta perros.'),
('Hidratación de almohadillas', 'estética', '🧴', 5000,  10,  '#fde2e4', 'Bálsamo natural para patitas resecas.'),
('Combo Salchi-Completo',       'baño',     '👑', 32000, 100, '#ffd93d', 'Baño + uñas + orejas + dientes + almohadillas.');

INSERT INTO productos (id, nombre, marca, etapa, edad, tipo, precio, stock, color1, color2, beneficios) VALUES
(1,   'Royal Canin Dachshund Puppy',         'Royal Canin', 'Cachorro', 'De 2 a 10 meses',     'Seco',           21500, 25, '#e2001a', '#ff6b6b', 'Apoya las defensas naturales (antioxidantes y vitamina E)|Calcio y fósforo para huesos y articulaciones|Croqueta adaptada a su hocico alargado'),
(2,   'Royal Canin Dachshund Adult',         'Royal Canin', 'Adulto',   'Desde los 10 meses',  'Seco',           23900, 40, '#b0001a', '#e2001a', 'Ayuda a cuidar huesos y articulaciones|Mantiene el tono muscular|Ayuda a reducir olor y volumen de heces'),
(3,   'Royal Canin Dachshund Loaf (húmedo)', 'Royal Canin', 'Adulto',   'Desde los 10 meses',  'Húmedo (pouch)', 3200,  60, '#7a0012', '#c8102e', 'Textura en pan, muy palatable|Complementa la ración seca|Consultá disponibilidad en tienda'),
(101, 'Pretal ergonómico (no collar)',       'Pupitos',     NULL, NULL, 'Accesorio', 15000, 15, NULL, NULL, NULL),
(102, 'Rampa para sillón y cama',            'Pupitos',     NULL, NULL, 'Accesorio', 38000, 6,  NULL, NULL, NULL),
(103, 'Cama ortopédica salchi-size',         'Pupitos',     NULL, NULL, 'Accesorio', 42000, 8,  NULL, NULL, NULL);

-- Datos de prueba para los reportes
INSERT INTO turnos (mascota, duenio, telefono, servicio_id, fecha, hora, pelo) VALUES
('Oreo',   'Cliente demo 1', '1100000001', 1, '2026-12-01', '10:00', 'Corto'),
('Lola',   'Cliente demo 2', '1100000002', 9, '2026-12-01', '11:00', 'Largo'),
('Fideo',  'Cliente demo 3', '1100000003', 5, '2026-12-02', '09:00', 'Duro'),
('Oreo',   'Cliente demo 1', '1100000001', 6, '2026-12-08', '15:00', 'Corto'),
('Chispa', 'Cliente demo 4', '1100000004', 1, '2026-12-09', '16:00', 'Corto');

INSERT INTO pedidos (cliente, cupon, fecha) VALUES
('Cliente demo 1', 'KITPUPI', '2026-12-01'),
('Cliente demo 2', NULL,      '2026-12-03'),
('Cliente demo 3', 'SALCHIAMOR', '2026-12-05');

INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unit) VALUES
(1, 1, 1, 21500), (1, 101, 1, 15000),
(2, 2, 2, 23900), (2, 3, 6, 3200),
(3, 2, 1, 23900), (3, 102, 1, 38000);
