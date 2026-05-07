// Pega os elementos do HTML
const form = document.getElementById("formComentario");
const lista = document.getElementById("listaComentarios");

// Só cria comentários iniciais se não existir
if (!localStorage.getItem("comentarios")) {
    localStorage.setItem("comentarios", JSON.stringify([
        { nome: "João", mensagem: "Filme incrível!" },
        { nome: "Maria", mensagem: "Muito bom!" },
        { nome: "Carlos", mensagem: "Melhor filme!" }
    ]));
}

// Pega comentários do localStorage
let comentarios = JSON.parse(localStorage.getItem("comentarios"));

// Mostra comentários na tela
function mostrarComentarios() {
    lista.innerHTML = ""; // Limpa lista
    
    comentarios.forEach(c => {
        const div = document.createElement("div");
        div.className = "comentario";
        div.innerHTML = `<strong>${c.nome}</strong>: ${c.mensagem}`;
        lista.appendChild(div);
    });
}

// Quando enviar o formulário
form.addEventListener("submit", (e) => {
    e.preventDefault(); // Não recarrega página
    
    const nome = document.getElementById("nome").value;
    const msg = document.getElementById("mensagem").value;
    
    // Adiciona novo comentário
    comentarios.push({ nome, mensagem: msg });
    
    // Salva no localStorage
    localStorage.setItem("comentarios", JSON.stringify(comentarios));
    
    // Limpa formulário e atualiza tela
    form.reset();
    mostrarComentarios();
});

// Carrega comentários quando abre página
mostrarComentarios();