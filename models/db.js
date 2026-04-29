const mongoose = require('mongoose');

const db  = async () => {
   
        await mongoose.connect('mongodb://localhost:27017/secm')
            .then(() => console.log('Connected to MongoDB'))
            .catch((err) => console.error('Error connecting to MongoDB:', err));  

}

module.exports = db;    