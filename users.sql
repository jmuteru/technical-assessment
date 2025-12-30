-- SQL schema for users table (PostgreSQL/MySQL)
CREATE TABLE users (
    id SERIAL PRIMARY KEY, -- For MySQL use AUTO_INCREMENT
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE
);
