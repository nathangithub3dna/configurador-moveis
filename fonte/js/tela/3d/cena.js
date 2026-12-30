// TELA — cena 3D técnica: materiais, peças, luzes, explodir, cortes, tema (parte do antigo tela.js, na mesma ordem: ver pagina.html)
/* =====================================================================
   6. CENA 3D TÉCNICA
   ===================================================================== */
const palco = $('palco');
const renderer = new THREE.WebGLRenderer({ antialias:true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, 2));
renderer.localClippingEnabled = true;
palco.prepend(renderer.domElement);
const rotulos = new CSS2DRenderer(); rotulos.domElement.className = 'rotulos'; palco.append(rotulos.domElement);

const cena = new THREE.Scene();
const camP = new THREE.PerspectiveCamera(32, 1, 5, 60000);
const camO = new THREE.OrthographicCamera(-1, 1, 1, -1, -60000, 60000);
let cam = camP;
const controles = new OrbitControls(cam, renderer.domElement);
controles.enableDamping = true; controles.dampingFactor = 0.12;

const luzCeu = new THREE.HemisphereLight(0xffffff, 0x9aa3a8, 1.9); cena.add(luzCeu);
const luz1 = new THREE.DirectionalLight(0xffffff, 1.5); luz1.position.set(1400, 2200, 2600); cena.add(luz1);
const luz2 = new THREE.DirectionalLight(0xffffff, 0.5); luz2.position.set(-1600, 900, 800); cena.add(luz2);

const planos = [];
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const matCat = {}; Object.keys(CATS).forEach(c => matCat[c] = new THREE.MeshLambertMaterial({ clippingPlanes:planos, side:THREE.DoubleSide, polygonOffset:true, polygonOffsetFactor:1, polygonOffsetUnits:1 }));
// ferragens sem cor própria (corrediça, trilho, dobradiça…): aço zincado com brilho
matCat.ferragem = new THREE.MeshPhongMaterial({ specular:0xffffff, shininess:80, clippingPlanes:planos, side:THREE.DoubleSide });
const matCor = {};
// TEXTURA REAL (item 79): peça de material com "textura" (dados/texturas.json) mostra a imagem do padrão, na escala da chapa e com o veio na direção da peça
const matTex = {};
function texturaDoMaterial(mat) {
  const id = MATERIAIS[mat]?.textura, T = id && TEXTURAS?.[id];
  if (!T) return null;
  if (!matTex[mat]) {
    const tx = new THREE.TextureLoader().load(T.img);
    tx.wrapS = tx.wrapT = THREE.MirroredRepeatWrapping; tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4;
    matTex[mat] = new THREE.MeshLambertMaterial({ map:tx, clippingPlanes:planos, side:THREE.DoubleSide, polygonOffset:true, polygonOffsetFactor:1, polygonOffsetUnits:1 });
  }
  return { mat: matTex[mat], T };
}
// coordenadas da imagem em mm: o veio (vertical da imagem) segue o comprimento ou a largura da peça, conforme pc.veio
function mapearTextura(g, pc, T) {
  const b = pc.box, ext = [b[1]-b[0], b[3]-b[2], b[5]-b[4]];
  const esp = [0,1,2].reduce((a, i) => Math.abs(ext[i] - pc.esp) < Math.abs(ext[a] - pc.esp) ? i : a, 0);
  const planos2 = [0,1,2].filter(i => i !== esp), alvo = pc.veio === 'larg' ? pc.larg : pc.comp;
  const veio = planos2.find(i => Math.abs(ext[i] - alvo) < 0.6) ?? planos2.reduce((a, i) => ext[i] > ext[a] ? i : a, planos2[0]);
  // cada peça sai de um ponto diferente da chapa (sorteio fixo pelo nome da peça), sem passar da borda da imagem
  let hs = 0; for (const ch of String(pc.id)) hs = (hs * 31 + ch.charCodeAt(0)) >>> 0;
  const sorte = k => ((hs >>> (k * 8)) & 255) / 255, tam = [T.largMm, T.altMm];
  const pos = g.attributes.position, nor = g.attributes.normal, uv = new Float32Array(pos.count * 2);
  for (let k = 0; k < pos.count; k++) {
    const p = [pos.getX(k), pos.getY(k), pos.getZ(k)], n = [nor.getX(k), nor.getY(k), nor.getZ(k)].map(Math.abs);
    const face = n[0] >= n[1] && n[0] >= n[2] ? 0 : n[1] >= n[2] ? 1 : 2;
    const outros = [0,1,2].filter(i => i !== face), v = outros.includes(veio) ? veio : outros[1], u = outros.find(i => i !== v);
    const uu = (p[u] - b[2*u]) / tam[0], vv = (p[v] - b[2*v]) / tam[1];
    uv[2*k] = uu + sorte(0) * Math.max(0, 1 - ext[u] / tam[0]); uv[2*k+1] = vv + sorte(1) * Math.max(0, 1 - ext[v] / tam[1]);
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
// chapas na cor do próprio material, em qualquer tema (13/12: no tema escuro o MDF branco saía cinza, porque usava a cor do tema por tipo de peça)
const CATS_CHAPA = ['caixa', 'frente', 'gaveta', 'fundo', 'enchimento', 'tampo', 'livre'], matMaterial = {};
const matDoMaterial = pc => CATS_CHAPA.includes(pc.cat) && MATERIAIS[pc.mat]?.cor
  ? (matMaterial[pc.cat + ':' + pc.mat] ||= new THREE.MeshLambertMaterial({ color:MATERIAIS[pc.mat].cor, clippingPlanes:planos })) : null;
const matDe = pc => pc.cor !== undefined ? (matCor[pc.cor] ||= pc.cat === 'ferragem' ? new THREE.MeshPhongMaterial({ color:pc.cor, specular:0xffffff, shininess:70, clippingPlanes:planos }) : new THREE.MeshLambertMaterial({ color:pc.cor, clippingPlanes:planos }))
  : (texturaDoMaterial(pc.mat)?.mat || matDoMaterial(pc) || matCat[pc.cat]);
let fixObjs = [];
function aplicarFix() {
  const on = estado.fix;
  const transparentes = Object.entries(matMaterial).filter(([k]) => !/^(tampo|livre):/.test(k)).map(([, m]) => m);
  for (const m of [...['caixa','gaveta','enchimento','fundo','frente'].map(c => matCat[c]), ...transparentes, ...Object.values(matTex)]) { if (!m) continue; m.transparent = on; m.opacity = on ? 0.16 : 1; m.depthWrite = !on; m.needsUpdate = true; }
  fixObjs.forEach(o => o.visible = on);
  const leg = document.getElementById('legFix'); if (leg) leg.hidden = !on;
}
matCat.tampo.transparent = true; matCat.tampo.opacity = 0.5; matCat.tampo.depthWrite = false;
matCat.vidro.transparent = true; matCat.vidro.opacity = 0.4; matCat.vidro.depthWrite = false;   // prateleira de vidro (item 19)
const matSel = new THREE.MeshLambertMaterial({ clippingPlanes:planos, side:THREE.DoubleSide, polygonOffset:true, polygonOffsetFactor:1, polygonOffsetUnits:1 });
const matLinha = new THREE.LineBasicMaterial({ clippingPlanes:planos, transparent:true, opacity:0.7 });
const matCota = new THREE.LineBasicMaterial({ depthTest:false, transparent:true });
const matMed = new THREE.MeshBasicMaterial({ depthTest:false });
const matParede = new THREE.MeshLambertMaterial({ side:THREE.DoubleSide, transparent:true, opacity:0.55, depthWrite:false });
const matEsgoto = new THREE.MeshBasicMaterial({ transparent:true, opacity:0.28, depthWrite:false, side:THREE.DoubleSide });

const raiz = new THREE.Group(); cena.add(raiz);
const ambiente = new THREE.Group(); cena.add(ambiente);
const grupoCotas = new THREE.Group(); cena.add(grupoCotas);
const grupoMedida = new THREE.Group(); cena.add(grupoMedida);
let nos = new Map(), grade = null, esgotoObj = null, dimsCena = null;

function geometriaDe(pc) {
  const [x0,x1,y0,y1,z0,z1] = pc.box, w=x1-x0, h=y1-y0, d=z1-z0;
  const c = [(x0+x1)/2, (y0+y1)/2, (z0+z1)/2];
  let g;
  if (pc.papel === 'corredica') return geoCorredica(pc);      // tela/3d/pecas-reais.js
  if (pc.papel === 'trilho-correr') return geoTrilho(pc);
  if (pc.papel === 'dobradica') return geoDobradicaCaneco(pc);   // tela/3d/pecas-reais.js
  if (pc.forma?.tipo === 'livre') {
    // peça livre: contorno do desenho (recortes na borda de cima, vazados) extrudado para dentro da face A, nos eixos da peça
    const f = pc.forma, pts = [[0,0],[f.W,0],[f.W,f.H]];
    f.recortes.slice().sort((a,b) => b.x - a.x).forEach(r => pts.push([r.x+r.w,f.H],[r.x+r.w,f.H-r.h],[r.x,f.H-r.h],[r.x,f.H]));
    pts.push([0,f.H]);
    const sh = new THREE.Shape(pts.map(([u,v]) => new THREE.Vector2(u,v)));
    f.rasgos.forEach(r => sh.holes.push(new THREE.Path([[r.x,r.y],[r.x,r.y+r.h],[r.x+r.w,r.y+r.h],[r.x+r.w,r.y]].map(([u,v]) => new THREE.Vector2(u,v)))));
    g = new THREE.ExtrudeGeometry(sh, { depth:pc.esp, bevelEnabled:false }); g.translate(0, 0, -pc.esp);
    g.applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(...f.du), new THREE.Vector3(...f.dv), new THREE.Vector3(...f.n)).setPosition(...f.origem));
  } else if (pc.forma?.tipo === 'recorte') {
    const { rl, rp } = pc.forma, a=(w-rl)/2;
    const s = new THREE.Shape([[0,0],[a,0],[a,rp],[a+rl,rp],[a+rl,0],[w,0],[w,d],[0,d]].map(([u,v])=>new THREE.Vector2(u,v)));
    g = new THREE.ExtrudeGeometry(s, { depth:h, bevelEnabled:false });
    g.rotateX(Math.PI/2); g.translate(x0, y1, z0);
  } else if (pc.forma?.tipo === 'rasgos') {
    // chapa vertical (espessura em x) com rasgos passantes; contorno no plano (z, y)
    const sh = new THREE.Shape([[z0,y0],[z1,y0],[z1,y1],[z0,y1]].map(([u,v]) => new THREE.Vector2(u,v)));
    for (const r of pc.forma.lista) { const f = new THREE.Path([[r.z0,r.y0],[r.z0,r.y1],[r.z1,r.y1],[r.z1,r.y0]].map(([u,v]) => new THREE.Vector2(u,v))); sh.holes.push(f); }
    g = new THREE.ExtrudeGeometry(sh, { depth:w, bevelEnabled:false }); g.rotateY(-Math.PI/2); g.translate(x1, 0, 0);
  } else if (pc.forma?.tipo === 'cil' && pc.forma.eixo === 'y') {
    g = new THREE.CylinderGeometry(w/2, w/2, h, 40); g.translate(...c);
  } else if (pc.forma?.tipo === 'cil' && pc.forma.eixo === 'x') {
    // tubo deitado ao longo de x (cabideiro): seção oval com a altura e a profundidade da caixa (30 × 15)
    g = new THREE.CylinderGeometry(1, 1, w, 28); g.rotateZ(Math.PI/2); g.scale(1, h/2, d/2); g.translate(...c);
  } else if (pc.forma?.tipo === 'cil') {
    g = new THREE.CylinderGeometry(w/2, w/2, d, 28); g.rotateX(Math.PI/2); g.translate(...c);
  } else if (pc.forma?.tipo === 'puxador' && pc.forma.modelo === 'perfil') {
    g = geoPerfilG(pc);   // seção real do perfil G (tela/3d/pecas-reais.js)
  } else if (pc.forma?.tipo === 'puxador') {
    const v = pc.forma.dir === 'v', comp = v ? h : w, larg = v ? w : h, mod = pc.forma.modelo || 'barra';
    if (mod === 'bloco') {
      g = new THREE.BoxGeometry(v?larg:comp, v?comp:larg, d); g.translate(c[0], c[1], z0 + d/2);
    } else if (mod === 'tubular') {
      g = geoPuxadorTubular(v, comp, larg, d, pc.forma.furacao || (comp - 32)); g.translate(c[0], c[1], z0);   // tela/3d/pecas-reais.js
    } else if (mod === 'concha') {
      // concha: base fina na frente + casca saliente (o dedo entra por baixo)
      const base = new THREE.BoxGeometry(v?larg:comp, v?comp:larg, 4); base.translate(0, 0, 2);
      const casca = new THREE.BoxGeometry(v?larg:comp, v?comp:larg*0.55, d - 4); casca.translate(0, v?0:larg*0.22, 4 + (d-4)/2);
      g = mergeGeometries([base, casca].map(q => q.toNonIndexed())); g.translate(c[0], c[1], z0);
    } else {
      const barra = Math.min(10, d*0.3), haste = d - barra, fur = pc.forma.furacao || (comp - 32);
      const b = new THREE.BoxGeometry(v?larg:comp, v?comp:larg, barra); b.translate(0, 0, haste + barra/2);
      const parts = [b];
      [-1,1].forEach(sn => { const hs = new THREE.BoxGeometry(Math.min(8,larg), Math.min(8,larg), haste); hs.translate(v?0:sn*fur/2, v?sn*fur/2:0, haste/2); parts.push(hs); });
      g = mergeGeometries(parts.map(q => q.toNonIndexed())); g.translate(c[0], c[1], z0);
    }
  } else if (pc.forma?.tipo === 'mao-francesa') {
    // mão-francesa (13/12): braço de cima embaixo do móvel, braço na parede e o reforço em diagonal entre as pontas
    const b = pc.forma.barra, diag = Math.hypot(h, d), ang = Math.atan2(h, d);
    const cima = new THREE.BoxGeometry(w, b, d); cima.translate(0, h/2 - b/2, 0);
    const parede = new THREE.BoxGeometry(w, h, b); parede.translate(0, 0, -d/2 + b/2);
    const reforco = new THREE.BoxGeometry(w, b, diag); reforco.rotateX(-ang);
    g = mergeGeometries([cima, parede, reforco].map(q => q.toNonIndexed())); g.translate(...c);
  } else {
    g = new THREE.BoxGeometry(w, h, d); g.translate(...c);
  }
  return g;
}

function construirCena(res) {
  raiz.clear(); nos = new Map();
  const d = res.dims; dimsCena = d;
  raiz.position.y = grupoCotas.position.y = d.elev || 0;   // móvel suspenso: sobe até a altura de instalação (as peças ficam nas medidas do móvel)
  const mid = new THREE.Vector3(d.L/2, d.H/2, d.P/2);
  const centro = pc => new THREE.Vector3((pc.box[0]+pc.box[1])/2, (pc.box[2]+pc.box[3])/2, (pc.box[4]+pc.box[5])/2);
  const porId = new Map(res.pecas.map(pc => [pc.id, pc]));
  for (const pc of res.pecas) {
    const g = geometriaDe(pc), tex = pc.cor === undefined && texturaDoMaterial(pc.mat);
    if (tex) mapearTextura(g, pc, tex.T);
    const mesh = new THREE.Mesh(g, matDe(pc));
    mesh.userData.peca = pc;
    if (pc.cat !== 'tampo') mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 25), matLinha));
    const wrapper = new THREE.Group(), mover = new THREE.Group();
    if (pc.mov?.tipo === 'porta') { mover.position.set(pc.mov.pivX, 0, pc.mov.pivZ); mesh.position.set(-pc.mov.pivX, 0, -pc.mov.pivZ); }
    if (pc.mov?.tipo === 'basculante') { mover.position.set(pc.mov.pivX || 0, pc.mov.pivY, pc.mov.pivZ); mesh.position.copy(mover.position).multiplyScalar(-1); }   // gira na borda do eixo (em cima; embaixo se abre para baixo)
    mover.add(mesh); wrapper.add(mover); raiz.add(wrapper);
    const cExp = centro(pc.expPai ? porId.get(pc.expPai) : pc);
    nos.set(pc.id, { pc, mesh, wrapper, mover, dirExp: cExp.sub(mid), ang:0, slide:0 });
  }
  // dobradiça (item 118): o braço e o calço ficam presos na lateral, no grupo dela; o caneco anda com a porta
  for (const pc of res.pecas.filter(q => q.papel === 'dobradica')) {
    const b = bracoDobradica(pc, res.pecas); if (!b) continue;
    const no = nos.get(b.painel.id), m = new THREE.Mesh(b.g, matCat.ferragem);
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(b.g, 25), matLinha)); m.position.copy(no.mesh.position); m.userData.peca = pc; no.mover.add(m);
  }
  // fixações: ficam dentro do grupo da peça "dona" para acompanhar gaveta/explosão
  fixObjs = [];
  const fixs = res.fixacoes || calcularFixacoes(res.pecas), eixoY = new THREE.Vector3(0,1,0);
  for (const f of fixs) {
    const no = nos.get(f.dono); if (!no) continue;
    if (f.tampa) {   // tapa-furo (item 88): preso na peça, visível mesmo com "Fixações" desligado
      const g = geometriaTampa(f), d = new THREE.Vector3(...f.dir), m = new THREE.Mesh(g, materialTampa(no.pc));
      m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 25), matLinha)); m.quaternion.setFromUnitVectors(eixoY, d);
      m.position.set(...f.p).addScaledVector(d, f.comp/2).add(no.mesh.position); m.userData.fix = f; no.mover.add(m); continue;
    }
    // fixador desenhado como a peça real: cabeça, rosca, material (tela/3d/pecas-reais.js)
    const d = new THREE.Vector3(...f.dir), g = geometriaFixador(f);
    const poe = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.quaternion.setFromUnitVectors(eixoY, d);
      m.position.set(...f.p).addScaledVector(d, f.comp/2).add(no.mesh.position); m.userData.fix = f; no.mover.add(m); fixObjs.push(m); };
    poe(g, g.userData.bucha ? MAT_FIX.nailon : materialFixador(f));
    if (f.tambor) { const t = f.tambor, n = new THREE.Vector3(...t.n), m = new THREE.Mesh(geometriaTambor(t), MAT_FIX.zincado);
      m.quaternion.setFromUnitVectors(eixoY, n); m.position.set(...t.p).addScaledVector(n, -t.prof/2).add(no.mesh.position); m.userData.fix = f; no.mover.add(m); fixObjs.push(m); }
    if (g.userData.bucha) poe(geometriaParafusoParede(f), MAT_FIX.zincado);   // parede: o parafuso atravessa a travessa e entra na bucha
  }
  aplicarFix();
  document.querySelectorAll('[data-ferramenta="tampo"]').forEach(b => { b.hidden = !res.pecas.some(p => p.cat === 'tampo'); });
  document.querySelectorAll('[data-ferramenta="esgoto"]').forEach(b => { b.hidden = !d.faixaEsgoto; });
  construirAmbiente(d);
  aplicarVisibilidade();
  if (estado.sel && !nos.has(estado.sel)) estado.sel = null;
  destacar();
  construirCotas();
  limparMedida();
  aplicarRender();
}

function construirAmbiente(d) {
  ambiente.clear();
  const ext = Math.max(d.L, d.P) + 1400;
  grade = new THREE.GridHelper(ext, Math.round(ext/100), css('--v-grade'), css('--v-grade'));
  grade.position.set(d.L/2, 0, d.P/2 + 300); grade.material.transparent = true; grade.material.opacity = 0.6;
  ambiente.add(grade); grade.visible = !estado.render;
  const pw = d.L + 900, ph = d.alturaTampo + (d.elev || 0) + 700;
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), matParede); fundo.position.set(d.L/2, ph/2, -1); fundo.userData.parede = true; ambiente.add(fundo);
  const lat = (x) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(d.P + 700, ph), matParede); m.rotation.y = Math.PI/2; m.position.set(x, ph/2, (d.P+700)/2); m.userData.parede = true; ambiente.add(m); };
  if (d.paredeEsq) lat(-1); if (d.paredeDir) lat(d.L + 1);
  esgotoObj = null;
  if (!d.faixaEsgoto) { aplicarVisibilidade(); return; }
  const [f0, f1] = d.faixaEsgoto;
  esgotoObj = new THREE.Group();
  const faixa = new THREE.Mesh(new THREE.PlaneGeometry(d.L + 300, f1 - f0), matEsgoto); faixa.position.set(d.L/2, (f0+f1)/2, 8); esgotoObj.add(faixa);
  const div = el('div', { class:'cota-rot esg', text:`Esgoto ${fmt(f0)}–${fmt(f1)} mm` });
  const rot = new CSS2DObject(div); rot.position.set(d.L + 150, (f0+f1)/2, 8); esgotoObj.add(rot);
  ambiente.add(esgotoObj);
  aplicarVisibilidade();
}

// MODO RENDERIZADO (13/12, primeira versão simples): sombras suaves, cores com tom de foto, sem as linhas das arestas e sem a grade.
// Liga e desliga pelo botão "Renderizado" (data-ferramenta="render", barra-abas.js). Depois: materiais com brilho, ambiente, luz de janela.
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
luz1.shadow.mapSize.set(2048, 2048); luz1.shadow.bias = -0.0005; cena.add(luz1.target);
const chaoRender = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity:0.22 }));
chaoRender.rotation.x = -Math.PI / 2; chaoRender.receiveShadow = true; chaoRender.visible = false; cena.add(chaoRender);
function aplicarRender() {
  const on = !!estado.render;
  renderer.shadowMap.enabled = on; luz1.castShadow = on;
  renderer.toneMapping = on ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
  matLinha.visible = !on; chaoRender.visible = on; if (grade) grade.visible = !on;
  raiz.traverse(o => { if (o.isMesh) { o.castShadow = on; o.receiveShadow = on; } });
  ambiente.traverse(o => { if (o.isMesh) o.receiveShadow = on; });
  if (dimsCena) {
    const { L, P } = dimsCena, H = dimsCena.H + (dimsCena.elev || 0), m = Math.max(L, H, P) + 1500, sc = luz1.shadow.camera;
    luz1.target.position.set(L / 2, H / 2, P / 2);
    Object.assign(sc, { left:-m, right:m, top:m, bottom:-m, near:10, far:m * 6 }); sc.updateProjectionMatrix();
    chaoRender.scale.set(m * 2, m * 2, 1); chaoRender.position.set(L / 2, 0.5, P / 2 + 300);
  }
  aplicarLuz();
  cena.traverse(o => { if (o.material) [].concat(o.material).forEach(mt => { mt.needsUpdate = true; }); });
}

function aplicarVisibilidade() {
  for (const { pc, wrapper } of nos.values()) {
    wrapper.visible = !estado.ocultas.has(pc.id) && !(pc.cat==='tampo' && !estado.tampo) && !(pc.cat==='fundo' && !estado.fundo);
  }
  ambiente.children.forEach(o => { if (o.userData.parede) o.visible = estado.paredes; });
  if (esgotoObj) { esgotoObj.visible = estado.esgoto; esgotoObj.traverse(o => { if (o.isCSS2DObject) o.visible = estado.esgoto; }); }
}

function aplicarTema() {
  renderer.setClearColor(css('--v-bg'));
  Object.keys(CATS).forEach(c => matCat[c].color.set(css('--v-'+c)));
  matSel.color.set(css('--accent')); matLinha.color.set(css('--v-linha'));
  matCota.color.set(css('--accent')); matMed.color.set(css('--accent'));
  matParede.color.set(css('--v-parede')); matEsgoto.color.set(css('--v-esgoto'));
  if (dimsCena) construirAmbiente(dimsCena);
}
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', aplicarTema); } catch(e) {}
new MutationObserver(aplicarTema).observe(document.documentElement, { attributes:true, attributeFilter:['data-theme'] });
