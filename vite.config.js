const vue = require('@vitejs/plugin-vue');
const path = require('path');

module.exports = {
  base: './',
  plugins: [vue()],
  server: {
    open: true,
    port: 8080
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  }
};
