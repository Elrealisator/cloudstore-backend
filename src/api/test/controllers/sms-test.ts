import { Context } from 'koa';

export default {
  async sendTestSms(ctx: Context) {
    try {
      const smsService = (global as any).strapi.service('api::test.sms');
      await smsService.sendSMS('+237656481531', 'Ceci est un SMS de test de votre application Strapi.'); // Remplacez par un vrai numéro de téléphone au Cameroun
      ctx.body = 'SMS de test envoyé avec succès !';
    } catch (err: any) {
      ctx.status = 500;
      ctx.body = `Erreur lors de l'envoi du SMS : ${err.message}`;
    }
  },
};