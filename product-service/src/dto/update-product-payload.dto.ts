import { IsNumber, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateProductDto } from './update-product.dto';

export class UpdateProductPayloadDto {
  @IsNumber()
  id: number;

  @ValidateNested()
  @Type(() => UpdateProductDto)
  data: UpdateProductDto;
}
