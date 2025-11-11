const dataUsers = [
  {
    id: 1,
    name: "Laura Martínez",
    image: "https://picsum.photos/200/300",
    description:
      "Psicóloga cognitivo-conductual especializada en trastornos de ansiedad y depresión.",
  },
  {
    id: 2,
    name: "Carlos Gómez",
    image: "https://picsum.photos/200/300",
    description:
      "Desarrollador front-end apasionado por la accesibilidad y la experiencia de usuario.",
  },
  {
    id: 3,
    name: "María Fernández",
    image: "https://picsum.photos/200/300",
    description:
      "Diseñadora gráfica centrada en identidad visual y comunicación emocional.",
  },
  {
    id: 4,
    name: "Javier López",
    image: "https://picsum.photos/200/300",
    description:
      "Investigador en neurociencia cognitiva, con interés en los procesos de toma de decisiones.",
  },
  {
    id: 5,
    name: "Elena Ruiz",
    image: "https://picsum.photos/200/300",
    description:
      "Terapeuta ocupacional con experiencia en programas de rehabilitación emocional.",
  },
];

export default dataUsers;

const sumNums = (num1, num2) => {
  return num1 + num2;
};

const sayMyName = (name) => {
  return `Hola ${name}!`;
};

sumNums(219287389213, 1289123213);
sayMyName("Alex"); // Hola Alex
sayMyName("Sergio"); // Hola Sergio
