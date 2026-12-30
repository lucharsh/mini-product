<?php

$students = array(
    "Rahul",
    "Priya",
    "Amit",
    "Neha",
    "Rohan",
    "Sneha",
    "Karan"
);

$name = $_GET["name"];

foreach($students as $student)
{
    if(stripos($student, $name) !== false)
    {
        echo $student . "<br>";
    }
}

?>