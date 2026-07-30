// const mongoose = require("mongoose");

// let isConnected = false;

// const databaseConnection = async () => {

//     if(isConnected){
//         return;
//     }

//     const data = await mongoose.connect(process.env.MONGODB_URI);

//     isConnected = true;
//     console.log(`Database is connected with ${data.connection.host}`);
// };

// module.exports = databaseConnection;


const mongoose = require("mongoose");

let isConnected = false;

const databaseConnection = async () => {
    try {
        if (isConnected) return;

        console.log("URI:", process.env.MONGODB_URI);

        const data = await mongoose.connect(process.env.MONGODB_URI);

        isConnected = true;

        console.log("Database Connected:", data.connection.host);

    } catch (error) {
        console.error("MongoDB Error:");
        console.error(error);
        throw error;
    }
};

module.exports = databaseConnection;