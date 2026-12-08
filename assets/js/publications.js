/* Client-side publication filtering. The complete bibliography is rendered by Jekyll. */
(function () {
  "use strict";

  function initPublicationFilters() {
    var form = document.getElementById("publication-filters");
    var results = document.getElementById("publication-results");
    if (!form || !results) return;

    var search = document.getElementById("publication-search");
    var year = document.getElementById("publication-year");
    var type = document.getElementById("publication-type");
    var reset = document.getElementById("publication-reset");
    var count = document.getElementById("publication-count");
    var empty = document.getElementById("publication-empty");
    if (!search || !year || !type || !reset || !count || !empty) return;

    function normalize(text) {
      return text.toLowerCase().replace(/[\u2010-\u2015]/g, "-").replace(/\s+/g, " ").trim();
    }

    var papers = Array.prototype.map.call(results.querySelectorAll(".publication-item"), function (element) {
      return {
        element: element,
        year: element.getAttribute("data-year"),
        type: element.getAttribute("data-type"),
        text: normalize(element.textContent)
      };
    });
    var groups = Array.prototype.slice.call(results.querySelectorAll(".publication-year"));

    function applyFilters() {
      var terms = normalize(search.value).split(" ").filter(function (term) { return term.length > 0; });
      var visible = 0;
      papers.forEach(function (paper) {
        var matches = (!year.value || paper.year === year.value) &&
          (!type.value || paper.type === type.value) &&
          terms.every(function (term) { return paper.text.indexOf(term) !== -1; });
        paper.element.hidden = !matches;
        if (matches) visible += 1;
      });
      groups.forEach(function (group) {
        group.hidden = !group.querySelector(".publication-item:not([hidden])");
      });
      count.textContent = "Showing " + visible + " of " + papers.length + " publications.";
      empty.hidden = visible !== 0;
    }

    form.addEventListener("submit", function (event) { event.preventDefault(); });
    search.addEventListener("input", applyFilters);
    year.addEventListener("change", applyFilters);
    type.addEventListener("change", applyFilters);
    reset.addEventListener("click", function () {
      search.value = "";
      year.value = "";
      type.value = "";
      applyFilters();
      search.focus();
    });

    applyFilters();
    form.hidden = false;
    count.hidden = false;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPublicationFilters);
  } else {
    initPublicationFilters();
  }
}());
