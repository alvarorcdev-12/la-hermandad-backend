import { ApiPropertyOptional } from '@nestjs/swagger';
import { OmitType } from '@nestjs/mapped-types';
import { CreateOrderDto } from './create-order.dto.js';

export class UpdateOrderDto extends OmitType(CreateOrderDto, [
  'items',
] as const) {
  @ApiPropertyOptional({
    description:
      'Descuento absoluto, máximo dos decimales, menor que el subtotal. No admite null.',
    minimum: 0,
    maximum: 9999999999.99,
    type: Number,
  })
  declare discountAmount?: number;

  @ApiPropertyOptional({
    description: 'Motivo del descuento; se limpia cuando el importe es cero.',
    nullable: true,
    maxLength: 250,
    type: String,
  })
  declare discountReason?: string | null;

  @ApiPropertyOptional({
    description:
      'Cliente de la misma tienda; null permite desvincularlo en una actualización.',
    nullable: true,
    format: 'uuid',
    type: String,
  })
  declare customerId?: string | null;

  @ApiPropertyOptional({
    description: 'Correo electrónico.',
    nullable: true,
    format: 'email',
    type: String,
  })
  declare email?: string | null;

  @ApiPropertyOptional({
    description: 'Teléfono en formato internacional.',
    nullable: true,
    type: String,
  })
  declare phone?: string | null;

  @ApiPropertyOptional({ description: 'Nota.', nullable: true, type: String })
  declare note?: string | null;
}
