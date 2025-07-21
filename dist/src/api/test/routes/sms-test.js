"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    routes: [
        {
            method: 'GET',
            path: '/test-sms',
            handler: 'sms-test.sendTestSms',
            config: {
                auth: false,
            },
        },
    ],
};
