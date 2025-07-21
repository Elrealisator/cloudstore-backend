"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    async sendTestSms(ctx) {
        try {
            const smsService = global.strapi.service('api::test.sms');
            await smsService.sendSMS('+237656481531', 'Ceci est un SMS de test de votre application Strapi.'); // Remplacez par un vrai numéro de téléphone au Cameroun
            ctx.body = 'SMS de test envoyé avec succès !';
        }
        catch (err) {
            ctx.status = 500;
            ctx.body = `Erreur lors de l'envoi du SMS : ${err.message}`;
        }
    },
};
