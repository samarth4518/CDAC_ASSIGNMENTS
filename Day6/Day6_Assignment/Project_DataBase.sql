CREATE DATABASE Project;
SHOW DATABASES;
USE Project;


CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role ENUM('ADMIN', 'STAFF'),
    status ENUM('ACTIVE', 'INACTIVE')
);


CREATE TABLE courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_planned_hours DECIMAL(8,2) NOT NULL,
    status ENUM('PLANNED', 'ONGOING', 'COMPLETED', 'CANCELLED')
);


CREATE TABLE modules (
    module_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours DECIMAL(8,2) NOT NULL,
    status ENUM('PLANNED', 'ONGOING', 'CANCELLED'),

    FOREIGN KEY (course_id)
    REFERENCES courses(course_id)
);


CREATE TABLE schedules (
    schedule_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_id INT NOT NULL,
    staff_id INT NOT NULL,
    schedule_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    session_type ENUM('THEORY', 'PRACTICAL') NOT NULL,
    topic VARCHAR(255),
    status ENUM('SCHEDULED', 'COMPLETED', 'CANCELLED'),
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (course_id)
    REFERENCES courses(course_id),

    FOREIGN KEY (module_id)
    REFERENCES modules(module_id),

    FOREIGN KEY (staff_id)
    REFERENCES users(user_id),

    FOREIGN KEY (created_by)
    REFERENCES users(user_id)
);


CREATE TABLE teaching_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    schedule_id INT NOT NULL,
    staff_id INT NOT NULL,
    topics_covered TEXT NOT NULL,
    actual_start_time TIME NOT NULL,
    actual_end_time TIME NOT NULL,
    hours_completed DECIMAL(5,2) NOT NULL,
    remarks TEXT,
    status ENUM('SUBMITTED', 'APPROVED', 'REJECTED'),
    reviewed_by INT,
    rejection_reason TEXT,
    reviewed_at TIMESTAMP,
    submitted_at TIMESTAMP,
    updated_at TIMESTAMP,

    FOREIGN KEY (schedule_id)
    REFERENCES schedules(schedule_id),

    FOREIGN KEY (staff_id)
    REFERENCES users(user_id),

    FOREIGN KEY (reviewed_by)
    REFERENCES users(user_id)
);

SHOW TABLES;


