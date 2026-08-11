# 🌱 EcoPuntos

## "Recicla hoy, recompensa el mañana"

EcoPuntos es una aplicación web educativa creada para fomentar el reciclaje mediante un sistema de puntos, niveles, retos, insignias y recompensas.

El proyecto busca que los estudiantes aprendan a separar correctamente los residuos mientras participan en una experiencia dinámica y divertida.

---

## 🎯 Objetivo

Promover buenos hábitos de reciclaje mediante la gamificación.

Los usuarios pueden:

- Crear una cuenta.
- Registrar materiales reciclados.
- Subir una fotografía como evidencia.
- Ganar EcoPuntos.
- Subir de nivel.
- Completar retos.
- Desbloquear insignias.
- Obtener recompensas.
- Consultar un ranking.
- Ver puntos ecológicos en un mapa.
- Consultar consejos con EcoBot.

---

## ♻️ Materiales y puntos

| Material | Puntos |
|----------|--------|
| Plástico | 10 |
| Papel | 5 |
| Cartón | 8 |
| Vidrio | 12 |
| Lata | 10 |

Los puntos se multiplican por la cantidad registrada.

Ejemplo:

5 botellas plásticas × 10 puntos = 50 EcoPuntos.

---

## 🏅 Niveles

| Puntos | Nivel |
|--------|-------|
| 0 - 100 | 🌱 Reciclador Novato |
| 101 - 300 | 🌿 EcoAprendiz |
| 301 - 600 | 🌳 Héroe Verde |
| 601 - 999 | 🌎 Guardián del Planeta |
| 1000 o más | 🏆 EcoMaster |

---

## 🎁 Recompensas

| Puntos | Recompensa |
|--------|------------|
| 100 | 🌳 Árbol virtual |
| 250 | 💧 Botella reutilizable |
| 500 | 👕 Camiseta ecológica |
| 1000 | 🏆 Reconocimiento EcoPuntos |

---

## 🎯 Retos ecológicos

La aplicación incluye retos como:

- Reciclar 5 elementos plásticos.
- Reciclar 5 elementos de cartón.
- Registrar 15 objetos reciclados.

Cuando el usuario completa un reto puede reclamar EcoPuntos adicionales.

---

## 🏅 Insignias

Los usuarios pueden desbloquear diferentes insignias:

- 🌱 Primer paso
- ♻️ Reciclador activo
- 🌳 Héroe del planeta
- 🏆 EcoMaster

---

## 📷 Evidencia

El usuario puede seleccionar una fotografía del material reciclado.

La aplicación muestra una vista previa de la fotografía antes de registrar el reciclaje.

En este prototipo la evidencia se acepta automáticamente.

En una versión futura podría existir un administrador encargado de aprobar o rechazar las fotografías.

---

## 🗺️ Mapa

EcoPuntos utiliza Leaflet y OpenStreetMap para mostrar puntos ecológicos.

Actualmente los puntos mostrados son demostrativos.

En una versión real se pueden agregar puntos de reciclaje del SENA o de la ciudad.

---

## 🤖 EcoBot

EcoBot es un asistente educativo sencillo.

Puede responder preguntas relacionadas con:

- Plástico
- Papel
- Cartón
- Vidrio
- Latas
- Pilas

Ejemplo:

Usuario:

¿Cómo reciclo una botella?

EcoBot:

Vacía y limpia la botella antes de colocarla con los materiales aprovechables.

---

## 💾 Almacenamiento

La aplicación utiliza localStorage.

Esto permite guardar en el navegador:

- Nombre del usuario.
- Correo.
- Ciudad.
- EcoPuntos.
- Cantidad de reciclajes.
- Retos completados.
- Insignias.
- Progreso.

La contraseña NO se almacena.

---

## 🔐 Registro

Cuando se abre EcoPuntos por primera vez aparece únicamente la pantalla de registro.

Después de completar:

- Nombre
- Correo
- Contraseña
- Ciudad

el usuario entra a la aplicación.

Si actualiza la página, EcoPuntos recuerda que ya se registró.

---

## 🚪 Cerrar sesión

La aplicación tiene un botón llamado:

Salir

Este botón regresa a la pantalla de registro.

Los EcoPuntos y el progreso permanecen guardados en el navegador.

---

## 💻 Tecnologías utilizadas

Este proyecto utiliza:

- HTML5
- CSS3
- JavaScript
- LocalStorage
- Leaflet
- OpenStreetMap

---

## 📁 Estructura

```text
EcoPuntos/
│
├── index.html
├── styles.css
├── app.js
└── README.md