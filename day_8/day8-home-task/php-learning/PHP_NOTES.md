# Day 8 - PHP Backend Learning Notes

## 1. Indexed and Associative Arrays

An indexed array stores values in a numbered list. The index normally starts at `0`.

```php
$students = ["Asha", "Rohan", "Isha"];
echo $students[0]; // Asha
```

An associative array stores values using named keys.

```php
$student = [
    "name" => "Asha",
    "marks" => 78
];
echo $student["name"]; // Asha
```

## 2. Purpose of $_POST

`$_POST` is a PHP superglobal array that receives form values submitted with the HTTP `POST` method. It keeps submitted values out of the URL and is commonly used for login, registration, and inventory forms.

```php
$name = $_POST["name"] ?? "";
```

## 3. CRUD Operations

CRUD describes the four basic operations used to manage database records:

- **C — Create:** Insert a new record.
- **R — Read:** Retrieve and display records.
- **U — Update:** Modify an existing record.
- **D — Delete:** Remove a record.

## 4. What is MySQL?

MySQL is a relational database management system. It stores data in tables made of rows and columns and uses Structured Query Language (SQL) to create, read, update, and delete records.

## 5. How PHP Communicates with MySQL

PHP uses a database driver or library such as MySQLi or PDO to connect to MySQL. The PHP application sends a SQL query, MySQL executes it, and MySQL returns a result that PHP converts into application data.

```php
$connection = mysqli_connect("localhost", "root", "", "inventory_db");

if (!$connection) {
    die("Database connection failed");
}
```
