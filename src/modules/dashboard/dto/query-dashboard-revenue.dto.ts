import { IsOptional, IsString, Matches } from 'class-validator';

export class QueryDashboardRevenueDto {
  @IsOptional()
  @IsString()
  @Matches(/^(all|[1-9]\d{3})$/, {
    message: 'Năm phải là số có 4 chữ số hoặc all.',
  })
  year?: string;
}
