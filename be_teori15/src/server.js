import dotenv from "dotenv";
dotenv.config();
 
import app from "./app.js";
import sequelize from "./config/database.js";
 
const PORT = process.env.PORT || 3000;
 
sequelize
  .authenticate()
  .then(() => {
    console.log("Database Connected");
 
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error(err);
  });
 