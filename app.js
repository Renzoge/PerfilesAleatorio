
const contenedor = document.getElementById("contenedor")
const boton = document.getElementById("boton");

const perfiles = [{
    nombre: "Ana García",
    profesion: "Desarrolladora Web",
    descripcion: "Especialista en front-end con pasión por las interfaces de usuario intuitivas y responsivas. Le encanta el café.",
    imagenUrl: "imagenes/ana.jpg"
  },
  {
    nombre: "Luis Fernández",
    profesion: "Diseñador Gráfico",
    descripcion: "Creativo visual con un ojo para el color y la tipografía. Trabaja con Adobe Creative Suite para dar vida a las ideas.",
    imagenUrl: "imagenes/luis.jpg"
  },
  {
    nombre: "Sofía Pérez",
    profesion: "Escritora Técnica",
    descripcion: "Documenta código y crea tutoriales claros para desarrolladores. Creyente en el poder de la buena comunicación.",
    imagenUrl: "imagenes/sofia.jpg"
  },
  {
    nombre: "Carlos Rivera",
    profesion: "Científico de Datos",
    descripcion: "Analiza grandes conjuntos de datos para encontrar patrones y resolver problemas. Experto en Python y machine learning.",
    imagenUrl: "imagenes/carlos.jpg"
  },
  {
    nombre: "Mariana Soto",
    profesion: "Gerente de Proyectos",
    descripcion: "Organiza equipos y recursos para que los proyectos se entreguen a tiempo. Fanática de las metodologías ágiles.",
    imagenUrl: "imagenes/mariana.jpg"
  }];

  function perfilNuevo() {
    //Selección aleatoria de perfiles
    const perfilAleatorio = perfiles[Math.floor(Math.random() * perfiles.length)]
    //Creación de elementos
    const tarjetaPerfil = document.createElement("div");
    const botonEliminar = document.createElement("button")
    const imagenPerfil = document.createElement("img");
    const nombrePerfil = document.createElement("h3");
    const profesionPerfil = document.createElement("p");
    const descripcionPerfil = document.createElement("p");
    //Agregando atributos y contenido
    tarjetaPerfil.classList.add("perfil");
    botonEliminar.classList.add("eliminar");
    botonEliminar.textContent = "eliminar";
    imagenPerfil.setAttribute("src", perfilAleatorio.imagenUrl);
    imagenPerfil.classList.add("img");
    nombrePerfil.textContent = perfilAleatorio.nombre;
    profesionPerfil.textContent = perfilAleatorio.profesion;
    descripcionPerfil.textContent = perfilAleatorio.descripcion;
    //Agregando el contenido a la tarjeta
    tarjetaPerfil.append(botonEliminar, imagenPerfil, nombrePerfil, profesionPerfil, descripcionPerfil);
    //Agregando la tarjeta al contenedor
    contenedor.append(tarjetaPerfil);

   //Función eliminar tarjeta
    botonEliminar.addEventListener("click", () => {
      tarjetaPerfil.remove();
    })
  }


  boton.addEventListener("click", perfilNuevo)
