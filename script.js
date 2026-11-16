(function () {
  const cw1 = document.getElementById("cw1");
  const answer = document.getElementById("answer");
  const searchForm = document.getElementById("searchForm");
  const keyInput = document.getElementById("key");

  searchForm.addEventListener("submit", function (event) {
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
      .then(function (response) {
        if (!response.ok) {
          answer.innerHTML = `<p>Błąd HTTP: ${response.status}</p>`;
          return null;
        }
        return response.json();
      })
      .then(function (data) {
        if (!data) return;

        const countries = data?.data?.objects || [];

        if (countries.length === 0) {
          answer.innerHTML = "<p>Brak wyników.</p>";
          return;
        }

        let html = `
          <table>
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

        countries.forEach(function (country) {
          const name = country.names?.common || "-";
          const capital = country.capitals?.[0]?.name || "-";
          const population = country.population ?? "-";
          const region = country.region || "-";
          const subregion = country.subregion || "-";

          html += `
            <tr>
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
        `;

        answer.innerHTML = html;
      });
  });
})();
