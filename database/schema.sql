-- ============================================
-- SCHEMAT BAZY DANYCH - Kantor Wymiany Walut
-- ============================================

-- Tabela: USERS (Użytkownicy)
CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);

-- Tabela: WALLETS (Portfele walutowe)
CREATE TABLE wallets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL UNIQUE,
    balance_pln DECIMAL(15,2) DEFAULT 0.00 NOT NULL,
    balance_eur DECIMAL(15,2) DEFAULT 0.00 NOT NULL,
    balance_usd DECIMAL(15,2) DEFAULT 0.00 NOT NULL,
    balance_gbp DECIMAL(15,2) DEFAULT 0.00 NOT NULL,
    balance_chf DECIMAL(15,2) DEFAULT 0.00 NOT NULL,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_wallets_user_id ON wallets(user_id);

-- Tabela: TRANSACTIONS (Transakcje)
CREATE TABLE transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    type VARCHAR(10) CHECK(type IN ('DEPOSIT', 'BUY', 'SELL')) NOT NULL,
    currency_from VARCHAR(10) NOT NULL,
    currency_to VARCHAR(10) NOT NULL,
    amount_from DECIMAL(15,2) NOT NULL,
    amount_to DECIMAL(15,2) NOT NULL,
    exchange_rate DECIMAL(10,4),
    status VARCHAR(10) CHECK(status IN ('COMPLETED', 'CANCELLED')) DEFAULT 'COMPLETED',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_created_at ON transactions(created_at);
CREATE INDEX idx_transactions_user_date ON transactions(user_id, created_at);

-- Tabela: EXCHANGE_RATES (Kursy walut z NBP)
CREATE TABLE exchange_rates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    currency VARCHAR(3) NOT NULL,
    currency_name VARCHAR(50) NOT NULL,
    rate DECIMAL(10,4) NOT NULL,
    effective_date DATE NOT NULL,
    source VARCHAR(20) DEFAULT 'NBP',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(currency, effective_date)
);

CREATE INDEX idx_exchange_rates_currency_date ON exchange_rates(currency, effective_date);
CREATE INDEX idx_exchange_rates_effective_date ON exchange_rates(effective_date);

-- ============================================
-- PRZYKŁADOWE DANE
-- ============================================

-- Użytkownik testowy (hasło: Test1234!)
INSERT INTO users (email, password_hash, first_name, last_name, phone) 
VALUES (
    'test@example.com',
    '$2a$10$abc123...', -- hash bcrypt
    'Test',
    'User',
    '+48555555555'
);

-- Portfel dla użytkownika testowego
INSERT INTO wallets (user_id, balance_pln, balance_eur, balance_usd) 
VALUES (1, 1000.00, 50.00, 100.00);

-- Przykładowe kursy walut
INSERT INTO exchange_rates (currency, currency_name, rate, effective_date) 
VALUES 
    ('EUR', 'Euro', 4.3254, DATE('now')),
    ('USD', 'Dolar amerykański', 4.1023, DATE('now')),
    ('GBP', 'Funt szterling', 5.2145, DATE('now')),
    ('CHF', 'Frank szwajcarski', 4.6789, DATE('now'));

-- Przykładowe transakcje
INSERT INTO transactions (user_id, type, currency_from, currency_to, amount_from, amount_to, exchange_rate) 
VALUES 
    (1, 'DEPOSIT', 'BANK', 'PLN', 1000.00, 1000.00, 1.0000),
    (1, 'BUY', 'PLN', 'EUR', 215.00, 50.00, 4.3000),
    (1, 'BUY', 'PLN', 'USD', 410.00, 100.00, 4.1000);