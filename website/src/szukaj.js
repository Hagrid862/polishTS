// Filtruje tabele słów kluczowych po zapisie polskim lub angielskim.
const pole = document.querySelector('#szukaj');
const licznik = document.querySelector('#licznik');
const sekcje = [...document.querySelectorAll('[data-grupa]')];

function filtruj() {
  const fraza = pole.value.trim().toLowerCase();
  let widoczne = 0;
  for (const sekcja of sekcje) {
    let w = 0;
    for (const wiersz of sekcja.querySelectorAll('tbody tr')) {
      wiersz.hidden = !wiersz.textContent.toLowerCase().includes(fraza);
      if (!wiersz.hidden) w += 1;
    }
    sekcja.hidden = w === 0;
    widoczne += w;
  }
  licznik.textContent = fraza ? `Pasujące słowa: ${widoczne}` : '';
}

document.querySelector('#filtr').hidden = false;
pole.addEventListener('input', filtruj);
filtruj();
