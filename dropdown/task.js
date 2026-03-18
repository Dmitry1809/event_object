const dropdown = document.querySelector('.dropdown');
const value = document.querySelector('.dropdown__value');
const list = document.querySelector('.dropdown__list');
const items = document.querySelectorAll('.dropdown__item');

// Переключение списка по клику на заголовок
value.addEventListener('click', () => {
  list.classList.toggle('dropdown__list_active');
});

// Выбор элемента и закрытие списка
items.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    value.textContent = item.textContent; // Меняем текст кнопки
    list.classList.remove('dropdown__list_active'); // Закрываем список
  });
});

