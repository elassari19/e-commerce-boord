import "reflect-metadata";
import { NextRequest, NextResponse } from "next/server";
import { AppDataSource } from "../../../server/data-source";
import { Message } from "../../../server/entities/message.entity";
import { Conversation } from "../../../server/entities/conversation.entity";
import { Customer } from "../../../server/entities/customer.entity";

export async function GET(request: NextRequest) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const { searchParams } = new URL(request.url);
    const conversationId = searchParams.get('conversationId');

    if (conversationId) {
      const messages = await AppDataSource.getRepository(Message).find({
        where: { conversationId },
        order: { sentAt: 'ASC' }
      });

      return NextResponse.json({ messages });
    }

    const conversations = await AppDataSource.query(`
      SELECT 
        c.id,
        c."customerId",
        c."lastMessage",
        c."lastMessageAt",
        c."isActive",
        c."createdAt",
        cu."firstName",
        cu."lastName",
        cu.email,
        (
          SELECT COUNT(*)::int 
          FROM message m 
          WHERE m."conversationId" = c.id 
            AND m."isFromCustomer" = true 
            AND m."isRead" = false
        ) as "unreadCount"
      FROM conversation c
      JOIN customer cu ON cu.id = c."customerId"
      WHERE c."isActive" = true
      ORDER BY COALESCE(c."lastMessageAt", c."createdAt") DESC
    `);

    return NextResponse.json({ 
      conversations: conversations.map((conv: any) => ({
        id: conv.id,
        customerId: conv.customerId,
        name: `${conv.firstName} ${conv.lastName}`,
        email: conv.email,
        lastMsg: conv.lastMessage || 'No messages yet',
        time: conv.lastMessageAt ? new Date(conv.lastMessageAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : 
               new Date(conv.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        unread: conv.unreadCount,
        online: false,
        avatar: `${conv.firstName[0]}${conv.lastName[0]}`
      }))
    });
  } catch (error) {
    console.error("Error fetching messages:", error);
    return NextResponse.json(
      { error: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const body = await request.json();
    const { conversationId, content, isFromCustomer } = body;

    if (!content) {
      return NextResponse.json(
        { error: "Message content is required" },
        { status: 400 }
      );
    }

    let targetConversationId = conversationId;

    if (!targetConversationId) {
      const { customerId } = body;
      if (!customerId) {
        return NextResponse.json(
          { error: "Either conversationId or customerId is required" },
          { status: 400 }
        );
      }

      const newConversation = await AppDataSource.getRepository(Conversation).save({
        customerId,
        lastMessage: content,
        lastMessageAt: new Date(),
        isActive: true
      });
      targetConversationId = newConversation.id;
    }

    const message = await AppDataSource.getRepository(Message).save({
      conversationId: targetConversationId,
      content,
      isFromCustomer: isFromCustomer ?? false,
      isRead: false
    });

    await AppDataSource.getRepository(Conversation).update(targetConversationId, {
      lastMessage: content,
      lastMessageAt: new Date()
    });

    return NextResponse.json({ 
      success: true, 
      message,
      conversationId: targetConversationId
    });
  } catch (error) {
    console.error("Error sending message:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
