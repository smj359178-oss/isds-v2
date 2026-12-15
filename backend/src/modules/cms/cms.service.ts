import { Injectable, NotFoundException } from "@nestjs/common";
import { PublishStatus } from "@prisma/client";
import { PrismaService } from "@/prisma/prisma.service";
import { CreateArticleDto } from "./dto/create-article.dto";
import { CreateMediaDto } from "./dto/create-media.dto";
import {
  CreateCourseDto,
  CreateTeamMemberDto,
  UpdateLeadStatusDto,
  UpsertSettingDto,
} from "./dto/cms-entities.dto";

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

  async createCourse(dto: CreateCourseDto) {
    return this.prisma.courseItem.create({
      data: {
        slug: dto.slug,
        name: dto.name,
        latin: dto.latin || null,
        duration: dto.duration,
        audience: dto.audience,
        format: dto.format,
        startDate: dto.startDate || null,
        tuition: dto.tuition || null,
        certificate: dto.certificate,
        poster: dto.poster || null,
        downloadUrl: dto.downloadUrl || null,
        lead: dto.lead,
        status: dto.status ?? PublishStatus.PUBLISHED,
      },
    });
  }

  async deleteCourse(id: string) {
    const existing = await this.prisma.courseItem.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException("دوره مورد نظر یافت نشد.");
    await this.prisma.courseItem.delete({ where: { id } });
    return { ok: true, id };
  }

  async listTeam() {
    return this.prisma.teamMember.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      take: 100,
    });
  }

  async createTeamMember(dto: CreateTeamMemberDto) {
    return this.prisma.teamMember.create({
      data: {
        name: dto.name,
        role: dto.role,
        field: dto.field || null,
        image: dto.image || null,
        tags: dto.tags ?? [],
        linkedin: dto.linkedin || null,
        visible: dto.visible ?? true,
        sortOrder: dto.sortOrder ?? 0,
      },
    });
  }

  async deleteTeamMember(id: string) {
    const existing = await this.prisma.teamMember.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException("عضو تیم یافت نشد.");
    await this.prisma.teamMember.delete({ where: { id } });
    return { ok: true, id };
  }

  async listLeads(limit = 50) {
    const safeLimit = Math.min(Math.max(limit, 1), 100);
    return this.prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: safeLimit,
    });
  }

  async updateLeadStatus(id: string, dto: UpdateLeadStatusDto) {
    const existing = await this.prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException("پیام مورد نظر یافت نشد.");
    return this.prisma.contactMessage.update({
      where: { id },
      data: { status: dto.status },
    });
  }

  async listSettings() {
    return this.prisma.siteSetting.findMany({ orderBy: { key: "asc" } });
  }

  async upsertSetting(dto: UpsertSettingDto) {
    return this.prisma.siteSetting.upsert({
      where: { key: dto.key },
      update: { value: dto.value },
      create: { key: dto.key, value: dto.value },
    });
  }
}
