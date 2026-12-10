const CHAVE_TEMPO_CONFIGURADO = 'lermais-tempo-configurado';
export const MAX_TEMPO_CONFIGURADO = 99 * 60 * 60 + 59 * 60 + 59;

export function obterTempoConfigurado() {
  try {
    const valorSalvo = localStorage.getItem(CHAVE_TEMPO_CONFIGURADO);

    if (valorSalvo === null) {
      return 0;
    }

    const segundos = Number(valorSalvo);

    if (!Number.isInteger(segundos) || segundos < 0 || segundos > MAX_TEMPO_CONFIGURADO) {
      throw new Error('O tempo salvo do temporizador é inválido.');
    }

    return segundos;
  } catch (erro) {
    console.error('Não foi possível carregar o tempo configurado.', erro);
    return 0;
  }
}

export function salvarTempoConfigurado(segundos) {
  if (!Number.isInteger(segundos) || segundos < 0 || segundos > MAX_TEMPO_CONFIGURADO) {
    throw new RangeError(`O tempo deve ser entre 0 e ${MAX_TEMPO_CONFIGURADO} segundos.`);
  }

  localStorage.setItem(CHAVE_TEMPO_CONFIGURADO, String(segundos));
}
