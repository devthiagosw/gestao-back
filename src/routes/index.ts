import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth';
import { CategoriaController } from '../controllers/CategoriaController';
import { ContaController } from '../controllers/ContaController';
import { MetaController } from '../controllers/MetaController';
import { NotificacaoController } from '../controllers/NotificacaoController';
import { OrcamentoController } from '../controllers/OrcamentoController';
import { TagController } from '../controllers/TagController';
import { TransacaoController } from '../controllers/TransacaoController';
import { TransacaoRecorrenteController } from '../controllers/TransacaoRecorrenteController';
import { UsuarioController } from '../controllers/UsuarioController';
import { LoginController } from '../controllers/LoginController';
import { validate } from '../middlewares/validation';
import { createUserSchema } from '../dtos/UsuarioDTO';

const router = Router();

// =================================
// Rotas Públicas (sem autenticação)
// =================================
router.post('/login', (req, res, next) => {
  console.log('🎯 ROTA /login ACESSADA!');
  console.log('📋 Body:', req.body);
  LoginController.login(req, res).catch(next);
});
router.post('/usuarios', validate(createUserSchema), UsuarioController.create as any); // Criar usuário é público

// =-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
// Middleware de Autenticação (TEMPORARIAMENTE DESABILITADO)
// Todas as rotas abaixo desta linha
// exigirão um token JWT válido.
// =-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=
// router.use(authMiddleware as any);

// =================================
// Rotas Privadas (com autenticação)
// =================================

// Rotas de Categoria
router.get('/categorias', CategoriaController.getAll as any);
router.get('/categorias/:id', CategoriaController.getById as any);
router.post('/categorias', CategoriaController.create as any);
router.put('/categorias/:id', CategoriaController.update as any);
router.delete('/categorias/:id', CategoriaController.delete as any);

// Rotas de Conta
router.get('/contas', ContaController.getAll as any);
router.get('/contas/:id', ContaController.getById as any);
router.post('/contas', ContaController.create as any);
router.put('/contas/:id', ContaController.update as any);
router.delete('/contas/:id', ContaController.delete as any);

// Rotas de Meta
router.get('/metas', MetaController.getAll as any);
router.get('/metas/:id', MetaController.getById as any);
router.get('/metas/usuario/:usuarioId/em-andamento', MetaController.getMetasEmAndamento as any); // Rota específica para metas em andamento
router.post('/metas', MetaController.create as any);
router.put('/metas/:id', MetaController.update as any);
router.delete('/metas/:id', MetaController.delete as any);

// Rotas de Notificação
router.get('/notificacoes', NotificacaoController.getAll as any);
router.get('/notificacoes/:id', NotificacaoController.getById as any);
router.post('/notificacoes', NotificacaoController.create as any);
router.put('/notificacoes/:id/lida', NotificacaoController.markAsRead as any); // Exemplo: rota para marcar como lida
router.delete('/notificacoes/:id', NotificacaoController.delete as any);

// Rotas de Orçamento
router.get('/orcamentos', OrcamentoController.getAll as any);
router.get('/orcamentos/:id', OrcamentoController.getById as any);
router.post('/orcamentos', OrcamentoController.create as any);
router.put('/orcamentos/:id', OrcamentoController.update as any);
router.delete('/orcamentos/:id', OrcamentoController.delete as any);

// Rotas de Tag (geralmente, tags podem ser consultadas por todos)
router.get('/tags', TagController.getAll as any);
router.get('/tags/:id', TagController.getById as any);
// A criação/edição de tags pode ser restrita a admins no futuro
router.post('/tags', TagController.create as any);
router.put('/tags/:id', TagController.update as any);
router.delete('/tags/:id', TagController.delete as any);


// Rotas de Transação
router.get('/transacoes', TransacaoController.getAll as any);
router.get('/transacoes/:id', TransacaoController.getById as any);
router.post('/transacoes', TransacaoController.create as any);
router.put('/transacoes/:id', TransacaoController.update as any);
router.delete('/transacoes/:id', TransacaoController.delete as any);

// Rotas de Transação Recorrente
router.get('/transacoes-recorrentes', TransacaoRecorrenteController.getAll as any);
router.get('/transacoes-recorrentes/:id', TransacaoRecorrenteController.getById as any);
router.post('/transacoes-recorrentes', TransacaoRecorrenteController.create as any);
router.put('/transacoes-recorrentes/:id', TransacaoRecorrenteController.update as any);
router.delete('/transacoes-recorrentes/:id', TransacaoRecorrenteController.delete as any);

// Rotas de Usuário (protegidas)
// Ex: buscar dados do próprio usuário, atualizar, deletar
router.get('/usuarios/me', UsuarioController.getMe as any); // Rota para pegar dados do usuário logado
router.put('/usuarios/me', UsuarioController.updateMe as any);
router.delete('/usuarios/me', UsuarioController.deleteMe as any);

// Rotas de Usuário (temporariamente públicas para desenvolvimento)
router.get('/usuarios', UsuarioController.getAll as any);
router.get('/usuarios/:id', UsuarioController.getById as any);

export default router;
