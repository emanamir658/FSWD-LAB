import { ReviewsService, Review } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { Request } from 'express';
export declare class ReviewsController {
    private readonly reviewsService;
    private readonly logger;
    constructor(reviewsService: ReviewsService);
    getAllReviews(req: Request): Review[];
    createReview(createReviewDto: CreateReviewDto, req: Request): Review;
}
