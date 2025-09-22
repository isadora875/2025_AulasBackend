let variavelGlobal = "Sou global";

function minhaFuncao() {
    let variavelLocal = "Sou Local";
    console.log(variavelGlobal); //Acessa a variável global
    console.log(variavelLocal); //Acessa a variavél local 
}

minhaFuncao();
console.log(variavelGlobal); //Acessa a variavél global
console.log(variavelLocal); //Erro! variavelLocal não existe nesse escopo

