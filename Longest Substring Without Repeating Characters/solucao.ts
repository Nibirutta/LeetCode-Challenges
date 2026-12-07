// Execução -> 31ms, Melhor que -> 93% - OTIMIZADO PARA EXECUÇÃO
// Memória -> 68MB, Melhor que -> 37%

const casoDeTeste1 = "abcabcbb";
const casoDeTeste2 = "bbbbb";
const casoDeTeste3 = "pwwkew";

function comprimentoDaMaiorSubstring(s: string): number {
  // Cria um mapa para armazenar cada caractere e sua posição
  const mapaDeCaracteres: Map<string, number> = new Map();

  // Cria um ponteiro esquerdo para percorrer a string com uma janela deslizante
  let esquerda: number = 0;
  let resultado: number = 0;

  // Percorre a string e verifica se há caracteres repetidos
  for (let direita = 0; direita < s.length; direita++) {
    const caractere = s[direita];

    // Se ocorrer uma repetição, move o ponteiro esquerdo para a posição após o caractere repetido
    if (mapaDeCaracteres.has(caractere)) {
      const posicaoDoCaractereEncontrado = mapaDeCaracteres.get(caractere);

      if (posicaoDoCaractereEncontrado !== undefined) {
        // O ponteiro esquerdo não pode voltar para uma posição anterior.
        // Por isso, usa Math.max para obter o maior valor
        esquerda = Math.max(esquerda, posicaoDoCaractereEncontrado + 1);
      }
    }

    // Não é mais necessário limpar o mapa.
    // Basta atualizar a posição do caractere caso ele já esteja armazenado.
    mapaDeCaracteres.set(caractere, direita);

    // Armazena apenas o comprimento da maior substring encontrada até agora
    resultado = Math.max(resultado, direita - esquerda + 1);
  }

  return resultado;
}

comprimentoDaMaiorSubstring(casoDeTeste1);
