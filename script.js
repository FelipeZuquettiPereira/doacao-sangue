document.getElementById("DoacaoSangue").addEventListener("submit", function(e){
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let telefone = document.getElementById("telefone").value;
    let idade = document.getElementById("idade").value;
    let peso = document.getElementById("peso").value;
    let tipo_sanguineo = document.getElementById("tipo_sanguineo").value;
    let cidade = document.getElementById("cidade").value;
    let estado = document.getElementById("estado").value;

    let x= nome.split(" ");

    if(nome.split(" ").length < 2) return alert("Por favor, insira seu nome completo");
    if(!email.includes("@")) return alert("Por favor, insira um email válido");
    if(telefone.length < 10) return alert("Por favor, insira um telefone válido");
    if(cidade == "")return alert("Por favor, insira sua cidade");
    if(estado == "")return alert("Por favor, insira seu estado");
    if(tipo_sanguineo == "")return alert("Selecione o seu tipo sanguineo");
    if(peso < 50)return alert("Peso minimo: 50 KG");
    if(idade < 16) return alert("Idade minima: 16 anos");

 document.getElementById("resultado").innerHTML = "Dados enviados com sucesso meu nobre, e seu nome é: "+ nome[0] + x[2];


});