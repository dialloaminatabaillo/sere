// import { Fragment, useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import "./App.css";

// function App() {
//   class Etudiante {
//     constructor(nom, matricule, age, departement, valide) {
//       this.nom = nom;
//       this.matricule = matricule;
//       this.age = age;
//       this.departement = departement;
//       this.valide = valide;
//     }
//       }

//       const infos = `Je suis ${this.nom} mon matricule est ${this.matricule}, j'ai ${this.age} ans, je suis du departement ${this.departement} et ma validation est ${this.valide}`;
//       console.log(infos);
//     }


//   const etudiante1 = new Etudiante("Diallo", "TIC0001", 32, "Telecom", true);

//   const etudiante2 = new Etudiante(
//     "Brigitte",
//     "TIC0002",
//     21,
//     "Genie Info",
//     false
//   );

//   // console.log(etudiante1.nom);

//   // etudiante1.presentation();

//   // console.log(etudiante2.nom);

//   // etudiante2.presentation();

//   // console.log(etudiante1.valider());

//   // console.log(etudiante2.valider());

//   const nombre1 = 102;
//   const nombre2 = "102";
//   const lettre1 = "102";

//   if (nombre2 > nombre1) {
//     console.log(`le nombre ${nombre2} est plus grand que ${nombre1}`);
//   } else if (nombre2 < nombre1) {
//     console.log(`le nombre ${nombre2} est plus petit que ${nombre1}`);
//   } else if (nombre2 === nombre1) {
//     console.log(`le nombre ${nombre2} est identique à ${nombre1}`);
//   } else {
//     // console.log("Fin de programme!");
//   }

//   // for (let index = 0; index < 10; index++) {
//   //   console.log(`Element ----> ${index + 1}`);
//   // }

//   let value = 10;

//   // while (value < 10) {
//   //   console.log(`Element ----> ${value + 1}`);
//   //   value++;
//   // }

//   // do {
//   //   console.log(`Element ----> ${value + 1}`);
//   //   value++;
//   // } while (value < 10);

//   // if (nombre1 === lettre1) {
//   //   console.log("les 2 elements sont identiques.");
//   // }

//   // switch (value) {
//   //   case 10:
//   //     console.log("La valeur est 10");

//   //     break;
//   //   case 20:
//   //     console.log("La valeur est 20");

//   //     break;
//   //   case 30:
//   //     console.log("La valeur est 30");

//   //     break;

//   //   default:
//   //     console.log("Fin de programme.");

//   //     break;
//   // }

//   const listEtudiantes = [
//     {
//       nomComplet: "Aminata Diallo",
//       matricule: "TIC-242",
//       age: 23,
//       departement: "Reseau et Telecom",
//       valide: true,
//     },
//     {
//       nomComplet: "Bintou Djoubaté",
//       matricule: "TIC-988",
//       age: 23,
//       departement: "Miage",
//       valide: false,
//     },
//     {
//       nomComplet: "Brigitte Niassa",
//       matricule: "TIC-300",
//       age: 30,
//       departement: "Genie Info",
//       valide: true,
//     },
//     {
//       nomComplet: "Fatoumata Diallo",
//       matricule: "TIC-210411",
//       age: 24,
//       departement: "Genie Info",
//       valide: false,
//     },
//   ];

//   // console.log(parseInt("2000"));
//   // console.log( typeof 2000);
//   // console.log( typeof "2000");

//   // if (val1) {
//   //   console.log("la valeur est bonne.");
//   // } else {
//   //   console.log("La valeur n'est pas bonne.");
//   // }

//   // const test =
//   //   val1 === true
//   //     ? "la valeur est bonne."
//   //     : val1 === "valider"
//   //     ? "La val1 est une chaine de caratere"
//   //     : "La valeur n'est pas bonne.";

//   // console.log(test);

//   // for (let index = 0; index < listEtudiantes.length ; index++) {
//   //   console.log(listEtudiantes[index].nomComplet.toUpperCase());
//   // }

//   // for (const key in listEtudiantes) {

//   //   const element = listEtudiantes[key];

//   //   console.log(element);

//   // }

//   // listEtudiantes.forEach(item =>{
//   //   console.log(item);

//   // })

//   // const key = "Hello Wolrd!"

//     <>
//       {listEtudiantes.map((etudiante, index) => {
//         return (
//           <div key={index}>
//             <h2>{etudiante.nomComplet}</h2>
//             <h3>{etudiante.age}</h3>
//             <h3>{etudiante.departement}</h3>
//             <h3>{etudiante.matricule}</h3>
//             <h3>{etudiante.valide === true ? "Admise" : "Non admise"}</h3>
//           </div>
//         );
//       })}
//     </>
// export default App;
