import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Max, IsUUID, Min } from 'class-validator';

export class OrderItemDto {
  @IsUUID()
  @ApiProperty({
    description: 'Producto activo de la misma tienda.',
    format: 'uuid',
    type: String,
  })
  productId: string;

  @IsInt({ message: 'La cantidad debe ser entera.' })
  @Max(2147483647, { message: 'La cantidad excede el máximo permitido.' })
  @Min(1, { message: 'La cantidad mínima es 1.' })
  @ApiProperty({
    description: 'Cantidad de unidades.',
    minimum: 1,
    maximum: 2147483647,
    type: 'integer',
  })
  quantity: number;
}
