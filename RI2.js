function Cliente (nome,telefoneCelular,email,endereco) {
    this.nome = nome
    this.telefoneCelular = telefoneCelular
    this.email = email
    this.endereco = endereco

    this.informações= function() {
        console.log("------------------------");
        console.log("Informações do Cliente:");
        console.log(this.nome);
        console.log("------------------------");
        console.log("------------------------");
        console.log("Telefone:");
        console.log("DDD:", this.telefoneCelular.getDdd());
        console.log("Número:", this.telefoneCelular.getNumero());
        console.log("------------------------");
        console.log("Endereço:");
        console.log("Rua:", this.endereco.getRua());
        console.log("Número:", this.endereco.getEnderecoNumero());
        console.log("Cidade:", this.endereco.getCidade());
        console.log("Estado:", this.endereco.getEstado());
        console.log("------------------------");
    }

    this.getNome = () => {
        return this.nome
    }
    this.setNome = (novonome) => {
        return this.nome = novonome
    }
    this.setNomeUpper = () => {
        return this.nome.toUpperCase()
    }
    this.setNomeLower = () => {
        return this.nome.toLowerCase()
    }

    this.getTelefoneCelular = () => {
        return this.enderecoNumero
    }
    this.setTelefoneCelular = (novotelefone) => {
        return this.telefoneCelular = novotelefone
    }

    this.getEmail = () => {
        return this.email
    }
    this.setEmail = (novoemail) => {
        return this.email = novoemail
    }
    this.setEmailUpper = () => {
        return this.email.toUpperCase()
    }
    this.setEmailLower = () => {
        return this.email.toLowerCase()
    }

    this.getEndereco = () => {
        return this.endereco
    }
    this.setEndereco = (novoendereco) => {
        return this.endereco = novoendereco
    }
}

function Telefone (ddd,numero) {
    this.ddd = ddd
    this.numero = numero

    this.getDdd = () => {
        return this.ddd
    }
    this.setDdd = (novoddd) => {
        return this.ddd = novoddd
    }

    this.getNumero = () => {
        return this.numero
    }
    this.setNumero = (novonumero) => {
        return this.numero = novonumero
    }
}

function Endereço (rua,enderecoNumero,cidade,estado){
    this.rua = rua
    this.enderecoNumero = enderecoNumero
    this.cidade = cidade
    this.estado = estado

    this.getRua = () => {
        return this.rua
    }
    this.setRua = (novorua) => {
        return this.rua = novorua
    }

    this.getEnderecoNumero = () => {
        return this.enderecoNumero
    }
    this.setEnderecoNumero = (novoendereconumero) => {
        return this.enderecoNumero = novoendereconumero
    }

    this.getCidade = () => {
        return this.cidade
    }
    this.setCidade = (novocidade) => {
        return this.cidade = novocidade
    }

    this.getEstado = () => {
        return this.estado
    }
    this.setEstado = (novoestado) => {
        return this.estado = novoestado
    }
}

let telefone = new Telefone ('11','777777777')
let endereco = new Endereço ('SP','São José dos Campos','Parque industrial','400')
let vinicius = new Cliente ('Vinicius da Silva Leite',telefone,'viniciusemail@app.com',endereco)

let telefone2 = new Telefone ('11','777777777')
let endereco2 = new Endereço ('SP','São José dos Campos','Centro','500')
let henry = new Cliente ('Henry Tilto',telefone,'miguelemail@app.com',endereco)

let telefone3 = new Telefone ('11','888888888')
let endereco3 = new Endereço ('SP','São José dos Campos','Vila Industrial','600')
let miguel = new Cliente ('Miguel Tomilho',telefone,'henryemail@app.com',endereco)

ListaClientes = [vinicius,henry,miguel]

var ordenadar = (ListaClientes) => {
    ListaClientes.sort(function(x,y) {
        if (x.nome > y.nome) {
            return 1
        }
        if (x.nome < y.nome){
            return -1
        }
        return 0
        });
    }

ordenadar(ListaClientes)
for(cliente of ListaClientes){
    cliente.informações()
}