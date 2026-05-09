CREATE TABLE transactions (
    id UUID PRIMARY KEY,
    description VARCHAR(120) NOT NULL,
    amount NUMERIC(12, 2) NOT NULL,
    type VARCHAR(20) NOT NULL,
    category VARCHAR(80) NOT NULL,
    date DATE NOT NULL,
    CONSTRAINT transactions_type_check CHECK (type IN ('INCOME', 'EXPENSE')),
    CONSTRAINT transactions_amount_check CHECK (amount > 0)
);

CREATE INDEX idx_transactions_date ON transactions (date DESC);
CREATE INDEX idx_transactions_type ON transactions (type);

INSERT INTO transactions (id, description, amount, type, category, date) VALUES
    ('00000000-0000-0000-0000-000000000001', 'Salario', 5000.00, 'INCOME', 'Trabalho', CURRENT_DATE - INTERVAL '5 days'),
    ('00000000-0000-0000-0000-000000000002', 'Aluguel', 1500.00, 'EXPENSE', 'Moradia', CURRENT_DATE - INTERVAL '2 days'),
    ('00000000-0000-0000-0000-000000000003', 'Mercado', 420.75, 'EXPENSE', 'Alimentacao', CURRENT_DATE);
