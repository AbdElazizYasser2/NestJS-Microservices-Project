import { IsNumber } from 'class-validator';

export class ProductIdDto {
  @IsNumber()
  id: number;
}
