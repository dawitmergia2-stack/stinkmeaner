module.exports = `
CREATE TABLE IF NOT EXISTS fixtures (
  id SERIAL PRIMARY KEY,
  date TIMESTAMP NOT NULL,
  description VARCHAR(128)
);
`;