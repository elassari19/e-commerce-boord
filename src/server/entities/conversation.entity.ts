import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Conversation {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  customerId!: string;

  @Column({ type: "varchar", nullable: true })
  lastMessage!: string;

  @Column({ type: "timestamp", nullable: true })
  lastMessageAt!: Date;

  @Column({ type: "boolean", default: false })
  isActive!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
