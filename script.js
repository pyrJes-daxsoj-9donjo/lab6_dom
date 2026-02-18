// 1. Изменение заголовка
document.getElementById('btnChangeTitle').onclick = function() {
    document.getElementById('mainTitle').textContent = '💜 Лавандовый заголовок обновлён!';
};

// 2. Изменение цвета абзаца (лавандовый оттенок)
document.getElementById('btnChangeColor').onclick = function() {
    document.getElementById('mainText').style.color = '#9b6bb0';
};

// 3. Скрыть блок
document.getElementById('btnHide').onclick = function() {
    document.getElementById('contentBlock').style.display = 'none';
};

// 4. Показать блок
document.getElementById('btnShow').onclick = function() {
    document.getElementById('contentBlock').style.display = 'block';
};

// 5. Добавить лавандовый класс к абзацу
document.getElementById('btnAddClass').onclick = function() {
    document.getElementById('mainText').classList.add('highlight');
};

// 6. Переключатель лавандовой темы
document.getElementById('btnToggleTheme').onclick = function() {
    document.body.classList.toggle('lavender-theme');
};