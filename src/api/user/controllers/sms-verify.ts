import { Context } from 'koa';
import { randomBytes } from 'crypto';

export default {
  async sendVerificationCode(ctx: Context) {
    // ... (code précédent)
  },

  async verifyPhoneNumber(ctx: Context) {
    const { telephone, code } = ctx.request.body;

    const user = await (global as any).strapi.db.query('plugin::users-permissions.user').findOne({
      where: { telephone: telephone, smsVerificationCode: code },
    });

    if (!user) {
      return ctx.badRequest('Numéro de téléphone ou code invalide.');
    }

    await (global as any).strapi.db.query('plugin::users-permissions.user').update({
      where: { id: user.id },
      data: { isPhoneNumberVerified: true, smsVerificationCode: null },
    });

    ctx.body = 'Numéro de téléphone vérifié avec succès.';
  },
};