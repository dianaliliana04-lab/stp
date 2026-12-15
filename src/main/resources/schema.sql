-- Создание базы данных
CREATE DATABASE IF NOT EXISTS library_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE library_db;

-- Таблица книг
CREATE TABLE IF NOT EXISTS books (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL COMMENT 'Название книги',
    publishing_house VARCHAR(255) NOT NULL COMMENT 'Издательство',
    issue_date DATE COMMENT 'Дата выдачи книги студенту',
    student_name VARCHAR(255) COMMENT 'ФИО студента',
    return_date DATE COMMENT 'Дата сдачи книги студентом в библиотеку'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Индексы для оптимизации поиска
CREATE INDEX idx_title ON books(title);
CREATE INDEX idx_publishing_house ON books(publishing_house);
CREATE INDEX idx_issue_date ON books(issue_date);
CREATE INDEX idx_student_name ON books(student_name);

-- Тестовые данные
INSERT INTO books (title, publishing_house, issue_date, student_name, return_date) VALUES
('Война и мир', 'Азбука', '2026-01-05', 'Иванов Иван Иванович', '2026-01-19'),
('Преступление и наказание', 'Питер', '2026-01-07', 'Петров Пётр Петрович', '2026-01-21'),
('Мастер и Маргарита', 'АСТ', '2026-01-10', 'Сидорова Анна Сергеевна', '2026-01-24'),
('Евгений Онегин', 'Эксмо', '2026-01-12', 'Козлов Дмитрий Алексеевич', '2026-01-26'),
('Анна Каренина', 'Азбука', '2026-01-15', 'Морозова Елена Викторовна', '2026-01-29'),
('Идиот', 'Питер', '2026-01-18', 'Волков Андрей Николаевич', '2026-02-01'),
('Отцы и дети', 'АСТ', '2026-01-20', 'Новикова Мария Павловна', '2026-02-03'),
('Герой нашего времени', 'Эксмо', '2026-01-22', 'Федоров Сергей Дмитриевич', '2026-02-05'),
('Мёртвые души', 'Азбука', '2026-01-25', 'Кузнецова Ольга Ивановна', '2026-02-08'),
('Обломов', 'Питер', '2026-01-28', 'Попов Владимир Константинович', '2026-02-11'),
('Тихий Дон', 'АСТ', '2026-01-30', 'Васильева Наталья Юрьевна', NULL),
('Доктор Живаго', 'Эксмо', '2026-02-01', 'Соколов Алексей Михайлович', NULL),
('Бесы', 'Азбука', '2026-02-03', 'Михайлова Татьяна Олеговна', NULL),
('Вишнёвый сад', 'Питер', '2026-02-05', 'Лебедев Николай Петрович', NULL),
('Капитанская дочка', 'АСТ', '2026-02-07', 'Козлова Светлана Андреевна', NULL);
