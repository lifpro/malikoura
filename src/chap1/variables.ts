let age: number = 15;
let user: { name: string; age: number } = {
  name: "Moussa",
  age: 15,
};
let pays: [string, string, number] = ["Mali", "Bamako", 223];

interface User {
  name: string;
  age: number;
}

let u1: User = { name: "DIARRA", age: 27 };

enum SEXE {
  MASCULIN,
  FEMININ,
}
let s: SEXE = SEXE.FEMININ;
