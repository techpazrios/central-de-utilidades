// ============================================================
// UTILITÁRIOS DE FORMATAÇÃO E EXIBIÇÃO NO DOM
// ============================================================
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function exibirMensagem(elemento, html, ehErro = false) {
    elemento.innerHTML = html;
    elemento.classList.add("visivel");
    if (ehErro) {
        elemento.classList.add("erro");
    } else {
        elemento.classList.remove("erro");
    }
}

function limparMensagem(elemento) {
    elemento.innerHTML = "";
    elemento.classList.remove("visivel", "erro");
}

// ============================================================
// NAVEGAÇÃO ENTRE AS FERRAMENTAS (EVENTOS DE CLIQUE)
// ============================================================
const botoesNav = document.querySelectorAll(".nav-btn");
const secoesFerramentas = document.querySelectorAll(".card-ferramenta");

botoesNav.forEach((botao) => {
    botao.addEventListener("click", () => {
        const alvo = botao.dataset.alvo;

        botoesNav.forEach((btn) => btn.classList.remove("ativo"));
        botao.classList.add("ativo");

        secoesFerramentas.forEach((secao) => {
            if (alvo === "todas" || secao.id === alvo) {
                secao.classList.remove("oculta");
            } else {
                secao.classList.add("oculta");
            }
        });
    });
});

// ============================================================
// A) CALCULADORA DE DESCONTOS
// ============================================================
function calcularDesconto(preco, percentual) {
    const valorEconomizado = preco * (percentual / 100);
    const precoFinal = preco - valorEconomizado;
    return { valorEconomizado, precoFinal };
}

const formDesconto = document.getElementById("form-desconto");
const inputPrecoOriginal = document.getElementById("preco-original");
const inputPercentualDesconto = document.getElementById("percentual-desconto");
const resultadoDesconto = document.getElementById("resultado-desconto");

formDesconto.addEventListener("submit", (event) => {
    event.preventDefault();

    const precoOriginal = parseFloat(inputPrecoOriginal.value);
    const percentualDesconto = parseFloat(inputPercentualDesconto.value);

    if (
        isNaN(precoOriginal) ||
        precoOriginal <= 0 ||
        isNaN(percentualDesconto) ||
        percentualDesconto < 0 ||
        percentualDesconto > 100
    ) {
        exibirMensagem(
            resultadoDesconto,
            "<p><strong>Atenção:</strong> informe um preço maior que R$ 0,00 e um percentual de desconto entre 0% e 100%.</p>",
            true
        );
        return;
    }

    const resultado = calcularDesconto(precoOriginal, percentualDesconto);

    exibirMensagem(
        resultadoDesconto,
        `
            <p><strong>Preço original:</strong> ${formatarMoeda(precoOriginal)}</p>
            <p><strong>Desconto aplicado:</strong> ${percentualDesconto}% (${formatarMoeda(resultado.valorEconomizado)})</p>
            <p class="destaque-valor">Preço final: ${formatarMoeda(resultado.precoFinal)}</p>
        `,
        false
    );
});

// ============================================================
// B) CALCULADORA DE PARCELAS
// ============================================================
function calcularParcela(valorTotal, qtdParcelas) {
    return valorTotal / qtdParcelas;
}

const formParcelas = document.getElementById("form-parcelas");
const inputValorCompra = document.getElementById("valor-compra");
const inputQtdParcelas = document.getElementById("qtd-parcelas");
const resultadoParcelas = document.getElementById("resultado-parcelas");

formParcelas.addEventListener("submit", (event) => {
    event.preventDefault();

    const valorCompra = parseFloat(inputValorCompra.value);
    const parcelas = parseInt(inputQtdParcelas.value, 10);

    if (isNaN(valorCompra) || valorCompra <= 0) {
        exibirMensagem(
            resultadoParcelas,
            "<p><strong>Atenção:</strong> informe um valor total da compra maior que R$ 0,00.</p>",
            true
        );
        return;
    }

    if (isNaN(parcelas) || parcelas <= 0 || !Number.isInteger(parcelas)) {
        exibirMensagem(
            resultadoParcelas,
            "<p><strong>Atenção:</strong> quantidade de parcelas inválida! Informe um número inteiro maior ou igual a 1.</p>",
            true
        );
        return;
    }

    const valorParcela = calcularParcela(valorCompra, parcelas);

    exibirMensagem(
        resultadoParcelas,
        `
            <p><strong>Valor total da compra:</strong> ${formatarMoeda(valorCompra)}</p>
            <p><strong>Quantidade de parcelas:</strong> ${parcelas}x sem juros</p>
            <p class="destaque-valor">Valor de cada parcela: ${formatarMoeda(valorParcela)}</p>
        `,
        false
    );
});

// ============================================================
// C) SIMULADOR DE INVESTIMENTOS
// ============================================================
function simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses) {
    let saldoAcumulado = valorInicial;
    const taxaDecimal = taxaMensal / 100;

    for (let i = 1; i <= meses; i++) {
        saldoAcumulado = saldoAcumulado + (saldoAcumulado * taxaDecimal) + aporteMensal;
    }

    const totalInvestido = valorInicial + (aporteMensal * meses);
    const rendimentoObtido = saldoAcumulado - totalInvestido;

    return {
        saldoFinal: saldoAcumulado,
        totalInvestido,
        rendimentoObtido
    };
}

const formInvestimentos = document.getElementById("form-investimentos");
const inputValorInicial = document.getElementById("valor-inicial");
const inputAporteMensal = document.getElementById("aporte-mensal");
const inputTaxaMensal = document.getElementById("taxa-mensal");
const inputPeriodoMeses = document.getElementById("periodo-meses");
const resultadoInvestimentos = document.getElementById("resultado-investimentos");

formInvestimentos.addEventListener("submit", (event) => {
    event.preventDefault();

    const valorInicial = parseFloat(inputValorInicial.value);
    const aporteMensal = parseFloat(inputAporteMensal.value);
    const taxaMensal = parseFloat(inputTaxaMensal.value);
    const meses = parseInt(inputPeriodoMeses.value, 10);

    if (
        isNaN(valorInicial) ||
        valorInicial < 0 ||
        isNaN(aporteMensal) ||
        aporteMensal < 0 ||
        isNaN(taxaMensal) ||
        taxaMensal < 0 ||
        isNaN(meses) ||
        meses <= 0
    ) {
        exibirMensagem(
            resultadoInvestimentos,
            "<p><strong>Atenção:</strong> preencha investimento inicial, aporte e taxa com valores iguais ou maiores que zero, e período de pelo menos 1 mês.</p>",
            true
        );
        return;
    }

    const simulacao = simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses);

    exibirMensagem(
        resultadoInvestimentos,
        `
            <p><strong>Período simulado:</strong> ${meses} ${meses === 1 ? "mês" : "meses"}</p>
            <p><strong>Total investido:</strong> ${formatarMoeda(simulacao.totalInvestido)}</p>
            <p><strong>Rendimento obtido:</strong> ${formatarMoeda(simulacao.rendimentoObtido)}</p>
            <p class="destaque-valor">Saldo final: ${formatarMoeda(simulacao.saldoFinal)}</p>
        `,
        false
    );
});

// ============================================================
// D) DIVISOR DE DESPESAS (ARRAYS, OBJETOS E ATUALIZAÇÃO NO DOM)
// ============================================================
const despesas = [];

const formAdicionarDespesa = document.getElementById("form-adicionar-despesa");
const inputDescricaoDespesa = document.getElementById("descricao-despesa");
const inputValorDespesa = document.getElementById("valor-despesa");
const listaDespesasEl = document.getElementById("lista-despesas");
const inputQtdPessoas = document.getElementById("qtd-pessoas");
const resultadoDespesas = document.getElementById("resultado-despesas");

function calcularTotalDespesas(listaDespesas) {
    let total = 0;
    for (let i = 0; i < listaDespesas.length; i++) {
        total += listaDespesas[i].valor;
    }
    return total;
}

function removerDespesa(indice) {
    despesas.splice(indice, 1);
    atualizarInterfaceDespesas();
}

function renderizarListaDespesas() {
    listaDespesasEl.innerHTML = "";

    if (despesas.length === 0) {
        const itemVazio = document.createElement("li");
        itemVazio.className = "item-despesa";
        itemVazio.textContent = "Nenhuma despesa cadastrada no momento.";
        listaDespesasEl.appendChild(itemVazio);
        return;
    }

    despesas.forEach((despesa, indice) => {
        const li = document.createElement("li");
        li.className = "item-despesa";

        const textoSpan = document.createElement("span");
        textoSpan.textContent = `${despesa.descricao} — ${formatarMoeda(despesa.valor)}`;

        const btnRemover = document.createElement("button");
        btnRemover.type = "button";
        btnRemover.className = "btn-remover";
        btnRemover.textContent = "Remover";
        btnRemover.setAttribute("aria-label", `Remover despesa ${despesa.descricao}`);
        btnRemover.addEventListener("click", () => {
            removerDespesa(indice);
        });

        li.appendChild(textoSpan);
        li.appendChild(btnRemover);
        listaDespesasEl.appendChild(li);
    });
}

function atualizarResumoDespesas() {
    const qtdPessoas = parseInt(inputQtdPessoas.value, 10);

    if (despesas.length === 0) {
        limparMensagem(resultadoDespesas);
        return;
    }

    const totalDespesas = calcularTotalDespesas(despesas);

    if (isNaN(qtdPessoas) || qtdPessoas <= 0) {
        exibirMensagem(
            resultadoDespesas,
            `
                <p><strong>Total das despesas:</strong> ${formatarMoeda(totalDespesas)}</p>
                <p><strong>Atenção:</strong> informe uma quantidade de pessoas maior que zero para calcular a divisão.</p>
            `,
            true
        );
        return;
    }

    const valorPorPessoa = totalDespesas / qtdPessoas;

    exibirMensagem(
        resultadoDespesas,
        `
            <p><strong>Total das despesas:</strong> ${formatarMoeda(totalDespesas)}</p>
            <p><strong>Quantidade de pessoas:</strong> ${qtdPessoas}</p>
            <p class="destaque-valor">Valor por pessoa: ${formatarMoeda(valorPorPessoa)}</p>
        `,
        false
    );
}

function atualizarInterfaceDespesas() {
    renderizarListaDespesas();
    atualizarResumoDespesas();
}

formAdicionarDespesa.addEventListener("submit", (event) => {
    event.preventDefault();

    const descricao = inputDescricaoDespesa.value.trim();
    const valor = parseFloat(inputValorDespesa.value);

    if (descricao === "") {
        exibirMensagem(
            resultadoDespesas,
            "<p><strong>Atenção:</strong> digite uma descrição para a despesa.</p>",
            true
        );
        return;
    }

    if (isNaN(valor) || valor <= 0) {
        exibirMensagem(
            resultadoDespesas,
            "<p><strong>Atenção:</strong> o valor da despesa deve ser maior que R$ 0,00.</p>",
            true
        );
        return;
    }

    despesas.push({
        descricao,
        valor
    });

    inputDescricaoDespesa.value = "";
    inputValorDespesa.value = "";
    inputDescricaoDespesa.focus();

    atualizarInterfaceDespesas();
});

inputQtdPessoas.addEventListener("input", () => {
    atualizarResumoDespesas();
});

// Inicializa o estado visual da lista ao carregar a página
renderizarListaDespesas();