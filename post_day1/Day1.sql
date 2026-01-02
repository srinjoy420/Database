-- basic table (CURD)

CREATE TABLE students(
 id int,
 fname varchar(50),
 lname varchar(50),
 email varchar(50),
 class_name varchar(50),
 marks int
);

--insert data
INSERT INTO students(id,fname,lname,email,class_name,marks)
VALUES
(1,'srinjoy','ghosh','gg@gmail.com','btach 4')

SELECT * from students;
