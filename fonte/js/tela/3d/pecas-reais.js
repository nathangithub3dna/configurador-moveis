// TELA — desenho das ferragens próximo da peça real (pedido do Nathan 13/12: "eu gostaria de ver a peça real… para que não pareça mal feito").
// Perfil G, corrediça telescópica e trilho de correr são a SEÇÃO da peça extrudada no comprimento; parafusos, pinos e cavilhas
// são peças torneadas (cabeça, rosca, ponta). Medidas de seção marcadas [Suposição] onde não há ficha do fabricante.
// Cores do material: aço bicromatizado (amarelo-dourado) e zincado (prata), náilon, madeira, alumínio anodizado.

// leva uma seção desenhada em (u, v) e extrudada em s para o lugar da peça: u, v e s viram os eixos do mundo dados
function extrudarSecao(pontos, comp, U, V, origem) {
  const S = new THREE.Vector3().crossVectors(U, V);
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pontos.map(([u, v]) => new THREE.Vector2(u, v))), { depth:comp, bevelEnabled:false, curveSegments:6 });
  g.applyMatrix4(new THREE.Matrix4().makeBasis(U, V, S).setPosition(...origem));
  return g;
}
const arco = (cu, cv, r, a0, a1, n = 5) => Array.from({ length:n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cu + r * Math.cos(a), cv + r * Math.sin(a)]; });

// PERFIL G (alumínio): U que abraça a borda da porta por fora + face da frente com a cava + aba de cima
function geoPerfilG(pc) {
  const [x0, x1, y0, y1, z0, z1] = pc.box, sd = pc.forma.saida || (pc.forma.embaixo ? 'baixo' : 'cima');
  const ref = Object.values(PUXADORES).find(p => p.ref === pc.ref), enc = ref ? ref.larg - ref.reducao : 10;   // quanto a porta entra no perfil
  // Seção como a peça real: o perfil ABRAÇA a borda da porta por fora (encaixe em U, as paredes ficam fora da espessura do MDF,
  // nada entra na madeira); a cava fica na FRENTE: o dedo entra de frente, por baixo da aba de cima, e puxa (funciona com tampo logo acima).
  // Largura externa do dado (Rometal RM-086: 20,5 para MDF 18); fundo da cava e aba [Suposição: sem ficha do fabricante].
  const d = z1 - z0, alt = (sd === 'esq' || sd === 'dir' ? x1 - x0 : y1 - y0) + enc, r = 2;
  const e = paredePerfil(ref, d), f = d + e;   // parede do U e face da frente (s = 0 é a face de trás da porta)
  const cava = Math.min(12, d - 5), soleira = enc + 3, aba = 4;   // fundo da cava, altura da soleira, aba de cima que o dedo puxa
  const pts = [[-e, 0], [0, 0], [0, enc], [d, enc], [d, 0], [f, 0], [f, soleira], [f - cava, soleira],
    [f - cava, alt - e], [f - 3, alt - e], [f - 3, alt - e - aba], [f, alt - e - aba], [f, alt - r], ...arco(f - r, alt - r, r, 0, Math.PI / 2), [-e, alt]];
  const U = new THREE.Vector3(0, 0, 1);
  if (sd === 'cima')  return extrudarSecao(pts, x1 - x0, U, new THREE.Vector3(0, 1, 0), [x1, y0 - enc, z0]);
  if (sd === 'baixo') return extrudarSecao(pts, x1 - x0, U, new THREE.Vector3(0, -1, 0), [x0, y1 + enc, z0]);
  if (sd === 'dir')   return extrudarSecao(pts, y1 - y0, U, new THREE.Vector3(1, 0, 0), [x0 - enc, y0, z0]);
  return extrudarSecao(pts, y1 - y0, U, new THREE.Vector3(-1, 0, 0), [x1 + enc, y1, z0]);
}

// CORREDIÇA TELESCÓPICA 45 mm: canal externo em C (preso na lateral), miolo e trilho interno (preso na gaveta)
function geoCorredica(pc) {
  const [x0, x1, y0, y1, z0, z1] = pc.box, w = x1 - x0, h = y1 - y0, esq = pc.lado !== 'dir', e = 1.2;
  const lado = esq ? 1 : -1, base = esq ? x0 : x1;
  // seção em (s = da lateral para a gaveta, t = altura); x = base + lado*s
  const C = (s0, s1, t0, t1) => [[s0, t0], [s1, t0], [s1, t0 + e], [s0 + e, t0 + e], [s0 + e, t1 - e], [s1, t1 - e], [s1, t1], [s0, t1]];   // canal em C aberto para a gaveta
  const partes = [C(0, w * 0.62, 0, h), C(w * 0.3, w * 0.86, h * 0.13, h * 0.87), [[w - e, h * 0.25], [w, h * 0.25], [w, h * 0.75], [w - e, h * 0.75]]];
  const geos = partes.map(pts => {
    const shape = new THREE.Shape(pts.map(([s, t]) => new THREE.Vector2(base + lado * s, y0 + t)));
    const g = new THREE.ExtrudeGeometry(shape, { depth:z1 - z0, bevelEnabled:false }); g.translate(0, 0, z0);
    return g.toNonIndexed();
  });
  // esferas (rolamentos) aparentes na frente, entre o canal e o miolo
  for (const t of [h * 0.2, h * 0.8]) { const b = new THREE.SphereGeometry(1.6, 8, 6); b.translate(base + lado * w * 0.45, y0 + t, z1 - 8); geos.push(b.toNonIndexed()); }
  return mergeGeometries(geos);
}

// TRILHO DE CORRER (alumínio): base com 3 paredes = 2 canais, um para cada folha; o de cima fica de cabeça para baixo
function geoTrilho(pc) {
  const [x0, x1, y0, y1, z0, z1] = pc.box, d = z1 - z0, h = y1 - y0, e = 1.4, cima = /superior/.test(pc.id), m = d / 2;
  const pts = [[0, 0], [d, 0], [d, h], [d - e, h], [d - e, e], [m + e / 2, e], [m + e / 2, h * 0.8], [m - e / 2, h * 0.8], [m - e / 2, e], [e, e], [e, h], [0, h]];
  const U = new THREE.Vector3(0, 0, 1);
  return cima ? extrudarSecao(pts, x1 - x0, U, new THREE.Vector3(0, -1, 0), [x0, y1, z0]) : extrudarSecao(pts, x1 - x0, U, new THREE.Vector3(0, 1, 0), [x1, y0, z0]);
}

// FIXADORES torneados, ao longo de +Y (do lado de entrada para a ponta), centrados no meio do comprimento
const FIX_REAL = {
  // [material, tipo do desenho]
  'paraf-40x50': ['bicromatizado', 'parafuso'], 'paraf-40x30': ['bicromatizado', 'parafuso'],
  'paraf-35x14': ['zincado', 'parafuso'], 'paraf-35x25': ['zincado', 'parafuso'],
  'paraf-50x60-bucha': ['zincado', 'bucha'], 'cavilha-8x30': ['madeira', 'cavilha'], 'minifix-15': ['zincado', 'pino'],
  'pino-5': ['niquelado', 'pino'], 'suporte-vidro-5': ['niquelado', 'pino'], 'pino-oculto': ['escuro', 'pino'],
};
const MAT_FIX = {
  bicromatizado: new THREE.MeshPhongMaterial({ color:0xc9a243, specular:0xfff2c0, shininess:70, clippingPlanes:planos }),
  zincado:       new THREE.MeshPhongMaterial({ color:0xb9c0c7, specular:0xffffff, shininess:80, clippingPlanes:planos }),
  niquelado:     new THREE.MeshPhongMaterial({ color:0xd3d6da, specular:0xffffff, shininess:110, clippingPlanes:planos }),
  escuro:        new THREE.MeshPhongMaterial({ color:0x3d4247, specular:0x888888, shininess:60, clippingPlanes:planos }),
  madeira:       new THREE.MeshLambertMaterial({ color:0xd9b98a, clippingPlanes:planos }),
  nailon:        new THREE.MeshLambertMaterial({ color:0xe4e0d6, clippingPlanes:planos }),
};
const tipoFixReal = tipo => FIX_REAL[tipo] || (/^fischer-sx/.test(tipo) ? ['zincado', 'bucha'] : ['zincado', 'parafuso']);
const torno = (perfil, n = 14) => new THREE.LatheGeometry(perfil.map(([r, y]) => new THREE.Vector2(Math.max(r, 0.01), y)), n);
// parafuso: cabeça escareada (2 × o diâmetro), rosca em dente de serra (passo ≈ 0,45 × d) e ponta
function perfilParafuso(d, L) {
  const ri = d * 0.36, re = d / 2, p = Math.max(0.9, d * 0.45), y0 = -L / 2, cab = d * 0.6, pts = [[0, y0], [d, y0], [d, y0 + 0.3], [ri, y0 + cab]];
  for (let y = y0 + cab + p * 0.5; y < L / 2 - d; y += p) pts.push([re, y], [ri, y + p * 0.7]);
  pts.push([ri, L / 2 - d], [0.2, L / 2]);
  return pts.slice().sort((a, b) => a[1] - b[1]);
}
const geoFixReal = {};
function geometriaFixador(f) {
  const [, forma] = tipoFixReal(f.tipo), chave = forma + ':' + f.d + 'x' + f.comp;
  if (geoFixReal[chave]) return geoFixReal[chave];
  const L = f.comp, d = f.d;
  let g;
  if (forma === 'parafuso') {
    g = torno(perfilParafuso(d, L), 12);
  } else if (forma === 'cavilha') {
    // cavilha estriada: anéis rasos ao longo do corpo, pontas chanfradas
    const r = d / 2, pts = [[0, -L / 2], [r - 0.6, -L / 2], [r, -L / 2 + 1]];
    for (let y = -L / 2 + 2; y < L / 2 - 2; y += 2) pts.push([r, y], [r - 0.35, y + 1]);
    pts.push([r, L / 2 - 1], [r - 0.6, L / 2], [0, L / 2]);
    g = torno(pts, 14);
  } else if (forma === 'pino') {
    // pino de prateleira: corpo que entra na lateral + colar + apoio
    const r = d / 2, pts = [[0, -L / 2], [r * 1.5, -L / 2], [r * 1.5, -L / 2 + 1.5], [r, -L / 2 + 1.5], [r, L / 2 - 0.6], [r - 0.6, L / 2], [0, L / 2]];
    g = torno(pts, 14);
  } else {
    // parede: bucha de náilon (ranhuras) em volta do parafuso; o parafuso passa pela travessa
    const rb = d * 0.8, bL = Math.min(L * 0.55, 60), pts = [[0, L / 2 - bL]];
    for (let y = L / 2 - bL; y < L / 2 - 2; y += 4) pts.push([rb, y], [rb * 0.82, y + 2]);
    pts.push([rb * 0.7, L / 2], [0, L / 2]);
    g = torno(pts, 12); g.userData.bucha = true;
  }
  return (geoFixReal[chave] = g);
}
function materialFixador(f) { return MAT_FIX[tipoFixReal(f.tipo)[0]]; }
// parafuso da bucha (parede): desenhado à parte, sobre a bucha
function geometriaParafusoParede(f) { const k = 'pp:' + f.d + 'x' + f.comp; return geoFixReal[k] ||= torno(perfilParafuso(f.d * 0.8, f.comp), 12); }
// tapa-furo e tampão (item 88): disco na cor da peça, sempre visível, porque é o que se vê no móvel pronto
function geometriaTampa(f) { const k = 'tampa:' + f.d + 'x' + f.comp; return geoFixReal[k] ||= new THREE.CylinderGeometry(f.d / 2, f.d / 2, f.comp, 28); }
// tambor do minifix: disco de zamac encaixado na face da peça
function geometriaTambor(t) { const k = 'tambor:' + t.d + 'x' + t.prof; return geoFixReal[k] ||= new THREE.CylinderGeometry(t.d / 2, t.d / 2, t.prof, 24); }
const matTampa = {};
const materialTampa = pc => matTampa[pc.mat] ||= new THREE.MeshLambertMaterial({ color:MATERIAIS[pc.mat].cor, clippingPlanes:planos });

// PUXADOR TUBULAR (alça em H, item 118 — Hettich Asopus 128: Ø12, 140 de comprimento, 40 de altura): barra redonda e dois pés redondos.
// Pés com 0,8 do diâmetro da barra [Suposição: a ficha não dá o diâmetro do pé]. Origem: centro da peça na face da frente.
function geoPuxadorTubular(vertical, comp, larg, proj, furacao) {
  const r = larg / 2, rp = r * 0.8, barra = new THREE.CapsuleGeometry(r, Math.max(comp - larg, 1), 8, 20);   // em pé (eixo y)
  if (!vertical) barra.rotateZ(Math.PI / 2);
  barra.translate(0, 0, proj - r);
  const partes = [barra];
  for (const sn of [-1, 1]) { const p = new THREE.CylinderGeometry(rp, rp, proj - r, 16); p.rotateX(Math.PI / 2); p.translate(vertical ? 0 : sn * furacao / 2, vertical ? sn * furacao / 2 : 0, (proj - r) / 2); partes.push(p); }
  return mergeGeometries(partes.map(q => q.toNonIndexed()));
}
// DOBRADIÇA BLUM CLIP top BLUMOTION 71B3550 (item 118) — modelo completo: caneco na porta, braço e calço na lateral.
// Medidas da ficha: caneco Ø35 × 13, centro a 22 da borda; parafusos do caneco a 45 entre si e 9,5 para dentro; calço com a linha a 37 da frente e furos a 32.
// Formato do braço, da cabeça e do calço: [Suposição: desenho aproximado, sem o arquivo CAD da Blum].
const DOB = { caneco:35, prof:12, abaLarg:12, abaComp:56, abaDentro:9.5, cabeca:18, braco:13, bracoAlt:16, bracoComp:58, calcoLinha:37, calcoAlt:42, calcoComp:18, calcoEsp:9 };
// eixos da dobradiça: porta → a lateral está em x; basculante → o topo está em y
const eixoDob = pc => pc.mov?.tipo === 'basculante' ? { n:1, l:0 } : { n:0, l:1 };
function caixaEixos(ax, a0, a1, l0, l1, z0, z1) { const b = [0, 0, 0, 0, z0, z1]; b[2*ax.n] = Math.min(a0, a1); b[2*ax.n+1] = Math.max(a0, a1); b[2*ax.l] = l0; b[2*ax.l+1] = l1; return b; }
const caixaGeo = b => { const g = new THREE.BoxGeometry(b[1]-b[0], b[3]-b[2], b[5]-b[4]); g.translate((b[0]+b[1])/2, (b[2]+b[3])/2, (b[4]+b[5])/2); return g.toNonIndexed(); };
function geoDobradicaCaneco(pc) {
  const ax = eixoDob(pc), b = pc.box, zc = b[4] + 1, cN = (b[2*ax.n] + b[2*ax.n+1]) / 2, cL = (b[2*ax.l] + b[2*ax.l+1]) / 2;
  const piv = pc.mov?.tipo === 'basculante' ? pc.mov.pivY : pc.mov?.pivX, sIn = piv === undefined || cN >= piv ? 1 : -1;   // para dentro da porta
  const copo = new THREE.CylinderGeometry(DOB.caneco/2, DOB.caneco/2, DOB.prof, 28); copo.rotateX(Math.PI/2);
  const c3 = [0, 0, zc + DOB.prof/2]; c3[ax.n] = cN; c3[ax.l] = cL; copo.translate(...c3);
  const aba = caixaEixos(ax, cN + sIn*(DOB.abaDentro - DOB.abaLarg/2), cN + sIn*(DOB.abaDentro + DOB.abaLarg/2), cL - DOB.abaComp/2, cL + DOB.abaComp/2, zc - 1.5, zc);
  const cab = caixaEixos(ax, cN - DOB.cabeca/2, cN + DOB.cabeca/2, cL - DOB.bracoAlt/2, cL + DOB.bracoAlt/2, zc - 11, zc - 1.5);
  return mergeGeometries([copo.toNonIndexed(), caixaGeo(aba), caixaGeo(cab)]);
}
// braço e calço: acha a chapa do lado do eixo (lateral, divisória ou topo) e encosta neles a face de dentro dela
function bracoDobradica(pc, pecas) {
  const ax = eixoDob(pc), b = pc.box, zc = b[4] + 1, cN = (b[2*ax.n] + b[2*ax.n+1]) / 2, cL = (b[2*ax.l] + b[2*ax.l+1]) / 2;
  const piv = pc.mov?.tipo === 'basculante' ? pc.mov.pivY : pc.mov?.pivX; if (piv === undefined) return null;
  const sIn = cN >= piv ? 1 : -1, zLinha = zc - DOB.calcoLinha;
  const face = q => sIn > 0 ? q.box[2*ax.n+1] : q.box[2*ax.n];
  const cand = pecas.filter(q => q.cat === 'caixa' && q.box && q.box[2*ax.l] <= cL && q.box[2*ax.l+1] >= cL && q.box[4] <= zLinha && q.box[5] >= zLinha - 1
    && (sIn > 0 ? face(q) <= cN + 6 && face(q) >= piv - 30 : face(q) >= cN - 6 && face(q) <= piv + 30));
  if (!cand.length) return null;
  const painel = cand.reduce((m, q) => Math.abs(face(q) - cN) < Math.abs(face(m) - cN) ? q : m), f = face(painel);
  const braco = caixaEixos(ax, f, f + sIn*DOB.braco, cL - DOB.bracoAlt/2, cL + DOB.bracoAlt/2, zc - DOB.bracoComp, zc - 11);
  const calco = caixaEixos(ax, f, f + sIn*DOB.calcoEsp, cL - DOB.calcoAlt/2, cL + DOB.calcoAlt/2, zLinha - DOB.calcoComp/2, zLinha + DOB.calcoComp/2);
  return { painel, g:mergeGeometries([caixaGeo(braco), caixaGeo(calco)]) };
}
