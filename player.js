module.exports = `
CREATE TABLE IF NOT EXISTS players (
  id SERIAL PRIMARY KEY,
  name VARCHAR(64) NOT NULL,
  price NUMERIC(4,1) NOT NULL,
  position VARCHAR(8) NOT NULL
);
`;