  let amigos = [];

  function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    if (nombre !== "") {
      amigos.push(nombre);
      mostrarLista();
      input.value = ""; 
    } else {
      alert("Por favor escribe un nombre");
    }
  }

  function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; 

    amigos.forEach(amigo => {
      let li = document.createElement("li");
      li.textContent = amigo;
      lista.appendChild(li);
    });
  }

  function sortearAmigo() {
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; 

    if (amigos.length === 0) {
      resultado.innerHTML = "<li>No hay amigos agregados</li>";
    } else {
      let indice = Math.floor(Math.random() * amigos.length);
      resultado.innerHTML = "<li>Tu amigo secreto es: <strong>" + amigos[indice] + "</strong></li>";
    }
  }

  function Limpiar() {
    amigos =[];
    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
  }

