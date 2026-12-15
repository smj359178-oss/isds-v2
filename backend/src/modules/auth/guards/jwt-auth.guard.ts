import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import type { Request } from "express";
import { loadEnv } from "@/config/env";
import {
  parseCookieHeader,
  verifyJwt,
  type JwtPayload,
} from "../token.util";

export interface AuthenticatedRequest extends Request {
  user?: JwtPayload;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  private readonly env = loadEnv();

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = req.headers.authorization;
    const bearer =
      authHeader && authHeader.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : null;
    const cookieToken = parseCookieHeader(req.headers.cookie, this.env.cookieName);
    const token = bearer || cookieToken;

    if (!token) {
      throw new UnauthorizedException("احراز هویت الزامی است.");
    }

    const payload = verifyJwt(token, this.env.jwtSecret);
    if (!payload) {
      throw new UnauthorizedException("نشست کاربری نامعتبر یا منقضی شده است.");
    }

    req.user = payload;
    return true;
  }
}
