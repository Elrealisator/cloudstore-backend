"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@strapi/utils");
const twilio_1 = __importDefault(require("twilio"));
// Nous utilisons 'as string' pour indiquer à TypeScript que ces variables sont des chaînes de caractères.
const accountSid = (0, utils_1.env)('TWILIO_ACCOUNT_SID');
const authToken = (0, utils_1.env)('TWILIO_AUTH_TOKEN');
const client = (0, twilio_1.default)(accountSid, authToken);
exports.default = {
    async sendSMS(to, message) {
        if (!accountSid || !authToken) {
            throw new Error('TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN are not set.');
        }
        try {
            const result = await client.messages.create({
                body: message,
                from: (0, utils_1.env)('TWILIO_PHONE_NUMBER'),
                to: to,
            });
            return result;
        }
        catch (error) {
            console.error('Erreur lors de l\'envoi du SMS:', error);
            throw error;
        }
    },
};
