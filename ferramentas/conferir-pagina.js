// CONFERÊNCIA DA PÁGINA MONTADA (13/12/2026) — roda no "npm run montar" (e portanto no testar e no publicar).
// Pedido do Nathan: "certifique-se de que esses tipos de erros de CSS e HTML nunca mais aconteçam".
// Para a montagem com erro se a página tiver um problema que os testes de comportamento não pegam:
//   1. id repetido no HTML (um getElementById acha o elemento errado);
//   2. chaves { } desequilibradas num <style> (o navegador ignora o resto da folha sem avisar);
//   3. !important fora do único uso permitido: fazer o atributo hidden valer (ou o "menos movimento");
//   4. biblioteca de fora vinda de um endereço que não está na lista (o app do Claude pode bloquear);
//   5. o 3D com um endereço só (se ele cair, o programa inteiro não abre — aconteceu em 13/12);
//   6. truques que escondem texto (font-size:0) em vez de usar a classe so-pc.
const fs = require('fs'), path = require('path');
const arq = path.join(__dirname, '..', process.argv[2] || 'configurador.html');
const s = fs.readFileSync(arq, 'utf8'), erros = [];

const semScripts = s.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const ids = {};
for (const m of semScripts.matchAll(/\sid="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
Object.entries(ids).filter(([, n]) => n > 1).forEach(([id, n]) => erros.push(`id repetido no HTML: "${id}" (${n} vezes)`));

const estilos = [...s.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1].replace(/\/\*[\s\S]*?\*\//g, ''));
estilos.forEach((css, i) => {
  let d = 0, min = 0; for (const c of css) { if (c === '{') d++; if (c === '}') d--; min = Math.min(min, d); }
  if (d !== 0 || min < 0) erros.push(`chaves { } desequilibradas no bloco de estilos nº ${i + 1}`);
  for (const regra of css.split('}')) if (/!important/.test(regra) && !/\[hidden\]|prefers-reduced-motion/.test(regra))
    erros.push(`!important fora de [hidden]: "${regra.trim().slice(0, 120)}"`);
  for (const regra of css.split('}')) if (/font-size\s*:\s*0(px)?\s*[;}]?$/m.test(regra) || /font-size\s*:\s*0(px)?\s*;/.test(regra))
    erros.push(`texto escondido com font-size:0: "${regra.trim().slice(0, 120)}" (use a classe so-pc)`);
});

const HOSTS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'unpkg.com'];
for (const m of s.matchAll(/<(?:script|link)[^>]*(?:src|href)="(https?:\/\/[^"]+)"/g)) {
  const host = new URL(m[1]).host; if (!HOSTS.includes(host)) erros.push(`biblioteca de endereço fora da lista (${HOSTS.join(', ')}): ${m[1]}`);
}
if (!/configurador-offline/.test(arq)) {
  const tres = s.match(/const THREE = await \(async \(\) => \{[\s\S]{0,200}?for \(const u of \[([^\]]*)\]/);
  if (!tres) erros.push('3D: carregamento do three.js sem a lista de endereços (ferramentas/three-embutido.js)');
  else if (tres[1].split(',').length < 2) erros.push('3D: three.js com um endereço só; precisa de pelo menos um reserva');
}

if (erros.length) { console.error(`CONFERÊNCIA DA PÁGINA (${path.basename(arq)}) — ${erros.length} problema(s):\n  ` + erros.join('\n  ')); process.exit(1); }
console.log(`Conferência da página (${path.basename(arq)}): ok`);
