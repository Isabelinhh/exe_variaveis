function testeEscopo() {
    var a = 10;
    
    if (true) {
        let b = 20;
        console.log(a); // ? 10
        console.log(b); // ? 20
    }
    console.log(a); // ? 10
}
testeEscopo();
// a variavel deu indefinido porque a varieval dever ser declarada antes do if 
// a variavel b é um variavel local 