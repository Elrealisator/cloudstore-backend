export default {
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