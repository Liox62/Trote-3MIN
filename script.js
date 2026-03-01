function verificarSenha() {
    var senhaDigitada = document.getElementById("senha").value;
    var mensagem = document.getElementById("mensagem");
    var botao = document.querySelector("button");

    var senhaFormatada = senhaDigitada.replace(/\s/g, "").toLowerCase();

    if (senhaFormatada === "minimpera") {
        mensagem.innerHTML = "🎉 TROTE LIBERADO 🎉";
        mensagem.style.color = "#00ff88";

        botao.classList.add("success");
        setTimeout(() => botao.classList.remove("success"), 2400); 
    } else {
        mensagem.innerHTML = "❌ Senha incorreta!";
        mensagem.style.color = "red";

        botao.classList.add("error");
        setTimeout(() => botao.classList.remove("error"), 500); 

        document.getElementById("senha").value = "";
        document.getElementById("senha").focus();
    }
}