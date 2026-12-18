// pagina.ts — trilingual page (EN default, PT/ES), dark premium UI.
export function paginaHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1717 · Pilates Core Planner</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 15% -10%,#f8717133,transparent),radial-gradient(800px 480px at 95% 0%,#1e293b,transparent),#070b12;color:#e5edf7}
.wrap{max-width:1180px;margin:0 auto;padding:26px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between}
h1{font-size:clamp(28px,4.5vw,46px);margin:4px 0}h1 .num{color:#f87171}
.sub{color:#a8b8cc;max-width:720px;line-height:1.5}
.langs{display:flex;gap:6px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#cbd5e1;padding:7px 14px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.active{background:#f87171;color:#0b1017}
.layout{margin-top:20px}.layout{display:grid;grid-template-columns:minmax(280px,400px) 1fr;gap:20px}.hero{text-align:center}
.card{background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.13);border-radius:24px;padding:22px;backdrop-filter:blur(10px);box-shadow:0 18px 44px rgba(0,0,0,.35);margin-bottom:20px}
.hero-svg{width:min(320px,80vw);height:auto}.hero-svg.wide{width:min(640px,92vw)}
.stats{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px}
.stat{background:rgba(0,0,0,.28);border:1px solid #f8717166;border-radius:16px;padding:10px 16px;min-width:104px}
.stat b{display:block;font-size:22px;color:#f87171}.stat span{color:#a8b8cc;font-size:12px}
form{display:grid;gap:14px}.field{display:grid;gap:7px;font-weight:650;color:#dbe7f5}
select,input[type=number]{background:#0d1522;color:#e5edf7;border:1px solid rgba(255,255,255,.2);border-radius:13px;padding:11px 13px;font-size:16px;width:100%}
input[type=range]{flex:1;accent-color:#f87171}.range-row{display:flex;gap:12px;align-items:center}
output{font-size:20px;font-weight:800;color:#f87171;min-width:44px;text-align:right}
.checks{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}
.check{display:flex;gap:10px;align-items:center;background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.13);border-radius:14px;padding:11px 13px;cursor:pointer}
.check input{width:19px;height:19px;accent-color:#f87171}
.actions{display:flex;flex-wrap:wrap;gap:10px}
button.primary,button#demo-btn{border-radius:999px;padding:12px 22px;font-weight:800;cursor:pointer;font-size:15px}
button.primary{background:#f87171;color:#0b1017;border:0}
button#demo-btn{background:transparent;color:#e5edf7;border:1px solid rgba(255,255,255,.3)}
.result{display:grid;gap:10px}
.rrow{background:rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.1);border-radius:16px;padding:12px 15px}
.rrow b{color:#f87171;display:block;font-size:13px;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}
.rrow .big{font-size:30px;font-weight:850}
.rrow ul{margin:4px 0;padding-left:19px;line-height:1.55}
.muted{color:#a8b8cc;line-height:1.55}
.warn{border-color:#f8717188}
footer{color:#7d90a8;font-size:13px;text-align:center;margin-top:8px}
@media(max-width:820px){.layout,.grid2{grid-template-columns:1fr}}
</style></head>
<body><div class="wrap">
<header><div><div class="muted">ARA 1717 · 17xx Sport</div>
<h1><span class="num">1717</span> Pilates Core Planner</h1>
<p class="sub" data-i18n="subtitle">A core-ring studio that turns level, focus and minutes into a mat routine you can actually finish.</p></div>
<nav class="langs" aria-label="Language">
<button type="button" data-lang="en" class="active">EN</button>
<button type="button" data-lang="pt">PT</button>
<button type="button" data-lang="es">ES</button></nav></header>
<main class="layout"><section class="card hero"><svg viewBox="0 0 320 320" class="hero-svg" role="img" aria-label="core rings"><circle cx="160" cy="160" r="138" fill="none" stroke="#f87171" stroke-width="16" opacity=".28"/><circle cx="160" cy="160" r="104" fill="none" stroke="#f87171" stroke-width="20" stroke-dasharray="490 164" stroke-linecap="round" transform="rotate(-90 160 160)"/><circle cx="160" cy="160" r="66" fill="none" stroke="#fda4af" stroke-width="14" stroke-dasharray="300 115" stroke-linecap="round" transform="rotate(40 160 160)"/><circle cx="160" cy="160" r="30" fill="#f87171"/><circle cx="160" cy="22" r="10" fill="#fff"/><circle cx="264" cy="160" r="8" fill="#fda4af"/><circle cx="94" cy="226" r="8" fill="#fff" opacity=".8"/></svg>
<h2 data-i18n="heroTitle">Core ring studio</h2>
<p class="muted" data-i18n="heroText">Warm-up ring, main ring, cool-down ring — your session drawn as concentric work.</p>
<div class="stats"><div class="stat"><b>30 min</b><span>demo routine</span></div><div class="stat"><b>3 rings</b><span>warm · main · cool</span></div><div class="stat"><b>EN/PT/ES</b><span>trilingual</span></div></div></section><div><section class="card"><h2 data-i18n="formTitle">Plan it</h2>
<form id="form"><label class="field"><span data-i18n="f_level">Level</span><select id="level"><option value="beginner" data-i18n="opt_level_beginner">Beginner</option><option value="intermediate" selected data-i18n="opt_level_intermediate">Intermediate</option><option value="advanced" data-i18n="opt_level_advanced">Advanced</option></select></label>
<label class="field"><span data-i18n="f_focus">Focus</span><select id="focus"><option value="core" selected data-i18n="opt_focus_core">Core</option><option value="glutes" data-i18n="opt_focus_glutes">Glutes & hips</option><option value="posture" data-i18n="opt_focus_posture">Posture & back</option><option value="full-body" data-i18n="opt_focus_full-body">Full body</option></select></label>
<label class="field"><span data-i18n="f_minutes">Minutes available</span><span class="range-row"><input type="range" id="minutes" value="30" min="10" max="60" step="5"><output id="minutes-out">30</output></span></label>
<label class="field"><span data-i18n="f_equipment">Equipment</span><select id="equipment"><option value="none" selected data-i18n="opt_equipment_none">Mat only</option><option value="ring" data-i18n="opt_equipment_ring">Magic circle</option><option value="band" data-i18n="opt_equipment_band">Resistance band</option></select></label>
<div class="actions"><button type="submit" class="primary" data-i18n="run">Calculate</button>
<button type="button" id="demo-btn" data-i18n="demo">Load demo</button></div></form></section><section class="card"><h2 data-i18n="result">Result</h2>
<div id="result" class="result"><p class="muted" data-i18n="waiting">Your plan will appear here.</p></div></section></div></main>
<section class="card warn"><h2 data-i18n="disclaimerTitle">Honest limits</h2>
<p class="muted" data-i18n="disclaimer">General fitness planning only — not medical advice, physiotherapy or a substitute for a qualified Pilates instructor. Stop if you feel sharp pain, dizziness or numbness, and seek professional guidance for injuries, pregnancy or post-surgical recovery.</p></section>
<footer data-i18n="footer">ARA 1717</footer></div>
<script>
var I18N = {"en":{"subtitle":"A core-ring studio that turns level, focus and minutes into a mat routine you can actually finish.","heroTitle":"Core ring studio","heroText":"Warm-up ring, main ring, cool-down ring — your session drawn as concentric work.","formTitle":"Plan it","run":"Calculate","demo":"Load demo","result":"Result","waiting":"Your plan will appear here.","disclaimerTitle":"Honest limits","disclaimer":"General fitness planning only — not medical advice, physiotherapy or a substitute for a qualified Pilates instructor. Stop if you feel sharp pain, dizziness or numbness, and seek professional guidance for injuries, pregnancy or post-surgical recovery.","footer":"ARA 1717 · local only on 127.0.0.1:17170 · no account, no telemetry","f_level":"Level","opt_level_beginner":"Beginner","opt_level_intermediate":"Intermediate","opt_level_advanced":"Advanced","f_focus":"Focus","opt_focus_core":"Core","opt_focus_glutes":"Glutes & hips","opt_focus_posture":"Posture & back","opt_focus_full-body":"Full body","f_minutes":"Minutes available","f_equipment":"Equipment","opt_equipment_none":"Mat only","opt_equipment_ring":"Magic circle","opt_equipment_band":"Resistance band","r_level":"Level","r_focus":"Focus","r_equipment":"Equipment","r_totalMinutes":"Total minutes","r_blocks":"Routine blocks","r_progression":"Next progression","r_weeklyNote":"Weekly note","r_caution":"Caution"},"pt":{"subtitle":"Um estúdio de anéis do core que transforma nível, foco e minutos numa rotina de solo que você realmente termina.","heroTitle":"Estúdio do anel do core","heroText":"Anel de aquecimento, anel principal, anel de volta à calma — sua sessão desenhada como trabalho concêntrico.","formTitle":"Planeje","run":"Calcular","demo":"Carregar demo","result":"Resultado","waiting":"Seu plano aparece aqui.","disclaimerTitle":"Limites honestos","disclaimer":"Planejamento geral de atividade física — não é orientação médica, fisioterapia nem substitui um instrutor de Pilates qualificado. Pare se sentir dor aguda, tontura ou dormência e procure orientação profissional em caso de lesão, gravidez ou recuperação pós-cirúrgica.","footer":"ARA 1717 · só local em 127.0.0.1:17170 · sem conta, sem telemetria","f_level":"Nível","opt_level_beginner":"Iniciante","opt_level_intermediate":"Intermediário","opt_level_advanced":"Avançado","f_focus":"Foco","opt_focus_core":"Core","opt_focus_glutes":"Glúteos e quadril","opt_focus_posture":"Postura e costas","opt_focus_full-body":"Corpo todo","f_minutes":"Minutos disponíveis","f_equipment":"Equipamento","opt_equipment_none":"Só o tapete","opt_equipment_ring":"Anel (magic circle)","opt_equipment_band":"Faixa elástica","r_level":"Nível","r_focus":"Foco","r_equipment":"Equipamento","r_totalMinutes":"Minutos totais","r_blocks":"Blocos da rotina","r_progression":"Próxima progressão","r_weeklyNote":"Nota semanal","r_caution":"Cuidado"},"es":{"subtitle":"Un estudio de anillos del core que convierte nivel, foco y minutos en una rutina de suelo que sí puedes terminar.","heroTitle":"Estudio del anillo del core","heroText":"Anillo de calentamiento, anillo principal, anillo de vuelta a la calma: tu sesión dibujada como trabajo concéntrico.","formTitle":"Planifícalo","run":"Calcular","demo":"Cargar demo","result":"Resultado","waiting":"Tu plan aparecerá aquí.","disclaimerTitle":"Límites honestos","disclaimer":"Planificación general de actividad física: no es consejo médico, fisioterapia ni sustituye a un instructor de Pilates cualificado. Detente si sientes dolor agudo, mareo o entumecimiento y busca orientación profesional ante lesiones, embarazo o recuperación posquirúrgica.","footer":"ARA 1717 · solo local en 127.0.0.1:17170 · sin cuenta, sin telemetría","f_level":"Nivel","opt_level_beginner":"Principiante","opt_level_intermediate":"Intermedio","opt_level_advanced":"Avanzado","f_focus":"Foco","opt_focus_core":"Core","opt_focus_glutes":"Glúteos y cadera","opt_focus_posture":"Postura y espalda","opt_focus_full-body":"Cuerpo completo","f_minutes":"Minutos disponibles","f_equipment":"Equipamiento","opt_equipment_none":"Solo colchoneta","opt_equipment_ring":"Aro (magic circle)","opt_equipment_band":"Banda elástica","r_level":"Nivel","r_focus":"Foco","r_equipment":"Equipamiento","r_totalMinutes":"Minutos totales","r_blocks":"Bloques de la rutina","r_progression":"Siguiente progresión","r_weeklyNote":"Nota semanal","r_caution":"Precaución"}};
var lang = localStorage.getItem("ara1717-lang") || "en";
if (!I18N[lang]) lang = "en";
function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
function applyLang(l) {
  lang = l; localStorage.setItem("ara1717-lang", l);
  document.documentElement.lang = l === "pt" ? "pt-BR" : l;
  document.querySelectorAll("[data-i18n]").forEach(function(el) { el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b) { b.classList.toggle("active", b.getAttribute("data-lang") === l); });
}
document.querySelectorAll("[data-lang]").forEach(function(b) {
  b.addEventListener("click", function() { applyLang(b.getAttribute("data-lang")); });
});
document.querySelectorAll("input[type=range]").forEach(function(r) {
  r.addEventListener("input", function() { var o = document.getElementById(r.id + "-out"); if (o) o.textContent = r.value; });
});
function esc(s) { return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function fmtVal(v) {
  if (Array.isArray(v)) {
    if (!v.length) return "—";
    if (typeof v[0] === "object") return "<ul>" + v.map(function(it) {
      return "<li>" + Object.keys(it).map(function(k) { return esc(it[k]); }).join(" · ") + "</li>";
    }).join("") + "</ul>";
    return esc(v.join(", "));
  }
  if (v && typeof v === "object") return "<ul>" + Object.keys(v).map(function(k) {
    return "<li>" + esc(k) + ": " + esc(v[k]) + "</li>"; }).join("") + "</ul>";
  return esc(v);
}
function render(obj) {
  var html = "";
  Object.keys(obj).forEach(function(k) {
    if (k === "agent") return;
    var big = (k === "score" || k === "totalMinutes") ? ' class="big"' : "";
    html += '<div class="rrow"><b>' + esc(t("r_" + k)) + "</b><div" + big + ">" + fmtVal(obj[k]) + "</div></div>";
  });
  document.getElementById("result").innerHTML = html;
}
function payload() {
  var data = {};
  document.querySelectorAll("#form select").forEach(function(el) { data[el.id] = el.value; });
  document.querySelectorAll("#form input[type=number], #form input[type=range]").forEach(function(el) { data[el.id] = parseFloat(el.value); });
  document.querySelectorAll("#form input[type=checkbox]").forEach(function(el) {
    var g = el.getAttribute("data-group");
    if (g) { if (!data[g]) data[g] = []; if (el.checked) data[g].push(el.getAttribute("data-value")); }
    else data[el.id] = el.checked;
  });
  return data;
}
document.getElementById("form").addEventListener("submit", function(ev) {
  ev.preventDefault();
  fetch("/api/plan", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload()) })
    .then(function(r) { return r.json(); }).then(render)
    .catch(function(e) { document.getElementById("result").textContent = String(e); });
});
document.getElementById("demo-btn").addEventListener("click", function() {
  fetch("/api/demo").then(function(r) { return r.json(); }).then(render);
});
applyLang(lang);
</script></body></html>
`;
}
