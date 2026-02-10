// variável GLOBAL
let mensagem = "Olá!";

function exibirMensagem() {
    // variável LOCAL
    let mensagemLocal = "Olá, sou a isa!";

    // acessando as duas DENTRO da função
    console.log("Dentro da função:");
    console.log(mensagem);       
    console.log(mensagemLocal);  
}
exibirMensagem();

//exibe a menssagem global e local 
 
