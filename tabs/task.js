// Находим все блоки вкладок
const tabContainers = document.querySelectorAll('.tabs');

tabContainers.forEach(container => {
  // Навешиваем клик на навигацию (делегирование)
  const nav = container.querySelector('.tab__navigation');
  
  nav.addEventListener('click', (event) => {
    const clickedTab = event.target.closest('.tab');
    
    // Если клик мимо вкладки или вкладка уже активна — выходим
    if (!clickedTab || clickedTab.classList.contains('tab_active')) return;

    // 1. Ищем элементы ТОЛЬКО внутри текущего контейнера
    const tabs = container.querySelectorAll('.tab');
    const contents = container.querySelectorAll('.tab__content');

    // 2. Снимаем активные классы у всех вкладок и контента в этом блоке
    tabs.forEach(tab => tab.classList.remove('tab_active'));
    contents.forEach(content => content.classList.remove('tab__content_active'));

    // 3. Активируем кликнутую вкладку
    clickedTab.classList.add('tab_active');

    // 4. Находим индекс кликнутой вкладки и активируем соответствующий контент
    const index = Array.from(tabs).indexOf(clickedTab);
    contents[index].classList.add('tab__content_active');
  });
});

