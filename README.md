# 📝 Task Tracker CLI

Una aplicación de línea de comandos (CLI) creada con **Node.js** para gestionar tareas desde la terminal.  
Permite agregar, listar, actualizar estados y eliminar tareas, guardándolas en un archivo JSON local.

---

## 🚀 Cómo ejecutar el programa

### 1️⃣ Requisitos
- Tener instalado **Node.js** (versión LTS recomendada).
- Tener este proyecto en una carpeta (por ejemplo: `task-tracker`).
- Dentro de la carpeta, deben existir estos archivos:


### 2️⃣ Ejecutar comandos
Todos los comandos se ejecutan con:
```bash
node tarea-cli.js <comando> [argumentos]

node tarea-cli.js agregar "Comprar pan"

node tarea-cli.js listar

node tarea-cli.js listar todo
node tarea-cli.js listar progreso
node tarea-cli.js listar hecho

node tarea-cli.js progreso <id>

node tarea-cli.js hecho <id>

node tarea-cli.js hecho <id>

node tarea-cli.js eliminar <id>

{
  "id": 1,
  "descripcion": "Comprar pan",
  "estado": "todo",
  "creado_en": "2025-11-06T15:30:00.000Z",
  "actualizado_en": "2025-11-06T15:30:00.000Z"
}

"# Agregar lista-eliminar" 

---

## 🔗 Enlace del proyecto

Repositorio en GitHub: [https://github.com/Franco2607/Add-list-delete](https://github.com/Franco2607/Add-list-delete)

## 🔗 Enlace del proyecto

Repositorio en GitHub: https://github.com/Franco2607/Add-list-delete
