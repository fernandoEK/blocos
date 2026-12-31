import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";

// Executa o HTML real em um perfil isolado. O arquivo publicado não contém os testes.
function verificar() {
  function conferir(valor, nome) {
    if (!valor) throw Error(nome);
  }
  try {
    function tecla(code, repeat = false) {
      window.dispatchEvent(new KeyboardEvent("keydown", { code, repeat, cancelable: true }));
      window.dispatchEvent(new KeyboardEvent("keyup", { code }));
    }
    $("level").value = "normal";
    $("startLevel").value = "1";
    $("go").click();
    conferir(state === "play" && stage() === 1, "início");
    conferir(stage(499) === 1 && stage(500) === 2, "progressão");
    const x = piece.x;
    tecla("ArrowLeft");
    conferir(piece.x === x - 1, "movimento pelo teclado");
    document.querySelector('[data-key="ArrowRight"]').click();
    conferir(piece.x === x, "movimento pelo botão");
    tecla("Space");
    tecla("Space", true);
    conferir(score === 5, "segurar Espaço não solta duas peças");
    tecla("KeyZ");
    conferir(score === 0, "desfazer pelo teclado");
    grid[18].fill(1, 2);
    grid[19].fill(1, 2);
    piece = {
      a: [
        [1, 1],
        [1, 1],
      ],
      x: 0,
      y: 0,
    };
    spawned = piece.a;
    drop();
    conferir(score === 405 && lines === 2, "duas linhas");
    undo();
    conferir(score === 0 && lines === 0 && grid[19][2] === 1, "desfazer");
    window.onblur();
    conferir(state === "pause", "pausa automática");
    panel("menu");
    $("restore").click();
    conferir(state === "play" && grid[19][2] === 1, "retomada");
    for (const tecla of [true, false]) {
      start();
      // A peça atual cabe no canto, mas a próxima não cabe no centro.
      grid[0].fill(1, 3, 8);
      piece = {
        a: [
          [1, 1],
          [1, 1],
        ],
        x: 0,
        y: H - 3,
      };
      spawned = piece.a;
      if (tecla) held.ArrowDown = 1;
      else elapsed = intervalMs();
      frame(last + 16);
      conferir(state === "end" && records.length === 1, "fim de jogo");
      undoEnd();
      conferir(state === "play" && records.length === 0, "reversão do ranking");
    }
    $("level").value = "hard";
    $("startLevel").value = "1";
    start();
    conferir(stage(299) === 1 && stage(300) === 2, "limite do modo Difícil");
    $("startLevel").value = "10";
    start();
    conferir(stage() === 10 && score === 0, "nível inicial não concede pontos");
    $("level").value = "calm";
    start();
    conferir(intervalMs() === 1600, "intervalo do modo Calmo");
    $("level").value = "manual";
    start();
    for (let i = 0; i < 20; i++) frame(last + 100);
    conferir(piece.y === 0, "treino sem queda automática");
    const lista = Array.from({ length: 7 }, (_, points) => ({ mode: "Normal", points }));
    lista.push({ mode: "Treino", points: 1 });
    const melhores = topByMode(lista);
    conferir(
      melhores.length === 6 &&
        melhores.filter((r) => r.mode === "Normal").map((r) => r.points).join() === "6,5,4,3,2" &&
        melhores.some((r) => r.mode === "Treino"),
      "Top 5 independente por modo",
    );
    document.title = "PASS";
  } catch (error) {
    document.title = "FALHA " + error.message;
  }
}
const dir = mkdtempSync(join(tmpdir(), "blocos-"));
try {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const file = join(dir, "teste.html");
  writeFileSync(
    file,
    html.replace("</script>", () => ";(" + verificar.toString() + ")();</script>"),
  );
  const result = execFileSync(
    process.env.BROWSER_PATH || "google-chrome",
    [
      "--headless",
      "--no-first-run",
      "--no-default-browser-check",
      "--user-data-dir=" + join(dir, "perfil"),
      "--dump-dom",
      pathToFileURL(file).href,
    ],
    { encoding: "utf8", timeout: 30000, stdio: ["ignore", "pipe", "pipe"] },
  );
  const title = result.match(/<title>(.*?)<\/title>/)?.[1];
  if (title !== "PASS") throw Error(title || "Sem resposta do navegador");
  console.log("OK — progressão, pontuação, desfazer, pausa, retomada, fim de jogo e ranking.");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
