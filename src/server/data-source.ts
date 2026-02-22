import "reflect-metadata";
import { DataSource, DataSourceOptions } from "typeorm";
import * as dotenv from "dotenv";
import { Payment } from "./entities/payment.entity";
import { Category } from "./entities/category.entity";
import { Product } from "./entities/product.entity";
import { Customer } from "./entities/customer.entity";
import { Order } from "./entities/order.entity";
import { OrderItem } from "./entities/order-item.entity";
import { Conversation } from "./entities/conversation.entity";
import { Message } from "./entities/message.entity";

dotenv.config();

const databaseUrl = process.env.DATABASE_URL;

const options: DataSourceOptions = databaseUrl
  ? {
      type: "postgres",
      url: databaseUrl,
      ssl: { rejectUnauthorized: false },
      synchronize: true,
      logging: true,
      entities: [
        Payment,
        Category,
        Product,
        Customer,
        Order,
        OrderItem,
        Conversation,
        Message,
      ],
      migrations: [],
      subscribers: [],
    }
  : {
      type: "postgres",
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT || "5432"),
      username: process.env.DB_USERNAME || "postgres",
      password: process.env.DB_PASSWORD || "postgres",
      database: process.env.DB_NAME || "delicom_payment_ledger",
      synchronize: true,
      logging: true,
      entities: [
        Payment,
        Category,
        Product,
        Customer,
        Order,
        OrderItem,
        Conversation,
        Message,
      ],
      migrations: [],
      subscribers: [],
    };

export const AppDataSource = new DataSource(options);
