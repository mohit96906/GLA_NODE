const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
    {
        id:{
            type:Number,
            unique:true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },

        department: {
            type: String,
            trim: true,
        },
        salary: {
            type: Number,
            default: 0,
        },
        age:{
            type:Number
        },
        
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Employee', employeeSchema);