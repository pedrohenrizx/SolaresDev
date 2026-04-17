import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import { join } from 'path';

@Controller()
export class PagesController {
  @Get()
  getIndex(@Res() res: Response) {
    res.sendFile(join(__dirname, '..', 'public', 'index.html'));
  }

  @Get('dashboard')
  getDashboard(@Res() res: Response) {
    res.sendFile(join(__dirname, '..', 'public', 'dashboard.html'));
  }

  @Get('marketplace')
  getMarketplace(@Res() res: Response) {
    res.sendFile(join(__dirname, '..', 'public', 'marketplace.html'));
  }

  @Get('profile')
  getProfile(@Res() res: Response) {
    res.sendFile(join(__dirname, '..', 'public', 'profile.html'));
  }
}
