import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from "typeorm";
import { Category } from "./category.entity";
import { OrderItem } from "./order-item.entity";

export enum ProductStatus {
  ACTIVE = "Active",
  DRAFT = "Draft",
  INACTIVE = "Inactive",
}

export enum StockStatus {
  IN_STOCK = "In Stock",
  LOW_STOCK = "Low Stock",
  OUT_OF_STOCK = "Out of Stock",
}

@Entity()
export class Product {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "text", nullable: true })
  description!: string;

  @Column({ type: "varchar" })
  sku!: string;

  @Column("decimal", { precision: 10, scale: 2 })
  price!: number;

  @Column("int", { default: 0 })
  stock!: number;

  @Column({
    type: "varchar",
    default: ProductStatus.ACTIVE
  })
  status!: ProductStatus;

  @Column({
    type: "varchar",
    default: StockStatus.IN_STOCK
  })
  stockStatus!: StockStatus;

  @Column({ type: "varchar", nullable: true })
  categoryId!: string;

  @ManyToOne(() => Category, (category) => category.products, { nullable: true })
  @JoinColumn({ name: "categoryId" })
  category!: Category;

  @Column({ type: "varchar", nullable: true })
  image!: string;

  @OneToMany(() => OrderItem, (item) => item.product)
  orderItems!: OrderItem[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
