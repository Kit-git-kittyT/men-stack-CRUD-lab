const mongoose = require('mongoose')


const planetSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    moons: {type: Number, required: true}
})

const Planet =mongoose.model('Planet', planetSchema)
module.exports = Planet