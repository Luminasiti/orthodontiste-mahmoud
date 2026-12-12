import React from "react";
import { GoogleIcon, StarIcon } from "../shared/icons";
import { clinicInfo, googleReviews } from "@/data/clinicData";

function Stars({ count, className }: { count: number; className?: string }) {
  return (
    <div className={`flex items-center gap-0.5 text-[#fbbc04] ${className ?? ""}`} aria-label={`${count} sur 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} size={18} filled={i < count} />
      ))}
    </div>
  );
}

export default function TestimonialSection() {
  const average =
    googleReviews.reduce((sum, r) => sum + r.rating, 0) / googleReviews.length;

  return (
    <section className="py-20 lg:py-28 bg-white overflow-hidden" id="avis">
      <div className="max-w-[1280px] mx-auto px-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-[#0e63f3] block mb-2">
              Avis Patients
            </span>
            <h2 className="text-[34px] sm:text-[42px] lg:text-[46px] font-bold text-[#070707] leading-[1.18] tracking-tight">
              Ce que nos patients disent sur Google
            </h2>
          </div>

          <a
            href={clinicInfo.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="google_reviews"
            className="inline-flex items-center gap-3 self-start sm:self-auto bg-white border border-gray-200 rounded-full pl-3 pr-5 py-2.5 shadow-xs hover:border-[#0e63f3] transition-colors"
          >
            <GoogleIcon size={22} aria-hidden="true" />
            <span className="text-[15px] font-bold text-[#070707]">
              {average.toFixed(1).replace(".", ",")}
            </span>
            <Stars count={Math.round(average)} />
            <span className="text-[13px] text-gray-600 font-medium">
              Voir les avis Google ↗
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {googleReviews.map((review) => (
            <figure
              key={review.id}
              className="bg-[#fdfdfd] border border-[#cfe0fd] rounded-[28px] p-7 flex flex-col gap-5"
            >
              <figcaption className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-11 h-11 rounded-full text-white text-lg font-semibold flex items-center justify-center shrink-0 ${review.badgeClass}`}
                    aria-hidden="true"
                  >
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <div className="font-bold text-[#070707] text-[15px] leading-tight">{review.name}</div>
                    <div className="text-[12px] text-gray-500 leading-tight">Avis Google</div>
                  </div>
                </div>
                <GoogleIcon size={20} aria-hidden="true" />
              </figcaption>

              <Stars count={review.rating} />

              {review.text ? (
                <blockquote className="text-[16px] text-[#333333] leading-relaxed">
                  « {review.text} »
                </blockquote>
              ) : (
                <p className="text-[14px] text-gray-500 italic">Note de 5 étoiles, sans commentaire écrit.</p>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
