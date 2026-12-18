import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

let server: ReturnType<typeof criarServidor>;
let base = "";
before(async () => {
  server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  base = "http://127.0.0.1:" + addr.port;
});
after(() => server.close());

test("health endpoint", async () => {
  const j: any = await (await fetch(base + "/api/health")).json();
  assert.deepEqual(j, { ok: true, agente: "ara1717", porta: 17170 });
});
test("demo endpoint", async () => {
  const j: any = await (await fetch(base + "/api/demo")).json();
  assert.equal(j.agent, "ara1717");
});
test("page served with language selector", async () => {
  const html = await (await fetch(base + "/")).text();
  assert.ok(html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
});
test("POST main command and validation error", async () => {
  const ok = await fetch(base + "/api/plan", { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({"level": "intermediate", "focus": "core", "minutes": 30, "equipment": "ring"}) });
  assert.equal(ok.status, 200);
  const bad = await fetch(base + "/api/plan", { method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ minutes: 9999, weightKg: 1 }) });
  assert.equal(bad.status, 400);
});
