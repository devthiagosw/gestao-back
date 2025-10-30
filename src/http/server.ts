import express from 'express';
import cors from 'cors';
import router from '../routes';
import { logger } from '../middlewares/logger';
import { errorMiddleware } from '../middlewares/error';
import appConfig from '../config';
import sequelize from '../database';

const app = express();
// A porta será lida da configuração, que agora lê do .env
const PORT = appConfig.port;

// Configuração CORS para permitir requisições do front-end Angular
app.use(cors({
  origin: ['http://localhost:4200', 'http://127.0.0.1:4200'], // Portas do Angular dev server
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// Log para debug CORS
app.use((req, res, next) => {
  console.log('🌍 CORS Check - Origin:', req.headers.origin);
  console.log('🌍 CORS Check - Method:', req.method);
  if (req.method === 'OPTIONS') {
    console.log('✈️  OPTIONS request (CORS preflight)');
  }
  next();
});

app.use(express.json());

// Log para verificar se o JSON está sendo parseado
app.use((req, res, next) => {
  if (req.method === 'POST' || req.method === 'PUT') {
    console.log('📥 JSON Parser - Body recebido:', req.body);
  }
  next();
});

app.use(logger);
app.use('/api', (req, res, next) => {
  console.log('🔌 Middleware /api - Requisição chegou!');
  console.log(`   Método: ${req.method}`);
  console.log(`   URL: ${req.url}`);
  console.log(`   Path original: ${req.originalUrl}`);
  next();
});
app.use('/api', router);

// Middleware de tratamento de erros (deve ser o último)
app.use(errorMiddleware);

const start = async () => {
  try {
    // Sincroniza o banco de dados baseado na configuração do ambiente
    const syncMode = process.env.SEQUELIZE_SYNC_MODE || 'safe';
    const syncOptions = syncMode === 'force' ? { force: true } : 
                       syncMode === 'alter' ? { alter: true } : 
                       { force: false };
    
    await sequelize.sync(syncOptions);
    console.log('Banco de dados sincronizado com sucesso.');
    
    app.listen(PORT, () => {
      console.log('═══════════════════════════════════════════');
      console.log(`🚀 SERVIDOR RODANDO NA PORTA ${PORT}`);
      console.log(`🌐 URL: http://localhost:${PORT}`);
      console.log(`📡 Endpoint de login: http://localhost:${PORT}/api/login`);
      console.log('═══════════════════════════════════════════');
    });
  } catch (error) {
    console.error('Erro ao iniciar o servidor:', error);
  }
};

start();