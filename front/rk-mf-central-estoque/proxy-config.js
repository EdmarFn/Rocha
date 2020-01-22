module.exports = {
  "/*": {
      changeOrigin: true,
      // ... other options
      onProxyRes: (proxyRes, req, res) => {
        //  proxyRes.headers['Access-Control-Allow-Credentials'] = true; // add new header to response
        //  proxyRes.headers['Access-Control-Allow-Origin'] = '*'; // add new header to response
        //  console.log('foi');
      }
  }
};
