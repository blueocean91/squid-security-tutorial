import { secureDatabase, SquidService, webhook, WebhookRequest, WebhookResponse } from '@squidcloud/backend';

interface SquidFact {
  title: string;
  description: string;
  category: string;
  createdAt: Date;
}

  

export class SquidFactsService extends SquidService {
  @secureDatabase('all', 'built_in_db') // Decorator marks function as securing a database
  allowAccessToBuiltInDb(): boolean {
    console.log(`[${new Date().toISOString()}] ### allowAccessToBuiltInDb() called.`);

    //return this.isAuthenticated();
    return true;
  }
  
  @webhook('saveData')
  async saveData(request: WebhookRequest): Promise<String> {
    const uniqueId: string = Math.random().toString(36).substring(2, 9);
    this.squid.collection('myData').doc(uniqueId).insert({ mydata: 'hello world' });
    return 'success';
  }

}