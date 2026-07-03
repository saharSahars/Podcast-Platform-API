
import "dotenv/config";
import defaultLogger from "../utils/loggerUtil.js"



export const PORT=process.env.PORT;

export const jwtSecret=process.env.JWT_SECRET;

export const mysql = {
    dbName: process.env.DB_NAME,
    host: process.env.DB_SERVER,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    dialect:process.env.DIALECT
};




export default mysql;