let idade = 30;

if (true) {
    let idade = 30;
    console.log("Dentro do bloco:", idade); // 30
}

console.log("Fora do bloco:", idade); // 25

// a variavel a) é global 
// let tem escopo de bloco a variável criada dentro do if {} 
//var tem escopo de função (ou global)  o bloco if não cria um novo escopo.

