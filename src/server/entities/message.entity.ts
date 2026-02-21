import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class Message {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  conversationId!: string;

  @Column({ type: "text" })
  content!: string;

  @Column({ type: "boolean", default: false })
  isFromCustomer!: boolean;

  @Column({ type: "boolean", default: false })
  isRead!: boolean;

  @CreateDateColumn()
  sentAt!: Date;
}
