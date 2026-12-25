// node render.mjs <bundle> <cikti> still|video [id...]
import { selectComposition, renderStill, renderMedia, openBrowser } from "@remotion/renderer";
const [, , b, out, mod, ...ids] = process.argv;
const exe = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const br = await openBrowser("chrome", { browserExecutable: exe });
const K = { r1: [1, 5, 10.4, 12], r2: [1.5, 7.3, 8.4, 12], r3: [1, 3.4, 9, 11.2], r4: [0.6, 2, 7.3, 10.6], r5: [1, 4, 7, 15.4], r6: [1.6, 3.5, 5, 7.9], r7: [1, 3, 7, 9], r8: [1, 4, 8.6, 15], r9: [1, 4.5, 6.8, 9.5], r10: [1, 5, 8, 12.5], r11: [1, 4.4, 7, 9.5, 11.8, 14.5], r12: [1, 3.5, 5.4, 7.2, 9, 10.2] };
for (const id of ids) {
  const c = await selectComposition({ serveUrl: b, id, puppeteerInstance: br, browserExecutable: exe });
  if (mod === "still") for (const [i, t] of K[id].entries()) await renderStill({ serveUrl: b, composition: c, frame: Math.round(t * 30), output: `${out}/${id}_${i}.jpeg`, imageFormat: "jpeg", scale: 0.4, puppeteerInstance: br, browserExecutable: exe });
  else await renderMedia({ serveUrl: b, composition: c, codec: "h264", crf: 17, audioBitrate: "256k", outputLocation: `${out}/${id}.mp4`, concurrency: 2, puppeteerInstance: br, browserExecutable: exe });
  console.log("ok", id);
}
await br.close({ silent: true });
