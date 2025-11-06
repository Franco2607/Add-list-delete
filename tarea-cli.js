// ---------------------------------------------------
// 1️⃣ Importar el módulo del sistema de archivos
// ---------------------------------------------------
const fs = require("fs");

// ---------------------------------------------------
// 2️⃣ Definir el archivo donde se guardan las tareas
// ---------------------------------------------------
const archivo = "tareas.json";

// ---------------------------------------------------
// 3️⃣ Si el archivo no existe, se crea vacío
// ---------------------------------------------------
if (!fs.existsSync(archivo)) {
  fs.writeFileSync(archivo, JSON.stringify([]));
}

// ---------------------------------------------------
// 4️⃣ Funciones para leer y guardar tareas
// ---------------------------------------------------
function leerTareas() {
  const datos = fs.readFileSync(archivo, "utf8");
  return JSON.parse(datos);
}

function guardarTareas(tareas) {
  fs.writeFileSync(archivo, JSON.stringify(tareas, null, 2));
}

// ---------------------------------------------------
// 5️⃣ Capturar los argumentos del usuario
// ---------------------------------------------------
const args = process.argv.slice(2);
const comando = args[0];
const texto = args[1];

// ---------------------------------------------------
// 6️⃣ Menú principal de comandos
// ---------------------------------------------------
switch (comando) {

  // ➕ Agregar tarea
  case "agregar":
    const tareas = leerTareas();
    const nuevaTarea = {
      id: tareas.length + 1,
      descripcion: texto,
      estado: "todo",
      creado_en: new Date().toISOString(),
      actualizado_en: new Date().toISOString(),
    };
    tareas.push(nuevaTarea);
    guardarTareas(tareas);
    console.log("✅ Tarea agregada:", nuevaTarea.descripcion);
    break;

  // 📋 Listar todas las tareas
  // 📋 Listar todas las tareas o por estado
  case "listar":
    const tareasListar = leerTareas();
    const filtro = texto ? texto.toLowerCase() : "todas";

    let tareasFiltradas = tareasListar;

    if (filtro === "todo") {
      tareasFiltradas = tareasListar.filter(t => t.estado === "todo");
    } else if (filtro === "progreso") {
      tareasFiltradas = tareasListar.filter(t => t.estado === "en progreso");
    } else if (filtro === "hecho") {
      tareasFiltradas = tareasListar.filter(t => t.estado === "hecho");
    }

    if (tareasFiltradas.length === 0) {
      console.log(`⚠️ No hay tareas con el estado "${filtro}".`);
      break;
    }

    console.log(`\n📋 Lista de tareas (${filtro}):`);
    tareasFiltradas.forEach(t => {
      console.log(`${t.id}. [${t.estado}] ${t.descripcion}`);
    });
    break;


  // 🚧 Marcar tarea como EN PROGRESO
  case "progreso":
    const tareasProgreso = leerTareas();
    const idProgreso = parseInt(texto);

    const tareaProgreso = tareasProgreso.find(t => t.id === idProgreso);
    if (!tareaProgreso) {
      console.log("⚠️ No se encontró una tarea con ese ID.");
      break;
    }

    tareaProgreso.estado = "en progreso";
    tareaProgreso.actualizado_en = new Date().toISOString();
    guardarTareas(tareasProgreso);

    console.log(`🚧 Tarea ${idProgreso} marcada como EN PROGRESO.`);
    break;

  // ✅ Marcar tarea como HECHA
  case "hecho":
    const tareasHecho = leerTareas();
    const idHecho = parseInt(texto);

    const tareaHecha = tareasHecho.find(t => t.id === idHecho);
    if (!tareaHecha) {
      console.log("⚠️ No se encontró una tarea con ese ID.");
      break;
    }

    tareaHecha.estado = "hecho";
    tareaHecha.actualizado_en = new Date().toISOString();
    guardarTareas(tareasHecho);

    console.log(`✅ Tarea ${idHecho} marcada como HECHA.`);
    break;

  // 🗑️ Eliminar tarea
  case "eliminar":
    const tareasEliminar = leerTareas();
    const idEliminar = parseInt(texto);

    const nuevasTareas = tareasEliminar.filter(t => t.id !== idEliminar);

    if (nuevasTareas.length === tareasEliminar.length) {
      console.log("⚠️ No se encontró una tarea con ese ID.");
      break;
    }

    // Reasignar IDs para mantener el orden
    nuevasTareas.forEach((t, i) => (t.id = i + 1));

    guardarTareas(nuevasTareas);
    console.log(`🗑️ Tarea ${idEliminar} eliminada correctamente.`);
    break;


  // ❓ Si el comando no existe
  default:
    console.log("Comando no reconocido. Usa:");
    console.log("- agregar 'descripcion'");
    console.log("- listar");
    console.log("- progreso <id>");
    console.log("- hecho <id>");
}
