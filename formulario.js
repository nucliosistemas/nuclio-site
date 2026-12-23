// Formulário "Quero uma demonstração". Este arquivo e o formulario.css são iguais nos três sites da Nuclio: mudou um, copie nos outros.
(function () {
  var form = document.querySelector(".demo-form");
  if (!form || !window.fetch) return;
  var botao = form.querySelector(".demo-enviar"), erro = form.querySelector(".demo-erro"), pronto = document.querySelector(".demo-pronto");
  var texto = botao.textContent, busca = new URLSearchParams(location.search);
  botao.disabled = false;

  function avisar(frase, campo) {
    erro.textContent = frase; erro.hidden = false;
    if (campo) { if (campo.type !== "radio") campo.setAttribute("aria-invalid", "true"); campo.focus(); }
  }
  function limpar() {
    erro.hidden = true;
    form.querySelectorAll("[aria-invalid]").forEach(function (c) { c.removeAttribute("aria-invalid"); });
  }
  function semResposta() {
    avisar("Não deu para enviar agora. Tente de novo ou ");
    var a = document.createElement("a");
    a.href = pronto.querySelector("a").href; a.target = "_blank"; a.rel = "noopener"; a.textContent = "chame no WhatsApp";
    erro.append(a, ".");
  }
  form.addEventListener("input", limpar);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (botao.disabled) return;
    limpar();
    var c = form.elements, tipos = form.querySelectorAll("[name=tipo]"), tipo = form.querySelector("[name=tipo]:checked");
    var numero = c.whatsapp.value.replace(/\D/g, "").replace(/^0+/, "");
    if (numero.length >= 12 && numero.indexOf("55") === 0) numero = numero.slice(2);
    if (c.nome.value.trim().length < 2) return avisar("Escreva o seu nome.", c.nome);
    if (!/^[1-9][1-9]\d{8,9}$/.test(numero)) return avisar("Confira o WhatsApp: precisa do DDD e do número.", c.whatsapp);
    if (c.empresa.value.trim().length < 2) return avisar(form.dataset.site === "onco" ? "Escreva o nome da clínica." : form.dataset.site === "auto" ? "Escreva o nome da revenda." : "Escreva o nome da empresa.", c.empresa);
    if (tipos.length && !tipo) return avisar("Escolha o tipo de negócio.", tipos[0]);

    botao.disabled = true; botao.textContent = "Enviando…";
    var parar = window.AbortController ? new AbortController() : null;
    var relogio = setTimeout(function () { if (parar) parar.abort(); }, 15000);
    fetch(form.action, {
      method: "POST", mode: "cors", credentials: "omit", signal: parar ? parar.signal : undefined, headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ site: form.dataset.site, nome: c.nome.value, whatsapp: numero, empresa: c.empresa.value, tipo: tipo ? tipo.value : null, assunto: c.assunto.value,
        referencia: document.referrer.split("?")[0], origem: busca.get("utm_source"), campanha: busca.get("utm_campaign") })
    }).then(function (r) {
      if (r.status !== 204) throw 0;
      form.hidden = true; pronto.hidden = false; form.reset();
      pronto.querySelector("h3").focus();
    }).catch(semResposta).then(function () { clearTimeout(relogio); botao.disabled = false; botao.textContent = texto; });
  });
})();
