import {
  Controller,
  Get,
  Post,
  Body,
  UsePipes,
  ValidationPipe,
  Req,
  Logger,
} from '@nestjs/common';
import { ReviewsService, Review } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { Request } from 'express';

/**
 * 5. CONTROLLER: Reviews Controller.
 */
@Controller('api/reviews')
export class ReviewsController {
  private readonly logger = new Logger('ReviewsController');

  constructor(private readonly reviewsService: ReviewsService) {}

  @Get()
  getAllReviews(@Req() req: Request): Review[] {
    const stepInfo = `[5. CONTROLLER] ReviewsController.getAllReviews() fetching reviews list`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.reviewsService.findAll();
  }

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  createReview(@Body() createReviewDto: CreateReviewDto, @Req() req: Request): Review {
    const stepInfo = `[5. CONTROLLER] ReviewsController.createReview() received review from ${createReviewDto.name}`;
    req.flowTrace = req.flowTrace || [];
    req.flowTrace.push(stepInfo);
    this.logger.log(stepInfo);

    return this.reviewsService.create(createReviewDto);
  }
}
