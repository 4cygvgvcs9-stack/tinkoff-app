// Инициализация баланса при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    loadBalance();
});

// Загрузка баланса из localStorage
function loadBalance() {
    const savedBalance = localStorage.getItem('bankBalance');
    if (savedBalance) {
        document.getElementById('balanceValue').textContent = formatBalance(savedBalance);
    }
}

// Форматирование баланса с разделителями тысяч
function formatBalance(amount) {
    return parseInt(amount).toLocaleString('ru-RU');
}

// Переключение режима редактирования
function toggleEditMode() {
    const editSection = document.getElementById('editSection');
    const newBalanceInput = document.getElementById('newBalance');
    
    if (editSection.style.display === 'none') {
        editSection.style.display = 'block';
        newBalanceInput.focus();
        newBalanceInput.value = '';
    } else {
        editSection.style.display = 'none';
    }
}

// Сохранение нового баланса
function saveBalance() {
    const newBalance = document.getElementById('newBalance').value;
    
    // Валидация
    if (!newBalance || newBalance < 0) {
        alert('Пожалуйста, введите корректную сумму');
        return;
    }
    
    // Сохранение в localStorage
    localStorage.setItem('bankBalance', newBalance);
    
    // Обновление отображения
    document.getElementById('balanceValue').textContent = formatBalance(newBalance);
    
    // Закрытие режима редактирования
    toggleEditMode();
    
    // Уведомление
    alert('Баланс успешно обновлён: ' + formatBalance(newBalance) + '₽');
}

// Сохранение баланса при нажатии Enter
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('newBalance');
    if (input) {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                saveBalance();
            }
        });
    }
});
