/**
 * Simulador do impacto da CBS/IBS no preço — lógica pura.
 *
 * Modelo (educativo, transparente):
 * - Preço atual = base líquida × (1 + carga atual), onde a carga atual é a
 *   soma do PIS/Cofins embutido com o ICMS/ISS embutido informados.
 * - Preço 2027 = base líquida × (1 + CBS efetiva + IBS 2027 + IS), com a
 *   redução de regime aplicada sobre CBS+IBS (o IS não tem redução neste modelo).
 * - A CBS efetiva padrão é 11,2% (referência 11,3% calculada pelo TCU menos
 *   0,1 p.p. — A CONFIRMAR pelo Senado até 15/12/2026) e pode ser alterada.
 * - O resultado é uma estimativa de preço para MANTER a mesma base líquida
 *   (mesma margem sobre o valor sem tributo). Não é cálculo fiscal: não
 *   considera créditos, diferimento, regimes específicos além da redução
 *   escolhida, nem o Imposto Seletivo por produto.
 */
import { SIMULADOR } from "../data.js";

export const LIMITES = {
  preco: { min: 0.01, max: 100000000 },
  percentual: { min: 0, max: 90 },
  cbs: { min: 0, max: 30 },
};

function numeroValido(valor, { min, max }) {
  return typeof valor === "number" && Number.isFinite(valor) && valor >= min && valor <= max;
}

export function validarEntradas(entrada) {
  // Gap 2.3: null/não-objeto vira erro de validação, não TypeError.
  if (entrada === null || typeof entrada !== "object") {
    return ["preco", "pisCofins", "icmsIss", "cbs", "ibs", "impostoSeletivo", "reducaoFator"];
  }
  const { preco, pisCofins, icmsIss, cbs, ibs, reducaoFator, impostoSeletivo } = entrada;
  const erros = [];
  if (!numeroValido(preco, LIMITES.preco)) erros.push("preco");
  if (!numeroValido(pisCofins, LIMITES.percentual)) erros.push("pisCofins");
  if (!numeroValido(icmsIss, LIMITES.percentual)) erros.push("icmsIss");
  if (!numeroValido(cbs, LIMITES.cbs)) erros.push("cbs");
  if (!numeroValido(ibs, LIMITES.percentual)) erros.push("ibs");
  if (!numeroValido(impostoSeletivo, LIMITES.percentual)) erros.push("impostoSeletivo");
  if (typeof reducaoFator !== "number" || !Number.isFinite(reducaoFator) || reducaoFator < 0 || reducaoFator > 1) {
    erros.push("reducaoFator");
  }
  if (pisCofins + icmsIss >= 100) erros.push("cargaAtual");
  return erros;
}

/**
 * Simula o preço de 2027 mantendo a base líquida.
 * Retorna valores em reais (arredondados para centavos) e percentuais.
 */
export function simularPreco(entrada) {
  const erros = validarEntradas(entrada);
  if (erros.length > 0) {
    throw new Error(`Entradas inválidas: ${erros.join(", ")}`);
  }
  const { preco, pisCofins, icmsIss, cbs, ibs, reducaoFator, impostoSeletivo } = entrada;
  const cargaAtual = (pisCofins + icmsIss) / 100;
  const baseLiquida = preco / (1 + cargaAtual);
  const cargaNova = ((cbs + ibs) * reducaoFator + impostoSeletivo) / 100;
  const precoNovo = baseLiquida * (1 + cargaNova);
  const variacao = ((precoNovo - preco) / preco) * 100;
  const arredondar = (valor) => Math.round(valor * 100) / 100;
  return {
    precoAtual: arredondar(preco),
    baseLiquida: arredondar(baseLiquida),
    cargaAtual: arredondar(pisCofins + icmsIss),
    cargaNova: arredondar((cbs + ibs) * reducaoFator + impostoSeletivo),
    precoNovo: arredondar(precoNovo),
    variacao: Math.round(variacao * 10) / 10,
    diferenca: arredondar(precoNovo - preco),
  };
}

/** Preço que mantém a margem se o preço de venda NÃO mudar (quanto sobra da base). */
export function margemSePrecoFixo(entrada) {
  const resultado = simularPreco(entrada);
  const baseNova = entrada.preco / (1 + resultado.cargaNova / 100);
  return {
    baseLiquidaAtual: resultado.baseLiquida,
    baseLiquidaNova: Math.round(baseNova * 100) / 100,
    perdaDeBase: Math.round((resultado.baseLiquida - baseNova) * 100) / 100,
  };
}

export const PADRAO = {
  cbs: SIMULADOR.cbsEfetiva2027,
  ibs: SIMULADOR.ibs2027,
  pisCofins: SIMULADOR.pisCofinsNaoCumulativo,
  icmsIss: 18,
  reducaoFator: 1,
  impostoSeletivo: 0,
};
