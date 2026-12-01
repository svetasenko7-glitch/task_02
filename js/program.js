fetch("./data/program.json")
  .then((response) => response.json())
  .then(({ program, people }) => {
    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent =
      program.description;
    document.querySelector("#program-details").textContent = program.details;

    const link = document.querySelector("#programUrl");
    link.href = program.programUrl;
    link.textContent = "Ссылка на сайт образовательной программы";

    document.querySelector("#people-list").innerHTML = people
      .map(
        (person) => `
        <div class="person">
          <img src="${person.photo}" alt="${person.alt}">
          <p class="role">${person.role}</p>
          <p class="name">${person.name}</p>
          <p class="note">${person.note}</p>
          <a href="mailto:${person.email}">${person.email}</a>
          ${
            person.role === "Студент программы"
              ? `
            <a href="${person.kr1Url}" target="_blank">Контрольная 1</a>
            <a href="${person.kr2Url}" target="_blank">Контрольная 2</a>
          `
              : `
            <a href="${person.siteUrl}" target="_blank">Страница на сайте вуза</a>
          `
          }
        </div>
      `,
      )
      .join("");
  })
  .catch((error) =>
    console.error("Не удалось загрузить данные программы:", error),
  );
