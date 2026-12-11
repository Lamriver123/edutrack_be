import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import type { JwtUser } from '../../common/types/authenticated-request.type';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { DashboardService } from './dashboard.service';
import { QueryDashboardRevenueDto } from './dto/query-dashboard-revenue.dto';

@Controller('dashboard')
@UseGuards(JwtAuthGuard)
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('overview')
  getOverview(@CurrentUser() user: JwtUser) {
    return this.dashboardService.getOverview(user.userId);
  }

  @Get('revenue')
  getRevenue(
    @CurrentUser() user: JwtUser,
    @Query() query: QueryDashboardRevenueDto,
  ) {
    return this.dashboardService.getRevenue(user.userId, query);
  }
}
