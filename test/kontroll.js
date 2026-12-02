// Knapper under streken på testsiden. Rører ikke produksjonssiden.
(function () {
  "use strict";
  function kopi() { return JSON.parse(JSON.stringify(window.__HQ_FIXTURE.data)); }
  function vis(endre) {
    if (!window.__hqTest) return;
    var d = kopi();
    endre(d);
    window.__hqTest.settData(d);
    var s = document.getElementById("oppmerksomhet");
    if (s) s.scrollIntoView({ block: "start" });
  }
  var tom = document.getElementById("test-tom");
  var mangler = document.getElementById("test-mangler");
  var nullFelt = document.getElementById("test-null");
  var data = document.getElementById("test-data");
  if (tom) tom.addEventListener("click", function () { vis(function (d) { d.oppmerksomhet = []; }); });
  if (mangler) mangler.addEventListener("click", function () { vis(function (d) { delete d.oppmerksomhet; }); });
  if (nullFelt) nullFelt.addEventListener("click", function () { vis(function (d) { d.oppmerksomhet = null; }); });
  if (data) data.addEventListener("click", function () { vis(function () {}); });
})();
