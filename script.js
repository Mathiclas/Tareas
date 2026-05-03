function agregar() {
    const input = document.getElementById('nuevaTarea');
    const texto = input.value;

    if (texto.trim() === "") return;

    const li = document.createElement('li');
    li.className = 'tarea';
    li.innerHTML = `
        <span>${texto}</span>
        <div>
            <button onclick="mover(this, 'listaCompletadas')">✅</button>
            <button onclick="mover(this, 'listaNoImportantes')">⭐</button>
            <button onclick="eliminar(this)">🗑️</button>
        </div>
    `;

    document.getElementById('listaPendientes').appendChild(li);
    input.value = "";
}

function mover(boton, idDestino) {
    const tarea = boton.closest('.tarea');
    document.getElementById(idDestino).appendChild(tarea);
}

function eliminar(boton) {
    boton.closest('.tarea').remove();
}