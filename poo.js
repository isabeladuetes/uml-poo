class Personagem {
    #vida; 
    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.#vida = 100;
    }

    receberDano(valor) {
        this.#vida -= valor;
        if (this.#vida < 0) {
            this.#vida = 0;
            return `${this.nome} levou ${valor} de dano mágico e não resistiu. HP: ${this.#vida}.`;
        } else {
            return `${this.nome} sentiu ${valor} de dano! HP: ${this.#vida}.`;
        }
    }

    exibirStatus() {
        if (this.#vida <= 0) {
            return `${this.nome} foi derrotado e morto! HP: ${this.#vida}.`;
        } else {
            return `${this.nome} ainda vive! HP: ${this.#vida}.`;
        }
    }
}

class Guerreiro extends Personagem {
    constructor(nome, ataque, forca) {
        super(nome, ataque);
        this.forca = forca;
    }

    atacar(inimigo) {
        let danoTotal = this.poderDeAtaque + this.forca;
        console.log(`${this.nome} atacou seu alvo com um golpe de espada!`);
        inimigo.receberDano(danoTotal);
    }
}

class Mago extends Personagem {
    constructor(nome, ataque, magia) {
        super(nome, ataque);
        this.magia = magia;
    }

    atacar(inimigo) {
        const danoTotal = this.poderDeAtaque + this.magia * 3;
        console.log(`${this.nome} atacou seu alvo com um golpe de mágica poderosa!`);
        inimigo.receberDano(danoTotal);
    }
}

// Personagens
const guerreiro = new Guerreiro('Marcelo, o soldado', 50, 20);
const mago = new Mago('Fabrício, o poder do mal', 15, 18);

// Consoles
console.log(mago.exibirStatus());
console.log(guerreiro.exibirStatus());

console.log('------');

// Guerreiro ataque
guerreiro.atacar(mago);
console.log(mago.exibirStatus());

// Mago ataques
mago.atacar(guerreiro);
console.log(guerreiro.exibirStatus());

// Fim
console.log('------');
console.log(mago.exibirStatus());
console.log(guerreiro.exibirStatus());
