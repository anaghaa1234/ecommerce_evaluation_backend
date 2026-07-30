// const app = require("./app");
// const dotenv = require("dotenv");

// dotenv.config();

// const databaseConnection = require("./config/databaseConnection");

// const PORT = process.env.PORT || 5004;

// const startServer = async ()=>{

//     try {
//         await databaseConnection();
//         app.listen(PORT, ()=> {
//             console.log(`Server is running on Port ${PORT}`);
            
//         });
        
//     } catch (error) {
//         console.error("Failed to Start Server:", error);
//         process.exit(1);
        
//     }
// };

// // startServer();
// databaseConnection();

// app.listen(process.env.PORT,()=>{
//     console.log(`Server is running on port ${process.env.PORT}`);
    
// });

const app = require("./app");
const dotenv = require("dotenv");

dotenv.config();

const databaseConnection = require("./config/databaseConnection");

const PORT = process.env.PORT || 5004;

const startServer = async () => {
    try {
        await databaseConnection();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to Start Server:", error);
    }
};

startServer();