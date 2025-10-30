import { Request, Response } from 'express';
import { LoginService } from '../services/LoginService';
import { Login } from '../models/LoginModel';

export class LoginController {
  static async login(req: Request, res: Response): Promise<void> {
    console.log('🚀 LoginController.login CHAMADO!');
    console.log('📦 Body recebido:', JSON.stringify(req.body, null, 2));
    console.log('📧 Email:', req.body?.email);
    console.log('🔑 Senha:', req.body?.senha);
    
    try {
      console.log('✅ Tentando chamar LoginService...');
      const token = await LoginService.login(req.body as Login);
      console.log('🔑 Token recebido:', token ? 'SIM (tem token)' : 'NÃO (null)');
      
      if (token) {
        console.log('✅ Retornando token 200');
        res.status(200).json({ token });
      } else {
        console.log('❌ Retornando 401 - Email ou senha inválidos');
        res.status(401).json({ message: 'Email ou senha inválidos' });
      }
    } catch (error) {
      console.error('💥 ERRO no LoginController:', error);
      res.status(500).json({ message: (error as Error).message });
    }
  }
}
