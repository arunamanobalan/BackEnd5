const mongoose = require("mongoose");

const dbConnection = async () => {
    try {

        console.log("DATABASE URL:", process.env.database_url);

        await mongoose.connect(process.env.database_url);

        console.log("Database connected");

    } catch(err) {

        console.log("Mongo Error:", err);
        process.exit(1);

    }
};

module.exports = dbConnection;