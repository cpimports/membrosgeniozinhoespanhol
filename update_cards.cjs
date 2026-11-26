const fs = require('fs');
const path = require('path');

const updates = {
  "19": { title: "Uno de la lectura", img: "/cards/id19-uno-de-la-lectura.jpg", standaloneImg: "public/cards/id19-uno-de-la-lectura.jpg" },
  "1": { title: "Sabe leer el autismo", img: "/cards/id01-sabe-leer-autismo.jpg", standaloneImg: "public/cards/id01-sabe-leer-autismo.jpg" },
  "2": { title: "No sabe leer autismo", img: "/cards/id02-no-sabe-leer-autismo.jpg", standaloneImg: "public/cards/id02-no-sabe-leer-autismo.jpg" },
  "18": { title: "¿Vamos a escribir?", img: "/cards/id18-vamos-a-escribir.jpg", standaloneImg: "public/cards/id18-vamos-a-escribir.jpg" },
  "59": { title: "Actividades de ciencias para niños con autismo", img: "/cards/id59-actividades-de-ciencias.jpg", standaloneImg: "public/cards/id59-actividades-de-ciencias.jpg" },
  "5": { title: "Figuras Geométricas", img: "/cards/id05-figuras-geometricas.jpg", standaloneImg: "public/cards/id05-figuras-geometricas.jpg" },
  "25": { title: "¿Qué hora es?", img: "/cards/id25-que-hora-es.jpg", standaloneImg: "public/cards/id25-que-hora-es.jpg" },
  "34": { title: "Actividades de alfabetización - Sílabas", img: "/cards/id34-silabas.jpg", standaloneImg: "public/cards/id34-silabas.jpg" },
  "8": { title: "Cuaderno de práctica de la letra cursiva", img: "/cards/id08-letra-cursiva.jpg", standaloneImg: "public/cards/id08-letra-cursiva.jpg" },
  "26": { title: "Analizando el nombre propio", img: "/cards/id26-nombre-propio.jpg", standaloneImg: "public/cards/id26-nombre-propio.jpg" },
  "36": { title: "Ordena las letras", img: "/cards/id36-ordena-las-letras.jpg", standaloneImg: "public/cards/id36-ordena-las-letras.jpg" },
  "50": { title: "El alfabeto de las boquitas", img: "/cards/id50-alfabeto-de-las-boquitas.jpg", standaloneImg: "public/cards/id50-alfabeto-de-las-boquitas.jpg" },
  "32": { title: "Kit fluidez lectora", img: "/cards/id32-kit-fluidez-lectora.jpg", standaloneImg: "public/cards/id32-kit-fluidez-lectora.jpg" },
  "17": { title: "Vocales Fónicas", img: "/cards/id17-vocales-fonicas.jpg", standaloneImg: "public/cards/id17-vocales-fonicas.jpg" },
  "33": { title: "Escritura divertida", img: "/cards/id33-escritura-divertida.jpg", standaloneImg: "public/cards/id33-escritura-divertida.jpg" },
  "29": { title: "Lectura e interpretación", img: "/cards/id29-lectura-e-interpretacion.jpg", standaloneImg: "public/cards/id29-lectura-e-interpretacion.jpg" },
  "31": { title: "Historias", img: "/cards/id31-historias.jpg", standaloneImg: "public/cards/id31-historias.jpg" }
};

// Update standalone.html
const standalonePath = path.join(__dirname, 'standalone.html');
let html = fs.readFileSync(standalonePath, 'utf8');

const matPrefix = 'const materials = ';
const matStart = html.indexOf(matPrefix);
if (matStart !== -1) {
  const jsonStart = matStart + matPrefix.length;
  const jsonEnd = html.indexOf(';', jsonStart);
  const jsonStr = html.substring(jsonStart, jsonEnd);
  const materialsArr = JSON.parse(jsonStr);
  materialsArr.forEach(item => {
    if (updates[item.id]) {
      item.title = updates[item.id].title;
      item.thumbnailUrl = updates[item.id].standaloneImg;
    }
  });
  html = html.substring(0, jsonStart) + JSON.stringify(materialsArr) + html.substring(jsonEnd);
  fs.writeFileSync(standalonePath, html, 'utf8');
  console.log('Successfully updated standalone.html!');
} else {
  console.error('Could not find const materials in standalone.html');
}
