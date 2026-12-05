// Execução -> 902ms, Melhor que -> 15%
// Memória -> 72MB, Melhor que -> 17%

const casoDeTeste1 = "abcabcbb";

function comprimentoDaMaiorSubstring(s: string): number {
  // Cria um mapa para armazenar cada caractere
  const mapaDeLetras: Map<string, number> = new Map();
  let resultado: number = 0;

  // Percorre a string para verificar cada caractere
  // Se ocorrer uma repetição, move i para a posição seguinte à do caractere repetido
  for (let i = 0; i < s.length; i++) {
    const caractere = s[i];

    if (mapaDeLetras.has(caractere)) {
      i = mapaDeLetras.get(caractere) as number;

      // Limpa o mapa para começar uma nova contagem após o caractere repetido
      mapaDeLetras.clear();
    } else {
      mapaDeLetras.set(caractere, i);

      // Atualiza o resultado se o tamanho do mapa for maior
      if (mapaDeLetras.size > resultado) {
        resultado = mapaDeLetras.size;
      }
    }
  }

  console.log(resultado);

  return resultado;
}

comprimentoDaMaiorSubstring(casoDeTeste1);
