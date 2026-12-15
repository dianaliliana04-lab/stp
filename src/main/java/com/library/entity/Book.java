package com.library.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

/**
 * Сущность "Книга"
 * Параметры: ID, название книги, издательство, дата выдачи книги студенту,
 * ФИО студента, дата сдачи книги студентом в библиотеку.
 */
@Entity
@Table(name = "books")
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "publishing_house", nullable = false)
    private String publishingHouse;

    @Column(name = "issue_date")
    private LocalDate issueDate;

    @Column(name = "student_name")
    private String studentName;

    @Column(name = "return_date")
    private LocalDate returnDate;

    // Конструкторы
    public Book() {}

    public Book(String title, String publishingHouse, LocalDate issueDate, 
                String studentName, LocalDate returnDate) {
        this.title = title;
        this.publishingHouse = publishingHouse;
        this.issueDate = issueDate;
        this.studentName = studentName;
        this.returnDate = returnDate;
    }

    // Геттеры и сеттеры
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getPublishingHouse() {
        return publishingHouse;
    }

    public void setPublishingHouse(String publishingHouse) {
        this.publishingHouse = publishingHouse;
    }

    public LocalDate getIssueDate() {
        return issueDate;
    }

    public void setIssueDate(LocalDate issueDate) {
        this.issueDate = issueDate;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public LocalDate getReturnDate() {
        return returnDate;
    }

    public void setReturnDate(LocalDate returnDate) {
        this.returnDate = returnDate;
    }

    @Override
    public String toString() {
        return "Book{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", publishingHouse='" + publishingHouse + '\'' +
                ", issueDate=" + issueDate +
                ", studentName='" + studentName + '\'' +
                ", returnDate=" + returnDate +
                '}';
    }
}
