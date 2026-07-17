const mongoose = require("mongoose");

// new - a instance that refresh everytime an new data comes 
// it will refresh the key names, and won't allow to merge the previouse

const userSchema = new mongoose.Schema({
   username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["customer", "admin","guest"],
        default: "customer"
   }
},
 {
       timestamps: true
    }
);

const Users = mongoose.model("users", userSchema);
module.exports = Users;