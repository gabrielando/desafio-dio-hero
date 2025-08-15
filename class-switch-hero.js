class hero{
  constructor(nome, idade, tipo){
    this.nome = nome
    this.idade = idade
    this.tipo = tipo
  }
  attack(){
    let ataque  

    switch(this.tipo){
      case "Guerreiro":
        ataque = "Espada Mea Culpa"
        break;
      case "Mago":
        ataque = "Feitiço de Fogo"
        break;
      case "Monge":
        ataque = "Punho Pacifista"    
        break;
      case "Ninja":
        ataque = "Shuriken Peçonhenta"
        break;
      default:
          console.log(`O ${this.tipo} chamado de ${this.nome}, que tem aproximadamente ${this.idade} anos, não atacou pois é da paz!`);
          return
    }
       console.log(`O ${this.tipo} chamado de ${this.nome}, que tem aproximadamente ${this.idade} anos, atacou seu oponente usando ${ataque}.`)
  }
}

let knight = new hero ("Espadachim Penitente", 300, "Guerreiro")
let magic = new hero ("Shang Tsung", 1500, "Mago")
let monk = new hero ("Coen", 80, "Monge")
let shinobi = new hero ("Naruto", 31, "Ninja")
let paz = new hero ("NoProblem", 20, "Pacifista")

knight.attack()