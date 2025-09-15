-- Adicionando índices para otimizar consultas de relatórios
-- Índice para consultas por data (usado nos relatórios)
CREATE INDEX idx_eventos_data ON eventos(data);

-- Índice para consultas por status
CREATE INDEX idx_eventos_status ON eventos(status);

-- Índice composto para consultas por data e status (mais eficiente para relatórios)
CREATE INDEX idx_eventos_data_status ON eventos(data, status);

-- Índice para ordenação por data
CREATE INDEX idx_eventos_data_id ON eventos(data, id);
