"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    routes: [
        {
            method: 'GET',
            path: '/test-email',
            handler: 'test.sendTestEmail',
            config: {
                auth: false,
            },
        },
    ],
};
