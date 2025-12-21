const campos = {
    nome: document.getElementById("nome"),
    cep: document.getElementById("cep"),
    rua: document.getElementById("rua"),
    bairro: document.getElementById("bairro"),
    cidade: document.getElementById("cidade"),
    estado: document.getElementById("estado")
};

async function buscarCEP(cep) {
    const cepLimpo = cep.replace(/\D/g, "");
    if (cepLimpo.length !== 8) return;

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        const data = await response.json();

        if (data.erro) {
            alert("CEP não encontrado");
            return;
        }

        campos.rua.value = data.logradouro;
        campos.bairro.value = data.bairro;
        campos.cidade.value = data.localidade;
        campos.estado.value = data.uf;

        salvarDados();
    } catch (erro) {
        console.error("Erro ao buscar CEP", erro);
    }
}

campos.cep.addEventListener("input", () => {
    buscarCEP(campos.cep.value);
});

function salvarDados() {
    const dados = {
        nome: campos.nome.value,
        cep: campos.cep.value,
        rua: campos.rua.value,
        bairro: campos.bairro.value,
        cidade: campos.cidade.value,
        estado: campos.estado.value
    };

    localStorage.setItem("cadastroUsuario", JSON.stringify(dados));
}

Object.values(campos).forEach(campo => {
    campo.addEventListener("input", salvarDados);
});

function restaurarDados() {
    const dadosSalvos = localStorage.getItem("cadastroUsuario");
    if (!dadosSalvos) return;

    const dados = JSON.parse(dadosSalvos);
    Object.keys(dados).forEach(chave => {
        campos[chave].value = dados[chave];
    });
}

restaurarDados();