import { secureAiAgent, SquidService } from '@squidcloud/backend';

export class AiSecurityService extends SquidService {
  @secureAiAgent('squid-facts-chatbot')
  allowChat(): boolean {
    // or add custom authorization here
    console.log(`[${new Date().toISOString()}] ### allowChat() called.`);

    // 現在ログイン中のユーザー情報を取得
    const userAuth = this.getUserAuth();

    // ユーザーIDを取得
    const userId = userAuth?.userId;

    // 管理者かどうかをチェック
    const isAdmin = Array.isArray(userAuth?.attributes?.permissions) && 
      userAuth.attributes.permissions.includes('admin:all');

    // デバッグログ出力
    console.log('# isAuthenticated:', this.isAuthenticated());
    console.log('# userAuth:', userAuth);
    console.log('# userId:', userId);
    console.log('# isAdmin:', isAdmin);

    // 判定: とりあえず「認証されているかどうか」だけを返す
    // （今後、isAdmin を使って管理者限定などのロジックを追加可能）
    return this.isAuthenticated();
  
  }
}