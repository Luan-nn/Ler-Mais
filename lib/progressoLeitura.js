export const TOTAL_PAGINAS_LIVRO = 800;

const CHAVE_PROGRESSO = 'lermais-progresso-hora-da-estrela';
const PAGINA_INICIAL = 120;

function progressoInicial() {
  return {
    paginaAtual: PAGINA_INICIAL,
    diasAtivos: [],
  };
}

export function obterProgressoLeitura() {
  try {
    const salvo = localStorage.getItem(CHAVE_PROGRESSO);

    if (salvo === null) {
      return progressoInicial();
    }

    const progresso = JSON.parse(salvo);

    if (
      !Number.isInteger(progresso.paginaAtual)
      || progresso.paginaAtual < 0
      || progresso.paginaAtual > TOTAL_PAGINAS_LIVRO
      || !Array.isArray(progresso.diasAtivos)
      || !progresso.diasAtivos.every((dia) => typeof dia === 'string')
    ) {
      throw new Error('Os dados salvos de progresso de leitura são inválidos.');
    }

    return progresso;
  } catch (erro) {
    console.error('Não foi possível ler o progresso de leitura salvo.', erro);
    return progressoInicial();
  }
}

export function salvarProgressoLeitura(paginaAtual) {
  if (!Number.isInteger(paginaAtual) || paginaAtual < 0 || paginaAtual > TOTAL_PAGINAS_LIVRO) {
    throw new RangeError(`A última página deve estar entre 0 e ${TOTAL_PAGINAS_LIVRO}.`);
  }

  const progressoAnterior = obterProgressoLeitura();
  const hoje = new Date().toLocaleDateString('sv-SE');
  const diasAtivos = [...new Set([...progressoAnterior.diasAtivos, hoje])].sort();
  const progressoAtualizado = { paginaAtual, diasAtivos };

  localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(progressoAtualizado));
  return progressoAtualizado;
}
