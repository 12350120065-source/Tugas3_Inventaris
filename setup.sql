-- Database Setup Script for Inventaris App
-- Run this in your MySQL database

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS inventaris_db;
USE inventaris_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    username VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample user (username: admin, password: 123)
-- Password is hash of '123'
INSERT INTO users (name, username, password) 
VALUES ('Administrator', 'admin', '$2a$10$TxqHHvKb50v88hN34ek08OLFcLzvWQ6gAAKA5gJ7Sv0xsarAfyUDW');
