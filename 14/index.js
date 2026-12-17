const initialMovies = [
  { id: 1, title: 'Назад в будущее', genre: 'Приключение', releaseYear: 1985, isWatched: true },
  { id: 2, title: 'Матрица', genre: 'Киберпанк', releaseYear: 1999, isWatched: false }
];

const form = document.getElementById('film-form');
const titleInput = document.getElementById('title');
const genreInput = document.getElementById('genre');
const yearInput = document.getElementById('releaseYear');
const watchedInput = document.getElementById('isWatched');

const titleError = document.getElementById('title-error');
const genreError = document.getElementById('genre-error');
const yearError = document.getElementById('year-error');

const tableBody = document.getElementById('film-tbody');
const sortSelect = document.getElementById('sort-select');
const sortBtn = document.getElementById('sort-btn');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

let movies = [];
let editId = null;
let currentSort = null;

function saveData() {
  try {
    localStorage.setItem('movies', JSON.stringify(movies));
  } catch (err) {
    console.error('Ошибка сохранения в localStorage:', err);
  }
}

function loadData() {
  try {
    const data = localStorage.getItem('movies');
    if (data) {
      const parsed = JSON.parse(data);
      movies = Array.isArray(parsed) ? parsed : [...initialMovies];
      return;
    }
  } catch {
    movies = [...initialMovies];
  }
  movies = [...initialMovies];
  saveData();
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (s) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[s]));
}

function getSortedMovies() {
  const sorted = [...movies];

  switch (currentSort) {
    case 'title':
      sorted.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
      break;
    case 'genre':
      sorted.sort((a, b) => a.genre.localeCompare(b.genre, 'ru'));
      break;
    case 'year':
      sorted.sort((a, b) => Number(a.releaseYear) - Number(b.releaseYear));
      break;
  }

  return sorted;
}

function renderTable(data = getSortedMovies()) {
  tableBody.innerHTML = '';

  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5" class="empty-table-msg">Нет фильмов</td></tr>`;
    return;
  }

  data.forEach((movie) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${escapeHtml(movie.title)}</td>
      <td>${escapeHtml(movie.genre)}</td>
      <td>${escapeHtml(movie.releaseYear)}</td>
      <td>${movie.isWatched ? 'Да' : 'Нет'}</td>
      <td>
        <button type="button" class="action-btn btn-edit" data-id="${movie.id}">Редактировать</button>
        <button type="button" class="action-btn btn-delete" data-id="${movie.id}">Удалить</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

function clearErrors() {
  [titleInput, genreInput, yearInput].forEach((input) => input.classList.remove('input-error'));
  [titleError, genreError, yearError].forEach((el) => {
    el.textContent = '';
  });
}

function validateForm() {
  clearErrors();
  let isValid = true;

  const title = titleInput.value.trim();
  const genre = genreInput.value.trim();
  const yearStr = yearInput.value.trim();
  const yearNum = Number(yearStr);

  if (!title) {
    titleInput.classList.add('input-error');
    titleError.textContent = 'Введите название фильма';
    isValid = false;
  }

  if (!genre) {
    genreInput.classList.add('input-error');
    genreError.textContent = 'Введите жанр фильма';
    isValid = false;
  }

  if (!yearStr || Number.isNaN(yearNum) || yearNum < 1888 || yearNum > 2100) {
    yearInput.classList.add('input-error');
    yearError.textContent = 'Введите корректный год (от 1888 до 2100)';
    isValid = false;
  }

  return isValid;
}

function cancelEdit() {
  editId = null;
  form.reset();
  clearErrors();
  submitBtn.textContent = 'Добавить';
  cancelBtn.classList.add('hidden');
}

function startEdit(id) {
  const movie = movies.find((m) => m.id === id);
  if (!movie) return;

  clearErrors();
  titleInput.value = movie.title;
  genreInput.value = movie.genre;
  yearInput.value = movie.releaseYear;
  watchedInput.checked = Boolean(movie.isWatched);

  editId = id;
  submitBtn.textContent = 'Обновить';
  cancelBtn.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteMovie(id) {
  movies = movies.filter((m) => m.id !== id);
  if (editId === id) {
    cancelEdit();
  }
  saveData();
  renderTable();
}

tableBody.addEventListener('click', (e) => {
  const target = e.target;
  if (!target.classList.contains('action-btn')) return;

  const id = Number(target.dataset.id);

  if (target.classList.contains('btn-edit')) {
    startEdit(id);
  } else if (target.classList.contains('btn-delete')) {
    deleteMovie(id);
  }
});

cancelBtn.addEventListener('click', cancelEdit);

[titleInput, genreInput, yearInput].forEach((input) => {
  input.addEventListener('input', () => {
    input.classList.remove('input-error');
    if (input === titleInput) titleError.textContent = '';
    if (input === genreInput) genreError.textContent = '';
    if (input === yearInput) yearError.textContent = '';
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  const title = titleInput.value.trim();
  const genre = genreInput.value.trim();
  const releaseYear = Number(yearInput.value.trim());
  const isWatched = watchedInput.checked;

  if (editId !== null) {
    movies = movies.map((m) =>
      m.id === editId ? { id: editId, title, genre, releaseYear, isWatched } : m
    );
    cancelEdit();
  } else {
    movies.push({
      id: Date.now(),
      title,
      genre,
      releaseYear,
      isWatched
    });
    form.reset();
    clearErrors();
  }

  saveData();
  renderTable();
});

sortBtn.addEventListener('click', () => {
  currentSort = sortSelect.value;
  renderTable();
});

loadData();
renderTable();