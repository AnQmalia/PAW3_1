(function () {
  const cw1 = document.getElementById("cw1");
  const answer = document.getElementById("answer");
  const searchForm = document.getElementById("searchForm");
  const keyInput = document.getElementById("key");

  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const query = cw1.value.trim();
    const klucz = keyInput.value.trim();
    if (!query) return;

    const headers = {};
    if (klucz) {
      headers.Authorization = `Bearer ${klucz}`;
    }

    fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(query)}`, {
      headers,
    })
      .then(function (response) {
        if (!response.ok) {
          answer.innerHTML = `<p>Błąd HTTP: ${response.status}</p>`;
          return null;
        }
        return response.json();
      })
      .then(function (data) {
        if (!data) return;

        const countries = Array.isArray(data) ? data : [];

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
                <th>Languages</th>
              </tr>
            </thead>
            <tbody>
        `;

        countries.forEach(function (country) {
          const name = country.name?.common || "-";
          const capital =
            Array.isArray(country.capital) && country.capital.length > 0
              ? country.capital.join(", ")
              : "-";
          const population = country.population ?? "-";
          const region = country.region || "-";
          const languages = country.languages
            ? Object.values(country.languages).join(", ") || "-"
            : "-";

          html += `
            <tr>
              <td>${name}</td>
              <td>${capital}</td>
              <td>${population}</td>
              <td>${region}</td>
              <td>${languages}</td>
            </tr>
          `;
        });

        html += `
            </tbody>
          </table>
        `;

        answer.innerHTML = html;
      })
      .catch(function (error) {
        console.error(error);
        answer.innerHTML = "<p>Błąd połączenia.</p>";
      });
  });
})();
