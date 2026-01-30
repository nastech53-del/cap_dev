// srv/catalog-service.js
module.exports = (srv) => {
  srv.on('READ', 'Products', async (req) => {
    // Custom logic here
    return await SELECT.from('Products');
  });
}