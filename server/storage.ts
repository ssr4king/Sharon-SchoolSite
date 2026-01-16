import { db } from "./db";
import {
  admissions,
  messages,
  type InsertAdmission,
  type InsertMessage,
  type Admission,
  type Message
} from "@shared/schema";

export interface IStorage {
  createAdmission(admission: InsertAdmission): Promise<Admission>;
  createMessage(message: InsertMessage): Promise<Message>;
}

export class DatabaseStorage implements IStorage {
  async createAdmission(insertAdmission: InsertAdmission): Promise<Admission> {
    const [admission] = await db.insert(admissions).values(insertAdmission).returning();
    return admission;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }
}

export const storage = new DatabaseStorage();
