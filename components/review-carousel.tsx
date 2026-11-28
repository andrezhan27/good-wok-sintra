"use client";

import { Star } from "lucide-react";
import { reviews } from "@/lib/reviews";
import { httpUrl } from "@/lib/site-data";
import { useLanguage } from "./language";

export function ReviewCarousel() {
  const { language, t } = useLanguage();

  function renderCards(duplicate = false) {
    return reviews.map(({ quote, rating, displayName, sample, sourceUrl }, index) => {
      const name = typeof displayName === "string" ? displayName : displayName[language];
      const source = duplicate || sample ? undefined : httpUrl(sourceUrl);
      return (
        <li className="review-card" key={index}>
          <div className="review-meta">
            <span className="stars" role="img" aria-label={`${rating}/5`}>
              {Array.from({ length: 5 }, (_, star) => (
                <Star key={star} size={13} fill={star < rating ? "currentColor" : "none"} aria-hidden="true" />
              ))}
            </span>
            {sample && <span className="sample-label">{t.sampleReview}</span>}
          </div>
          <blockquote>“{quote[language]}”</blockquote>
          {source
            ? <a className="review-name" href={source} aria-label={`${t.reviewSource} · ${name}`}>{name}</a>
            : <span className="review-name">{name}</span>}
        </li>
      );
    });
  }

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div className="review-heading shell">
        <h2 className="eyebrow" id="reviews-title">{t.reviews}</h2>
      </div>
      <div className="review-viewport">
        <div className="review-track">
          <ul className="review-group">{renderCards()}</ul>
          <ul className="review-group review-copy" aria-hidden="true" inert>{renderCards(true)}</ul>
        </div>
      </div>
    </section>
  );
}
