"use client";

import { Star } from "lucide-react";
import { googleReviewsUrl, reviews } from "@/lib/reviews";
import { useLanguage } from "./language";

export function ReviewCarousel() {
  const { language, t } = useLanguage();

  const cards = reviews.map(({ quote, rating, displayName, originalLanguage }) => (
    <li className="review-card" key={displayName}>
      <div className="review-meta">
        <span className="stars" role="img" aria-label={`${rating}/5`}>
          {Array.from({ length: rating }, (_, star) => (
            <Star key={star} size={13} fill="currentColor" aria-hidden="true" />
          ))}
        </span>
        {language !== originalLanguage && <span className="review-translation">{t.reviewTranslation}</span>}
      </div>
      <blockquote cite={googleReviewsUrl}>“{quote[language]}”</blockquote>
      <span className="review-name">{displayName}</span>
    </li>
  ));

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div className="review-heading shell">
        <h2 className="eyebrow" id="reviews-title">{t.reviews}</h2>
        <a className="review-source" href={googleReviewsUrl} aria-label={t.reviewSource}>Google Maps</a>
      </div>
      <div className="review-viewport">
        <div className="review-track">
          <ul className="review-group">{cards}</ul>
          <ul className="review-group review-copy" aria-hidden="true" inert>{cards}</ul>
        </div>
      </div>
    </section>
  );
}
