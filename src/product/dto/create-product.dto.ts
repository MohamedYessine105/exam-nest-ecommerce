import { IsNotEmpty, IsString, IsNumber, Min, IsMongoId } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty() @IsString() name: string;
  @IsNotEmpty() @IsString() description: string;
  @IsNumber() @Min(0.01) price: number;
  @IsNumber() @Min(1) stock: number;
  @IsNotEmpty() @IsMongoId() categoryId: string;
}