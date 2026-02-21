import "reflect-metadata";
import { AppDataSource } from "./data-source";

async function syncSchema() {
  try {
    await AppDataSource.initialize();
    console.log("Database connection established");
    
    await AppDataSource.synchronize();
    console.log("Schema synchronized successfully");
    
    await AppDataSource.destroy();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

syncSchema();
