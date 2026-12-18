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
