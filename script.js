"use strict";

/*
 * Navalha & Estilo — projeto demonstrativo fictício.
 * JavaScript puro, sem dependências externas.
 * O número abaixo é um PLACEHOLDER: um cliente real trocaria
 * pelo número verdadeiro de WhatsApp da barbearia.
 */
const WHATSAPP_PLACEHOLDER = "5500000000000";

/* ---------- Menu mobile ---------- */
const navToggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");

if (navToggle && menu) {
  navToggle.addEventListener("click", () => {
    const aberto = menu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(aberto));
    navToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });

  // Fecha o menu ao clicar em um link (mobile)
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Abrir menu");
    }
  });
}

/* ---------- Formulário de agendamento demonstrativo ---------- */
const form = document.getElementById("form-agendamento");

if (form) {
  const campos = {
    nome: document.getElementById("nome"),
    servico: document.getElementById("servico"),
    barbeiro: document.getElementById("barbeiro"),
    data: document.getElementById("data"),
    hora: document.getElementById("hora"),
    obs: document.getElementById("obs"),
  };
  const resultado = document.getElementById("resultado");
  const preview = document.getElementById("mensagem-preview");
  const linkWhatsapp = document.getElementById("link-whatsapp");
  const status = document.getElementById("status-form");

  // Impede escolher datas passadas
  const hoje = new Date();
  const hojeISO = [
    hoje.getFullYear(),
    String(hoje.getMonth() + 1).padStart(2, "0"),
    String(hoje.getDate()).padStart(2, "0"),
  ].join("-");
  campos.data.min = hojeISO;

  function mostrarErro(campo, mostrar) {
    const erro = document.getElementById("erro-" + campo.id);
    if (erro) erro.hidden = !mostrar;
    campo.setAttribute("aria-invalid", String(mostrar));
    return !mostrar;
  }

  function validar() {
    let valido = true;
    let primeiroInvalido = null;

    const regras = [
      [campos.nome, campos.nome.value.trim().length >= 2],
      [campos.servico, campos.servico.value !== ""],
      [campos.data, campos.data.value !== "" && campos.data.value >= hojeISO],
      [campos.hora, campos.hora.value !== ""],
    ];

    for (const [campo, ok] of regras) {
      if (!mostrarErro(campo, !ok)) {
        valido = false;
        if (!primeiroInvalido) primeiroInvalido = campo;
      }
    }

    if (primeiroInvalido) primeiroInvalido.focus();
    return valido;
  }

  function formatarData(iso) {
    const [ano, mes, dia] = iso.split("-");
    return dia + "/" + mes + "/" + ano;
  }

  function montarMensagem() {
    const linhas = [
      "Olá! Quero agendar um horário (mensagem de site demonstrativo).",
      "",
      "Nome: " + campos.nome.value.trim(),
      "Serviço: " + campos.servico.value,
      "Barbeiro: " + campos.barbeiro.value,
      "Data: " + formatarData(campos.data.value),
      "Horário: " + campos.hora.value,
    ];

    const obs = campos.obs.value.trim();
    if (obs) linhas.push("Observações: " + obs);

    return linhas.join("\n");
  }

  // Limpa o erro do campo assim que a pessoa corrige
  for (const campo of [campos.nome, campos.servico, campos.data, campos.hora]) {
    campo.addEventListener("input", () => mostrarErro(campo, false));
    campo.addEventListener("change", () => mostrarErro(campo, false));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!validar()) {
      resultado.hidden = true;
      status.textContent = "Confira os campos destacados e tente novamente.";
      return;
    }

    const mensagem = montarMensagem();
    preview.textContent = mensagem;
    linkWhatsapp.href =
      "https://wa.me/" + WHATSAPP_PLACEHOLDER + "?text=" + encodeURIComponent(mensagem);
    resultado.hidden = false;
    status.textContent = "Mensagem de agendamento montada. Confira a pré-visualização.";
    resultado.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}
