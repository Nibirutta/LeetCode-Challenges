// Execução -> 2ms, Melhor que -> 91%
// Memória -> 62.30mb, Melhor que -> 47%

class ListaEncadeada {
  val: number;
  proximo: ListaEncadeada | null;
  constructor(val?: number, proximo?: ListaEncadeada | null) {
    this.val = (val === undefined ? 0 : val);
    this.proximo = (proximo === undefined ? null : proximo);
  }
}

const ple3 = new ListaEncadeada(3);
const ple2 = new ListaEncadeada(4, ple3);
const ple1 = new ListaEncadeada(2, ple2);

const sle3 = new ListaEncadeada(4);
const sle2 = new ListaEncadeada(6, sle3);
const sle1 = new ListaEncadeada(5, sle2);

function adicioneDoisNumeros(l1: ListaEncadeada | null, l2: ListaEncadeada | null): ListaEncadeada | null {
  // Eu optei por criar uma função separada para utilizar um método recursivo
  const head = someNumerosDaLista(l1, l2, null);

  return head;
}

function someNumerosDaLista(l1: ListaEncadeada | null, l2: ListaEncadeada | null, noAnterior: ListaEncadeada | null, resto: number = 0): ListaEncadeada | null {
  // Verifico se há valores em cada nó, inclusive no resto.
  // Caso sim, cria um novo nó
  if (l1 || l2 || resto > 0) {
    // Soma todos os valores presentes, incluindo o resto da última operação.
    const soma = (l1?.val ? l1.val : 0) + (l2?.val ? l2.val : 0) + resto;
    // Se a soma é igual ou maior que 10
    // Pega o valor restante da divisão por 10, além de aplicar 0 ou 1 ao resto
    const quo = soma >= 10 ? soma % 10 : soma;
    resto = soma >= 10 ? 1 : 0;

    // Cria um novo nó, além de verificar se havia um nó anterior.
    // Caso sim, conecta o novo nó ao anterior.
    const novoNo: ListaEncadeada = new ListaEncadeada(quo);
    if (noAnterior) noAnterior.proximo = novoNo;

    // Chama recursivamente a função para aplicar a mesma lógica nos próximos nós.
    someNumerosDaLista(l1?.proximo ? l1.proximo : null, l2?.proximo ? l2.proximo : null, novoNo, resto);

    // Essa função é recursiva e o valores não estão sendo repassados.
    // Logo, o único retorno utilizado na função principal será o primeiro.
    return novoNo;
  } else {
    return null;
  }
}

adicioneDoisNumeros(ple1, sle1);
