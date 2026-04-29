-- Create database if not exists
CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;

-- Drop table if exists (backup first in prod)
DROP TABLE IF EXISTS employees;

-- Create employees table matching frontend fields
CREATE TABLE employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  number VARCHAR(50) UNIQUE NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  address TEXT,
  position VARCHAR(100),
  telephone VARCHAR(20),
  gender ENUM('Male', 'Female', 'Other'),
  hired_date DATE,
  department VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO employees (number, first_name, last_name, department, position) VALUES 
('EAV-2025-001', 'John', 'Doe', 'Software Engineer', 'Developer');
