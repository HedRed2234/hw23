const cards = document.getElementById('cards');
const loading = document.getElementById('loading');
const agencySelect = document.getElementById('agencySelect');
const showBtn = document.getElementById('showBtn');

let astronauts = [];

async function fetchAstronauts() {
  try {
    const response = await fetch(
      'https://api.spacexdata.com/v4/crew'
    );

    const data = await response.json();

    astronauts = data;

    renderCards(astronauts);

  } catch(error) {

    loading.innerHTML = 'Помилка завантаження';

    console.log(error);
  }
}

function renderCards(data) {

  cards.innerHTML = '';

  loading.style.display = 'none';

  if(data.length === 0) {

    cards.innerHTML = '<h2>Нічого не знайдено</h2>';

    return;
  }

  data.forEach(person => {

    const image = person.image
      ? person.image
      : 'https://placehold.co/600x800/222/FFF?text=Astronaut';

    const wiki = person.wikipedia
      ? person.wikipedia
      : '#';

    cards.innerHTML += `
      <div class="card">

        <img
          src="${image}"
          alt="${person.name}"

          onerror="
          this.src='https://placehold.co/600x800/222/FFF?text=Astronaut'
          "
        >

        <h2>
          ${person.name}
        </h2>

        <div class="agency">
          ${person.agency}
        </div>

        <a
          href="${wiki}"
          target="_blank"
          class="wiki-btn"
        >
          Детальніше
        </a>

      </div>
    `;
  });
}

showBtn.addEventListener('click', () => {

  const selectedAgency = agencySelect.value;

  if(selectedAgency === 'all') {

    renderCards(astronauts);

  } else {

    const filtered = astronauts.filter(person =>
      person.agency === selectedAgency
    );

    renderCards(filtered);
  }
});

fetchAstronauts();