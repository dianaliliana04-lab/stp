package com.library.controller;

import com.library.entity.Book;
import com.library.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * REST контроллер для API системы "Библиотека"
 */
@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "*")
public class BookController {

    @Autowired
    private BookService bookService;

    /**
     * Получить все книги (сортировка по издательству по убыванию)
     */
    @GetMapping
    public ResponseEntity<List<Book>> getAllBooks() {
        List<Book> books = bookService.getAllBooks();
        return ResponseEntity.ok(books);
    }

    /**
     * Получить книгу по ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<Book> getBookById(@PathVariable Long id) {
        return bookService.getBookById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Добавить новую книгу
     */
    @PostMapping
    public ResponseEntity<Book> addBook(@RequestBody Book book) {
        Book savedBook = bookService.addBook(book);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedBook);
    }

    /**
     * Обновить книгу
     */
    @PutMapping("/{id}")
    public ResponseEntity<Book> updateBook(@PathVariable Long id, @RequestBody Book book) {
        Book updatedBook = bookService.updateBook(id, book);
        if (updatedBook != null) {
            return ResponseEntity.ok(updatedBook);
        }
        return ResponseEntity.notFound().build();
    }

    /**
     * Удалить книгу
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id) {
        if (bookService.deleteBook(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    /**
     * Поиск книг по параметрам
     */
    @GetMapping("/search")
    public ResponseEntity<List<Book>> searchBooks(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String publishingHouse,
            @RequestParam(required = false) String studentName,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        
        List<Book> books = bookService.searchBooks(title, publishingHouse, studentName, startDate, endDate);
        return ResponseEntity.ok(books);
    }

    /**
     * Фильтр по дате выдачи (сортировка по убыванию)
     */
    @GetMapping("/filter/issue-date")
    public ResponseEntity<List<Book>> filterByIssueDate() {
        List<Book> books = bookService.filterByIssueDate();
        return ResponseEntity.ok(books);
    }

    /**
     * Получить книги за последние 14 дней
     */
    @GetMapping("/period/14days")
    public ResponseEntity<List<Book>> getBooksForLast14Days() {
        List<Book> books = bookService.getBooksForLast14Days();
        return ResponseEntity.ok(books);
    }

    /**
     * Получить количество книг
     */
    @GetMapping("/count")
    public ResponseEntity<Map<String, Long>> getBookCount() {
        long count = bookService.getBookCount();
        return ResponseEntity.ok(Map.of("count", count));
    }

    /**
     * Гистограмма количества выдач по дням
     */
    @GetMapping("/histogram")
    public ResponseEntity<Map<String, Long>> getIssueHistogram() {
        Map<String, Long> histogram = bookService.getIssueHistogram();
        return ResponseEntity.ok(histogram);
    }

    /**
     * Гистограмма за последние 14 дней
     */
    @GetMapping("/histogram/14days")
    public ResponseEntity<Map<String, Long>> getIssueHistogram14Days() {
        Map<String, Long> histogram = bookService.getIssueHistogramForLast14Days();
        return ResponseEntity.ok(histogram);
    }
}
