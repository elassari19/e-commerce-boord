import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Conversation } from "./conversation.entity";

@Entity()
export class Message {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "uuid" })
  conversationId!: string;

  @ManyToOne(() => Conversation, (conversation) => conversation.messages)
  @JoinColumn({ name: "conversationId" })
  conversation!: Conversation;

  @Column({ type: "text" })
  content!: string;

  @Column({ type: "boolean", default: false })
  isFromCustomer!: boolean;

  @Column({ type: "boolean", default: false })
  isRead!: boolean;

  @CreateDateColumn()
  sentAt!: Date;
}
