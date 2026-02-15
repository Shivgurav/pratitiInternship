const createConnection = require('../config/db');

const addUser = async (user) => {
    const connection = await createConnection();

    const sql = `
        INSERT INTO users (username, email, password)
        VALUES (?, ?, ?)
    `;

    const [result] = await connection.query(sql, [
        user.username,
        user.email,
        user.password,
    ]);

    return result.insertId;
};




const findUser = async (username) => {
    const connection = await createConnection();

    const sql = "SELECT * FROM users WHERE username = ?";
    const [rows] = await connection.query(sql, [username]);

    return rows;
};

module.exports = { addUser, findUser };
