function calcularPontuacao(missoesConcluidas, missoesFalhadas) {
    return (missoesConcluidas * 10) - (missoesFalhadas * 5);
}

function classificarHeroi(pontos) {
    let classificacao = "";

    if (pontos < 0) {
        classificacao = "Recruta";
    } else if (pontos <= 50) {
        classificacao = "Soldado";
    } else if (pontos <= 100) {
        classificacao = "Veterano";
    } else if (pontos <= 150) {
        classificacao = "Elite";
    } else {
        classificacao = "Lenda";
    }

    return classificacao;
}

// Dados de entrada
let missoesConcluidas = 15;
let missoesFalhadas = 3;

// Processamento
let pontos = calcularPontuacao(missoesConcluidas, missoesFalhadas);
let nivel = classificarHeroi(pontos);

// Saída
console.log(`O herói fez ${pontos} pontos e está classificado como ${nivel}`);
