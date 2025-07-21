"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    async register(ctx) {
        const { email, username, prenom, telephone } = ctx.request.body;
        if (!telephone) {
            return ctx.badRequest('Le numéro de téléphone est requis.');
        }
        // Le plugin d'authentification de Strapi gère la création de l'utilisateur.
        const user = await global.strapi.controllers['users-permissions'].auth.register(ctx);
        // Envoi de l'e-mail de bienvenue
        try {
            await global.strapi.plugins.email.services.email.send({
                to: email,
                from: 'contact.cloudstore.pro@gmail.com',
                subject: `Bienvenue sur CloudStore, ${prenom}!`,
                html: `<h1>Bienvenue sur CloudStore Cameroun!</h1><p>Bonjour ${prenom},</p><p>Votre compte a été créé avec succès. Vous pouvez maintenant vous connecter et profiter d'un stockage sécurisé.</p><p>L'équipe CloudStore.</p>`,
            });
            console.log('E-mail de bienvenue envoyé.');
        }
        catch (err) {
            console.error('Erreur lors de l\'envoi de l\'e-mail:', err);
        }
        // Vous pouvez également déclencher l'envoi du SMS ici, mais il est plus courant de le faire via une requête séparée.
        return user;
    },
};
