let nome = "Ana";

function mostrarNome() {
    let nome = "Carlos";
    console.log(nome); // ?
}

mostrarNome();
console.log(nome); 
// será impresso carlos e ana
 // A função cria uma variável local que sobrescreve a global dentro dela.Fora da função, só existe a variável **global** `nome = "Ana"`.
// não ocorre nenhuma modificação com o let

