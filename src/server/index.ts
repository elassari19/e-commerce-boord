import { AppDataSource } from "./data-source";

export async function initializeDatabase() {
  try {
    await AppDataSource.initialize();
    console.log("Database connection established successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  }
}

export { AppDataSource };
