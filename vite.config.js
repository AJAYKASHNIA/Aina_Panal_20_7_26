export default {
  server: {
    proxy: {
      "/api": {
        target: "https://api.ainaindia.org",
        changeOrigin: true,
        secure: false
      }
    }
  }
};