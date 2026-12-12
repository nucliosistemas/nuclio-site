// Movimento do site: menu que ganha fundo ao rolar e blocos que aparecem ao entrar na tela.
(function () {
  var topo = document.querySelector(".topo-fixo");
  var marcar = function () { topo.classList.toggle("rolou", window.scrollY > 12); };
  marcar();
  window.addEventListener("scroll", marcar, { passive: true });

  var blocos = document.querySelectorAll(".revelar");
  // cartões lado a lado entram um depois do outro
  document.querySelectorAll(".pilares, .cards, .principios").forEach(function (grupo) {
    Array.prototype.forEach.call(grupo.children, function (el, i) { el.style.setProperty("--atraso", i * 0.12 + "s"); });
  });
  if (!("IntersectionObserver" in window)) {
    blocos.forEach(function (el) { el.classList.add("visivel"); });
    return;
  }
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
  blocos.forEach(function (el) { obs.observe(el); });
})();
