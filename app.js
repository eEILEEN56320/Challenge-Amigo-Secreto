const listaAmigos = [];
const listaElement = document.getElementById("listaAmigos");
const resultadoElement = document.getElementById("resultado");

function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value;

    if (nombre === "") {
        alert("Por favor, escribe un nombre válido.");
        return;
    }

    if (listaAmigos.includes(nombre)) {
        alert("Este nombre ya fue añadido.");
        return;
    }

    listaAmigos.push(nombre);
    input.value = "";
    mostrarLista();
}

function mostrarLista() {
    listaElement.innerHTML = "";
    let contenido = "";
    for (let i = 0; i < listaAmigos.length; i++) {
        contenido += `<li>${listaAmigos[i]}</li>`;
    }
    listaElement.innerHTML = contenido;
}

function sortearAmigo() {
    if (listaAmigos.length < 2) {
        alert("Añadir 2 amigos como minimo para realizar el sorteo");
        return;
    }

    let sorteados = [...listaAmigos];
    let valido = false;

    while (!valido) {
        
        for (let i = sorteados.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const temp = sorteados[i];
            sorteados[i] = sorteados[j];
            sorteados[j] = temp;
        }

        
        valido = true;
        for (let i = 0; i < listaAmigos.length; i++) {
            if (listaAmigos[i] === sorteados[i]) {
                valido = false;
                break;
            }
        }
    }

    let resultadoHTML = "";
    for (let i = 0; i < listaAmigos.length; i++) {
        resultadoHTML += `<li>${listaAmigos[i]} regala a ${sorteados[i]}</li>`;
    }
    resultadoElement.innerHTML = resultadoHTML;
}
