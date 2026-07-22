/**
 * Recorta o fundo preto da logo e gera versões nítidas e justas.
 *
 * Medições do arquivo original (1254x1254):
 *   fundo            → luma 2.7-16,  B-R  8-12  (constante em toda a imagem)
 *   faixa "ACONTECE" → luma 10-16,   B-R 31-46
 * A luminância NÃO separa os dois; o excesso de azul separa com folga.
 * Por isso a opacidade é o máximo entre uma rampa de luma e uma de azul.
 *
 * O RGB é preservado como está: a arte já foi renderizada sobre um preto
 * quase idêntico ao fundo do site (#0a0e1a), então compõe corretamente.
 * "Des-multiplicar" pela opacidade só amplificava os blocos 8x8 de JPEG.
 */
const fs = require("fs");
const path = require("path");
const { decode, encode } = require("./png");

const SRC = path.join(__dirname, "..", "design", "logo-original.png");
const OUTDIR = path.join(__dirname, "..", "public");

const smooth = (v, lo, hi) => {
  const t = Math.min(1, Math.max(0, (v - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
};

const img = decode(fs.readFileSync(SRC));
const { width: W, height: H, data } = img;

// ---------- 1. opacidade: luminância OU excesso de azul ----------
let alpha = new Float32Array(W * H);
for (let i = 0; i < W * H; i++) {
  const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
  const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  alpha[i] = Math.max(smooth(luma, 17, 42), smooth(b - r, 15, 32));
}

// ---------- 2. suaviza o alpha (dissolve os blocos de JPEG) ----------
function boxBlur(src, w, h, radius) {
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let s = 0, n = 0;
      for (let k = -radius; k <= radius; k++) {
        const xx = x + k;
        if (xx >= 0 && xx < w) { s += src[y * w + xx]; n++; }
      }
      tmp[y * w + x] = s / n;
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let s = 0, n = 0;
      for (let k = -radius; k <= radius; k++) {
        const yy = y + k;
        if (yy >= 0 && yy < h) { s += tmp[yy * w + x]; n++; }
      }
      out[y * w + x] = s / n;
    }
  }
  return out;
}

alpha = boxBlur(alpha, W, H, 2);
alpha = boxBlur(alpha, W, H, 2);

// reforça o miolo: o que já era sólido volta a 1 (o blur não deve furar a arte)
for (let i = 0; i < W * H; i++) {
  alpha[i] = Math.min(1, alpha[i] * 1.25);
}

// Limpa o halo em blocos do brilho ao redor do microfone: pixels escuros com
// opacidade parcial são resíduo de JPEG e não contribuem em nada sobre fundo
// escuro. A arte sólida (alpha ~1, inclusive a faixa navy) fica intocada.
for (let i = 0; i < W * H; i++) {
  const a = alpha[i];
  if (a >= 0.92) continue;
  const luma =
    0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2];
  if (luma < 70) alpha[i] = a * Math.pow(a / 0.92, 1.6);
}

// ---------- 3. bounding box por projeção (robusto a ruído solto) ----------
const colSum = new Float64Array(W), rowSum = new Float64Array(H);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const a = alpha[y * W + x];
    colSum[x] += a; rowSum[y] += a;
  }
}
const cutoff = (arr) => Math.max(...arr) * 0.012;
function bounds(arr) {
  const c = cutoff(arr);
  let lo = 0, hi = arr.length - 1;
  while (lo < arr.length && arr[lo] < c) lo++;
  while (hi > lo && arr[hi] < c) hi--;
  return [lo, hi];
}
let [minX, maxX] = bounds(colSum);
let [minY, maxY] = bounds(rowSum);

const pad = 6;
minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad);
maxX = Math.min(W - 1, maxX + pad); maxY = Math.min(H - 1, maxY + pad);
const cw = maxX - minX + 1, ch = maxY - minY + 1;

console.log(`origem   ${W}x${H}`);
console.log(`recorte  x:${minX}-${maxX} y:${minY}-${maxY} => ${cw}x${ch}`);
console.log(`proporção ${(cw / ch).toFixed(3)}:1 (era 1:1 com ${(100 - (ch / H) * 100).toFixed(0)}% de margem morta na vertical)`);

// ---------- 4. RGBA recortado ----------
const out = Buffer.alloc(cw * ch * 4);
for (let y = 0; y < ch; y++) {
  for (let x = 0; x < cw; x++) {
    const si = (y + minY) * W + (x + minX);
    const di = (y * cw + x) * 4;
    out[di] = data[si * 4];
    out[di + 1] = data[si * 4 + 1];
    out[di + 2] = data[si * 4 + 2];
    out[di + 3] = Math.round(Math.min(1, alpha[si]) * 255);
  }
}
fs.writeFileSync(path.join(OUTDIR, "logo.png"), encode({ width: cw, height: ch, data: out }));
console.log(`gravado public/logo.png (${cw}x${ch})`);

// ---------- 5. ícones quadrados (fundo navy sólido) ----------
function square(size, srcW, srcH, srcBuf, bg) {
  const scale = Math.min(size / srcW, size / srcH) * 0.9;
  const dw = Math.max(1, Math.round(srcW * scale));
  const dh = Math.max(1, Math.round(srcH * scale));
  const ox = Math.round((size - dw) / 2), oy = Math.round((size - dh) / 2);
  const buf = Buffer.alloc(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    buf[i * 4] = bg[0]; buf[i * 4 + 1] = bg[1]; buf[i * 4 + 2] = bg[2]; buf[i * 4 + 3] = 255;
  }
  // reamostragem por área — preserva o traço fino ao reduzir
  for (let y = 0; y < dh; y++) {
    for (let x = 0; x < dw; x++) {
      const x0 = Math.floor((x / dw) * srcW);
      const x1 = Math.max(x0 + 1, Math.floor(((x + 1) / dw) * srcW));
      const y0 = Math.floor((y / dh) * srcH);
      const y1 = Math.max(y0 + 1, Math.floor(((y + 1) / dh) * srcH));
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let sy = y0; sy < y1; sy++) {
        for (let sx = x0; sx < x1; sx++) {
          const s = (sy * srcW + sx) * 4;
          const sa = srcBuf[s + 3] / 255;
          r += srcBuf[s] * sa; g += srcBuf[s + 1] * sa; b += srcBuf[s + 2] * sa;
          a += sa; n++;
        }
      }
      const av = a / n;
      const di = ((y + oy) * size + (x + ox)) * 4;
      if (av > 0.001) {
        buf[di] = Math.round((r / n) + bg[0] * (1 - av));
        buf[di + 1] = Math.round((g / n) + bg[1] * (1 - av));
        buf[di + 2] = Math.round((b / n) + bg[2] * (1 - av));
      }
    }
  }
  return { width: size, height: size, data: buf };
}

const NAVY = [10, 14, 26];
fs.writeFileSync(path.join(OUTDIR, "icon.png"), encode(square(512, cw, ch, out, NAVY)));
fs.writeFileSync(path.join(OUTDIR, "apple-icon.png"), encode(square(180, cw, ch, out, NAVY)));
console.log("gravado public/icon.png (512) e public/apple-icon.png (180)");

// ---------- 5b. imagem Open Graph 1200x630 ----------
// Usada na prévia de links no WhatsApp/Instagram/Facebook — canal principal
// do cliente, então vale ter uma imagem própria em vez da logo crua.
function ogImage(OW, OH) {
  const buf = Buffer.alloc(OW * OH * 4);
  for (let y = 0; y < OH; y++) {
    for (let x = 0; x < OW; x++) {
      const i = (y * OW + x) * 4;
      // gradiente radial azul saindo do centro-alto, sobre o navy da marca
      const dx = (x - OW * 0.5) / (OW * 0.62);
      const dy = (y - OH * 0.34) / (OH * 0.72);
      const g = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
      const k = Math.pow(g, 2.2) * 0.55;
      buf[i] = Math.round(NAVY[0] + (26 - NAVY[0]) * k);
      buf[i + 1] = Math.round(NAVY[1] + (95 - NAVY[1]) * k);
      buf[i + 2] = Math.round(NAVY[2] + (214 - NAVY[2]) * k);
      buf[i + 3] = 255;
    }
  }
  // logo centrada ocupando ~72% da largura
  const scale = Math.min((OW * 0.72) / cw, (OH * 0.62) / ch);
  const dw = Math.round(cw * scale), dh = Math.round(ch * scale);
  const ox = Math.round((OW - dw) / 2), oy = Math.round((OH - dh) / 2);
  for (let y = 0; y < dh; y++) {
    for (let x = 0; x < dw; x++) {
      const x0 = Math.floor((x / dw) * cw);
      const x1 = Math.max(x0 + 1, Math.floor(((x + 1) / dw) * cw));
      const y0 = Math.floor((y / dh) * ch);
      const y1 = Math.max(y0 + 1, Math.floor(((y + 1) / dh) * ch));
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let sy = y0; sy < y1; sy++) {
        for (let sx = x0; sx < x1; sx++) {
          const s = (sy * cw + sx) * 4;
          const sa = out[s + 3] / 255;
          r += out[s] * sa; g += out[s + 1] * sa; b += out[s + 2] * sa;
          a += sa; n++;
        }
      }
      const av = a / n;
      const di = ((y + oy) * OW + (x + ox)) * 4;
      if (av > 0.001) {
        buf[di] = Math.min(255, Math.round(r / n + buf[di] * (1 - av)));
        buf[di + 1] = Math.min(255, Math.round(g / n + buf[di + 1] * (1 - av)));
        buf[di + 2] = Math.min(255, Math.round(b / n + buf[di + 2] * (1 - av)));
      }
    }
  }
  return { width: OW, height: OH, data: buf };
}

fs.writeFileSync(path.join(OUTDIR, "og-image.png"), encode(ogImage(1200, 630)));
console.log("gravado public/og-image.png (1200x630)");

// ---------- 6. relatório ----------
let transp = 0, opaco = 0, parcial = 0;
for (let i = 0; i < cw * ch; i++) {
  const a = out[i * 4 + 3];
  if (a < 10) transp++; else if (a > 245) opaco++; else parcial++;
}
const pct = (v) => ((100 * v) / (cw * ch)).toFixed(1) + "%";
console.log(`alpha: transparente ${pct(transp)} | opaco ${pct(opaco)} | parcial ${pct(parcial)}`);
