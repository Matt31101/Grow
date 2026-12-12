// One-off: descarga candidatos correctos desde Pexels y extrae del archivo
// webfetch guardado de "inline fan grow room".
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";

const picks = {
  "carpa-cultivo-120x120": "https://images.pexels.com/photos/30824498/pexels-photo-30824498/free-photo-of-indoor-grow-tent-with-led-lighting-setup.jpeg",
  "kit-led-150w-espectro-completo": "https://images.pexels.com/photos/30673703/pexels-photo-30673703.jpeg",
  "medidor-ph-ec-2-en-1": "https://images.pexels.com/photos/3735773/pexels-photo-3735773.jpeg",
  "higrometro-termometro-digital": "https://images.pexels.com/photos/37637713/pexels-photo-37637713/free-photo-of-analog-hygrometer-and-thermometer-on-table.jpeg",
  "tierra-cultivo-50l": "https://images.pexels.com/photos/5040799/pexels-photo-5040799.jpeg",
  "ventilador-oscilacion-30cm": "https://images.pexels.com/photos/6926604/pexels-photo-6926604.jpeg",
  "pack-semillas-feminizadas-5": "https://images.pexels.com/photos/7782153/pexels-photo-7782153.jpeg",
  "fertilizante-floracion-1l": "https://images.pexels.com/photos/31673795/pexels-photo-31673795/free-photo-of-hands-holding-granular-fertilizer-outdoors.jpeg",
};

// extraer del archivo webfetch de "inline fan grow room"
const saved = readFileSync(
  "C:/Users/Usuario/.local/share/opencode/tool-output/tool_26b58169e0013WJOR0KAGooVv5",
  "utf8",
);
const fanUrls = [...saved.matchAll(/images\.pexels\.com\/photos\/(\d+)\/pexels-photo-\1\.[^"?\\]+/g)]
  .map((m) => ({ id: m[1] }))
  .filter((m) => Number(m.id) > 30000000); // fotos recientes (las viejas son HVAC industrial)
if (fanUrls.length) {
  picks["extractor-4-filtro-carbon"] = `https://images.pexels.com/photos/${fanUrls[0].id}/pexels-photo-${fanUrls[0].id}.jpeg`;
}

const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" };
const results = [];
for (const [slug, url] of Object.entries(picks)) {
  try {
    const res = await fetch(`${url}?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop`, { headers: UA });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 5000) throw new Error("chica");
    writeFileSync(`src/assets/products/${slug}.jpg`, buf);
    results.push(`OK ${slug} (${Math.round(buf.length / 1024)} KB)`);
  } catch (e) {
    results.push(`ERROR ${slug}: ${e.message}`);
  }
}
console.log(results.join("\n"));
console.log("extractor candidata:", picks["extractor-4-filtro-carbon"]);
