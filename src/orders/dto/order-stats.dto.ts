import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional } from 'class-validator';

export class OrderStatsDto {
  @IsDateString()
  @IsOptional()
  @ApiPropertyOptional({
    description:
      'Inicio inclusivo del intervalo de creación en Bolivia (AAAA-MM-DD o fecha y hora ISO 8601).',
    nullable: true,
    type: String,
  })
  startDate?: string;

  @IsDateString()
  @IsOptional()
  @ApiPropertyOptional({
    description:
      'Fin inclusivo del intervalo de creación en Bolivia (AAAA-MM-DD o fecha y hora ISO 8601).',
    nullable: true,
    type: String,
  })
  endDate?: string;
}
