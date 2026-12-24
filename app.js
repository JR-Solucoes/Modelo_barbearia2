const $ = id => document.getElementById(id);
const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const reais = v => `R$ ${v}`;
const tempo = m => m < 60 ? `${m}\u00a0min` : `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`;
const minutos = h => { const [a, b] = h.split(":"); return a * 60 + +b; };

document.title = `${CONFIG.nome} Barbearia | ${CONFIG.bairro}, ${CONFIG.cidade}`;
document.querySelectorAll("[data-t]").forEach(el => el.textContent = CONFIG[el.dataset.t]);
$("ano").textContent = new Date().getFullYear();

// ---- Horários e mapa ----
const agora = new Date();
const minAgora = agora.getHours() * 60 + agora.getMinutes();
const hoje = CONFIG.horarios[agora.getDay()];
const aberto = hoje && minAgora >= minutos(hoje[0]) && minAgora < minutos(hoje[1]);
$("status").textContent = aberto ? `Aberto até ${hoje[1]}` : "Fechado agora";
$("status").classList.toggle("aberto", !!aberto);
$("horas").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => {
  const h = CONFIG.horarios[d];
  return `<tr class="${d === agora.getDay() ? "hoje" : ""}"><th scope="row">${DIAS[d]}</th><td>${h ? h.join(" às ") : "Fechado"}</td></tr>`;
}).join("");
const mapa = encodeURIComponent(CONFIG.mapa);
$("mapLink").href = `https://www.google.com/maps/search/?api=1&query=${mapa}`;
$("mapFrame").src = `https://www.google.com/maps?q=${mapa}&output=embed`;

// ---- Pentes ----
let penteAtual = CONFIG.pentes[2] || CONFIG.pentes[0];
let penteEscolhido = null;
const maiorMm = Math.max(...CONFIG.pentes.map(p => p.mm));
$("hair").innerHTML = "<i></i>".repeat(44);
$("penteTabs").innerHTML = CONFIG.pentes.map((p, i) => `<button type="button" data-i="${i}" aria-label="Pente ${p.n}">${p.n}</button>`).join("");
function mostrarPente(p) {
  penteAtual = p;
  [...$("penteTabs").children].forEach((b, i) => b.setAttribute("aria-pressed", CONFIG.pentes[i] === p));
  // Pequena variação entre os fios, para parecer cabelo
  [...$("hair").children].forEach((f, i) => f.style.height = `${p.mm / maiorMm * (82 + (i * 7 % 5) * 3)}%`);
  $("mm").textContent = `${String(p.mm).replace(".", ",")} mm`;
  $("penteTexto").textContent = p.texto;
  $("usarPente").textContent = `Quero o pente ${p.n}`;
}
$("penteTabs").onclick = e => { const b = e.target.closest("button"); if (b) mostrarPente(CONFIG.pentes[b.dataset.i]); };
mostrarPente(penteAtual);
$("usarPente").onclick = () => {
  penteEscolhido = penteAtual;
  marcar(CONFIG.servicos.findIndex(s => s.nome === CONFIG.servicoDoPente), true);
  $("servicos").scrollIntoView();
};

// ---- Serviços e comanda ----
const escolhidos = new Set();
$("lista").innerHTML = CONFIG.servicos.map((s, i) => `<li><label><input type="checkbox" value="${i}"><span><b>${s.nome}</b><small>${s.desc} · ${tempo(s.min)}</small></span><span class="preco">${reais(s.preco)}</span></label></li>`).join("");
function marcar(i, sim) {
  const s = CONFIG.servicos[i];
  if (!s) return;
  if (sim && s.grupo) escolhidos.forEach(j => { if (CONFIG.servicos[j].grupo === s.grupo) escolhidos.delete(j); });
  sim ? escolhidos.add(i) : escolhidos.delete(i);
  atualizar();
}
$("lista").onchange = e => marcar(+e.target.value, e.target.checked);
const lista = () => [...escolhidos].sort((a, b) => a - b).map(i => CONFIG.servicos[i]);
const soma = campo => lista().reduce((t, s) => t + s[campo], 0);
const comPente = s => penteEscolhido && s.nome === CONFIG.servicoDoPente;
function atualizar() {
  $("lista").querySelectorAll("input").forEach(c => c.checked = escolhidos.has(+c.value));
  $("itens").innerHTML = lista().map(s => `<li><span>${s.nome}</span><span>${reais(s.preco)}</span></li>` + (comPente(s) ? `<li class="det">Pente ${penteEscolhido.n}</li>` : "")).join("") || `<li class="vazio">Marque um serviço para começar.</li>`;
  $("total").textContent = reais(soma("preco"));
  $("tempo").textContent = escolhidos.size ? tempo(soma("min")) : "Total";
  $("barra").hidden = !escolhidos.size;
  $("barraTotal").textContent = `${reais(soma("preco"))}, ${tempo(soma("min"))}`;
  if (escolhidos.size) $("aviso").textContent = "";
}
atualizar();

// ---- Equipe ----
$("cards").innerHTML = CONFIG.equipe.map((p, i) => `<article class="card"><img src="${p.foto}" alt="${p.nome} atendendo um cliente" loading="lazy"><div><h3>${p.nome}</h3><p>${p.faz}</p><button type="button" data-i="${i}">Agendar com ${p.nome}</button></div></article>`).join("");
$("cards").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  document.querySelector(`[name=barbeiro][value="${CONFIG.equipe[b.dataset.i].nome}"]`).checked = true;
  $("agendar").scrollIntoView();
};

// ---- Agendamento ----
const opcoes = (nome, itens) => itens.map(([v, t], i) => `<label><input type="radio" name="${nome}" value="${v}" ${i ? "" : "checked"}><span>${t}</span></label>`).join("");
$("optBarbeiro").innerHTML = opcoes("barbeiro", [["Sem preferência", "Sem preferência"], ...CONFIG.equipe.map(p => [p.nome, p.nome])]);
function horasDoDia(d) {
  const h = CONFIG.horarios[d.getDay()];
  if (!h) return [];
  const r = [];
  for (let m = minutos(h[0]); m < minutos(h[1]); m += 60)
    if (d.toDateString() !== agora.toDateString() || m > minAgora) r.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  return r;
}
const dias = [];
for (let i = 0; i < 14 && dias.length < 6; i++) {
  const d = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + i);
  if (horasDoDia(d).length) dias.push(d);
}
const rotulo = d => `${DIAS[d.getDay()]}, ${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
$("optDia").innerHTML = opcoes("dia", dias.map((d, i) => [i, rotulo(d)]));
const mostrarHoras = i => $("optHora").innerHTML = opcoes("hora", horasDoDia(dias[i]).map(h => [h, h]));
$("optDia").onchange = e => mostrarHoras(e.target.value);
if (dias.length) mostrarHoras(0);

// Abre o WhatsApp ou, sem número configurado, mostra a mensagem na tela
function enviarWhats(msg) {
  if (CONFIG.whatsapp) return window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  $("demoMsg").textContent = msg;
  $("demo").showModal();
}
$("fone").onclick = () => enviarWhats("Olá! Quero agendar um horário.");
$("form").onsubmit = e => {
  e.preventDefault();
  if (!escolhidos.size) return $("aviso").textContent = "Sua comanda está vazia. Marque pelo menos um serviço acima.";
  const f = new FormData(e.target);
  enviarWhats([
    `Olá! Sou ${$("nome").value.trim()} e quero agendar:`,
    ...lista().map(s => `- ${s.nome}${comPente(s) ? ` (pente ${penteEscolhido.n})` : ""}: ${reais(s.preco)}`),
    `Total: ${reais(soma("preco"))} (${tempo(soma("min"))})`,
    `Barbeiro: ${f.get("barbeiro")}`,
    `Dia: ${rotulo(dias[f.get("dia")])}, às ${f.get("hora")}`,
  ].join("\n"));
};
