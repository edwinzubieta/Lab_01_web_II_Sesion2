module.exports = app => {
    const clientes = require("../controllers/cliente.controller.js");

    // Create a new Cliente
    app.post("/clientes", clientes.create);

    // Retrieve all Clientes
    app.get("/clientes", clientes.findAll);

    // Retrieve a single Cliente with clienteId
    app.get("/clientes/:clienteId", clientes.findOne);

    // Update a Cliente with clienteId
    app.put("/clientes/:clienteId", clientes.update);

    // Delete a Cliente with clienteId
    app.delete("/clientes/:clienteId", clientes.delete);

    // Create a new Cliente
    app.delete("/clientes", clientes.deleteAll);
};
