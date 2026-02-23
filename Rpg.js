class Personagem {
    #hp;

    //métodos
    constructor(nome, poderAtaque, hp) {
        this.nome = nome;
        this.poderAtaque = poderAtaque;
        this.#hp = hp;
    }
    receberDano(valor) {
        this.#hp -= valor;
        if (this.#hp <= 0) {
            return `Game Over`;
        }
        return `Dano recebido: ${valor}`;
    }
    exibirStatus() {
        if (this.#hp > 0) {
            return `Seu personagem ta vivo e com ${this.#hp} de vida`
        } else {
            return `Seu Personagem ta morto, Game Over`
        }
    }
}
class Guerreiro extends Personagem{
    constructor(nome, forcaFisica, hp, poderAtaque) {
        super(nome, hp,poderAtaque );
        this.forcaFisica = forcaFisica
    }
    atacar(alvo) {
        const dano = this.poderAtaque + this.forcaFisica
        return `${this.nome} utilizou sua Espada e deu um dano de ${dano} no alvo ${alvo}`
    }

}
class Mago extends Personagem {
    constructor(nome, poderMagico, hp, poderAtaque) {
        super(nome, hp, poderAtaque );
        this.poderMagico = poderMagico;
    }
    atacar(alvo) {
        const dano = this.poderAtaque + (this.poderMagico * 2)
        return `${this.nome} acertou ${alvo}, e sua magia deu ${dano} de dano`
    }
}








const meuMago = new Mago('Patolino', 40, 100, 55)
const meuGuerreiro = new Guerreiro('Julião', 40, 120, 80)
const player = new Personagem('Vitão', 30, 100);

console.log(player.receberDano(20));
console.log(player.exibirStatus())
console.log("-------------------------")
console.log(meuGuerreiro.atacar("Kaikão"))
console.log(meuMago.receberDano(40));
console.log(meuGuerreiro.exibirStatus())
console.log("-------------------------")
console.log(meuMago.atacar('Nunes'))
console.log(meuMago.receberDano(40))
console.log(meuMago.exibirStatus())
