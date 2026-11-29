"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
let ReviewsService = class ReviewsService {
    constructor() {
        this.logger = new common_1.Logger('ReviewsService');
        this.reviews = [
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
    }
    findAll() {
        this.logger.log(`[6. SERVICE] ReviewsService.findAll() fetching store customer reviews`);
        return this.reviews;
    }
    create(createReviewDto) {
        this.logger.log(`[6. SERVICE] ReviewsService.create() adding new review by ${createReviewDto.name}`);
        const starsString = '★'.repeat(createReviewDto.rating) + '☆'.repeat(5 - createReviewDto.rating);
        const newReview = {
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
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)()
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map