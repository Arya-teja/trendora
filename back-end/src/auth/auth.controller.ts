import { Controller, All, Req, Res } from '@nestjs/common';
import { toNodeHandler } from 'better-auth/node';
import type { Request, Response } from 'express';
import { auth } from './auth';

@Controller('api/auth')
export class AuthController {
  @All('*path')
  async handler(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response
  ) {
    return toNodeHandler(auth)(req, res);
  }
}
