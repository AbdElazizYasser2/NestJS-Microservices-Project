import { IsNumber, IsString, IsPositive } from 'class-validator';

export class CreateProductDto {
  @IsNumber()
  id: number;

  @IsString()
  name: string;

  @IsNumber()
  @IsPositive()
  price: number;
}
