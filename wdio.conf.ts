export const config = {
  runner: 'local',
  specs: ['./test/specs/**/*.ts'],
  maxInstances: 1,
  capabilities: [
    {
      "platformName": "Android",
      "appium:platformVersion": "16.0",
      "appium:deviceName": "Pixel 9 Pro XL",
      "appium:app": "./apps/app-debug.apk",
      "appium:automationName": "UiAutomator2",
      "appium:noReset": false,
      "appium:fullReset": true,
      "appium:allowTestPackages": true,
    }
  ],
  reporters: ['spec'],
  logLevel: 'info',
  framework: 'mocha',
  mochaOpts: {
    timeout: 60000,
  },
  services: [
    'appium',
    ['visual', {
      saveBaseline: true,
      baselineFolder: './baseline/',
      screenshotPath: './.tmp/',
    }]
  ],
  restartSession: true,
  autoCompileOpts: {
    autoCompile: true,
    tsNodeOpts: {
      transpileOnly: true,
      project: './tsconfig.json',
    }
  }
};
