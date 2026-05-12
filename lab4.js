function verificar(){

    let valorUsuario = Number(document.getElementById("numero").value);

    let numeroAleatorio = Math.floor(Math.random() * 11);

    let resultado = document.getElementById("resultado");

    if (valorUsuario < 0 || valorUsuario > 10) {

    resultado.innerHTML =
    "Digite um número entre 0 e 10";

    return;
}

if(valorUsuario == numeroAleatorio){

    resultado.innerHTML = 
    "Parabéns! Você acertou o número " + numeroAleatorio;

    resultado.style.color = "green";

}
else if(valorUsuario > numeroAleatorio){

    resultado.innerHTML = 
    "Errou! O número gerado foi menor: " + numeroAleatorio;

    resultado.style.color = "red";

    document.getElementById("pagina")
    .style.setProperty("background-color", "red");
}
else{

    resultado.innerHTML = 
    "Errou! O número gerado foi maior: " + numeroAleatorio;

    resultado.style.color = "red";

    document.getElementById("pagina")
    .style.setProperty("background-color", "red");
}

}