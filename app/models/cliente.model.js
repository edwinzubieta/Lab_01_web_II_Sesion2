const sql = require("./db.js");

// constructor
const Cliente = function (cliente) {
    this.email = cliente.email;
    this.nombre = cliente.nombre;
    this.activo = cliente.activo;
};

Cliente.create = (newCliente, result) => {
    sql.query("INSERT INTO clientes SET ?", newCliente, (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }

        console.log("created cliente: ", { id: res.insertId, ...newCliente });
        result(null, { id: res.insertId, ...newCliente });
    });
};

Cliente.findById = (clienteId, result) => {
    sql.query(`SELECT * FROM clientes WHERE id = ${clienteId}`, (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }

        if (res.length) {
            console.log("found cliente: ", res[0]);
            result(null, res[0]);
            return;
        }

        // not found Cliente with the id
        result({ kind: "not_found" }, null);
    });
};

Cliente.getAll = result => {
    sql.query("SELECT * FROM clientes", (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(null, err);
            return;
        }

        console.log("clientes: ", res);
        result(null, res);
    });
};

Cliente.updateById = (id, cliente, result) => {
    sql.query(
        "UPDATE clientes SET email = ?, nombre = ?, activo = ? WHERE id = ?",
        [cliente.email, cliente.nombre, cliente.activo, id],
        (err, res) => {
            if (err) {
                console.log("error: ", err);
                result(null, err);
                return;
            }

            if (res.affectedRows == 0) {
                // not found Cliente with the id
                result({ kind: "not_found" }, null);
                return;
            }

            console.log("updated cliente: ", { id: id, ...cliente });
            result(null, { id: id, ...cliente });
        }
    );
};

Cliente.remove = (id, result) => {
    sql.query("DELETE FROM clientes WHERE id = ?", id, (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(null, err);
            return;
        }

        if (res.affectedRows == 0) {
            // not found Cliente with the id
            result({ kind: "not_found" }, null);
            return;
        }

        console.log("deleted cliente with id: ", id);
        result(null, res);
    });
};

Cliente.removeAll = result => {
    sql.query("DELETE FROM clientes", (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(null, err);
            return;
        }

        console.log(`deleted ${res.affectedRows} clientes`);
        result(null, res);
    });
};

module.exports = Cliente;
