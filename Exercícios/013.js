
//Anônima
const nomeCompleto = function (nome, sobrenome) {
    console.log(`Seja bem vindo, ${nome} ${sobrenome}!`);
}
nomeCompleto("Gabriella,", "Richardes");
nomeCompleto("Matheus", "Nascimento");

//Arrow
const nomeCompleto1 = (nome, sobrenome) => {
    console.log(`Seja bem vindo, ${nome} ${sobrenome}!`);
}
nomeCompleto("Gabriella,", "Richardes");
nomeCompleto("Matheus", "Nascimento");