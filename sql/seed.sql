-- VinylVault demo
CREATE DATABASE IF NOT EXISTS vinylvault CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vinylvault;

DROP TABLE IF EXISTS products;
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  artist VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  cover VARCHAR(255) DEFAULT 'record1.png',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (title, artist, price, cover) VALUES
('Random Access Memories', 'Daft Punk', 29.99, 'record1.png'),
('Currents', 'Tame Impala', 26.50, 'record2.png'),
('Back to Black', 'Amy Winehouse', 22.90, 'record3.png');
