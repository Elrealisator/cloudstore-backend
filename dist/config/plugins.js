module.exports = ({ env }) => ({
    // ... autres plugins si vous en avez
    email: {
        config: {
            provider: 'strapi-provider-email-brevo',
            providerOptions: {
                apiKey: env('BREVO_API_KEY'),
            },
            settings: {
                defaultFrom: env('DEFAULT_EMAIL_FROM', 'votre_email_envoyeur@example.com'),
                defaultReplyTo: env('DEFAULT_EMAIL_REPLY_TO', 'votre_email_reponse@example.com'),
            },
        },
    },
});
