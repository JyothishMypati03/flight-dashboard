const db = require('../config/db');

exports.getFlights = async (req, res) => {
    // You can now filter by from_location, to_location, or pilot_name
    const { search, from_location, to_location } = req.query;
    let query = 'SELECT * FROM flights';
    const params = [];
    const conditions = [];

    if (search) {
        // You can choose to search by flight_name or pilot_name
        conditions.push('flight_name LIKE ? OR pilot_name LIKE ?');
        params.push(`%${search}%`, `%${search}%`);
    }

    if (from_location) {
        conditions.push('from_location LIKE ?');
        params.push(`%${from_location}%`);
    }
    
    if (to_location) {
        conditions.push('to_location LIKE ?');
        params.push(`%${to_location}%`);
    }

    if (conditions.length > 0) {
        query += ' WHERE ' + conditions.join(' AND ');
    }

    try {
        const [rows] = await db.execute(query, params);
        res.json(rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};