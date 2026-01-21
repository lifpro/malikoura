let tab: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let tabCarre: number[] = tab.map((n) => n * n);
console.log(tabCarre);
// for (let i = 0; i <= tab.length; i++) {
//   if (tab[i] % 2 === 0) {
//     console.log(tab[i]);
//   }
// }
// let tabFiltre: number[] = tab.filter((e) => e % 2 === 0);
// console.log(tabFiltre);

// let tabFind: number = tab.find((e) => e > 5);
// console.log(tabFind);

// let employes: {
//   id: number;
//   nom: string;
//   prenom: string;
//   sexe: string;
//   datenaiss: Date;
//   salaire: number;
// }[] = [
//   {
//     id: 1,
//     nom: "DIARRA",
//     prenom: "Ousmane",
//     sexe: "M",
//     datenaiss: new Date(2014, 8, 1),
//     salaire: 150000,
//   },
//   {
//     id: 2,
//     nom: "COULIBALY",
//     prenom: "Aminata",
//     sexe: "F",
//     datenaiss: new Date(1990, 12, 28),
//     salaire: 200000,
//   },
//   {
//     id: 3,
//     nom: "SISSOKO",
//     prenom: "Ali",
//     sexe: "M",
//     datenaiss: new Date(2000, 1, 1),
//     salaire: 350000,
//   },
//   {
//     id: 4,
//     nom: "KOITA",
//     prenom: "Salimata",
//     sexe: "F",
//     datenaiss: new Date(1960, 4, 22),
//     salaire: 250000,
//   },
//   {
//     id: 5,
//     nom: "KEITA",
//     prenom: "Issa",
//     sexe: "M",
//     datenaiss: new Date(1980, 10, 10),
//     salaire: 230000,
//   },
// ];

// let empFemmes = employes.filter((e) => e.sexe === "F");
// console.log(empFemmes);

// let totalSalaire: number = employes.reduce((s, c) => s + c.salaire, 0);
// console.log(totalSalaire);
