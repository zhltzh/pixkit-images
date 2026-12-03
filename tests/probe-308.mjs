import assert from "node:assert/strict";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html", host: "image.aixuno.com" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

const targets = [
  "/tools/batch-image-compressor",
  "/about",
  "/tools/batch-image-compressor/",
  "/manifest.webmanifest",
  "/robots.txt",
];

for (const t of targets) {
  const r = await render(t);
  console.log(`${t} => ${r.status} location=${r.headers.get("location") ?? "-"}`);
}
