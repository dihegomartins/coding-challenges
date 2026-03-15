/**
 * Desafio: Simple Array Sum
 * Link: https://www.hackerrank.com/challenges/simple-array-sum/
 */

function simpleArraySum(ar:number[]) {
    let sum = 0;
    for (let i = 0; i < ar.length; i++) {
        sum += ar[i];
    }
    return sum;
}

// --- ÁREA DE TESTES LOCAIS ---
const mockArray = [1, 2, 3, 4, 10, 11];
const result = simpleArraySum(mockArray);

console.log("Input: [1, 2, 3, 4, 10, 11]");
console.log("Resultado esperado: 31");
console.log("Resultado real:", result);

// Exportar a função (bom caso você queira usar em outros arquivos no futuro)
export default simpleArraySum;