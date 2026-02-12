// Verifica se já existe usuário salvo
window.onload = function() {
    const nome = localStorage.getItem("nome");
    if(nome){
        iniciarSistema(nome);
    }
}

function entrar(){
    const nome = document.getElementById("nome").value;
    if(nome === ""){
        alert("Digite seu nome");
        return;
    }

    localStorage.setItem("nome", nome);
    iniciarSistema(nome);
}

function iniciarSistema(nome){
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
    document.getElementById("boasVindas").innerText = "Bem-vindo, " + nome;
    carregarAgendamentos();
}

function sair(){
    localStorage.removeItem("nome");
    location.reload();
}

function mostrar(tela){
    document.querySelectorAll(".tela").forEach(el => el.classList.add("hidden"));
    document.getElementById(tela).classList.remove("hidden");
}

function agendar(){
    const data = document.getElementById("data").value;
    const hora = document.getElementById("hora").value;
    const servico = document.getElementById("servico").value;

    if(!data || !hora){
        alert("Preencha todos os campos");
        return;
    }

    const agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];
    agendamentos.push({data, hora, servico});
    localStorage.setItem("agendamentos", JSON.stringify(agendamentos));

    carregarAgendamentos();
}

function carregarAgendamentos(){
    const lista = document.getElementById("listaAgendamentos");
    const adminLista = document.getElementById("adminLista");

    lista.innerHTML = "";
    adminLista.innerHTML = "";

    const agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];

    agendamentos.forEach(a => {
        const item = document.createElement("li");
        item.innerText = `${a.data} - ${a.hora} - ${a.servico}`;
        lista.appendChild(item);

        const itemAdmin = document.createElement("li");
        itemAdmin.innerText = `${a.data} - ${a.hora} - ${a.servico}`;
        adminLista.appendChild(itemAdmin);
    });
}
