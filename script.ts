(function () {
  const cw1 = document.getElementById("cw1") as HTMLInputElement;
  const answer = document.getElementById("answer") as HTMLElement;
  const searchForm = document.getElementById("searchForm") as HTMLFormElement;
  const keyInput = document.getElementById("key") as HTMLInputElement;

  function getCurrenciesText(currencies: any): string {
    if (!currencies) return "-";
    if (Array.isArray(currencies)) {
      return (
        currencies
          .map((c: any) => c?.name || c?.code || "")
          .filter(Boolean)
          .join(", ") || "-"
      );
    }
    if (typeof currencies === "object") {
      return (
        Object.values(currencies)
          .map((c: any) => (typeof c === "string" ? c : c?.name || ""))
          .filter(Boolean)
          .join(", ") || "-"
      );
    }
    return "-";
  }

  searchForm.addEventListener("submit", function (event: Event) {
    event.preventDefault();

    const query = cw1.value.trim();
    const klucz = keyInput.value.trim();

    fetch(
      `https://api.restcountries.com/countries/v5?q=${encodeURIComponent(query)}`,
      {
        headers: {
          Authorization: `Bearer ${klucz}`,
        },
      },
    )
      .then(function (response: Response) {
        if (!response.ok) {
          answer.innerHTML = `<p>Błąd HTTP: ${response.status}</p>`;
          return null;
        }
        return response.json();
      })
      .then(function (data: any) {
        if (!data) return;

        const countries: any[] = data?.data?.objects || [];

        if (countries.length === 0) {
          answer.innerHTML = "<p>Brak wyników.</p>";
          return;
        }

        let html = `
          <table id="countriesTable">
            <thead>
              <tr>
                <th>Name</th>
                <th>Capital</th>
                <th>Population</th>
                <th>Region</th>
                <th>Subregion</th>
              </tr>
            </thead>
            <tbody>
        `;

        countries.forEach(function (country: any, index: number) {
          const name = country.names?.common || country.name?.common || "-";
          const capital =
            country.capitals?.[0]?.name ||
            (Array.isArray(country.capital)
              ? country.capital[0]
              : country.capital) ||
            "-";
          const population = country.population ?? "-";
          const region = country.region || "-";
          const subregion = country.subregion || "-";

          html += `
            <tr data-index="${index}">
              <td>${name}</td>
              <td>${capital}</td>
              <td>${population}</td>
              <td>${region}</td>
              <td>${subregion}</td>
            </tr>
          `;
        });

        html += `
            </tbody>
          </table>
          <div id="countryDetails"></div>
        `;

        answer.innerHTML = html;

        const detailsDiv = document.getElementById(
          "countryDetails",
        ) as HTMLElement;
        const rows = answer.querySelectorAll("tbody tr");

        rows.forEach(function (row: Element) {
          row.addEventListener("click", function () {
            const idx = Number(row.getAttribute("data-index"));
            const selected = countries[idx];
            if (!selected) return;

            const officialName =
              selected.name?.official || selected.names?.official || "-";
            const flagUrl = selected.flags?.png || "";
            const currenciesText = getCurrenciesText(selected.currencies);

            detailsDiv.innerHTML = `
              ${flagUrl ? `<img src="${flagUrl}" alt="Flaga" />` : "<p>-</p>"}
              <p>Oficjalna nazwa: ${officialName}</p>
              <p>Waluta: ${currenciesText}</p>
            `;
          });
        });
      });
  });
})();
