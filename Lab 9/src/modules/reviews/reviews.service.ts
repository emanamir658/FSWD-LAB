import { Injectable, Logger } from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';

export interface Review {
  id: number;
  name: string;
  rating: number;
  stars: string;
  comment: string;
  createdAt: string;
}

@Injectable()
export class ReviewsService {
  private readonly logger = new Logger('ReviewsService');

  private reviews: Review[] = [
    {
      id: 1,
      name: 'Ali Ahmed',
      rating: 5,
      stars: '★★★★★',
      comment: 'Great products and a smooth shopping experience!',
      createdAt: '2026-11-20T10:00:00Z',
    },
    {
      id: 2,
      name: 'Sarah Khan',
      rating: 5,
      stars: '★★★★★',
      comment: 'Beautiful quality and reasonable prices.',
      createdAt: '2026-11-22T14:30:00Z',
    },
    {
      id: 3,
      name: 'Hamza Malik',
      rating: 4,
      stars: '★★★★☆',
      comment: 'Good collection. I would shop here again.',
      createdAt: '2026-11-25T18:15:00Z',
    },
  ];

  findAll(): Review[] {
    this.logger.log(`[6. SERVICE] ReviewsService.findAll() fetching store customer reviews`);
    return this.reviews;
  }

  create(createReviewDto: CreateReviewDto): Review {
    this.logger.log(`[6. SERVICE] ReviewsService.create() adding new review by ${createReviewDto.name}`);
    const starsString = '★'.repeat(createReviewDto.rating) + '☆'.repeat(5 - createReviewDto.rating);
    const newReview: Review = {
      id: this.reviews.length + 1,
      name: createReviewDto.name,
      rating: createReviewDto.rating,
      stars: starsString,
      comment: createReviewDto.comment,
      createdAt: new Date().toISOString(),
    };
    this.reviews.push(newReview);
    return newReview;
  }
}
