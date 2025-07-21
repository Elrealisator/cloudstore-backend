import { Context } from 'koa';

export default {
  async sendTestEmail(ctx: Context) {
    try {
      // Le service d'e-mail est accessible via l'objet global 'strapi'
      // Nous utilisons un "cast" pour contourner l'erreur TypeScript,
      // ce qui est acceptable pour un contrôleur de test.
      await (global as any).strapi.plugins.email.services.email.send({
        to: 'votre.adresse.personnelle@gmail.com',
        from: 'contact.cloudstore.pro@gmail.com',
        subject: 'Test depuis Strapi CloudStore (TS)',
        text: 'Ceci est un e-mail de test envoyé avec succès depuis Strapi et Brevo.',
      });
      ctx.body = 'E-mail de test envoyé avec succès !';
    } catch (err: any) {
      ctx.status = 500;
      ctx.body = `Erreur lors de l'envoi : ${err.message}`;
    }
  },
};