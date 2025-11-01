import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
  ) {}

  @Post('login')
  async login(
    @Body() body: { email: string; password: string; token?: string },
  ) {
    if (!body || !body.email || !body.password) {
      throw new BadRequestException('email and password are required');
    }

    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) {
      return { error: 'Invalid credentials' };
    }

    const loginResponse = await this.authService.login(user);

    // If client provided an extra token to inspect, verify it and include result
    if (body.token) {
      try {
        const payload = await this.jwtService.verifyAsync(body.token);
        return {
          ...loginResponse,
          inspectedToken: { verified: true, payload },
        };
      } catch (err) {
        // decode without verification so user can inspect claims
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const jwt = require('jsonwebtoken');
        const decoded = jwt.decode(body.token, { complete: true });
        return {
          ...loginResponse,
          inspectedToken: { verified: false, error: String(err), decoded },
        };
      }
    }

    return loginResponse;
  }

  @Post('verify')
  async verifyToken(@Body() body: { token?: string }) {
    const token = body?.token;
    if (!token) throw new BadRequestException('token is required in body');

    try {
      // Try to verify signature using JwtService (uses same secret as JwtModule)
      const payload = await this.jwtService.verifyAsync(token as string);
      return { verified: true, payload };
    } catch (err) {
      // If verification fails, decode without verification so user can inspect claims
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const jwt = require('jsonwebtoken');
      const decoded = jwt.decode(token, { complete: true });
      return { verified: false, error: String(err), decoded };
    }
  }
}
