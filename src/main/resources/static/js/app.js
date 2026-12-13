/**
 * JavaScript для информационной системы "Библиотека"
 * Вариант Ж-М: поле - publishingHouse, сортировка - по убыванию, период - 14 дней
 */

const API_URL = '/api/books';

// Глобальные переменные
let editingBookId = null;
let deleteBookId = null;

// ==================== Инициализация ====================

document.addEventListener('DOMContentLoaded', function() {
    loadBooks();
    updateBookCount();
    setupEventListeners();
});

function setupEventListeners() {
    // Форма добавления/редактирования
    document.getElementById('bookForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('cancelBtn').addEventListener('click', cancelEdit);

    // Поиск и фильтры
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('filterDateBtn').addEventListener('click', handleFilterByDate);
    document.getElementById('period14Btn').addEventListener('click', handlePeriod14Days);
    document.getElementById('resetBtn').addEventListener('click', handleReset);

    // Гистограмма
    document.getElementById('histogramAllBtn').addEventListener('click', () => loadHistogram(false));
    document.getElementById('histogram14Btn').addEventListener('click', () => loadHistogram(true));

    // Модальное окно удаления
    document.getElementById('confirmDeleteBtn').addEventListener('click', confirmDelete);
    document.getElementById('cancelDeleteBtn').addEventListener('click', closeDeleteModal);
}

// ==================== Загрузка данных ====================

/**
 * Загрузка всех книг
 */
async function loadBooks() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Ошибка загрузки данных');
        const books = await response.json();
        renderTable(books);
        updateBookCountJS(books.length);
    } catch (error) {
        console.error('Ошибка:', error);
        showError('Не удалось загрузить данные');
    }
}

/**
 * Обновление счётчика книг (через API)
 */
async function updateBookCount() {
    try {
        const response = await fetch(`${API_URL}/count`);
        if (!response.ok) throw new Error('Ошибка получения количества');
        const data = await response.json();
        document.getElementById('bookCount').textContent = data.count;
    } catch (error) {
        console.error('Ошибка:', error);
    }
}

/**
 * Обновление счётчика книг (на JavaScript)
 */
function updateBookCountJS(count) {
    document.getElementById('bookCount').textContent = count;
}

// ==================== Отрисовка таблицы ====================

/**
 * Отрисовка таблицы книг
 */
function renderTable(books) {
    const tbody = document.getElementById('booksTableBody');
    const noDataMsg = document.getElementById('noDataMessage');

    if (books.length === 0) {
        tbody.innerHTML = '';
        noDataMsg.style.display = 'block';
        return;
    }

    noDataMsg.style.display = 'none';
    tbody.innerHTML = books.map(book => `
        <tr>
            <td>${book.id}</td>
            <td>${escapeHtml(book.title)}</td>
            <td>${escapeHtml(book.publishingHouse)}</td>
            <td>${formatDate(book.issueDate)}</td>
            <td>${escapeHtml(book.studentName)}</td>
            <td>${formatDate(book.returnDate)}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-info btn-sm" onclick="editBook(${book.id})">✏️</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteBook(${book.id})">🗑️</button>
                </div>
            </td>
        </tr>
    `).join('');

    // Обновляем счётчик на JavaScript
    updateBookCountJS(books.length);
}

// ==================== CRUD операции ====================

/**
 * Обработка отправки формы (добавление/редактирование)
 */
async function handleFormSubmit(event) {
    event.preventDefault();

    const bookData = {
        title: document.getElementById('title').value.trim(),
        publishingHouse: document.getElementById('publishingHouse').value.trim(),
        issueDate: document.getElementById('issueDate').value,
        studentName: document.getElementById('studentName').value.trim(),
        returnDate: document.getElementById('returnDate').value || null
    };

    try {
        let response;
        if (editingBookId) {
            // Редактирование
            response = await fetch(`${API_URL}/${editingBookId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bookData)
            });
        } else {
            // Добавление
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bookData)
            });
        }

        if (!response.ok) throw new Error('Ошибка сохранения');

        resetForm();
        loadBooks();
        updateBookCount();
        showSuccess(editingBookId ? 'Книга обновлена' : 'Книга добавлена');
    } catch (error) {
        console.error('Ошибка:', error);
        showError('Не удалось сохранить данные');
    }
}

/**
 * Редактирование книги
 */
async function editBook(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error('Ошибка загрузки');
        const book = await response.json();

        // Заполняем форму
        document.getElementById('bookId').value = book.id;
        document.getElementById('title').value = book.title;
        document.getElementById('publishingHouse').value = book.publishingHouse;
        document.getElementById('issueDate').value = book.issueDate || '';
        document.getElementById('studentName').value = book.studentName;
        document.getElementById('returnDate').value = book.returnDate || '';

        // Меняем режим формы
        editingBookId = id;
        document.getElementById('formTitle').textContent = '✏️ Редактирование книги';
        document.getElementById('submitBtn').textContent = 'Сохранить изменения';
        document.getElementById('cancelBtn').style.display = 'inline-block';

        // Прокрутка к форме
        document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        console.error('Ошибка:', error);
        showError('Не удалось загрузить данные книги');
    }
}

/**
 * Удаление книги (открытие модального окна)
 */
function deleteBook(id) {
    deleteBookId = id;
    document.getElementById('deleteModal').classList.add('active');
}

/**
 * Подтверждение удаления
 */
async function confirmDelete() {
    if (!deleteBookId) return;

    try {
        const response = await fetch(`${API_URL}/${deleteBookId}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('Ошибка удаления');

        closeDeleteModal();
        loadBooks();
        updateBookCount();
        showSuccess('Книга удалена');
    } catch (error) {
        console.error('Ошибка:', error);
        showError('Не удалось удалить книгу');
    }
}

/**
 * Закрытие модального окна удаления
 */
function closeDeleteModal() {
    deleteBookId = null;
    document.getElementById('deleteModal').classList.remove('active');
}

/**
 * Отмена редактирования
 */
function cancelEdit() {
    resetForm();
}

/**
 * Сброс формы
 */
function resetForm() {
    editingBookId = null;
    document.getElementById('bookForm').reset();
    document.getElementById('bookId').value = '';
    document.getElementById('formTitle').textContent = '➕ Добавить книгу';
    document.getElementById('submitBtn').textContent = 'Добавить книгу';
    document.getElementById('cancelBtn').style.display = 'none';
}

// ==================== Поиск и фильтры ====================

/**
 * Поиск книг по параметрам
 */
async function handleSearch() {
    const title = document.getElementById('searchTitle').value.trim();
    const publishingHouse = document.getElementById('searchPublishingHouse').value.trim();
    const studentName = document.getElementById('searchStudentName').value.trim();
    const startDate = document.getElementById('searchStartDate').value;
    const endDate = document.getElementById('searchEndDate').value;

    const params = new URLSearchParams();
    if (title) params.append('title', title);
    if (publishingHouse) params.append('publishingHouse', publishingHouse);
    if (studentName) params.append('studentName', studentName);
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);

    try {
        const response = await fetch(`${API_URL}/search?${params.toString()}`);
        if (!response.ok) throw new Error('Ошибка поиска');
        const books = await response.json();
        renderTable(books);
    } catch (error) {
        console.error('Ошибка:', error);
        showError('Ошибка при поиске');
    }
}

/**
 * Фильтр/сортировка по дате выдачи (на JavaScript и Java)
 */
async function handleFilterByDate() {
    try {
        const response = await fetch(`${API_URL}/filter/issue-date`);
        if (!response.ok) throw new Error('Ошибка фильтрации');
        const books = await response.json();
        
        // Дополнительная сортировка на JavaScript (по убыванию даты выдачи)
        books.sort((a, b) => {
            if (!a.issueDate) return 1;
            if (!b.issueDate) return -1;
            return new Date(b.issueDate) - new Date(a.issueDate);
        });
        
        renderTable(books);
        showSuccess('Отсортировано по дате выдачи (по убыванию)');
    } catch (error) {
        console.error('Ошибка:', error);
        showError('Ошибка при сортировке');
    }
}

/**
 * Показать книги за последние 14 дней
 */
async function handlePeriod14Days() {
    try {
        const response = await fetch(`${API_URL}/period/14days`);
        if (!response.ok) throw new Error('Ошибка загрузки');
        const books = await response.json();
        renderTable(books);
        showSuccess(`Показаны книги за последние 14 дней (${books.length} шт.)`);
    } catch (error) {
        console.error('Ошибка:', error);
        showError('Ошибка при загрузке данных');
    }
}

/**
 * Сброс фильтров
 */
function handleReset() {
    document.getElementById('searchTitle').value = '';
    document.getElementById('searchPublishingHouse').value = '';
    document.getElementById('searchStudentName').value = '';
    document.getElementById('searchStartDate').value = '';
    document.getElementById('searchEndDate').value = '';
    loadBooks();
}

// ==================== Гистограмма (на JavaScript) ====================

/**
 * Загрузка данных для гистограммы
 */
async function loadHistogram(last14Days) {
    try {
        const url = last14Days ? `${API_URL}/histogram/14days` : `${API_URL}/histogram`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Ошибка загрузки гистограммы');
        const data = await response.json();
        renderHistogram(data);
    } catch (error) {
        console.error('Ошибка:', error);
        showError('Ошибка при загрузке гистограммы');
    }
}

/**
 * Отрисовка гистограммы на JavaScript (без Canvas - на div элементах)
 */
function renderHistogram(data) {
    const container = document.getElementById('histogramBars');
    
    if (Object.keys(data).length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#999; padding:40px;">Нет данных для отображения</p>';
        return;
    }

    // Сортировка по дате
    const sortedEntries = Object.entries(data).sort((a, b) => a[0].localeCompare(b[0]));
    const maxValue = Math.max(...sortedEntries.map(entry => entry[1]));

    container.innerHTML = sortedEntries.map(([date, count]) => {
        const heightPercent = (count / maxValue) * 100;
        const formattedDate = formatDateShort(date);
        return `
            <div class="histogram-bar-wrapper">
                <div class="histogram-bar" style="height: ${heightPercent}%;">
                    <span class="histogram-bar-value">${count}</span>
                </div>
                <span class="histogram-bar-label">${formattedDate}</span>
            </div>
        `;
    }).join('');

    // Также рисуем на Canvas
    renderHistogramCanvas(sortedEntries, maxValue);
}

/**
 * Отрисовка гистограммы на Canvas
 */
function renderHistogramCanvas(entries, maxValue) {
    const canvas = document.getElementById('histogramCanvas');
    const ctx = canvas.getContext('2d');
    
    // Очистка
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (entries.length === 0) return;

    const padding = 60;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const barWidth = Math.min(40, (chartWidth / entries.length) - 10);

    // Рисуем оси
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();

    // Рисуем столбцы
    entries.forEach(([date, count], index) => {
        const x = padding + (index * (chartWidth / entries.length)) + (chartWidth / entries.length - barWidth) / 2;
        const barHeight = (count / maxValue) * chartHeight;
        const y = canvas.height - padding - barHeight;

        // Градиент для столбца
        const gradient = ctx.createLinearGradient(x, y, x, canvas.height - padding);
        gradient.addColorStop(0, '#3498db');
        gradient.addColorStop(1, '#2980b9');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);

        // Рамка
        ctx.strokeStyle = '#2471a3';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, barWidth, barHeight);

        // Значение сверху
        ctx.fillStyle = '#2c3e50';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(count, x + barWidth / 2, y - 8);

        // Дата снизу
        ctx.fillStyle = '#666';
        ctx.font = '10px Arial';
        ctx.save();
        ctx.translate(x + barWidth / 2, canvas.height - padding + 15);
        ctx.rotate(-Math.PI / 4);
        ctx.fillText(formatDateShort(date), 0, 0);
        ctx.restore();
    });

    // Подписи осей
    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Дата выдачи', canvas.width / 2, canvas.height - 10);
    
    ctx.save();
    ctx.translate(15, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Количество выдач', 0, 0);
    ctx.restore();
}

// ==================== Утилиты ====================

/**
 * Форматирование даты
 */
function formatDate(dateStr) {
    if (!dateStr) return '—';
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

/**
 * Короткое форматирование даты для гистограммы
 */
function formatDateShort(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return `${parts[2]}.${parts[1]}`;
    }
    return dateStr;
}

/**
 * Экранирование HTML
 */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Показ уведомления об успехе
 */
function showSuccess(message) {
    showNotification(message, 'success');
}

/**
 * Показ уведомления об ошибке
 */
function showError(message) {
    showNotification(message, 'error');
}

/**
 * Показ уведомления
 */
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        background: ${type === 'success' ? 'linear-gradient(135deg, #2ecc71, #27ae60)' : 'linear-gradient(135deg, #e74c3c, #c0392b)'};
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Добавляем анимацию для уведомлений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
`;
document.head.appendChild(style);
