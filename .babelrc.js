module.exports = {
  presets: [
    ['@babel/preset-env', { targets: { browsers: ['last 2 versions', 'ie >= 11'] } }],
    ['@babel/preset-react', { runtime: 'automatic' }],
    '@babel/preset-typescript'
  ],
  plugins: [],
  env: {
    production: {
      plugins: [
        ['transform-remove-console', { exclude: ['error', 'warn'] }]
      ]
    }
  }
};
