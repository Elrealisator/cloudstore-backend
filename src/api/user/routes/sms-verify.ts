export default {
  routes: [
    {
      method: 'POST',
      path: '/sms-verify/send',
      handler: 'sms-verify.sendVerificationCode',
      config: {
        auth: false,
      },
    },
    {
      method: 'POST',
      path: '/sms-verify/verify',
      handler: 'sms-verify.verifyPhoneNumber',
      config: {
        auth: false,
      },
    },
  ],
};