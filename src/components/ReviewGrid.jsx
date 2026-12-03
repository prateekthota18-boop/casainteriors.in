import { Star } from 'lucide-react';
import { reviews } from '../data/reviews';

function ReviewCard({ review }) {
  return (
    <article className="flex h-full w-[276px] shrink-0 flex-col justify-between rounded-xl border border-[#957836]/25 bg-[#FFFDF9] p-5 shadow-[0_2px_12px_rgba(31,26,22,0.04)] sm:w-[350px] sm:p-6 md:w-[400px] md:p-7">
      <div>
        <div className="flex items-center justify-between gap-3 border-b border-[#957836]/20 pb-3.5">
          <div
            className="flex items-center gap-1"
            aria-label={`Rated ${review.rating}`}
          >
            {[...Array(5)].map((_, idx) => (
              <Star
                key={idx}
                className="h-3.5 w-3.5 fill-[#C5932A] stroke-[#C5932A]"
                aria-hidden="true"
              />
            ))}
            <span className="ml-1.5 text-xs font-semibold text-[#1F1A16]">
              {review.rating}
            </span>
          </div>

          <span
            className="font-serif text-3xl leading-none text-[#957836]"
            aria-hidden="true"
          >
            &ldquo;
          </span>
        </div>

        <blockquote className="mt-4 text-[14.5px] leading-[1.65] text-[#2C251F]">
          &ldquo;{review.quote}&rdquo;
        </blockquote>
      </div>

      <footer className="mt-6 border-t border-[#957836]/15 pt-4">
        <p className="text-sm font-semibold text-[#1F1A16]">{review.name}</p>
        <p className="mt-0.5 text-[13px] text-[#4A433B]">{review.detail}</p>
      </footer>
    </article>
  );
}

export default function ReviewGrid() {
  return (
    <div className="reviews-marquee relative overflow-hidden py-1">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 bg-gradient-to-r from-[#FBF4EC] to-transparent sm:w-8 md:w-12"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-4 bg-gradient-to-l from-[#FBF4EC] to-transparent sm:w-8 md:w-12"
        aria-hidden="true"
      />

      <div className="reviews-marquee-track">
        <div className="flex items-stretch gap-5 pr-5 md:gap-6 md:pr-6">
          {reviews.map((review) => (
            <ReviewCard key={`track-a-${review.id}`} review={review} />
          ))}
        </div>

        <div
          className="flex items-stretch gap-5 pr-5 md:gap-6 md:pr-6"
          aria-hidden="true"
        >
          {reviews.map((review) => (
            <ReviewCard key={`track-b-${review.id}`} review={review} />
          ))}
        </div>
      </div>
    </div>
  );
}
