function verificarCodigo() {
  let codigo = document.getElementById("codigo").value;

  if (codigo === "420") {
    window.location.href = "final.html";
  } else {
    document.getElementById("resultado").innerHTML = "Código incorrecto.";
  }
}

function respuestaSala1(r) {
  let res = document.getElementById("resultado");

  if (r === "radio") {
    res.innerHTML = "Correcto. Número: 4";
  } else {
    res.innerHTML = "Incorrecto.";
  }
}

function respuestaSala2(r) {
  let res = document.getElementById("resultado");

  if (r === "14") {
    res.innerHTML = "Correcto. Número: 2";
  } else {
    res.innerHTML = "Incorrecto.";
  }
}

let activos = [];

document.addEventListener("DOMContentLoaded", function() {
  let botones = document.querySelectorAll(".switch");

  botones.forEach(function(boton) {
    boton.addEventListener("mousedown", function() {
      activar(boton);
    });

    boton.addEventListener("mouseup", function() {
      desactivar(boton);
    });

    boton.addEventListener("mouseleave", function() {
      desactivar(boton);
    });

    boton.addEventListener("touchstart", function() {
      activar(boton);
    });

    boton.addEventListener("touchend", function() {
      desactivar(boton);
    });
  });

  document.addEventListener("keydown", function(e) {
    let tecla = e.key.toLowerCase();

    if (tecla === "r") activar(document.getElementById("rojo"));
    if (tecla === "a") activar(document.getElementById("azul"));
    if (tecla === "v") activar(document.getElementById("verde"));
  });

  document.addEventListener("keyup", function(e) {
    let tecla = e.key.toLowerCase();

    if (tecla === "r") desactivar(document.getElementById("rojo"));
    if (tecla === "a") desactivar(document.getElementById("azul"));
    if (tecla === "v") desactivar(document.getElementById("verde"));
  });
});

function activar(boton) {
  if (!boton) return;

  if (!activos.includes(boton.id)) {
    activos.push(boton.id);
  }

  boton.classList.add("activo");
  verificarCombinacion();
}

function desactivar(boton) {
  if (!boton) return;

  boton.classList.remove("activo");
  activos = activos.filter(function(id) {
    return id !== boton.id;
  });
}

function verificarCombinacion() {
  let resultado = document.getElementById("resultado");

  if (activos.includes("rojo") && activos.includes("azul") && activos.length === 2) {
    resultado.innerHTML = "Correcto. Sistema activado. Número: 0";
  } else if (activos.includes("verde")) {
    resultado.innerHTML = "El sistema falla. El verde no era parte de la combinación.";
  }
}