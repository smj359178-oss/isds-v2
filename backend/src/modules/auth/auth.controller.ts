import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import type { Response } from "express";
import { loadEnv } from "@/config/env";
import { AuthService } from "./auth.service";
import { LoginDto } from "./dto/login.dto";
import {
  JwtAuthGuard,
  type AuthenticatedRequest,
} from "./guards/jwt-auth.guard";

@Controller("auth")
export class AuthController {
  private readonly env = loadEnv();

  constructor(private readonly authService: AuthService) {}

  @Post("login")
  @HttpCode(HttpStatus.OK)
  @Throttle({ default: { limit: 5, ttl: 15 * 60 * 1000 } })
  async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { token, user } = await this.authService.login(dto);

    res.cookie(this.env.cookieName, token, {
      httpOnly: true,
      secure: this.env.nodeEnv === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 8 * 60 * 60 * 1000,
    });

    return { ok: true, user };
  }

  @Post("logout")
  @HttpCode(HttpStatus.OK)
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(this.env.cookieName, {
      httpOnly: true,
      secure: this.env.nodeEnv === "production",
      sameSite: "lax",
      path: "/",
    });
    return { ok: true };
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  me(@Req() req: AuthenticatedRequest) {
    return {
      ok: true,
      authenticated: true,
      user: req.user,
    };
  }
}
