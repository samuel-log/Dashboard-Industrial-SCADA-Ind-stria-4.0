// Variável para controle do desafio extra
let tempoPerigo = 0;
let painelBloqueado = false;

/*
====================================
VALIDAR ACESSO
====================================
*/
function validarAcesso() {

    const nomeOperador =
        document.getElementById("nomeOperador").value;

    const mensagem =
        document.getElementById("mensagemAcesso");

    const painel =
        document.getElementById("painelPrincipal");

    if (nomeOperador.trim() === "") {

        mensagem.textContent =
            "Erro: Informe o nome do operador.";

        mensagem.className = "erro";

        return;
    }

    mensagem.textContent =
        `Bem-vindo, ${nomeOperador}!`;

    mensagem.className = "";

    painel.classList.remove("oculto");

    gerarListaMaquinas();

    monitorarSensor();
}

/*
====================================
GERAR LISTA DE MÁQUINAS
USANDO FOR
====================================
*/
function gerarListaMaquinas() {

    const select =
        document.getElementById("listaMaquinas");

    select.innerHTML =
        '<option value="">Selecione...</option>';

    const maquinas = [
        "Prensa 1",
        "Torno 2",
        "CNC 3",
        "Esteira 4",
        "Robô 5"
    ];

    for (let i = 0; i < maquinas.length; i++) {

        let option =
            document.createElement("option");

        option.value = maquinas[i];
        option.textContent = maquinas[i];

        select.appendChild(option);
    }

    select.addEventListener("change", function () {
        verificarStatus(this.value);
    });
}

/*
====================================
SWITCH - STATUS DAS MÁQUINAS
====================================
*/
function verificarStatus(maquina) {

    const status =
        document.getElementById("statusMaquina");

    switch (maquina) {

        case "Prensa 1":
            status.textContent =
                "Em operação.";
            break;

        case "Torno 2":
            status.textContent =
                "Manutenção necessária.";
            break;

        case "CNC 3":
            status.textContent =
                "Desligada.";
            break;

        case "Esteira 4":
            status.textContent =
                "Operando normalmente.";
            break;

        case "Robô 5":
            status.textContent =
                "Aguardando calibração.";
            break;

        default:
            status.textContent =
                "Selecione uma máquina.";
    }
}

/*
====================================
SENSOR TÉRMICO
====================================
*/
function monitorarSensor() {

    if (window.sensorIniciado) return;

    window.sensorIniciado = true;

    setInterval(() => {

        if (painelBloqueado) return;

        const temperatura =
            Math.floor(Math.random() * 121);

        const visor =
            document.getElementById("temperatura");

        const situacao =
            document.getElementById("situacaoSensor");

        visor.textContent =
            temperatura + "°C";

        visor.className = "";

        /*
        CASCATA LÓGICA
        */

        if (temperatura < 50) {

            visor.classList.add("normal");

            situacao.textContent =
                "Normal";

            tempoPerigo = 0;

        }
        else if (temperatura <= 80) {

            visor.classList.add("alerta");

            situacao.textContent =
                "Alerta";

            tempoPerigo = 0;

        }
        else {

            visor.classList.add("perigo");

            situacao.textContent =
                "PERIGO - SUPERAQUECIMENTO";

            /*
            DESAFIO EXTRA
            */
            if (temperatura > 95) {

                tempoPerigo++;

                if (tempoPerigo >= 5) {

                    painelBloqueado = true;

                    alert(
                        "PARADA DE EMERGÊNCIA ATIVADA!"
                    );

                    document.getElementById(
                        "listaMaquinas"
                    ).disabled = true;
                }

            } else {

                tempoPerigo = 0;
            }
        }

    }, 1000);
}