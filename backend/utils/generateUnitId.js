const Counter = require("../models/Counter");

const generateUnitId = async () => {
    const counter = await Counter.findOneAndUpdate(
        {_id: 'storageUnit' },
        { $inc: {seq: 1} },
        { new: true, upsert: true }
    )

    //Format the number 1 -> 'SU001'
    const number = String(counter.seq).padStart(3, '0')

    return "SU"+number
};


module.exports = generateUnitId;

