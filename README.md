# Информационная система «Библиотека»

## Описание проекта

Веб-приложение для управления библиотекой, реализованное на **Java Spring Boot + MySQL** с веб-интерфейсом на **HTML/CSS/JavaScript**.

### Вариант задания: Ж-М
- **Поле сортировки:** publishingHouse (издательство)
- **Направление сортировки:** по убыванию
- **Период:** 14 дней

## Технологический стек

| Компонент | Технология |
|-----------|-----------|
| Backend | Java 17, Spring Boot 3.2 |
| ORM | Spring Data JPA (Hibernate) |
| База данных | MySQL 8.0 |
| Frontend | HTML5, CSS3, JavaScript (ES6+) |
| Сборка | Maven |

## Параметры объекта «Книга»

| Поле | Описание |
|------|----------|
| ID | Уникальный идентификатор |
| title | Название книги |
| publishingHouse | Издательство |
| issueDate | Дата выдачи книги студенту |
| studentName | ФИО студента |
| returnDate | Дата сдачи книги в библиотеку |

## Функциональность

### Основной функционал:
- ✅ **Добавление книги** — форма с валидацией
- ✅ **Удаление книги** — с подтверждением через модальное окно
- ✅ **Редактирование книги** — заполнение формы данными книги
- ✅ **Поиск книги** — по названию, издательству, ФИО студента, диапазону дат

### Дополнительные функции:
- ✅ **Фильтр/сортировка по дате выдачи** (по убыванию) — реализовано на Java + JavaScript
- ✅ **Гистограмма количества выдач по дням** — реализована на JavaScript (Canvas + div)
- ✅ **Счётчик книг в таблице** — реализован на JavaScript
- ✅ **Период 14 дней** — фильтрация книг за последние 14 дней

## Структура проекта

```
library-system/
├── pom.xml                                    # Конфигурация Maven
├── src/
│   └── main/
│       ├── java/com/library/
│       │   ├── LibraryApplication.java        # Главный класс
│       │   ├── config/
│       │   │   └── WebConfig.java             # Конфигурация CORS
│       │   ├── entity/
│       │   │   └── Book.java                  # Сущность (JPA Entity)
│       │   ├── repository/
│       │   │   └── BookRepository.java        # Репозиторий (Spring Data JPA)
│       │   ├── service/
│       │   │   └── BookService.java           # Сервисный слой
│       │   └── controller/
│       │       └── BookController.java        # REST контроллер
│       └── resources/
│           ├── application.properties         # Конфигурация приложения
│           ├── schema.sql                     # SQL-скрипт БД
│           └── static/
│               ├── index.html                 # Главная страница
│               ├── css/
│               │   └── style.css              # Стили
│               └── js/
│                   └── app.js                 # Клиентская логика
```

## Инструкция по запуску

### 1. Требования
- Java 17+
- Maven 3.6+
- MySQL 8.0+

### 2. Настройка базы данных

Создайте базу данных в MySQL:

```sql
CREATE DATABASE library_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Или выполните скрипт `src/main/resources/schema.sql`.

### 3. Конфигурация подключения к БД

Отредактируйте `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/library_db
spring.datasource.username=ВАШ_ЛОГИН
spring.datasource.password=ВАШ_ПАРОЛЬ
```

### 4. Сборка и запуск

```bash
# Сборка проекта
mvn clean package

# Запуск приложения
mvn spring-boot:run
```

Или:

```bash
# Сборка JAR
mvn clean package -DskipTests

# Запуск JAR
java -jar target/library-system-1.0.0.jar
```

### 5. Открытие в браузере

Перейдите по адресу: **http://localhost:8080**

## REST API

| Метод | URL | Описание |
|-------|-----|----------|
| GET | `/api/books` | Получить все книги (сортировка по издательству по убыванию) |
| GET | `/api/books/{id}` | Получить книгу по ID |
| POST | `/api/books` | Добавить книгу |
| PUT | `/api/books/{id}` | Обновить книгу |
| DELETE | `/api/books/{id}` | Удалить книгу |
| GET | `/api/books/search?title=&publishingHouse=&studentName=&startDate=&endDate=` | Поиск |
| GET | `/api/books/filter/issue-date` | Сортировка по дате выдачи |
| GET | `/api/books/period/14days` | Книги за 14 дней |
| GET | `/api/books/count` | Количество книг |
| GET | `/api/books/histogram` | Гистограмма (все данные) |
| GET | `/api/books/histogram/14days` | Гистограмма (14 дней) |

## Особенности реализации

### Сортировка по издательству (по убыванию)
Все запросы к БД возвращают данные, отсортированные по полю `publishingHouse` в порядке убывания (Z→A).

### Период 14 дней
Реализована фильтрация книг, у которых дата выдачи попадает в диапазон [текущая дата - 14 дней; текущая дата].

### Гистограмма
Визуализация реализована двумя способами:
1. **Canvas API** — полноценная гистограмма с осями и подписями
2. **CSS-бары** — адаптивная гистограмма на div-элементах с анимацией

### Счётчик книг
Счётчик обновляется:
- При загрузке страницы (через API `/api/books/count`)
- При любом изменении данных (на JavaScript, по количеству строк в таблице)
