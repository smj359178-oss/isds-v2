import { Injectable } from "@nestjs/common";
import { PrismaService } from "@/prisma/prisma.service";
import { CreateContactDto } from "./dto/create-contact.dto";

@Injectable()
export class ContactService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateContactDto) {
    const record = await this.prisma.contactMessage.create({
      data: {
        name: dto.name,
        email: dto.email,
        phone: dto.phone || null,
        subject: dto.subject || null,
        message: dto.message,
      },
      select: {
        id: true,
        createdAt: true,
      },
    });

    return {
      ok: true,
      id: record.id,
      message:
        "پیام شما با موفقیت ثبت شد. تیم ISDS در اسرع وقت با شما در ارتباط خواهد بود.",
    };
  }
}
