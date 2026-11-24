// Função principal com switch para selecionar a ferramenta
function iniciarSistema(opcao) {
    switch (opcao) {
        case '1':
            executarCalculadoraDescontos();
            break;
        case '2':
            executarCalculadoraParcelas();
            break;
        case '3':
            executarSimuladorInvestimentos();
            break;
        case '4':
            executarDivisorDespesas();
            break;
        default:
            alert("Opção inválida! Por favor, escolha uma ferramenta válida.");
    }
}

// ============================================================
// A) CALCULADORA DE DESCONTOS
// ============================================================
function calcularDesconto(preco, percentual) {
    const valorEconomizado = preco * (percentual / 100);
    const precoFinal = preco - valorEconomizado;
    return { valorEconomizado, precoFinal };
}

function executarCalculadoraDescontos() {
    const precoOriginal = parseFloat(prompt("Digite o preço original do produto (R$):"));
    const percentualDesconto = parseFloat(prompt("Digite o percentual de desconto (%):"));

    // Validação de dados
    if (isNaN(precoOriginal) || precoOriginal <= 0 || isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
        alert("Erro: Por favor, insira valores válidos (preço maior que zero e desconto entre 0 e 100%).");
        return;
    }

    const resultado = calcularDesconto(precoOriginal, percentualDesconto);

    alert(
        `--- RESULTADO DO DESCONTO ---\n` +
        `Preço original: R$ ${precoOriginal.toFixed(2)}\n` +
        `Desconto aplicado: ${percentualDesconto}%\n` +
        `Valor economizado: R$ ${resultado.valorEconomizado.toFixed(2)}\n` +
        `Preço final: R$ ${resultado.precoFinal.toFixed(2)}`
    );
}

// ============================================================
// B) CALCULADORA DE PARCELAS
// ============================================================
function calcularParcela(valorTotal, qtdParcelas) {
    return valorTotal / qtdParcelas;
}

function executarCalculadoraParcelas() {
    const valorCompra = parseFloat(prompt("Digite o valor total da compra (R$):"));
    const parcelas = parseInt(prompt("Digite a quantidade de parcelas:"));

    // Validação de dados
    if (isNaN(valorCompra) || valorCompra <= 0 || isNaN(parcelas) || parcelas <= 0) {
        alert("Erro: Valor da compra ou quantidade de parcelas inválida! Ambos devem ser maiores que zero.");
        return;
    }

    const valorParcela = calcularParcela(valorCompra, parcelas);

    alert(
        `--- RESULTADO DO PARCELAMENTO ---\n` +
        `Valor total da compra: R$ ${valorCompra.toFixed(2)}\n` +
        `Quantidade de parcelas: ${parcelas}x sem juros\n` +
        `Valor de cada parcela: R$ ${valorParcela.toFixed(2)}`
    );
}

// ============================================================
// C) SIMULADOR DE INVESTIMENTOS (Utiliza laço FOR)
// ============================================================
function executarSimuladorInvestimentos() {
    const valorInicial = parseFloat(prompt("Digite o valor inicial do investimento (R$):"));
    const aporteMensal = parseFloat(prompt("Digite o valor do aporte mensal (R$):"));
    const taxaMensal = parseFloat(prompt("Digite a taxa de rendimento mensal (%):"));
    const meses = parseInt(prompt("Digite o período do investimento (em meses):"));

    if (isNaN(valorInicial) || valorInicial < 0 || isNaN(aporteMensal) || aporteMensal < 0 || isNaN(taxaMensal) || taxaMensal < 0 || isNaN(meses) || meses <= 0) {
        alert("Erro: Por favor, preencha todos os campos com valores numéricos válidos.");
        return;
    }

    let saldoAcumulado = valorInicial;
    const taxaDecimal = taxaMensal / 100;

    // Estrutura de repetição FOR exigida
    for (let i = 1; i <= meses; i++) {
        // Primeiro aplica o rendimento sobre o saldo atual, depois soma o aporte ao final do mês
        saldoAcumulado = saldoAcumulado + (saldoAcumulado * taxaDecimal) + aporteMensal;
    }

    const totalInvestido = valorInicial + (aporteMensal * meses);
    const rendimentoObtido = saldoAcumulado - totalInvestido;

    alert(
        `--- RESULTADO DA SIMULAÇÃO (${meses} meses) ---\n` +
        `Total investido: R$ ${totalInvestido.toFixed(2)}\n` +
        `Rendimento obtido: R$ ${rendimentoObtido.toFixed(2)}\n` +
        `Saldo final: R$ ${saldoAcumulado.toFixed(2)}`
    );
}

// ============================================================
// D) DIVISOR DE DESPESAS (Utiliza laço DO...WHILE)
// ============================================================
function executarDivisorDespesas() {
    let totalDespesas = 0;
    let valorDigitado;

    // Estrutura de repetição DO...WHILE exigida
    do {
        valorDigitado = parseFloat(prompt("Digite o valor da despesa (ou digite 0 para encerrar e calcular):"));

        if (isNaN(valorDigitado) || valorDigitado < 0) {
            alert("Valor inválido! Digite um número positivo ou 0 para sair.");
        } else if (valorDigitado > 0) {
            totalDespesas += valorDigitado;
        }
    } while (valorDigitado !== 0);

    if (totalDespesas === 0) {
        alert("Nenhuma despesa foi registada.");
        return;
    }

    const qtdPessoas = parseInt(prompt(`Total acumulado: R$ ${totalDespesas.toFixed(2)}\nQuantas pessoas vão dividir a conta?`));

    if (isNaN(qtdPessoas) || qtdPessoas <= 0) {
        alert("Erro: A quantidade de pessoas deve ser maior que zero.");
        return;
    }

    const valorPorPessoa = totalDespesas / qtdPessoas;

    alert(
        `--- DIVISÃO DE DESPESAS ---\n` +
        `Total das despesas: R$ ${totalDespesas.toFixed(2)}\n` +
        `Quantidade de pessoas: ${qtdPessoas}\n` +
        `Valor por pessoa: R$ ${valorPorPessoa.toFixed(2)}`
    );
}