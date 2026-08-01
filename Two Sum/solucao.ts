// Execução -> 2ms, Melhor que -> 73%
// Memória -> 58.73mb, Melhor que -> 11%

const vetorDeNumeros: number[] = [2, 7, 11, 15];
const numeroAlvo: number = 9;

function somaDois(vetorDeNumeros: number[], numeroAlvo: number): number[] {
  // Optei por criar um map para armazenar os números do array.
  // Assim, eu posso recuperar a posição do número no array buscando pelo próprio número.
  const mapaDeNumeros = new Map();
  const resultado: number[] = [];

  // Faço uma única varredura no array. Ou seja, complexidade de busca O(n).
  vetorDeNumeros.forEach((num, posicao) => {
    // Averiguando quanto falta para alcançar o número alvo
    const falta = numeroAlvo - num;

    // Se por acaso o valor que falta para completar estiver no map
    // Armazena a posição do número que falta e a posição do número atual no resultado
    if (mapaDeNumeros.has(falta)) {
      resultado.push(mapaDeNumeros.get(falta), posicao);
    }

    // Coloca o numero atual no mapa de numeros comparados, armazenado sua posição no vetor como valor
    mapaDeNumeros.set(num, posicao);
  });

  console.log(resultado);

  return resultado;
};

somaDois(vetorDeNumeros, numeroAlvo);