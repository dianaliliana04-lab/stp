package com.library.repository;

import com.library.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

/**
 * Репозиторий для работы с сущностью Book (JPA/Hibernate ORM)
 */
@Repository
public interface BookRepository extends JpaRepository<Book, Long> {

    // Поиск по названию книги
    List<Book> findByTitleContainingIgnoreCase(String title);

    // Поиск по издательству
    List<Book> findByPublishingHouseContainingIgnoreCase(String publishingHouse);

    // Поиск по ФИО студента
    List<Book> findByStudentNameContainingIgnoreCase(String studentName);

    // Поиск по дате выдачи
    List<Book> findByIssueDate(LocalDate issueDate);

    // Поиск по диапазону дат выдачи (период 14 дней)
    List<Book> findByIssueDateBetween(LocalDate startDate, LocalDate endDate);

    // Сортировка по издательству (по убыванию) - вариант Ж-М
    List<Book> findAllByOrderByPublishingHouseDesc();

    // Поиск по названию с сортировкой по издательству по убыванию
    List<Book> findByTitleContainingIgnoreCaseOrderByPublishingHouseDesc(String title);

    // Поиск по издательству с сортировкой по убыванию
    List<Book> findByPublishingHouseContainingIgnoreCaseOrderByPublishingHouseDesc(String publishingHouse);

    // Поиск по ФИО студента с сортировкой по издательству по убыванию
    List<Book> findByStudentNameContainingIgnoreCaseOrderByPublishingHouseDesc(String studentName);

    // Поиск по диапазону дат с сортировкой по издательству по убыванию
    @Query("SELECT b FROM Book b WHERE b.issueDate BETWEEN :startDate AND :endDate ORDER BY b.publishingHouse DESC")
    List<Book> findByIssueDateBetweenOrderByPublishingHouseDesc(
            @Param("startDate") LocalDate startDate, 
            @Param("endDate") LocalDate endDate);

    // Получить все книги отсортированные по дате выдачи (по убыванию)
    List<Book> findAllByOrderByIssueDateDesc();
}
