import "reflect-metadata";
import { DataSource, DataSourceOptions } from "typeorm";
import * as dotenv from "dotenv";
import { Payment } from "./entities/payment.entity";

dotenv.config();

const options: DataSourceOptions = {
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "delicom_payment_ledger",
  synchronize: true,
  logging: true,
  entities: [Payment],
  migrations: [],
  subscribers: [],
};

export const AppDataSource = new DataSource(options);
