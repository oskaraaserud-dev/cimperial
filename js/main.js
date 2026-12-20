(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Åpent nå? Leser tidene rett fra tabellen i HTML-en ---------- */
  function minutter(t) { var d = t.split(":"); return d[0] * 60 + +d[1]; }

  function oppdaterStatus() {
    // Alltid norsk tid, uansett hvor den besøkende er.
    var deler = {};
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Oslo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach(function (d) { deler[d.type] = d.value; });
    var dag = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(deler.weekday);
    var na = deler.hour * 60 + +deler.minute;
    var rad = function (d) { return document.querySelector('#tider tr[data-dag="' + d % 7 + '"]'); };
    var iDag = rad(dag), tekst = "", apen = false;

    document.querySelectorAll("#tider .i-dag").forEach(function (r) { r.classList.remove("i-dag"); });
    iDag.classList.add("i-dag");

    if (iDag.dataset.fra && na >= minutter(iDag.dataset.fra) && na < minutter(iDag.dataset.til)) {
      apen = true;
      tekst = "Åpent nå, til kl. " + iDag.dataset.til.replace(":", ".");
    } else {
      for (var i = 0; i < 8; i++) {
        var r = rad(dag + i);
        if (!r.dataset.fra || (i === 0 && na >= minutter(r.dataset.fra))) continue;
        var nar = i === 0 ? "i dag" : i === 1 ? "i morgen" : r.cells[0].textContent.toLowerCase();
        tekst = "Stengt nå. Vi åpner " + nar + " kl. " + r.dataset.fra.replace(":", ".");
        break;
      }
    }
    $("status").textContent = tekst;
    $("status").classList.toggle("apen", apen);
    $("status").hidden = !tekst;
  }
  oppdaterStatus();
  setInterval(oppdaterStatus, 60000);
})();
