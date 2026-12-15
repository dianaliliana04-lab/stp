package com.library.service;

import com.library.entity.Book;
import com.library.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Сервисный слой для бизнес-логики системы "Библиотека"
 * Вариант Ж-М: поле - publishingHouse, сортировка - по убыванию, период - 14 дней
 */
@Service
public class BookService {

    @Autowired
    private BookRepository bookRepository;

    /**
     * Получить все книги, отсортированные по издательству (по убыванию)
     */
    public List<Book> getAllBooks() {
        return bookRepository.findAllByOrderByPublishingHouseDesc();
    }

    /**
     * Получить книгу по ID
     */
    public Optional<Book> getBookById(Long id) {
        return bookRepository.findById(id);
    }

    /**
     * Добавить новую книгу
     */
    public Book addBook(Book book) {
        return bookRepository.save(book);
    }

    /**
     * Обновить информацию о книге
     */
    public Book updateBook(Long id, Book bookDetails) {
        Optional<Book> optionalBook = bookRepository.findById(id);
        if (optionalBook.isPresent()) {
            Book book = optionalBook.get();
            book.setTitle(bookDetails.getTitle());
            book.setPublishingHouse(bookDetails.getPublishingHouse());
            book.setIssueDate(bookDetails.getIssueDate());
            book.setStudentName(bookDetails.getStudentName());
            book.setReturnDate(bookDetails.getReturnDate());
            return bookRepository.save(book);
        }
        return null;
    }

    /**
     * Удалить книгу по ID
     */
    public boolean deleteBook(Long id) {
        if (bookRepository.existsById(id)) {
            bookRepository.deleteById(id);
            return true;
        }
        return false;
    }

    /**
     * Поиск книг по различным параметрам с сортировкой по издательству (по убыванию)
     */
    public List<Book> searchBooks(String title, String publishingHouse, 
                                   String studentName, LocalDate startDate, LocalDate endDate) {
        
        // Если указан диапазон дат
        if (startDate != null && endDate != null) {
            if (title != null && !title.isEmpty()) {
                return bookRepository.findByTitleContainingIgnoreCaseOrderByPublishingHouseDesc(title);
            }
            return bookRepository.findByIssueDateBetweenOrderByPublishingHouseDesc(startDate, endDate);
        }

        // Поиск по названию
        if (title != null && !title.isEmpty()) {
            return bookRepository.findByTitleContainingIgnoreCaseOrderByPublishingHouseDesc(title);
        }

        // Поиск по издательству
        if (publishingHouse != null && !publishingHouse.isEmpty()) {
            return bookRepository.findByPublishingHouseContainingIgnoreCaseOrderByPublishingHouseDesc(publishingHouse);
        }

        // Поиск по ФИО студента
        if (studentName != null && !studentName.isEmpty()) {
            return bookRepository.findByStudentNameContainingIgnoreCaseOrderByPublishingHouseDesc(studentName);
        }

        // Если параметры не заданы - вернуть все книги
        return bookRepository.findAllByOrderByPublishingHouseDesc();
    }

    /**
     * Фильтр по дате выдачи книги (сортировка по убыванию даты)
     */
    public List<Book> filterByIssueDate() {
        return bookRepository.findAllByOrderByIssueDateDesc();
    }

    /**
     * Получить книги за последние 14 дней (период - 14 дней для варианта Ж-М)
     */
    public List<Book> getBooksForLast14Days() {
        LocalDate endDate = LocalDate.now();
        LocalDate startDate = endDate.minusDays(14);
        return bookRepository.findByIssueDateBetweenOrderByPublishingHouseDesc(startDate, endDate);
    }

    /**
     * Получить количество книг в таблице
     */
    public long getBookCount() {
        return bookRepository.count();
    }

    /**
     * Гистограмма: количество выдач книг по дням
     * Возвращает Map<дата, количество выдач>
     */
    public Map<String, Long> getIssueHistogram() {
        List<Book> allBooks = bookRepository.findAll();
        
        return allBooks.stream()
                .filter(book -> book.getIssueDate() != null)
                .collect(Collectors.groupingBy(
                        book -> book.getIssueDate().toString(),
                        Collectors.counting()
                ));
    }

    /**
     * Гистограмма за последние 14 дней
     */
    public Map<String, Long> getIssueHistogramForLast14Days() {
        List<Book> books = getBooksForLast14Days();
        
        return books.stream()
                .filter(book -> book.getIssueDate() != null)
                .collect(Collectors.groupingBy(
                        book -> book.getIssueDate().toString(),
                        Collectors.counting()
                ));
    }
}
