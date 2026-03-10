function createRequest() {
    return new XMLHttpRequest(); // Adicionado 'new' para instanciar o objeto
}

function configuraRequestParaCalculoImc(request, callback) {
    request.onreadystatechange = callback; 
    request.open('POST', 'http://localhost:3000/api/calculate');
    request.setRequestHeader('Content-Type', 'application/json');
}

function capturaDadosForm() {
    // Selecionando pelos IDs corretos conforme seu HTML
    var inputPeso = document.querySelector('#peso');
    var inputAltura = document.querySelector('#altura');
    
    // Convertendo texto para número decimal
    var height = parseFloat(inputAltura.value);
    var weight = parseFloat(inputPeso.value);

    return { height, weight };
}

function renderImc(person) {
    var spanImc = document.querySelector('#resultado-imc');
    // person.imc vem da API. Se for um número, formatamos com 2 casas decimais
    var valorImc = typeof person.imc === 'number' ? person.imc.toFixed(2) : person.imc;
    spanImc.innerHTML = valorImc + " - " + person.imcDescription;
}

window.onload = function() {
    var btn = document.querySelector('#btn-calcular');

    btn.addEventListener('click', function () {
        var dados = capturaDadosForm();
        var req = createRequest();

        configuraRequestParaCalculoImc(req, function () {
            if (req.readyState === 4) { // Requisição finalizada
                if (req.status === 200) { // Sucesso (OK)
                    var resposta = JSON.parse(req.responseText);
                    renderImc(resposta);
                } else {
                    console.error("Erro na comunicação com a API.");
                }
            }
        });

        req.send(JSON.stringify(dados));
    });

    // Estado inicial ao carregar a página
    renderImc({ imc: 0.00, imcDescription: 'não calculado' });
};