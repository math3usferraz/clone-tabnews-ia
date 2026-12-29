import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout } from "node:timers/promises";
import { afterAll, beforeAll, expect, test } from "vitest";

let app;
let baseUrl;

beforeAll(async () => {
  const probe = createServer();
  probe.listen(0, "127.0.0.1");
  await once(probe, "listening");
  const { port } = probe.address();
  await new Promise((resolve) => probe.close(resolve));

  baseUrl = `http://127.0.0.1:${port}`;
  app = spawn(
    process.execPath,
    [
      "node_modules/next/dist/bin/next",
      "start",
      "-p",
      String(port),
      "-H",
      "127.0.0.1",
    ],
    { stdio: "inherit" },
  );

  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (app.exitCode !== null || app.signalCode !== null) {
      throw new Error("O servidor Next.js terminou antes de ficar pronto.");
    }
    try {
      await fetch(`${baseUrl}/__vitest_ready__`, {
        signal: AbortSignal.timeout(1_000),
      });
      return;
    } catch {
      await setTimeout(200);
    }
  }
  throw new Error("O servidor Next.js não ficou pronto em 30 segundos.");
}, 35_000);

afterAll(async () => {
  if (app && app.exitCode === null && app.signalCode === null) {
    const exited = once(app, "exit");
    app.kill();
    await exited;
  }
});

test("a home responde 200 e mostra Em Construção", async () => {
  const response = await fetch(baseUrl);

  expect(response.status).toBe(200);
  expect((await response.text()).includes("Em Construção")).toBe(true);
});

test("uma rota inexistente responde 404", async () => {
  const response = await fetch(`${baseUrl}/rota-inexistente`);

  expect(response.status).toBe(404);
});
