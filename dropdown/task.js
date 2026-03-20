// Используем делегирование события на весь документ
document.addEventListener('click', function(event) {
    // 1. Находим ближайший родительский контейнер .dropdown от места клика
    const dropdown = event.target.closest('.dropdown');

    // Если клик был не по dropdown — ничего не делаем (или можно закрыть все списки)
    if (!dropdown) return;

    const valueElement = dropdown.querySelector('.dropdown__value');
    const listElement = dropdown.querySelector('.dropdown__list');

    // 2. Логика открытия/закрытия при клике на заголовок
    if (event.target.classList.contains('dropdown__value')) {
        listElement.classList.toggle('dropdown__list_active');
    }

    // 3. Логика выбора элемента
    const link = event.target.closest('.dropdown__link');
    if (link) {
        event.preventDefault(); // Отменяем переход по ссылке
        
        // Устанавливаем текст выбранного пункта в заголовок
        valueElement.textContent = link.textContent.trim();
        
        // Закрываем список
        listElement.classList.remove('dropdown__list_active');
    }
});

