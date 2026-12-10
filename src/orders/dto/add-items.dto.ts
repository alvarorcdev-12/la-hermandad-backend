import { ApiProperty } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsUUID } from 'class-validator';

export class AddItemsDto {
  @IsArray()
  @ArrayMinSize(1)
  @IsUUID('all', {
    each: true,
    message: 'Cada producto debe tener un UUID válido.',
  })
  @ApiProperty({
    description: 'Productos que se agregan con una unidad por entrada.',
    minItems: 1,
    type: [String],
  })
  productIds: string[];
}
