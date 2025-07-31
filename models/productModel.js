const db = require('../config/db');
const {v4: uuidv4} = require('uuid');

const product = {
    rootTest: (req, res) => {
        res.send('hi');
    },
    getAllProducts: (callback) => {
        const query = 'SELECT * FROM products WHERE is_deleted = 0';
        db.query(query, callback);
    }
}