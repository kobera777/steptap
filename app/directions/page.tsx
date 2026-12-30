import type { Metadata } from "next";
import Image from "next/image";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { DirectionCard } from "@/components/sections/DirectionCard";
import { bachataStyles, otherStyles } from "@/data/directions";
import "./directions.css";

export const metadata: Metadata = {
  title: "Направления",
  description:
    "Направления школы танца STEP TAP: парная бачата, бачата леди, мужской стиль, экспериментальная бачата, дэнсхолл и латина.",
};

/**
 * «Направления». Оформление — прежнее, тексты и порядок блоков — из
 * прототипа владельца. Карточки — не ссылки: весь рассказ о стиле на самой
 * карточке, отдельных страниц у стилей нет.
 */
export default function DirectionsPage() {
  return (
    <main className="directions-page">
      <SiteHeader />

      {/* HERO */}
      <section className="directions-hero">
        <div className="hero-left">
          <p className="section-kicker">НАПРАВЛЕНИЯ STEP TAP</p>

          <h1>
            У КАЖДОГО ТАНЦА —
            <br />
            СВОЙ <span>ХАРАКТЕР.</span>
          </h1>
        </div>
      </section>

      {/* BACHATA */}
      <section className="direction-main bachata-section" id="bachata">
        <p className="section-kicker">БАЧАТА</p>

        <div className="dc-grid">
          {bachataStyles.map((style) => (
            <DirectionCard
              key={style.slug}
              style={style}
              sizes="(max-width: 760px) 90vw, 43vw"
            />
          ))}
        </div>
      </section>

      {/* OTHER DIRECTIONS */}
      <section className="other-directions">
        <div className="other-heading">
          <p className="section-kicker">ДРУГИЕ НАПРАВЛЕНИЯ</p>

          <h2>
            ПОПРОБУЙ
            <br />
            ДРУГОЙ
            <br />
            РИТМ.
          </h2>
        </div>

        <div className="other-list">
          {otherStyles.map((style) => (
            <article
              key={style.slug}
              className={`other-card ${style.slug === "dancehall" ? "dancehall-card" : "latina-card"} ${style.teacher ? "has-teacher" : ""}`}
            >
              <div className="other-card-top">
                <span>{style.card.number}</span>
              </div>

              {style.teacher ? (
                <div className="other-card-photo">
                  <Image
                    src={style.teacher.photo.src}
                    alt={style.teacher.photo.alt}
                    fill
                    sizes="(max-width: 760px) 90vw, 36vw"
                  />
                </div>
              ) : style.slug === "dancehall" ? (
                <div className="other-card-shape" aria-hidden="true">
                  <div />
                  <div />
                  <div />
                </div>
              ) : (
                <div className="latina-circle" aria-hidden="true">
                  <span>ТАНЦУЙ</span>
                  <span>ЧУВСТВУЙ</span>
                </div>
              )}

              <div className="other-card-title">
                <p>{style.tags.join(" · ")}</p>
                <h3>{style.title}</h3>
                <p className="other-card-desc">{style.description}</p>
                {style.teacher && (
                  <p className="other-card-teacher">
                    ПРЕПОДАВАТЕЛЬ <strong>{style.teacher.name}</strong>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
