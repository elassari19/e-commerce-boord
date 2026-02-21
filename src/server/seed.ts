import "reflect-metadata";
import { AppDataSource } from "./data-source";
import { Category } from "./entities/category.entity";
import { Product, ProductStatus, StockStatus } from "./entities/product.entity";
import { Customer } from "./entities/customer.entity";
import { Order, OrderStatus } from "./entities/order.entity";
import { OrderItem } from "./entities/order-item.entity";
import { Conversation } from "./entities/conversation.entity";
import { Message } from "./entities/message.entity";

async function seed() {
  await AppDataSource.initialize();
  console.log("Database connected");

  const categoryRepo = AppDataSource.getRepository(Category);
  const productRepo = AppDataSource.getRepository(Product);
  const customerRepo = AppDataSource.getRepository(Customer);
  const orderRepo = AppDataSource.getRepository(Order);
  const orderItemRepo = AppDataSource.getRepository(OrderItem);
  const conversationRepo = AppDataSource.getRepository(Conversation);
  const messageRepo = AppDataSource.getRepository(Message);

  console.log("Seeding categories...");
  const categories = await categoryRepo.save([
    { name: "Electronics", description: "Electronic devices and accessories" },
    { name: "Fashion", description: "Clothing and fashion items" },
    { name: "Wearables", description: "Smart watches and fitness trackers" },
    { name: "Furniture", description: "Home and office furniture" },
    { name: "Sports", description: "Sports and fitness equipment" },
  ]);

  console.log("Seeding products...");
  const products = await productRepo.save([
    {
      name: "Premium Wireless Headphones",
      description: "Black edition",
      sku: "#SKU-9081",
      price: 299.0,
      stock: 124,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[0],
    },
    {
      name: "Smart Fitness Tracker",
      description: "Waterproof series",
      sku: "#SKU-9082",
      price: 149.5,
      stock: 45,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.LOW_STOCK,
      category: categories[2],
    },
    {
      name: "Cotton Polo T-Shirt",
      description: "Navy Blue / XL",
      sku: "#SKU-9083",
      price: 35.0,
      stock: 850,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[1],
    },
    {
      name: "Ergonomic Desk Chair",
      description: "Mesh support",
      sku: "#SKU-9084",
      price: 189.99,
      stock: 0,
      status: ProductStatus.INACTIVE,
      stockStatus: StockStatus.OUT_OF_STOCK,
      category: categories[3],
    },
    {
      name: "Pro Yoga Mat",
      description: "Non-slip surface",
      sku: "#SKU-9085",
      price: 49.0,
      stock: 32,
      status: ProductStatus.DRAFT,
      stockStatus: StockStatus.LOW_STOCK,
      category: categories[4],
    },
    {
      name: "Mechanical Keyboard G-Pro",
      description: "RGB / Brown Switches",
      sku: "#SKU-9086",
      price: 120.0,
      stock: 15,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[0],
    },
  ]);

  console.log("Seeding customers...");
  const customers = await customerRepo.save([
    { firstName: "Fadhilah", lastName: "Rizky", email: "fadhilah@visual.com", phone: "+1 555-123-4567" },
    { firstName: "Miquella", lastName: "Strife", email: "miquella@visual.com", phone: "+1 555-234-5678" },
    { firstName: "Husaini", lastName: "Amir", email: "husaini@visual.com", phone: "+1 555-345-6789" },
    { firstName: "Rizky", lastName: "Fadhilah", email: "rizky@visual.com", phone: "+1 555-456-7890" },
    { firstName: "Alex", lastName: "Johnson", email: "alex.j@example.com", phone: "+1 555-567-8901" },
    { firstName: "Sarah", lastName: "Parker", email: "sarah.p@example.com", phone: "+1 555-678-9012" },
    { firstName: "Sarah", lastName: "Jenkins", email: "sarah.jenkins@example.com", phone: "+1 555-789-0123" },
    { firstName: "Michael", lastName: "Chen", email: "michael.chen@example.com", phone: "+1 555-890-1234" },
    { firstName: "Ahmad", lastName: "Rafiq", email: "ahmad.rafiq@example.com", phone: "+1 555-901-2345" },
  ]);

  console.log("Seeding orders...");
  const orders = await orderRepo.save([
    {
      orderNumber: "#ORD-7652",
      customerId: customers[0].id,
      status: OrderStatus.DELIVERED,
      paymentMethod: "Mastercard",
      paymentLast4: "4242",
      totalAmount: 120.5,
      currency: "USD",
    },
    {
      orderNumber: "#ORD-7651",
      customerId: customers[1].id,
      status: OrderStatus.PENDING,
      paymentMethod: "PayPal",
      paymentLast4: null,
      totalAmount: 85.0,
      currency: "USD",
    },
    {
      orderNumber: "#ORD-7650",
      customerId: customers[2].id,
      status: OrderStatus.SHIPPED,
      paymentMethod: "Visa",
      paymentLast4: "5555",
      totalAmount: 210.25,
      currency: "USD",
    },
    {
      orderNumber: "#ORD-7649",
      customerId: customers[3].id,
      status: OrderStatus.CANCELLED,
      paymentMethod: "Apple Pay",
      paymentLast4: null,
      totalAmount: 45.9,
      currency: "USD",
    },
    {
      orderNumber: "#ORD-7648",
      customerId: customers[4].id,
      status: OrderStatus.DELIVERED,
      paymentMethod: "Mastercard",
      paymentLast4: "1234",
      totalAmount: 320.0,
      currency: "USD",
    },
    {
      orderNumber: "#ORD-7647",
      customerId: customers[5].id,
      status: OrderStatus.DELIVERED,
      paymentMethod: "Visa",
      paymentLast4: "8888",
      totalAmount: 150.75,
      currency: "USD",
    },
  ] as any);

  console.log("Seeding order items...");
  await orderItemRepo.save([
    { orderId: orders[0].id, productId: products[0].id, quantity: 1, unitPrice: 299.0, totalPrice: 299.0 },
    { orderId: orders[0].id, productId: products[2].id, quantity: 2, unitPrice: 35.0, totalPrice: 70.0 },
    { orderId: orders[1].id, productId: products[4].id, quantity: 1, unitPrice: 49.0, totalPrice: 49.0 },
    { orderId: orders[1].id, productId: products[2].id, quantity: 1, unitPrice: 35.0, totalPrice: 35.0 },
    { orderId: orders[2].id, productId: products[5].id, quantity: 1, unitPrice: 120.0, totalPrice: 120.0 },
    { orderId: orders[2].id, productId: products[2].id, quantity: 2, unitPrice: 35.0, totalPrice: 70.0 },
    { orderId: orders[3].id, productId: products[2].id, quantity: 1, unitPrice: 35.0, totalPrice: 35.0 },
    { orderId: orders[4].id, productId: products[0].id, quantity: 1, unitPrice: 299.0, totalPrice: 299.0 },
    { orderId: orders[5].id, productId: products[1].id, quantity: 1, unitPrice: 149.5, totalPrice: 149.5 },
  ] as any);

  console.log("Seeding conversations...");
  const conversations = await conversationRepo.save([
    {
      customerId: customers[6].id,
      lastMessage: "Hello! I have a question about my last order #SKU-2091.",
      lastMessageAt: new Date("2024-10-24T10:42:00"),
      isActive: true,
    },
    {
      customerId: customers[7].id,
      lastMessage: "The shipment arrived early. Thanks for the quick processing!",
      lastMessageAt: new Date("2024-10-23T14:30:00"),
      isActive: true,
    },
    {
      customerId: customers[8].id,
      lastMessage: "Can you please check the inventory for the Pro Yoga Mat?",
      lastMessageAt: new Date("2024-10-21T09:15:00"),
      isActive: false,
    },
  ]);

  console.log("Seeding messages...");
  await messageRepo.save([
    {
      conversationId: conversations[0].id,
      content: "Hi, I'm interested in the Premium Wireless Headphones. Do you have the Black edition in stock?",
      isFromCustomer: true,
      isRead: true,
      sentAt: new Date("2024-10-24T10:30:00"),
    },
    {
      conversationId: conversations[0].id,
      content: "Hello Sarah! Yes, we currently have 124 units of the Black edition available in our main warehouse.",
      isFromCustomer: false,
      isRead: true,
      sentAt: new Date("2024-10-24T10:32:00"),
    },
    {
      conversationId: conversations[0].id,
      content: "That's great! Does it come with a carrying case included or is that a separate purchase?",
      isFromCustomer: true,
      isRead: true,
      sentAt: new Date("2024-10-24T10:33:00"),
    },
    {
      conversationId: conversations[0].id,
      content: "The Premium model includes a hard-shell protective case, a charging cable, and a 2-year warranty in the box.",
      isFromCustomer: false,
      isRead: true,
      sentAt: new Date("2024-10-24T10:35:00"),
    },
  ] as any);

  console.log("Seeding complete!");
  await AppDataSource.destroy();
}

seed().catch(console.error);
