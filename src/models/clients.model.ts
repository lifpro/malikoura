export class Clients {
  numero: number;
  nom: string;
  telephone: string;
  adresse: string;
  constructor(
    _numero: number,
    _nom: string,
    _telephone: string,
    _adresse: string,
  ) {
    this.numero = _numero;
    this.nom = _nom;
    this.telephone = _telephone;
    this.adresse = _adresse;
  }
  afficher(): void {
    console.log(
      `${this.numero}|${this.nom}|${this.telephone}|${this.adresse}|`,
    );
  }
}
