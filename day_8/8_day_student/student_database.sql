CREATE DATABASE IF NOT EXISTS student_db;

USE student_db;

CREATE TABLE IF NOT EXISTS students (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    fullname VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    gender ENUM('Male', 'Female') NOT NULL,
    hobbies VARCHAR(255) DEFAULT NULL,
    course ENUM('BCA', 'BSc', 'BCom', 'MCA') NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_students_email (email)
);
