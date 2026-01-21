import type { Clients } from "./clients.model.js";

export class Comptes {
  private client: Clients;
  private numero: string;
  private solde: number;
  constructor(_client: Clients, _numero: string, _solde: number) {
    this.client = _client;
    this.numero = _numero;
    this.solde = _solde;
  }

  depot(montant: number): void {
    this.solde += montant;
    console.log(
      `Dépôt de ${montant} éffectué avec succès.Nouveau solde : ${this.solde}`,
    );
  }
  retrait(montant: number): void {
    if (this.solde > montant) {
      this.solde -= montant;
      console.log(
        `Retrait de ${montant} éffectué avec succès.Nouveau solde : ${this.solde}`,
      );
    } else {
      console.log(`Solde inssifisant : ${this.solde}`);
    }
  }

  consulterSolde(): void {
    console.log(
      `Le solde du compte N°${this.numero} du client ${this.client.nom} est ${this.solde}`,
    );
  }
}
