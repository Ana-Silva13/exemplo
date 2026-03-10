const cliente = "josé ramiro da silva"; // O nome do cliente é fornecido em letras minúsculas e pode conter espaços extras. O objetivo é limpar o nome, mantendo apenas o primeiro e o último nome, e formatá-lo corretamente com a primeira letra maiúscula.
const valorTransacao = "1550.45"; // O valor da transação é fornecido como uma string, e o objetivo é convertê-lo para um número de ponto flutuante para realizar cálculos posteriormente.
const dataVencimento = "2026-05-10"; // A data de vencimento é fornecida no formato "YYYY-MM-DD", e o objetivo é calcular o valor final da transação, aplicando um acréscimo de 10% se a data atual for posterior à data de vencimento.



function limparNome(nome) {                         
    const partes = nome.trim().toLowerCase().split(" ");    // O método trim() remove os espaços extras no início e no final da string, o toLowerCase() converte todas as letras para minúsculas, e o split(" ") divide a string em um array de palavras com base nos espaços.
    const primeiroNome = partes[0];     // O primeiro nome é obtido acessando o primeiro elemento do array (índice 0), e o último nome é obtido acessando o último elemento do array (índice partes.length - 1).
    const ultimoNome = partes[partes.length - 1];   // O método charAt(0) é usado para obter a primeira letra de cada nome, que é convertida para maiúscula usando toUpperCase(), e o restante do nome é mantido em minúsculas usando slice(1). O resultado final é a concatenação do primeiro e último nome formatados corretamente.
    return `${primeiroNome.charAt(0).toUpperCase() + primeiroNome.slice(1)} ${ultimoNome.charAt(0).toUpperCase() + ultimoNome.slice(1)}`;   // O resultado final é a concatenação do primeiro e último nome formatados corretamente.
}

function converterValor(valor) {    
    return parseFloat(valor.replace(",", ".")); // O método replace(",", ".") é usado para substituir a vírgula por um ponto, garantindo que o valor seja interpretado corretamente como um número de ponto flutuante. O parseFloat() converte a string resultante em um número de ponto flutuante, permitindo que seja utilizado em cálculos posteriores.
}

function gerarToken() {
    const anoAtual = new Date().getFullYear();  // O método getFullYear() é usado para obter o ano atual, e a função Math.random() é utilizada para gerar um número aleatório entre 0 e 1. Para criar um número de 4 dígitos, o resultado de Math.random() é multiplicado por 9000 (que é a diferença entre 9999 e 1000) e, em seguida, é adicionado 1000 para garantir que o número gerado esteja dentro do intervalo desejado. O resultado final é formatado como uma string no formato "ID-XXXX-YY", onde XXXX é o número aleatório gerado e YY são os dois últimos dígitos do ano atual.
    const numeroAleatorio = Math.floor(Math.random()) * (9999 - 1000 + 1) + 1000;   // O resultado final é formatado como uma string no formato "ID-XXXX-YY", onde XXXX é o número aleatório gerado e YY são os dois últimos dígitos do ano atual.
    return `ID-${numeroAleatorio}-${anoAtual.toString().slice(-2)}`;    //  O resultado final é formatado como uma string no formato "ID-XXXX-YY", onde XXXX é o número aleatório gerado e YY são os dois últimos dígitos do ano atual.
}

function cacularValorFinal(valor, dataVencimento) {
    const dataAtual = new Date();   // O método new Date() é usado para obter a data atual, e o método Date() é utilizado para criar um objeto de data a partir da string fornecida no formato "YYYY-MM-DD". A função verifica se a data atual é posterior à data de vencimento, e se for, aplica um acréscimo de 10% ao valor original usando a fórmula valor * 1.10. O resultado é arredondado para cima usando Math.ceil() para garantir que o valor final seja um número inteiro.
    const vencimento = new Date(dataVencimento);    // A função verifica se a data atual é posterior à data de vencimento, e se for, aplica um acréscimo de 10% ao valor original usando a fórmula valor * 1.10. O resultado é arredondado para cima usando Math.ceil() para garantir que o valor final seja um número inteiro.
    if (dataAtual > vencimento) {
        return Math.ceil(valor * 1.10); // O resultado é arredondado para cima usando Math.ceil() para garantir que o valor final seja um número inteiro.
    }
}

function main(){
    const nomeLimpo = limparNome(cliente); // O resultado é a string formatada com o primeiro e último nome do cliente, onde a primeira letra de cada nome está em maiúscula e o restante em minúscula, e os espaços extras foram removidos.
    const valorNumerico = converterValor(valorTransacao); // O resultado é um número de ponto flutuante que representa o valor da transação, permitindo que seja utilizado em cálculos posteriores.
    const token = gerarToken(); // O resultado é uma string no formato "ID-XXXX-YY", onde XXXX é um número aleatório de 4 dígitos e YY são os dois últimos dígitos do ano atual, representando um token de segurança único para a transação.
    const valorFinal = cacularValorFinal(valorNumerico, dataVencimento);    // O resultado

    console.log(`Cliente: ${nomeLimpo}`);   // O resultado é a string formatada com o primeiro e último nome do cliente, onde a primeira letra de cada nome está em maiúscula e o restante em minúscula, e os espaços extras foram removidos.
    console.log(`Token de Segurança: ${token}`);    // O resultado é uma string no formato "ID-XXXX-YY", onde XXXX é um número aleatório de 4 dígitos e YY são os dois últimos dígitos do ano atual, representando um token de segurança único para a transação.
    console.log(`Valor Final: ${valorFinal}`);  // O resultado
}

main(); // A função main() é chamada para executar o programa, e os resultados são exibidos no console, mostrando o nome do cliente formatado, o token de segurança gerado e o valor final da transação, considerando o acréscimo caso a data atual seja posterior à data de vencimento.
