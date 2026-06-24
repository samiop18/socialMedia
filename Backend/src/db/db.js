const mongoose = require('mongoose')

async function connectDB(){
    await mongoose.connect('mongodb+srv://spanda1834_db_user:IusST51G5Fnue9xm@initialdevs.8r3qk5m.mongodb.net/tonyland');
    console.log('DB connected successfully...');
   
}

module.exports = connectDB;