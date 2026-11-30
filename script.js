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
// C) SIMULADOR DE INVESTIMENTOS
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

    for (let i = 1; i <= meses; i++) {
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
// D) DIVISOR DE DESPESAS (ENTREGA 2: ARRAYS E OBJETOS)
// ============================================================

function calcularTotalDespesas(listaDespesas) {
    let total = 0;
    for (let i = 0; i < listaDespesas.length; i++) {
        total += listaDespesas[i].valor;
    }
    return total;
}

function gerarDetalhamentoDespesas(listaDespesas) {
    let texto = "";
    for (let i = 0; i < listaDespesas.length; i++) {
        texto += `- ${listaDespesas[i].descricao}: R$ ${listaDespesas[i].valor.toFixed(2)}\n`;
    }
    return texto;
}

function executarDivisorDespesas() {
    const despesas = [];
    let continuar = true;

    while (continuar) {
        const descricao = prompt("Digite a descrição da despesa (ex: Almoço, Mercado):");

        if (descricao === null) {
            // Se o usuário clicar em Cancelar na primeira janela, sai do loop
            break;
        }

        if (descricao.trim() === "") {
            alert("Erro: A descrição da despesa não pode ficar vazia.");
            continue;
        }

        const entradaValor = prompt(`Digite o valor para "${descricao}" (R$):`);
        
        if (entradaValor === null) {
            break;
        }

        // Troca vírgula por ponto antes de converter para número
        const valor = parseFloat(entradaValor.replace(",", "."));

        if (isNaN(valor) || valor <= 0) {
            alert("Erro: O valor da despesa deve ser maior que zero.");
            continue;
        }

        // Adiciona o objeto ao array
        despesas.push({
            descricao: descricao.trim(),
            valor: valor
        });

        // Pergunta se deseja continuar (OK = Sim, Cancelar = Não)
        continuar = confirm("Despesa adicionada!\n\nClique em OK para adicionar OUTRA despesa.\nClique em CANCELAR para finalizar e calcular.");
    }

    if (despesas.length === 0) {
        alert("Nenhuma despesa foi cadastrada.");
        return;
    }

    const totalDespesas = calcularTotalDespesas(despesas);
    const entradaPessoas = prompt(`Total acumulado: R$ ${totalDespesas.toFixed(2)}\nQuantas pessoas vão dividir a conta?`);
    const qtdPessoas = parseInt(entradaPessoas);

    if (isNaN(qtdPessoas) || qtdPessoas <= 0) {
        alert("Erro: A quantidade de pessoas deve ser maior que zero.");
        return;
    }

    const valorPorPessoa = totalDespesas / qtdPessoas;
    const detalhamento = gerarDetalhamentoDespesas(despesas);

    alert(
        `--- RESUMO DA DIVISÃO DE DESPESAS ---\n\n` +
        `Detalhamento:\n${detalhamento}\n` +
        `Total das despesas: R$ ${totalDespesas.toFixed(2)}\n` +
        `Quantidade de pessoas: ${qtdPessoas}\n` +
        `Valor por pessoa: R$ ${valorPorPessoa.toFixed(2)}`
    );
}