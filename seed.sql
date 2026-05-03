-- Seed script for inventaris_db - run after setup.sql
USE inventaris_db;

-- Sample products to test dashboard
INSERT INTO products (name, price, stock) VALUES 
('Laptop Dell Inspiron', 12500000, 8),
('Mouse Wireless Logitech', 250000, 25),
('Keyboard Mechanical', 850000, 12),
('Monitor LG 24 inch', 2850000, 5),
('Hard Disk 1TB', 750000, 15);
