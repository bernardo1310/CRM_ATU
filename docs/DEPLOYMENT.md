# 🚀 Guia de Deploy - CREvents

Este guia detalha como fazer o deploy do sistema CREvents em diferentes ambientes.

## 📋 Índice

- [Deploy Local (Desenvolvimento)](#deploy-local-desenvolvimento)
- [Deploy em Produção](#deploy-em-produção)
- [Deploy com Docker](#deploy-com-docker)
- [Configurações de Ambiente](#configurações-de-ambiente)
- [Monitoramento](#monitoramento)

## 🏠 Deploy Local (Desenvolvimento)

### Pré-requisitos
- Node.js 18+
- MySQL 8.0+
- Git

### Passos

1. **Clone e Instale**
\`\`\`bash
git clone <repositorio>
cd crevents-system
npm install
\`\`\`

2. **Configure o Banco**
\`\`\`bash
# Inicie o MySQL
sudo systemctl start mysql

# Execute o schema
mysql -u root -p < database/schema.sql
\`\`\`

3. **Configure Variáveis**
\`\`\`env
# .env.local
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=CREvents
\`\`\`

4. **Execute**
\`\`\`bash
npm run dev
\`\`\`

## 🌐 Deploy em Produção

### Opção 1: Servidor VPS/Dedicado

#### 1. Preparar Servidor
\`\`\`bash
# Atualizar sistema
sudo apt update && sudo apt upgrade -y

# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar MySQL
sudo apt install mysql-server -y
sudo mysql_secure_installation

# Instalar PM2 (gerenciador de processos)
sudo npm install -g pm2
\`\`\`

#### 2. Configurar MySQL
\`\`\`bash
# Acessar MySQL
sudo mysql -u root -p

# Criar usuário para produção
CREATE USER 'crevents'@'localhost' IDENTIFIED BY 'senha_forte_aqui';
GRANT ALL PRIVILEGES ON CREvents.* TO 'crevents'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# Executar schema
mysql -u crevents -p < database/schema.sql
\`\`\`

#### 3. Deploy da Aplicação
\`\`\`bash
# Clone do repositório
git clone <repositorio> /var/www/crevents
cd /var/www/crevents

# Instalar dependências
npm ci --only=production

# Build da aplicação
npm run build

# Configurar variáveis de ambiente
sudo nano .env.local
\`\`\`

#### 4. Configurar PM2
\`\`\`bash
# Criar arquivo ecosystem
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'crevents',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/crevents',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
EOF

# Iniciar aplicação
pm2 start ecosystem.config.js
pm2 save
pm2 startup
\`\`\`

#### 5. Configurar Nginx (Proxy Reverso)
\`\`\`bash
# Instalar Nginx
sudo apt install nginx -y

# Configurar site
sudo nano /etc/nginx/sites-available/crevents
\`\`\`

\`\`\`nginx
server {
    listen 80;
    server_name seu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
\`\`\`

\`\`\`bash
# Ativar site
sudo ln -s /etc/nginx/sites-available/crevents /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
\`\`\`

### Opção 2: Vercel (Recomendado)

#### 1. Preparar Banco de Dados
Use um serviço de MySQL em nuvem:
- **PlanetScale** (recomendado)
- **AWS RDS**
- **Google Cloud SQL**
- **DigitalOcean Managed Databases**

#### 2. Deploy no Vercel
\`\`\`bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
\`\`\`

#### 3. Configurar Variáveis no Vercel
\`\`\`bash
# Via CLI
vercel env add DB_HOST
vercel env add DB_PORT
vercel env add DB_USER
vercel env add DB_PASSWORD
vercel env add DB_NAME

# Ou via dashboard em vercel.com
\`\`\`

## 🐳 Deploy com Docker

### Dockerfile
\`\`\`dockerfile
FROM node:18-alpine AS base

# Instalar dependências apenas quando necessário
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild apenas quando necessário
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Imagem de produção
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

RUN mkdir .next
RUN chown nextjs:nodejs .next

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
\`\`\`

### docker-compose.yml
\`\`\`yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DB_HOST=mysql
      - DB_PORT=3306
      - DB_USER=crevents
      - DB_PASSWORD=senha123
      - DB_NAME=CREvents
    depends_on:
      - mysql
    restart: unless-stopped

  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: CREvents
      MYSQL_USER: crevents
      MYSQL_PASSWORD: senha123
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql
      - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql
    restart: unless-stopped

volumes:
  mysql_data:
\`\`\`

### Comandos Docker
\`\`\`bash
# Build e execução
docker-compose up -d

# Logs
docker-compose logs -f

# Parar
docker-compose down

# Rebuild
docker-compose up -d --build
\`\`\`

## ⚙️ Configurações de Ambiente

### Desenvolvimento (.env.local)
\`\`\`env
NODE_ENV=development
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=CREvents
\`\`\`

### Produção (.env.production)
\`\`\`env
NODE_ENV=production
DB_HOST=seu-host-mysql.com
DB_PORT=3306
DB_USER=usuario_producao
DB_PASSWORD=senha_forte_producao
DB_NAME=CREvents
DATABASE_URL=mysql://usuario:senha@host:3306/CREvents
\`\`\`

### Variáveis Opcionais
\`\`\`env
# Debug
DEBUG=false

# Logs
LOG_LEVEL=info

# Cache
REDIS_URL=redis://localhost:6379

# Monitoramento
SENTRY_DSN=https://...
\`\`\`

## 📊 Monitoramento

### Health Checks
\`\`\`bash
# Verificar status da aplicação
curl http://localhost:3000/api/health

# Verificar banco de dados
curl http://localhost:3000/api/health | jq '.database'
\`\`\`

### Logs
\`\`\`bash
# PM2 logs
pm2 logs crevents

# Docker logs
docker-compose logs -f app

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
\`\`\`

### Métricas
\`\`\`bash
# PM2 monitoring
pm2 monit

# Sistema
htop
df -h
free -h
\`\`\`

## 🔒 Segurança

### SSL/HTTPS
\`\`\`bash
# Certbot (Let's Encrypt)
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d seu-dominio.com
\`\`\`

### Firewall
\`\`\`bash
# UFW
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw enable
\`\`\`

### Backup do Banco
\`\`\`bash
# Script de backup
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mysqldump -u crevents -p CREvents > backup_$DATE.sql
\`\`\`

## 🚨 Troubleshooting Deploy

### Problemas Comuns

#### 1. Erro de Build
\`\`\`bash
# Limpar cache
npm cache clean --force
rm -rf .next node_modules
npm install
npm run build
\`\`\`

#### 2. Erro de Conexão MySQL
\`\`\`bash
# Verificar conectividade
telnet host-mysql 3306

# Verificar usuário
mysql -u usuario -p -h host
\`\`\`

#### 3. Erro de Permissões
\`\`\`bash
# Corrigir permissões
sudo chown -R www-data:www-data /var/www/crevents
sudo chmod -R 755 /var/www/crevents
\`\`\`

#### 4. Erro de Memória
\`\`\`bash
# Aumentar limite Node.js
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
\`\`\`

---

**Deploy realizado com sucesso! 🎉**
