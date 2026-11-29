import { IsInt, IsNotEmpty, IsString, Max, Min, MinLength } from 'class-validator';

export class CreateReviewDto {
  @IsNotEmpty({ message: 'Reviewer name is required' })
  @IsString({ message: 'Name must be a string' })
  @MinLength(2, { message: 'Name must be at least 2 characters' })
  name: string;

  @IsNotEmpty({ message: 'Rating is required' })
  @IsInt({ message: 'Rating must be an integer between 1 and 5' })
  @Min(1, { message: 'Rating minimum is 1 star' })
  @Max(5, { message: 'Rating maximum is 5 stars' })
  rating: number;

  @IsNotEmpty({ message: 'Comment text is required' })
  @IsString({ message: 'Comment must be a string' })
  @MinLength(5, { message: 'Comment must be at least 5 characters long' })
  comment: string;
}
