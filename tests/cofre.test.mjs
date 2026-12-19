import assert from "node:assert";
import test from "node:test";
import { cifrarComChave, decifrarComChave, ehCifrado } from "../src/lib/cofre.mjs";

test("cofre local cifra/decifra sem vazar texto claro (ESP-13)", async () => {
  const chave = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  const salvo = await cifrarComChave(chave, '{"empresa":"Secreta"}');
  assert.equal(ehCifrado(salvo), true);
  assert.equal(salvo.includes("Secreta"), false);
  assert.equal(await decifrarComChave(chave, salvo), '{"empresa":"Secreta"}');
});

// Onda H1 19/12/2026: o CI reprovou a cobertura (linhas 90,59% < 100%)
// porque cifrarTexto/decifrarTexto/chaveDoAparelho nunca eram exercitados.
// IndexedDB falso mínimo, fiel ao contrato usado pelo cofre (open com
// upgrade, transaction readwrite, get/put assíncronos e oncomplete).
import { cifrarTexto, decifrarTexto } from "../src/lib/cofre.mjs";

function indexedDbFalso({ chaveExistente = null, erroOpen = undefined, erroGet = undefined, erroTx = undefined } = {}) {
  const dados = new Map();
  if (chaveExistente) dados.set("principal", chaveExistente);
  return {
    open() {
      const req = {};
      queueMicrotask(() => {
        if (erroOpen !== undefined) {
          req.error = erroOpen;
          req.onerror();
          return;
        }
        req.result = {
          createObjectStore() {},
          transaction() {
            const tx = {};
            tx.objectStore = () => ({
              get(chave) {
                const get = {};
                queueMicrotask(() => {
                  if (erroGet !== undefined) {
                    get.error = erroGet;
                    get.onerror();
                    return;
                  }
                  get.result = dados.get(chave);
                  get.onsuccess();
                });
                return get;
              },
              put(valor, chave) {
                dados.set(chave, valor);
                queueMicrotask(() => {
                  if (erroTx !== undefined) {
                    tx.error = erroTx;
                    tx.onerror();
                  } else {
                    tx.oncomplete();
                  }
                });
              },
            });
            return tx;
          },
        };
        req.onupgradeneeded();
        req.onsuccess();
      });
      return req;
    },
  };
}

async function comIndexedDb(falso, fn) {
  const anterior = globalThis.indexedDB;
  if (falso === undefined) delete globalThis.indexedDB;
  else globalThis.indexedDB = falso;
  try {
    return await fn();
  } finally {
    if (anterior === undefined) delete globalThis.indexedDB;
    else globalThis.indexedDB = anterior;
  }
}

test("cofre: primeira gravação gera chave do aparelho e migra o legado", async () => {
  await comIndexedDb(indexedDbFalso(), async () => {
    const salvo = await cifrarTexto('{"empresa":"Secreta"}', "cofre-teste");
    assert.equal(ehCifrado(salvo), true);
    assert.equal(salvo.includes("Secreta"), false);
    assert.equal(await decifrarTexto(salvo, "cofre-teste"), '{"empresa":"Secreta"}');
  });
});

test("cofre: chave já guardada no aparelho é reutilizada", async () => {
  const chave = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  await comIndexedDb(indexedDbFalso({ chaveExistente: chave }), async () => {
    const salvo = await cifrarTexto("estado", "cofre-teste");
    assert.equal(await decifrarComChave(chave, salvo), "estado");
    assert.equal(await decifrarTexto(salvo, "cofre-teste"), "estado");
  });
});

test("cofre: sem IndexedDB degrada sem perder o estado (A10)", async () => {
  await comIndexedDb(undefined, async () => {
    assert.equal(await cifrarTexto("texto claro", "cofre-teste"), "texto claro");
    const chave = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    const salvo = await cifrarComChave(chave, "estado");
    assert.equal(await decifrarTexto(salvo, "cofre-teste"), null);
  });
});

test("cofre: legado em claro e texto adulterado devolvem null", async () => {
  await comIndexedDb(indexedDbFalso(), async () => {
    assert.equal(await decifrarTexto('{"empresa":"legado"}', "cofre-teste"), null);
    assert.equal(await decifrarTexto("não é json", "cofre-teste"), null);
    const salvo = JSON.parse(await cifrarTexto("estado", "cofre-teste"));
    salvo.ct = btoa("adulterado-adulterado");
    assert.equal(await decifrarTexto(JSON.stringify(salvo), "cofre-teste"), null);
  });
});

test("cofre: falhas do IndexedDB degradam sem lançar", async () => {
  for (const falso of [
    indexedDbFalso({ erroOpen: new Error("open falhou") }),
    indexedDbFalso({ erroOpen: null }),
    indexedDbFalso({ erroGet: new Error("get falhou") }),
    indexedDbFalso({ erroGet: null }),
    indexedDbFalso({ erroTx: new Error("tx falhou") }),
    indexedDbFalso({ erroTx: null }),
  ]) {
    await comIndexedDb(falso, async () => {
      assert.equal(await cifrarTexto("estado", "cofre-teste"), "estado");
    });
  }
});

test("cofre: falha ao gerar a chave degrada sem lançar", async () => {
  const cryptoReal = globalThis.crypto;
  Object.defineProperty(globalThis, "crypto", {
    value: { subtle: { generateKey: async () => { throw new Error("sem chave"); } } },
    configurable: true,
  });
  try {
    await comIndexedDb(indexedDbFalso(), async () => {
      assert.equal(await cifrarTexto("estado", "cofre-teste"), "estado");
    });
    // Sem WebCrypto (subtle ausente) também degrada, mesmo com IndexedDB.
    Object.defineProperty(globalThis, "crypto", { value: {}, configurable: true });
    await comIndexedDb(indexedDbFalso(), async () => {
      assert.equal(await cifrarTexto("estado", "cofre-teste"), "estado");
    });
  } finally {
    Object.defineProperty(globalThis, "crypto", { value: cryptoReal, configurable: true });
  }
});
