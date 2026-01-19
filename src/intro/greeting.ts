import { format } from "date-fns";
import { fr } from "date-fns/locale";
function greet(name: string): void {
  const d = format(new Date(), "EEEE dd MMMM HH:mm", { locale: fr });
  console.log(`Hello ${name}, on est le ${d} `);
  return;
}
greet("Fatim");
greet("Moustapha");
