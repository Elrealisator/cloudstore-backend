export default {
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