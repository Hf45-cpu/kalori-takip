/* Fotoğraf tanıma işçisi: model telefonun içinde çalışır, hiçbir yere bağlanmaz. */
import * as ort from './ort.mjs';
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = { wasm: new URL('./ort.wasm', import.meta.url).href };
let oturum;
onmessage = async e => {
  const { no, tur, veri } = e.data;
  try {
    if (tur === 'model') {
      oturum = await ort.InferenceSession.create(new Uint8Array(veri), { executionProviders: ['wasm'] });
      postMessage({ no, ok: true });
    } else {
      const o = await oturum.run({ pixel_values: new ort.Tensor('float32', veri, [1, 3, 224, 224]) }, ['pooler_output']);
      postMessage({ no, ok: true, sonuc: o.pooler_output.data });
    }
  } catch (x) { postMessage({ no, ok: false, hata: String(x && x.message || x) }); }
};
