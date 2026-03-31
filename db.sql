USE ich_db;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    lastname VARCHAR(400) 
);

CREATE TABLE task (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150),
    description VARCHAR(500),
    priority BOOLEAN,
    user_id INTEGER REFERENCES users(id)
);

INSERT INTO users(name, lastname) VALUES
('Isaac', 'Cano'),
('Pepe', 'Pecas');

INSERT INTO task(name, description, priority, user_id) VALUES
('Task 1 of Isaac', 'This is a description', 1, 1),
('Task 2 of Pepe', 'This is a description', 1, 2);