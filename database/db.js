import { Sequelize } from "sequelize";
import { mysql } from "../config/index.js"; 
import defaultLogger from "../utils/loggerUtil.js"
export const sequelize = new Sequelize(
    mysql.dbName,
    mysql.user,
    mysql.password,
    {
        dialect: mysql.dialect,
        host: mysql.host,
        logging: false,
        dialectOptions: {
            options: {
                trustServerCertificate: true,
                encrypt: false
            }
        }
    }
);


export const connectDB = async () => {
  try {
    defaultLogger.info("Connecting to MySQL Database...");
    await sequelize.authenticate();
    defaultLogger.info("Database connection has been established successfully.");
    
    await sequelize.sync(); 
    defaultLogger.info("All database models synchronized successfully.");
  } catch (error) {
    defaultLogger.error(`Database initialization failed: ${error.message}`);
    process.exit(1); 
  }
};
//check if database work 
connectDB();


export default sequelize;