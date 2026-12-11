import test from "node:test";
import assert from "node:assert/strict";
import { PADRAO, margemSePrecoFixo, simularPreco, validarEntradas } from "../src/lib/simulator.mjs";

test("sem mudança de carga, o preço não muda", () => {
  const r = simularPreco({ preco: 100, pisCofins: 9.25, icmsIss: 2.05, cbs: 9.25, ibs: 2.05, reducaoFator: 1, impostoSeletivo: 0 });
  assert.equal(r.precoNovo, 100);
  assert.equal(r.variacao, 0);
});

test("carga nova maior que a atual aumenta o preço para manter a base", () => {
  // preço 100, carga atual 9,25+18=27,25 → base 78,59; carga nova 11,2+0,1=11,3 → 78,59*1,113 = 87,47
  const r = simularPreco({ preco: 100, pisCofins: 9.25, icmsIss: 18, cbs: 11.2, ibs: 0.1, reducaoFator: 1, impostoSeletivo: 0 });
  assert.equal(r.baseLiquida, 78.59);
  assert.equal(r.precoNovo, 87.47);
  assert.ok(r.variacao < 0);
});

test("redução de 40% (bares/restaurantes) reduz a carga nova", () => {
  const cheio = simularPreco({ preco: 100, pisCofins: 9.25, icmsIss: 18, cbs: 11.2, ibs: 0.1, reducaoFator: 1, impostoSeletivo: 0 });
  const reduzido = simularPreco({ preco: 100, pisCofins: 9.25, icmsIss: 18, cbs: 11.2, ibs: 0.1, reducaoFator: 0.6, impostoSeletivo: 0 });
  assert.equal(reduzido.cargaNova, 6.78);
  // carga menor → preço menor para manter a mesma base líquida
  assert.ok(reduzido.precoNovo < cheio.precoNovo);
});

test("alíquota zero (cesta básica) zera CBS+IBS, mas mantém o IS se houver", () => {
  const r = simularPreco({ preco: 100, pisCofins: 9.25, icmsIss: 18, cbs: 11.2, ibs: 0.1, reducaoFator: 0, impostoSeletivo: 5 });
  assert.equal(r.cargaNova, 5);
});

test("entradas inválidas são rejeitadas com a lista de campos", () => {
  assert.deepEqual(validarEntradas({ preco: -5, pisCofins: 9.25, icmsIss: 18, cbs: 11.2, ibs: 0.1, reducaoFator: 1, impostoSeletivo: 0 }), ["preco"]);
  assert.deepEqual(validarEntradas({ preco: 100, pisCofins: 80, icmsIss: 25, cbs: 11.2, ibs: 0.1, reducaoFator: 1, impostoSeletivo: 0 }), ["cargaAtual"]);
  assert.throws(() => simularPreco({ preco: 100, pisCofins: 9.25, icmsIss: 18, cbs: 99, ibs: 0.1, reducaoFator: 1, impostoSeletivo: 0 }), /cbs/);
  assert.throws(() => simularPreco({ preco: Number.NaN, pisCofins: 9.25, icmsIss: 18, cbs: 11.2, ibs: 0.1, reducaoFator: 1, impostoSeletivo: 0 }));
  assert.throws(() => simularPreco({ preco: 100, pisCofins: 9.25, icmsIss: 18, cbs: 11.2, ibs: 0.1, reducaoFator: 2, impostoSeletivo: 0 }), /reducaoFator/);
});

test("fuzz com sementes: 500 entradas aleatórias nunca quebram nem dão preço negativo", () => {
  let semente = 20261211;
  const aleatorio = () => {
    semente = (semente * 1103515245 + 12345) % 2147483648;
    return semente / 2147483648;
  };
  for (let i = 0; i < 500; i++) {
    const entrada = {
      preco: 0.01 + aleatorio() * 99999,
      pisCofins: aleatorio() * 30,
      icmsIss: aleatorio() * 30,
      cbs: aleatorio() * 30,
      ibs: aleatorio() * 5,
      reducaoFator: [0, 0.4, 0.6, 1][i % 4],
      impostoSeletivo: aleatorio() * 20,
    };
    if (entrada.pisCofins + entrada.icmsIss >= 100) continue;
    const r = simularPreco(entrada);
    assert.ok(Number.isFinite(r.precoNovo) && r.precoNovo > 0, `iteração ${i}`);
    assert.ok(r.baseLiquida > 0 && r.baseLiquida <= entrada.preco);
  }
});

test("preço fixo: a base líquida cai quando a carga nova é maior", () => {
  // carga atual 3,65+2=5,65% < carga nova 11,3%: manter o preço encolhe a base
  const m = margemSePrecoFixo({ preco: 100, pisCofins: 3.65, icmsIss: 2, cbs: 11.2, ibs: 0.1, reducaoFator: 1, impostoSeletivo: 0 });
  assert.ok(m.baseLiquidaNova < m.baseLiquidaAtual);
  assert.ok(m.perdaDeBase > 0);
});

test("padrão do simulador usa a CBS efetiva de 2027 (11,2%)", () => {
  assert.equal(PADRAO.cbs, 11.2);
  assert.equal(PADRAO.ibs, 0.1);
});
