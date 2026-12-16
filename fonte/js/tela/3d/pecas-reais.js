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
