import { CreateReviewDto } from './dto/create-review.dto';
export interface Review {
    id: number;
    name: string;
    rating: number;
    stars: string;
    comment: string;
    createdAt: string;
}
export declare class ReviewsService {
    private readonly logger;
    private reviews;
    findAll(): Review[];
    create(createReviewDto: CreateReviewDto): Review;
}
