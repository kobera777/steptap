import Image from "next/image";
import { SignupLink } from "@/components/layout/SignupLink";
import { Arrow } from "@/components/ui/Arrow";
import { intensives } from "@/data/intensives";
import "./intensives.css";

/** Интенсивы по мотивам афиши: капсулы и текст — вёрстка, фигуры — картинка. */
export function IntensivesBanner() {
  return (
    <section className="int-section" id="intensives">
      <div className="int-head">
        <div>
          <p className="int-kicker">{intensives.kicker}</p>
          <h2>
            {intensives.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
        </div>

        <Image
          className="int-decor"
          src={intensives.decor}
          alt=""
          width={1125}
          height={479}
          sizes="(max-width: 760px) 90vw, 40vw"
        />
      </div>

      <div
        className="int-scroll"
        tabIndex={0}
        role="group"
        aria-label="Интенсивы по дням"
      >
        <div className="int-stage">
          <ul className="int-days">
            {intensives.days.map(({ day, title, time, color }) => (
              <li key={day} className={`int-day int-${color}`}>
                {title ? (
                  <SignupLink
                    className="int-pill"
                    ariaLabel={`Записаться на интенсив «${title}», ${day} января${time?.includes("?") ? "" : `, ${time}`}`}
                  >
                    <strong>{day}</strong>
                    <span className="int-name">{title}</span>
                    <span>{time}</span>
                  </SignupLink>
                ) : (
                  <div className="int-pill is-free">
                    <strong>{day}</strong>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <Image
            className="int-people"
            src={intensives.image}
            alt=""
            width={1944}
            height={535}
            sizes="(max-width: 760px) 780px, 87vw"
          />
        </div>
      </div>

      <div className="int-foot">
        <ul className="int-legend">
          {intensives.legend.map(({ mark, date, text }) => (
            <li key={mark}>
              <i className={`int-mark-${mark}`} aria-hidden="true" />
              <span>
                {date}
                <br />
                {text}
              </span>
            </li>
          ))}
        </ul>

        <SignupLink className="int-button">
          ЗАПИСАТЬСЯ НА ИНТЕНСИВ <Arrow />
        </SignupLink>
      </div>
    </section>
  );
}
