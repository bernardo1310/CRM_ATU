-- CREvents Database Schema
-- Execute este script no MySQL Workbench para criar a estrutura do banco

-- Criar database se não existir
CREATE DATABASE IF NOT EXISTS CREvents;
USE CREvents;

-- Tabela de eventos
CREATE TABLE IF NOT EXISTS eventos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    local VARCHAR(255) NOT NULL,
    data DATETIME NOT NULL,
    valor DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    gastos DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    funcionarios INT NOT NULL DEFAULT 1 CHECK (funcionarios BETWEEN 1 AND 5),
    estrutura ENUM('P', 'M', 'G', 'XL') NOT NULL DEFAULT 'P',
    observacoes TEXT,
    status ENUM('pendente', 'concluido', 'cancelado') NOT NULL DEFAULT 'pendente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Inserir alguns dados de exemplo
INSERT INTO eventos (nome, local, data, valor, gastos, funcionarios, estrutura, observacoes, status) VALUES
('Casamento Silva & Santos', 'Salão Nobre', '2024-02-15 18:00:00', 15000.00, 8000.00, 4, 'G', 'Decoração em tons de rosa e dourado', 'pendente'),
('Aniversário 50 anos João', 'Chácara Bela Vista', '2024-02-20 19:00:00', 8000.00, 4500.00, 3, 'M', 'Tema retrô anos 70', 'pendente'),
('Formatura Medicina UFMG', 'Hotel Othon Palace', '2024-03-10 20:00:00', 25000.00, 12000.00, 5, 'XL', 'Cerimônia formal com 200 convidados', 'pendente'),
('Casamento Costa & Lima', 'Fazenda Vista Alegre', '2024-01-20 17:00:00', 20000.00, 11000.00, 4, 'G', 'Casamento ao ar livre', 'concluido'),
('Aniversário 15 anos Maria', 'Buffet Estrela', '2024-01-15 15:00:00', 6000.00, 3200.00, 2, 'P', 'Tema princesa', 'concluido');

-- Verificar se os dados foram inseridos
SELECT * FROM eventos ORDER BY data DESC;
