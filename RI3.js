class Cliente {
#cpf

constructor(nome, endereco, cpf, telefones = []) {
    this.nome = nome
    this.endereco = endereco
    this.telefones = new Set()
    this.#cpf = cpf

    telefones.forEach(t => this.telefones.add(t))

    this.getNomeMaiusculo = () => this.nome.toUpperCase();
    this.getNomeMinusculo = () => this.nome.toLowerCase();
    this.getEnderecoMaiusculo = () =>`${this.endereco.estado.toUpperCase()}, ${this.endereco.cidade.toUpperCase()}, ${this.endereco.rua.toUpperCase()}, ${this.endereco.numero}`;
    this.getEnderecoMinusculo = () =>`${this.endereco.estado.toLowerCase()}, ${this.endereco.cidade.toLowerCase()}, ${this.endereco.rua.toLowerCase()}, ${this.endereco.numero}`;
}

get pegarCpf() {
    return this.#cpf
}
}

class Telefone {
constructor(ddd, numero) {
this.ddd = ddd
this.numero = numero
}
}

class Endereco {
constructor(estado, cidade, rua, numero) {
this.estado = estado
this.cidade = cidade
this.rua = rua
this.numero = numero

    this.getEstadoMaiusculo = () => this.estado.toUpperCase();
    this.getEstadoMinusculo = () => this.estado.toLowerCase();
    this.getCidadeMaiusculo = () => this.cidade.toUpperCase();
    this.getCidadeMinusculo = () => this.cidade.toLowerCase();
    this.getRuaMaiusculo = () => this.rua.toUpperCase();
    this.getRuaMinusculo = () => this.rua.toLowerCase();
}
}

class Empresa {
#cnpj

constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
    this.endereco = endereco
    this.nomeFantasia = nomeFantasia
    this.razaoSocial = razaoSocial
    this.#cnpj = cnpj
    this.clientes = new Set()
    this.telefones = new Set()

    this.getEnderecoEMaiusculo = () =>`${this.endereco.estado.toUpperCase()}, ${this.endereco.cidade.toUpperCase()}, ${this.endereco.rua.toUpperCase()}, ${this.endereco.numero}`;
    this.getEnderecoEMinusculo = () => `${this.endereco.estado.toLowerCase()}, ${this.endereco.cidade.toLowerCase()}, ${this.endereco.rua.toLowerCase()}, ${this.endereco.numero}`;
    this.getNomeFantasiaMaiusculo = () => this.nomeFantasia.toUpperCase();
    this.getNomeFantasiaMinusculo = () => this.nomeFantasia.toLowerCase();

}

get pegarCnpj() {
    return this.#cnpj
}

detalhe() {
let resultado = `Razão Social: ${this.razaoSocial}\nNome fantasia: ${this.nomeFantasia}\n--------------------\n`;

this.clientes.forEach(cliente => {resultado += `Nome: ${cliente.nome}\n`;
    resultado += `Estado: ${cliente.endereco.estado} cidade: ${cliente.endereco.cidade} rua: ${cliente.endereco.rua} numero: ${cliente.endereco.numero}\n`;
    cliente.telefones.forEach(telefone => {resultado += `ddd: ${telefone.ddd} numero: ${telefone.numero}\n`;
    });
    resultado += `\n--------------------\n`;
});

return resultado;
}

}

let enderecoempresa1 = new Endereco('São Paulo', 'São José dos Campos', 'Rua Sebastião Humel', '123')
let empresa1 = new Empresa('RAZAOTEST', 'EMPRESARAZAO', '987654321', enderecoempresa1)
empresa1.telefones.add(new Telefone('12', '988776655'))
empresa1.telefones.add(new Telefone('11', '911223344'))
empresa1.clientes.add(new Cliente('Lucas',new Endereco('SP', 'São José dos Campos', 'Rua Andromeda', '99'),'48866688890',[new Telefone('12', '955448877'), new Telefone('12', '99448822')]))
empresa1.clientes.add(new Cliente('Mateus',new Endereco('SP', 'Taubaté', 'Rua Lactea', '88'),'58796857687',[new Telefone('12', '987968276'), new Telefone('12', '992837689')]))
empresa1.clientes.add(new Cliente('Murillo',new Endereco('SP', 'Cruzeiro', 'Rua Alpha', '77'),'43867887650',[new Telefone('12', '912367865'), new Telefone('12', '986759203')]))
empresa1.clientes.add(new Cliente('Pedro',new Endereco('SP', 'Queluz', 'Rua Beta', '66'),'48794823467',[new Telefone('12', '944987689'), new Telefone('12', '993459876')]))
empresa1.clientes.add(new Cliente('Luan',new Endereco('SP', 'Queluz', 'Rua Gamma', '55'),'58792857660',[new Telefone('12', '976859283'), new Telefone('12', '985749586')]))

console.log(empresa1.detalhe())