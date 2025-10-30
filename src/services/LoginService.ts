import { UsuarioRepository } from '../repositories/UsuarioRepository';
import { Login } from '../models/LoginModel';
import { JwtService } from './JwtService';

export class LoginService {
  static async login(login: Login): Promise<string | null> {
    console.log('🔍 LoginService: Tentando login para:', login.email);
    console.log('📧 Email recebido:', login.email);
    console.log('🔑 Senha recebida:', login.senha);
    
    const usuario = await UsuarioRepository.findByEmail(login.email);
    
    if (!usuario) {
      console.log('❌ Usuário não encontrado para email:', login.email);
      return null;
    }
    
    // Agora o usuario já vem como objeto plano do repository
    console.log('👤 Usuário encontrado!');
    console.log('📧 Email do usuário:', usuario.email);
    console.log('🔑 Senha armazenada:', usuario.senha);
    console.log('🔑 Tipo da senha armazenada:', typeof usuario.senha);
    console.log('🔑 Tamanho da senha armazenada:', usuario.senha?.length);
    console.log('📦 Usuario completo:', JSON.stringify(usuario, null, 2));
    
    // Comparação simples de senha (sem hash) - apenas para desenvolvimento
    const senhaRecebida = String(login.senha).trim();
    const senhaArmazenadaTrim = String(usuario.senha).trim();
    
    console.log('🔐 Comparando senhas...');
    console.log('   Recebida (trim):', `"${senhaRecebida}"`);
    console.log('   Armazenada (trim):', `"${senhaArmazenadaTrim}"`);
    console.log('   São iguais?', senhaRecebida === senhaArmazenadaTrim);
    
    if (senhaRecebida !== senhaArmazenadaTrim) {
      console.log('❌ Senha não confere!');
      return null;
    }

    console.log('✅ Senha confere! Gerando token...');
    const token = JwtService.generateToken({ id: usuario.id, role: usuario.role });
    console.log('✅ Token gerado com sucesso!');
    return token;
  }
}
