// Oppdiktet data for test/oppmerksomhet.html. Ingen nøkkel, ingen ekte data.json.
(function () {
  "use strict";
  window.__HQ_FIXTURE = {
    meg: "fabian",
    data: {
      oppdatert: "2026-12-02T12:00:00Z",
      kunder: [],
      issues: [],
      prs: [],
      logg: [],
      folk: {},
      oppmerksomhet: [
        { id: "salg-9", slag: "salg", prioritet: 4, eier: "viktor", tittel: "Fixture · salg", detalj: "Ligger først i fila, men prioritet 4.", dato: "2026-12-11", url: "https://github.com/bergverket/admin" },
        { id: "frist-1", slag: "frist", prioritet: 1, eier: "fabian", tittel: "On the Record · Åpning i dag", detalj: "Neste: ...", dato: "2026-12-02", url: "https://github.com/..." },
        { id: "opp-2", slag: "oppfolging", prioritet: 2, eier: "viktor", tittel: "Fixture · oppfolging", detalj: "Tekst som den står i fixture.", dato: "2026-12-04", url: "https://github.com/bergverket/admin" },
        { id: "beskjed-3", slag: "beskjed", prioritet: 2, eier: "begge", tittel: "Fixture · beskjed til begge", detalj: "Vises for Fabian og for Viktor.", dato: "", url: "https://github.com/bergverket/admin" },
        { id: "pr-4", slag: "pr", prioritet: 3, eier: "fabian", tittel: "Fixture · pull request", detalj: "Kort uten lenke.", dato: "2026-11-28" },
        { id: "uten-5", slag: "uten-eier", prioritet: 3, eier: "", tittel: "Fixture · uten eier", detalj: "Tom eier. Vises også når en person er valgt.", url: "https://github.com/bergverket/admin" },
        { id: "oppg-6", slag: "oppgave", prioritet: 5, eier: "fabian", tittel: "Fixture · oppgave uten dato", detalj: "Ingen dato og ingen lenke." }
      ]
    }
  };
})();
