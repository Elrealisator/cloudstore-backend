"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    async sendVerificationCode(ctx) {
        // ... (code précédent)
    },
    async verifyPhoneNumber(ctx) {
        const { telephone, code } = ctx.request.body;
        const user = await global.strapi.db.query('plugin::users-permissions.user').findOne({
            where: { telephone: telephone, smsVerificationCode: code },
        });
        if (!user) {
            return ctx.badRequest('Numéro de téléphone ou code invalide.');
        }
        await global.strapi.db.query('plugin::users-permissions.user').update({
            where: { id: user.id },
            data: { isPhoneNumberVerified: true, smsVerificationCode: null },
        });
        ctx.body = 'Numéro de téléphone vérifié avec succès.';
    },
};
