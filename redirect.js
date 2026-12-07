// Conteo de clics + redirección a WhatsApp.
// Configuración por página: window.WA_LINK = { key: "gya", phone: "593981831536", code: "GYA" };
(function () {
  var cfg = window.WA_LINK;
  var NS = "ubp-wa-links-jm18";
  var API = "https://abacus.jasoncameron.dev/hit/" + NS + "/";
  var TIMEOUT_MS = 2500;

  var params = new URLSearchParams(window.location.search);
  var isTest = params.get("test") === "1";
  var prefix = isTest ? "test-" : "";

  // Fecha en America/Guayaquil (YYYY-MM-DD)
  var today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Guayaquil", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());

  var waUrl = "https://wa.me/" + cfg.phone + "?text=" +
    encodeURIComponent("Hola, quisiera más información. [" + cfg.code + "]");

  var btn = document.getElementById("wa-btn");
  if (btn) btn.href = waUrl;
  if (isTest) {
    var note = document.getElementById("test-note");
    if (note) note.hidden = false;
  }

  var keys = [prefix + cfg.key + "-total", prefix + cfg.key + "-" + today];

  function hit(key) {
    var url = API + encodeURIComponent(key);
    // fetch con keepalive: la petición sigue aunque la página se cierre al redirigir.
    return fetch(url, { method: "GET", keepalive: true, cache: "no-store", mode: "cors" })
      .catch(function () {
        // Respaldo: imagen (no necesita CORS)
        try { (new Image()).src = url; } catch (e) {}
      });
  }

  var redirected = false;
  function go() {
    if (redirected) return;
    redirected = true;
    window.location.replace(waUrl);
  }

  var timeout = new Promise(function (resolve) { setTimeout(resolve, TIMEOUT_MS); });
  Promise.race([Promise.all(keys.map(hit)), timeout]).then(go, go);

  if (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      go();
    });
  }
})();
