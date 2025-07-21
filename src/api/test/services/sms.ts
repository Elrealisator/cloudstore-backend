import { env } from '@strapi/utils';
import twilio from 'twilio';

// Nous utilisons 'as string' pour indiquer à TypeScript que ces variables sont des chaînes de caractères.
const accountSid = env('TWILIO_ACCOUNT_SID') as string;
const authToken = env('TWILIO_AUTH_TOKEN') as string;

const client = twilio(accountSid, authToken);

export default {
  async sendSMS(to: string, message: string) {
    if (!accountSid || !authToken) {
      throw new Error('TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN are not set.');
    }
    try {
      const result = await client.messages.create({
        body: message,
        from: env('TWILIO_PHONE_NUMBER') as string,
        to: to,
      });
      return result;
    } catch (error) {
      console.error('Erreur lors de l\'envoi du SMS:', error);
      throw error;
    }
  },
};