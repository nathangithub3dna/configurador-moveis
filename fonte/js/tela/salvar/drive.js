// TELA — Google Drive: salvar e abrir escolhendo a pasta (item 81; parte do antigo tela.js, na mesma ordem: ver pagina.html)
/* ---------- Google Drive (só no programa publicado, pelo app do Claude) ----------
   Tudo fica dentro da pasta "Projetos de móveis" e das pastas que o Nathan criar nela (pelo Drive ou pelo botão "Nova pasta").
   Salvar: o Nathan escolhe o nome e a pasta. A ligação do Drive não troca o conteúdo de um arquivo, então cada salvamento
   vira um arquivo "Nome — aaaa-mm-dd hhhmm.json". Abrir junta os arquivos do mesmo nome numa linha só (abre o mais novo;
   as versões anteriores ficam num botão). As cópias de hora em hora vão para a pasta "Cópias automáticas". */
const DRIVE = 'Google Drive', PASTA_DRIVE = 'Projetos de móveis', PASTA_COPIAS = 'Cópias automáticas', PASTA_MIME = 'application/vnd.google-apps.folder';
const CHAVE_PASTA_DRIVE = 'configurador-pasta-drive';
let mcpDrive = null, pastaDriveId = null, pastaCopiasId = null;
(async () => { try { mcpDrive = window.claude?.use ? await window.claude.use('mcp') : null; } catch(e) { mcpDrive = null; }
  $('btnDriveSalvar').hidden = $('btnDriveAbrir').hidden = !mcpDrive; })();
const erroDrive = e => e?.code === 'not_granted' || e?.code === 'denied' ? 'Permissão do Google Drive recusada.' : e?.code === 'server_not_connected' ? 'O Google Drive não está ligado à sua conta do Claude.' : `Não deu para usar o Drive (${e?.code || e?.message || 'erro'}).`;
const aspas = s => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
async function pastaFilha(nome, paiId) {
  const q = `title = '${aspas(nome)}' and mimeType = '${PASTA_MIME}' and trashed = false` + (paiId ? ` and '${paiId}' in parents` : '');
  const r = await mcpDrive.callTool(DRIVE, 'search_files', { query:q, excludeContentSnippets:true, pageSize:1 }, { cache:false });
  return r.payload?.files?.[0]?.id || (await mcpDrive.callTool(DRIVE, 'create_file', { title:nome, contentMimeType:PASTA_MIME, ...(paiId ? { parentId:paiId } : {}) })).payload?.id;
}
async function pastaDrive() {
  if (!pastaDriveId) pastaDriveId = await pastaFilha(PASTA_DRIVE);
  if (!pastaDriveId) throw { message:'pasta não encontrada' };
  return pastaDriveId;
}
async function pastaCopiasDrive() { if (!pastaCopiasId) pastaCopiasId = await pastaFilha(PASTA_COPIAS, await pastaDrive()); return pastaCopiasId; }
const doisDig = n => String(n).padStart(2, '0');
const carimboDrive = () => { const d = new Date(); return `${d.getFullYear()}-${doisDig(d.getMonth()+1)}-${doisDig(d.getDate())} ${doisDig(d.getHours())}h${doisDig(d.getMinutes())}`; };
// "Nome — 2026-12-12 10h11.json" → nome e data; arquivo sem data (feito à mão) usa a data do Drive
function lerTituloDrive(f) {
  const m = /^(.*?)\s+—\s+(\d{4})-(\d{2})-(\d{2}) (\d{2})h(\d{2})\.json$/i.exec(f.title || '');
  if (m) return { nome:m[1], quando:new Date(+m[2], +m[3]-1, +m[4], +m[5], +m[6]) };
  return { nome:(f.title || '').replace(/\.json$/i, ''), quando:new Date(f.modifiedTime || f.createdTime || 0) };
}
function quandoCurto(d) {
  const hoje = new Date(), ontem = new Date(Date.now() - 864e5), dia = x => x.toDateString(), h = `${doisDig(d.getHours())}h${doisDig(d.getMinutes())}`;
  return dia(d) === dia(hoje) ? `hoje ${h}` : dia(d) === dia(ontem) ? `ontem ${h}` : `${doisDig(d.getDate())}/${doisDig(d.getMonth()+1)}/${d.getFullYear()} ${h}`;
}
// conteúdo baixado vem em base64 (às vezes no formato de URL); decodifica como UTF-8
function textoDeBase64(b64) { const bin = atob(String(b64).replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))); }

/* ---------- janela do Drive: mesma janela para salvar e abrir, navegando nas pastas ---------- */
const driveJ = { modo:'abrir', caminho:[], grupos:[], abertos:new Set() };   // caminho = [{ id, title }] da pasta raiz até a atual
const dj = sel => $('dlgDrive').querySelector(sel);
const notaDrive = txt => { dj('[data-texto="nota"]').textContent = txt; };
function lembrarPastaDrive() { try { localStorage.setItem(CHAVE_PASTA_DRIVE, JSON.stringify(driveJ.caminho)); } catch(e) {} }
function pastaLembrada() { try { const c = JSON.parse(localStorage.getItem(CHAVE_PASTA_DRIVE) || 'null'); return Array.isArray(c) && c.length && c.every(p => p?.id && p?.title) ? c : null; } catch(e) { return null; } }
async function abrirJanelaDrive(modo) {
  if (!mcpDrive) return;
  driveJ.modo = modo; driveJ.abertos.clear();
  const dlg = $('dlgDrive'), salvar = modo === 'salvar';
  dj('[data-texto="titulo"]').textContent = salvar ? 'Salvar no Drive' : 'Abrir do Drive';
  dj('[data-se="salvar"]').hidden = !salvar; dj('[data-acao="salvar-aqui"]').hidden = !salvar;
  dj('[data-se="novaPasta"]').hidden = true;
  if (salvar) dj('[data-campo="nomeDrive"]').value = estado.projeto.nome || 'Projeto';
  dj('[data-lista="arquivos"]').replaceChildren(); dj('[data-lista="caminho"]').replaceChildren();
  notaDrive('Buscando no Drive…'); if (!dlg.open) dlg.showModal();
  try {
    const raiz = { id:await pastaDrive(), title:PASTA_DRIVE }, lembrada = pastaLembrada();
    driveJ.caminho = lembrada && lembrada[0].id === raiz.id ? lembrada : [raiz];
    await listarPastaDrive();
  } catch(e) { notaDrive(erroDrive(e)); }
}
async function listarPastaDrive() {
  const atual = driveJ.caminho[driveJ.caminho.length - 1], salvar = driveJ.modo === 'salvar';
  dj('[data-lista="caminho"]').replaceChildren(...driveJ.caminho.map((p, i) => {
    const bt = el('button', { type:'button', class:'btn drive-pasta-cam' }, p.title); bt.dataset.nivel = i; bt.disabled = i === driveJ.caminho.length - 1; return bt; }));
  dj('[data-lista="arquivos"]').replaceChildren(); notaDrive('Buscando no Drive…');
  let itens;
  try {
    const r = await mcpDrive.callTool(DRIVE, 'search_files', { query:`'${atual.id}' in parents and trashed = false`, orderBy:'modifiedTime desc', pageSize:100, excludeContentSnippets:true }, { cache:false });
    itens = r.payload?.files || [];
  } catch(e) {
    // pasta lembrada que sumiu (apagada ou movida): volta para a pasta principal
    if (driveJ.caminho.length > 1) { driveJ.caminho = driveJ.caminho.slice(0, 1); lembrarPastaDrive(); return listarPastaDrive(); }
    notaDrive(erroDrive(e)); return;
  }
  const pastas = itens.filter(f => f.mimeType === PASTA_MIME).sort((a, b) => (a.title === PASTA_COPIAS) - (b.title === PASTA_COPIAS) || a.title.localeCompare(b.title, 'pt'));
  // arquivos do mesmo nome viram uma linha só, com o mais novo primeiro
  const grupos = new Map();
  for (const f of itens.filter(f => /\.json$/i.test(f.title || ''))) {
    const { nome, quando } = lerTituloDrive(f), g = grupos.get(nome) || { nome, versoes:[] };
    g.versoes.push({ id:f.id, quando }); grupos.set(nome, g);
  }
  driveJ.grupos = [...grupos.values()].map(g => ({ ...g, versoes:g.versoes.sort((a, b) => b.quando - a.quando) })).sort((a, b) => b.versoes[0].quando - a.versoes[0].quando);
  const linhas = pastas.map(p => { const bt = el('button', { type:'button', class:'btn drive-pasta' }, `📁 ${p.title}`); bt.dataset.id = p.id; bt.dataset.titulo = p.title; return el('li', {}, bt); });
  driveJ.grupos.forEach((g, gi) => {
    const [nova, ...antigas] = g.versoes;
    const bt = el('button', { type:'button', class:'btn drive-arq' }, el('span', { class:'drive-nome' }, g.nome), el('span', { class:'drive-quando' }, quandoCurto(nova.quando)));
    bt.dataset.id = nova.id; bt.dataset.nome = g.nome;
    if (salvar) bt.title = 'Usar este nome';
    const li = el('li', { class:'drive-grupo' }, bt);
    if (antigas.length) {
      const ver = el('button', { type:'button', class:'btn drive-versoes' }, driveJ.abertos.has(gi) ? 'Ocultar versões' : `${antigas.length} versão(ões) anterior(es)`); ver.dataset.grupo = gi;
      li.append(ver);
      if (driveJ.abertos.has(gi)) li.append(el('ul', { class:'dlg-lista drive-antigas' }, ...antigas.map(v => {
        const b2 = el('button', { type:'button', class:'btn drive-arq drive-antiga' }, el('span', { class:'drive-nome' }, g.nome), el('span', { class:'drive-quando' }, quandoCurto(v.quando)));
        b2.dataset.id = v.id; b2.dataset.nome = g.nome; return el('li', {}, b2); })));
    }
    linhas.push(li);
  });
  dj('[data-lista="arquivos"]').replaceChildren(...linhas);
  const qtd = driveJ.grupos.length;
  notaDrive(salvar ? `Vai salvar em "${atual.title}". Toque numa pasta para entrar nela; toque num projeto para usar o mesmo nome.`
    : qtd ? `${qtd} projeto(s) em "${atual.title}", do mais novo ao mais antigo.` : pastas.length ? `Nenhum projeto solto em "${atual.title}"; veja as pastas.` : `Nenhum projeto em "${atual.title}" ainda.`);
}
async function abrirArquivoDrive(id, nome) {
  notaDrive('Abrindo…');
  try {
    const r = await mcpDrive.callTool(DRIVE, 'download_file_content', { fileId:id }, { cache:false });
    if (!abrirProjetoTexto(textoDeBase64(r.payload?.content ?? r.payload?.base64Content ?? ''))) { notaDrive('Esse arquivo não é um projeto do Configurador.'); return; }
    // o nome do projeto passa a ser o nome do arquivo: ao salvar de novo, cai na mesma linha da lista
    if (nome && estado.projeto.nome !== nome) { estado.projeto.nome = nome; $('nomeProjeto').value = nome; salvarLocal(); }
    lembrarPastaDrive(); $('dlgDrive').close();
  } catch(err) { notaDrive(erroDrive(err)); }
}
async function salvarAquiDrive() {
  const nome = dj('[data-campo="nomeDrive"]').value.trim().replace(/[\\/:*?"<>|]+/g, '-');
  if (!nome) { notaDrive('Escreva o nome do projeto.'); dj('[data-campo="nomeDrive"]').focus(); return; }
  const b = dj('[data-acao="salvar-aqui"]'), atual = driveJ.caminho[driveJ.caminho.length - 1];
  b.disabled = true; notaDrive('Salvando…');
  try {
    if (estado.projeto.nome !== nome) { estado.projeto.nome = nome; $('nomeProjeto').value = nome; salvarLocal(); }
    await mcpDrive.callTool(DRIVE, 'create_file', { title:`${nome} — ${carimboDrive()}.json`, parentId:atual.id,
      textContent:projetoJSON(), contentMimeType:'application/json', disableConversionToGoogleType:true });
    lembrarPastaDrive(); $('dlgDrive').close();
    toast(`Salvo no Drive: "${nome}", na pasta "${atual.title}".`); marcarSalvo();
  } catch(e) { notaDrive(erroDrive(e)); }
  b.disabled = false;
}
async function criarPastaDrive() {
  const campo = dj('[data-campo="novaPasta"]'), nome = campo.value.trim().replace(/[\\/:*?"<>|]+/g, '-');
  if (!nome) { campo.focus(); return; }
  const atual = driveJ.caminho[driveJ.caminho.length - 1];
  notaDrive('Criando a pasta…');
  try {
    const id = (await mcpDrive.callTool(DRIVE, 'create_file', { title:nome, contentMimeType:PASTA_MIME, parentId:atual.id })).payload?.id;
    if (!id) throw { message:'pasta não criada' };
    campo.value = ''; dj('[data-se="novaPasta"]').hidden = true;
    driveJ.caminho.push({ id, title:nome }); driveJ.abertos.clear(); await listarPastaDrive();
  } catch(e) { notaDrive(erroDrive(e)); }
}
$('btnDriveSalvar').addEventListener('click', () => { if (estado.res) abrirJanelaDrive('salvar'); });
$('btnDriveAbrir').addEventListener('click', () => abrirJanelaDrive('abrir'));
$('dlgDrive').addEventListener('click', e => {
  const dlg = $('dlgDrive'), alvo = e.target.closest('button'); if (!alvo) return;
  if (alvo.matches('[data-acao="fechar-drive"]')) { dlg.close(); return; }
  if (alvo.matches('[data-acao="salvar-aqui"]')) { salvarAquiDrive(); return; }
  if (alvo.matches('[data-acao="nova-pasta"]')) { const c = dj('[data-se="novaPasta"]'); c.hidden = !c.hidden; if (!c.hidden) dj('[data-campo="novaPasta"]').focus(); return; }
  if (alvo.matches('[data-acao="criar-pasta"]')) { criarPastaDrive(); return; }
  if (alvo.classList.contains('drive-pasta-cam')) { driveJ.caminho = driveJ.caminho.slice(0, Number(alvo.dataset.nivel) + 1); driveJ.abertos.clear(); listarPastaDrive(); return; }
  if (alvo.classList.contains('drive-pasta')) { driveJ.caminho.push({ id:alvo.dataset.id, title:alvo.dataset.titulo }); driveJ.abertos.clear(); listarPastaDrive(); return; }
  if (alvo.classList.contains('drive-versoes')) { const g = Number(alvo.dataset.grupo); driveJ.abertos.has(g) ? driveJ.abertos.delete(g) : driveJ.abertos.add(g); listarPastaDrive(); return; }
  if (alvo.classList.contains('drive-arq')) {
    if (driveJ.modo === 'salvar') { dj('[data-campo="nomeDrive"]').value = alvo.dataset.nome; notaDrive(`Vai salvar como uma versão nova de "${alvo.dataset.nome}". Toque em "Salvar nesta pasta".`); return; }
    abrirArquivoDrive(alvo.dataset.id, alvo.dataset.nome);
  }
});
$('dlgDrive').addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (e.target.matches('[data-campo="nomeDrive"]')) { e.preventDefault(); salvarAquiDrive(); }
  if (e.target.matches('[data-campo="novaPasta"]')) { e.preventDefault(); criarPastaDrive(); }
});
