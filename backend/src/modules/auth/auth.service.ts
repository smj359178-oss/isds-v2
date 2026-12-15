import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "@/prisma/prisma.service";
import { loadEnv } from "@/config/env";
import { verifyPassword } from "./password.util";
import { signJwt } from "./token.util";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
  private readonly env = loadEnv();

  constructor(private readonly prisma: PrismaService) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.adminUser.findUnique({
      where: { email: dto.email },
    });

    if (!user || !user.active || !verifyPassword(dto.password, user.passwordHash)) {
      throw new UnauthorizedException("ایمیل یا رمز عبور نادرست است.");
    }

    const token = signJwt(
      {
        sub: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      this.env.jwtSecret,
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }
}
