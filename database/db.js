const mongoose = require('mongoose');

const connectToDB = async()=>{
  try{
    await mongoose.connect(
      "mongodb+srv://bob_db_user:bookApi@clusterbookapi.pig0imu.mongodb.net/"
    );

    console.log('MongoDB is connected successfully!')
  }catch(error){
    console.error('Connection to database failled', error);
    process.exit;
  }
};

module.exports = connectToDB;

