import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from "@nestjs/common";
import { AdminRole, PublishStatus } from "@prisma/client";
import { JwtAuthGuard } from "@/modules/auth/guards/jwt-auth.guard";
import { RolesGuard } from "@/modules/auth/guards/roles.guard";
import { Roles } from "@/modules/auth/decorators/roles.decorator";
import { CmsService } from "./cms.service";
import { CreateArticleDto } from "./dto/create-article.dto";
import { CreateMediaDto } from "./dto/create-media.dto";

@Controller("cms")
export class CmsController {
  constructor(private readonly cmsService: CmsService) {}

  /* مسیرهای خواندن عمومی سایت (فقط محتوای منتشرشده) */
  @Get("articles")
  listArticles(@Query("limit") limit?: string) {
    return this.cmsService.listArticles(
      PublishStatus.PUBLISHED,
      limit ? Number(limit) : 50,
    );
  }

  /* مسیرهای مدیریتی — محافظت‌شده با JWT HttpOnly + RBAC */
  @Get("admin/articles")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(AdminRole.SUPER_ADMIN, AdminRole.MARKETING, AdminRole.EDITOR)
  listAllArticles(
    @Query("status") status?: PublishStatus,
    @Query("limit") limit?: string,
  ) {
    return this.cmsService.listArticles(status, limit ? Number(limit) : 50);
  }

  @Post("articles")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(AdminRole.SUPER_ADMIN, AdminRole.MARKETING, AdminRole.EDITOR)
  createArticle(@Body() dto: CreateArticleDto) {
    return this.cmsService.createArticle(dto);
  }

  @Delete("articles/:id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(AdminRole.SUPER_ADMIN, AdminRole.MARKETING)
  deleteArticle(@Param("id") id: string) {
    return this.cmsService.deleteArticle(id);
  }

  @Get("media")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(AdminRole.SUPER_ADMIN, AdminRole.MARKETING, AdminRole.EDITOR)
  listMedia(@Query("limit") limit?: string) {
    return this.cmsService.listMedia(limit ? Number(limit) : 60);
  }

  @Post("media")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(AdminRole.SUPER_ADMIN, AdminRole.MARKETING, AdminRole.EDITOR)
  createMedia(@Body() dto: CreateMediaDto) {
    return this.cmsService.createMedia(dto);
  }

  @Delete("media/:id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(AdminRole.SUPER_ADMIN, AdminRole.MARKETING)
  deleteMedia(@Param("id") id: string) {
    return this.cmsService.deleteMedia(id);
  }

  @Get("courses")
  listCourses() {
    return this.cmsService.listCourses();
  }

  @Get("team")
  listTeam() {
    return this.cmsService.listTeam();
  }

  @Get("leads")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(AdminRole.SUPER_ADMIN, AdminRole.MARKETING)
  listLeads(@Query("limit") limit?: string) {
    return this.cmsService.listLeads(limit ? Number(limit) : 50);
  }
}
