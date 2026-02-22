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
    { name: "Electronics", description: "Cutting-edge gadgets and tech accessories", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=600&fit=crop" },
    { name: "Fashion", description: "Trendy clothing and stylish apparel", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=600&fit=crop" },
    { name: "Wearables", description: "Smart watches and fitness trackers", image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800&h=600&fit=crop" },
    { name: "Furniture", description: "Modern home and office furniture", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop" },
    { name: "Sports", description: "Premium sports and fitness equipment", image: "https://images.unsplash.com/photo-1461896836934- voices0-4ae88863d2e?w=800&h=600&fit=crop" },
    { name: "Home Decor", description: "Beautiful pieces to transform your space", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop" },
    { name: "Accessories", description: "Essential accessories for every occasion", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop" },
    { name: "Beauty", description: "Skincare and beauty products", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=600&fit=crop" },
  ]);

  console.log("Seeding products...");
  const products = await productRepo.save([
    // Electronics
    {
      name: "Sonic Elite Wireless Pro",
      description: "Premium noise-cancelling headphones with 40hr battery",
      sku: "ELEC-001",
      price: 249.00,
      stock: 128,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      categoryId: categories[0].id,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=750&fit=crop"
    },
    {
      name: "Ultra HD Smart TV 55\"",
      description: "4K QLED with HDR and smart features",
      sku: "ELEC-002",
      price: 799.00,
      stock: 45,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      categoryId: categories[0].id,
      image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&h=750&fit=crop"
    },
    {
      name: "Mechanical Gaming Keyboard",
      description: "RGB backlit with blue switches",
      sku: "ELEC-003",
      price: 129.99,
      stock: 89,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      categoryId: categories[0].id,
      image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=600&h=750&fit=crop"
    },
    {
      name: "Wireless Charging Pad",
      description: "Fast 15W charging for all Qi devices",
      sku: "ELEC-004",
      price: 39.99,
      stock: 234,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      categoryId: categories[0].id,
      image: "https://images.unsplash.com/photo-1622050955715-818fcff51a0f?w=600&h=750&fit=crop"
    },
    {
      name: "Portable Bluetooth Speaker",
      description: "Waterproof with 360° sound",
      sku: "ELEC-005",
      price: 79.00,
      stock: 156,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      categoryId: categories[0].id,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=750&fit=crop"
    },
    // Fashion
    {
      name: "Premium Cotton Oxford Shirt",
      description: "Classic fit, wrinkle-resistant",
      sku: "FASH-001",
      price: 65.00,
      stock: 342,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[1],
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=750&fit=crop"
    },
    {
      name: "Slim Fit Denim Jeans",
      description: "Stretch denim, dark wash",
      sku: "FASH-002",
      price: 79.00,
      stock: 8,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.LOW_STOCK,
      category: categories[1],
      image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=600&h=750&fit=crop"
    },
    {
      name: "Wool Blend Overcoat",
      description: "Classic charcoal grey",
      sku: "FASH-003",
      price: 199.00,
      stock: 45,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[1],
      image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=750&fit=crop"
    },
    {
      name: "Linen Summer Dress",
      description: "Lightweight, breathable",
      sku: "FASH-004",
      price: 89.00,
      stock: 0,
      status: ProductStatus.INACTIVE,
      stockStatus: StockStatus.OUT_OF_STOCK,
      category: categories[1],
      image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&h=750&fit=crop"
    },
    {
      name: "Cashmere Sweater",
      description: "Soft merino wool blend",
      sku: "FASH-005",
      price: 145.00,
      stock: 67,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[1],
      image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&h=750&fit=crop"
    },
    // Wearables
    {
      name: "Smart Fitness Watch Pro",
      description: "GPS, heart rate monitor, 7-day battery",
      sku: "WEAR-001",
      price: 299.00,
      stock: 78,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[2],
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=750&fit=crop"
    },
    {
      name: "Wireless Earbuds Sport",
      description: "Secure fit, sweat-resistant",
      sku: "WEAR-002",
      price: 129.00,
      stock: 5,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.LOW_STOCK,
      category: categories[2],
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=750&fit=crop"
    },
    {
      name: "Activity Tracker Band",
      description: "Slim design, 14-day battery",
      sku: "WEAR-003",
      price: 59.00,
      stock: 189,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[2],
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&h=750&fit=crop"
    },
    // Furniture
    {
      name: "Nordic Oak Lounge Chair",
      description: "Solid oak frame, premium upholstery",
      sku: "FURN-001",
      price: 540.00,
      stock: 23,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[3],
      image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=750&fit=crop"
    },
    {
      name: "Ergonomic Office Chair",
      description: "Lumbar support, adjustable armrests",
      sku: "FURN-002",
      price: 349.00,
      stock: 56,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[3],
      image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&h=750&fit=crop"
    },
    {
      name: "Minimalist Bookshelf",
      description: "5-tier, walnut finish",
      sku: "FURN-003",
      price: 189.00,
      stock: 0,
      status: ProductStatus.DRAFT,
      stockStatus: StockStatus.OUT_OF_STOCK,
      category: categories[3],
      image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&h=750&fit=crop"
    },
    {
      name: "Marble Coffee Table",
      description: "Italian marble top, metal legs",
      sku: "FURN-004",
      price: 420.00,
      stock: 12,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[3],
      image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=600&h=750&fit=crop"
    },
    // Sports
    {
      name: "Pro Yoga Mat",
      description: "Extra thick, non-slip surface",
      sku: "SPRT-001",
      price: 49.00,
      stock: 234,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[4],
      image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&h=750&fit=crop"
    },
    {
      name: "Adjustable Dumbbell Set",
      description: "5-50 lbs, space-saving design",
      sku: "SPRT-002",
      price: 299.00,
      stock: 34,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[4],
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=750&fit=crop"
    },
    {
      name: "Running Shoes Elite",
      description: "Carbon fiber plate, responsive cushioning",
      sku: "SPRT-003",
      price: 179.00,
      stock: 89,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[4],
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop"
    },
    {
      name: "Resistance Bands Kit",
      description: "5 levels, includes handles",
      sku: "SPRT-004",
      price: 29.00,
      stock: 456,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[4],
      image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600&h=750&fit=crop"
    },
    // Home Decor
    {
      name: "Ceramic Vase Set",
      description: "Handcrafted, 3-piece",
      sku: "DECO-001",
      price: 79.00,
      stock: 67,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[5],
      image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&h=750&fit=crop"
    },
    {
      name: "Abstract Wall Art",
      description: "Canvas print, framed",
      sku: "DECO-002",
      price: 149.00,
      stock: 23,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[5],
      image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&h=750&fit=crop"
    },
    {
      name: "Table Lamp Modern",
      description: "LED, touch dimmer",
      sku: "DECO-003",
      price: 89.00,
      stock: 45,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[5],
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=750&fit=crop"
    },
    // Accessories
    {
      name: "Leather Wallet",
      description: "Genuine leather, RFID blocking",
      sku: "ACC-001",
      price: 59.00,
      stock: 178,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[6],
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&h=750&fit=crop"
    },
    {
      name: "Aviator Sunglasses",
      description: "UV400 protection, premium lens",
      sku: "ACC-002",
      price: 129.00,
      stock: 89,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[6],
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=750&fit=crop"
    },
    {
      name: "Canvas Backpack",
      description: "Water-resistant, laptop compartment",
      sku: "ACC-003",
      price: 79.00,
      stock: 134,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[6],
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=750&fit=crop"
    },
    {
      name: "Minimalist Watch",
      description: "Japanese movement, leather strap",
      sku: "ACC-004",
      price: 189.00,
      stock: 3,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.LOW_STOCK,
      category: categories[6],
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=750&fit=crop"
    },
    // Beauty
    {
      name: "Organic Face Serum",
      description: "Vitamin C, hyaluronic acid",
      sku: "BEAU-001",
      price: 45.00,
      stock: 234,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[7],
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=750&fit=crop"
    },
    {
      name: "Luxury Perfume",
      description: "Notes: bergamot, jasmine, sandalwood",
      sku: "BEAU-002",
      price: 120.00,
      stock: 67,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[7],
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=750&fit=crop"
    },
    {
      name: "Bamboo Makeup Brush Set",
      description: "12 pieces, vegan bristles",
      sku: "BEAU-003",
      price: 39.00,
      stock: 189,
      status: ProductStatus.ACTIVE,
      stockStatus: StockStatus.IN_STOCK,
      category: categories[7],
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=750&fit=crop"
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
