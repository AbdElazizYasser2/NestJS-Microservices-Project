import { IsNumber, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateUserDto } from './update-user.dto';

export class UpdateUserPayloadDto {
  @IsNumber()
  id: number;

  @ValidateNested()
  @Type(() => UpdateUserDto)
  data: UpdateUserDto;
}
