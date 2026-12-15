import { Injectable, NotFoundException } from "@nestjs/common";
import { PublishStatus } from "@prisma/client";
import { PrismaService } from "@/prisma/prisma.service";
import { CreateArticleDto } from "./dto/create-article.dto";
import { CreateMediaDto } from "./dto/create-media.dto";

@Injectable()
export class CmsService {
  constructor(private readonly prisma: PrismaService) {}

  async listArticles(status?: PublishStatus, limit = 50) {
    const safeLimit = Math.min(Math.max(limit, 1), 100);
    return this.prisma.article.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: "desc" },
      take: safeLimit,
    });
  }

  async createArticle(dto: CreateArticleDto) {
    return this.prisma.article.create({
      data: {
        title: dto.title,
        slug: dto.slug,
        category: dto.category,
        excerpt: dto.excerpt,
        content: dto.content,
        coverImage: dto.coverImage || null,
        videoUrl: dto.videoUrl || null,
        tags: dto.tags ?? [],
        author: dto.author || "تیم بازاریابی ISDS",
        readTime: dto.readTime || "۵ دقیقه",
        status: dto.status ?? PublishStatus.DRAFT,
        seoTitle: dto.seoTitle || dto.title,
        seoDescription: dto.seoDescription || dto.excerpt,
        publishedAt: dto.status === PublishStatus.PUBLISHED ? new Date() : null,
      },
    });
  }

  async deleteArticle(id: string) {
    const existing = await this.prisma.article.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException("مطلب مورد نظر یافت نشد.");
    }
    await this.prisma.article.delete({ where: { id } });
    return { ok: true, id };
  }

  async listMedia(limit = 60) {
    const safeLimit = Math.min(Math.max(limit, 1), 100);
    return this.prisma.mediaAsset.findMany({
      orderBy: { createdAt: "desc" },
      take: safeLimit,
    });
  }

  async createMedia(dto: CreateMediaDto) {
    return this.prisma.mediaAsset.create({
      data: {
        title: dto.title,
        type: dto.type,
        url: dto.url,
        alt: dto.alt ?? "",
        sizeBytes: dto.sizeBytes ?? 0,
        folder: dto.folder ?? "عمومی",
      },
    });
  }

  async deleteMedia(id: string) {
    const existing = await this.prisma.mediaAsset.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException("فایل رسانه مورد نظر یافت نشد.");
    }
    await this.prisma.mediaAsset.delete({ where: { id } });
    return { ok: true, id };
  }

  async listCourses() {
    return this.prisma.courseItem.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });
  }

  async listTeam() {
    return this.prisma.teamMember.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      take: 100,
    });
  }

  async listLeads(limit = 50) {
    const safeLimit = Math.min(Math.max(limit, 1), 100);
    return this.prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: safeLimit,
    });
  }
}
