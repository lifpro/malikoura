import { Clients } from "../models/clients.model.js";
import { Comptes } from "../models/comptes.model.js";

let client1 = new Clients(1, "TRAORE", "+22376756789", "Hamdallaye ACI 2000");
let compte1 = new Comptes(client1, "ML001010017890876655324-12", 0);

compte1.depot(50000);
compte1.retrait(60000);
compte1.retrait(20000);
compte1.consulterSolde();
