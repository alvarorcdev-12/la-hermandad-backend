import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsInt, Max, IsOptional, Min } from 'class-validator';

export class EditItemQuantityDto {
  @IsInt({ message: 'La cantidad debe ser entera.' })
  @Max(2147483647, { message: 'La cantidad excede el máximo permitido.' })
  @Min(0, { message: 'La cantidad mínima es 0.' })
  @ApiProperty({
    description: 'Cantidad de unidades.',
    minimum: 0,
    maximum: 2147483647,
    type: 'integer',
  })
  quantity: number;

  @IsBoolean()
  @IsOptional()
  @ApiPropertyOptional({
    description: 'Reposición de existencias.',
    nullable: true,
    default: false,
    type: Boolean,
  })
  restock?: boolean = false;
}
