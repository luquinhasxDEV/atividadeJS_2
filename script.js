function multiplos(){
    let multiplo3 ="";
    for(let i=0; i<=100; i++){
        if(i%3 == 0){
            multiplo3+=i +", ";
        }
    }
    alert(multiplo3);
}

function quadrado(){
    let n1 = parseInt(prompt("Digite um numero: "));
    let result;
    result = n1*n1;

    alert("O quadrado de "+n1+" é: "+result);
}

function caracteres(){
    let string = prompt("Digite a palavra: ");
    alert(string.length);
}

function positivo(){
    let n1 = parseInt(prompt("Digite um numero: "));
    if(n1>0){
        alert("O numero é Positivo.");
    }
    if(n1<0){
        alert("O numero é Negativo.");
    }if(n1==0){
        alert("O numero é Zero.");
    } 
}

function maiornumero(){
    let n1 = parseInt(prompt("Digite o primeiro numero: "));
    let n2 = parseInt(prompt("Digite o segundo numero: "));
    if(n1>n2){
        alert("O maior numero é: "+n1);
    }else{
        alert("O maior numero é: "+n2);
    }
}

function consoantes(){
    let str = prompt("Digite uma palavra: ").toLocaleLowerCase()
    let consoante=0;
    for(let i=0; i<=str.length-1; i++){
        if(str[i]!=='a' && str[i]!=='e' && str[i]!=='i' && str[i]!=='o' && str[i]!=='u'){
            consoante++;
        }    
    }
    alert("O numeros de consoantes na palavra é: "+consoante);
}

function divisores(){
    let n1 = parseInt(prompt("Digite um numero: "))
    let div="";
    for(let i=1; i<=n1; i++){
        if(n1%i==0){
            div+=(" "+i+",");
        }
    }
    alert("Os divisores de "+n1+" são: "+div)
}

function binario(){
    let n1 = parseFloat(prompt("Digite um numero: "))
    let numBinario = n1.toString(2)
    
    alert(numBinario)
}

function media(){
    let n1 = parseInt(prompt("Digite o primeiro numero: "))
    let n2 = parseInt(prompt("Digite o segundo numero: "))
    let n3 = parseInt(prompt("Digite o terceiro numero: "))
    let numeros = [n1, n2, n3];
    let media = (n1+n2+n3)/3
    alert(media)
}

function palavralonga() {
    let texto = prompt("Digite uma frase:");

    let palavras = texto.split(" ");
    let maiorPalavra = "";

    for (let palavra of palavras) {
        if (palavra.length > maiorPalavra.length) {
            maiorPalavra = palavra;
        }
    }

    alert("Palavra mais longa: " + maiorPalavra);
}

function arraycresc() {
    let entrada = prompt("Digite números separados por espaço:");
    if (!entrada) return;

    let array = entrada.split(" ").map(Number);

    for (let i = 0; i < array.length - 1; i++) {
        if (array[i] > array[i + 1]) {
            alert("O array NÃO está ordenado.");
            return;
        }
    }

    alert("O array está ordenado!");
}

function cifra(){
    let s = prompt("Digite uma frase: ");
    let a = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',];
    let c = ['d', 'é', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', 'a', 'b', 'c',];
    let msg="";
    for(let i = 0; i<=s.length-1; i++){
        if(s[i]==" "){
            msg+=" "
        }
        for(let j = 0; j=a.length-1; j++){
            if(s[i]==a[j]){
                msg+=c[j]
            }
        }
    }
    alert("A cripitografia da frase é: "+msg)
}