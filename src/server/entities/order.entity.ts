import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from "typeorm";
import { Customer } from "./customer.entity";
import { OrderItem } from "./order-item.entity";

export enum OrderStatus {
  PENDING = "Pending",
  SHIPPED = "Shipped",
  DELIVERED = "Delivered",
  CANCELLED = "Cancelled",
}

@Entity()
export class Order {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", unique: true })
  orderNumber!: string;

  @Column({ type: "uuid" })
  customerId!: string;

  @ManyToOne(() => Customer)
  @JoinColumn({ name: "customerId" })
  customer!: Customer;

  @Column({
    type: "varchar",
    default: OrderStatus.PENDING
  })
  status!: OrderStatus;

  @Column({ type: "varchar" })
  paymentMethod!: string;

  @Column({ type: "varchar", nullable: true })
  paymentLast4!: string;

  @Column("decimal", { precision: 10, scale: 2 })
  totalAmount!: number;

  @Column({ type: "varchar", default: "USD" })
  currency!: string;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items!: OrderItem[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
