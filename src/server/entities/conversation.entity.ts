import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn } from "typeorm";
import { Customer } from "./customer.entity";
import { Message } from "./message.entity";

@Entity()
export class Conversation {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  customerId!: string;

  @ManyToOne(() => Customer, (customer) => customer.conversations)
  @JoinColumn({ name: "customerId" })
  customer!: Customer;

  @Column({ type: "varchar", nullable: true })
  lastMessage!: string;

  @Column({ type: "timestamp", nullable: true })
  lastMessageAt!: Date;

  @Column({ type: "boolean", default: false })
  isActive!: boolean;

  @OneToMany(() => Message, (message) => message.conversation)
  messages!: Message[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
