import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobifitnessWidget } from "@/components/mobifitness/MobifitnessWidget";
import { IntensivesBanner } from "@/components/schedule/IntensivesBanner";
import { ScheduleGuide } from "@/components/schedule/ScheduleGuide";
import { showIntensives } from "@/data/intensives";
import "./schedule.css";

export const metadata: Metadata = {
  title: "Расписание",
  description:
    "Расписание занятий школы танца STEP TAP: группы по уровням, преподаватели, время, свободные места и онлайн-запись.",
};

/** Расписание приходит из MobiFitness — руками на сайте его менять не нужно. */
export default function Page() {
  return (
    <main className="schedule-page">
      <SiteHeader />

      <section className="schedule-hero">
        <div className="schedule-hero-copy">
          <p className="schedule-kicker">РАСПИСАНИЕ STEP TAP</p>

          <h1>
            НАЙДИ ВРЕМЯ
            <br />
            ДЛЯ ТАНЦЕВ.
          </h1>
        </div>
      </section>

      {showIntensives && <IntensivesBanner />}

      <section className="schedule-calendar-section schedule-widget-section">
        <MobifitnessWidget type="schedule" />
      </section>

      <ScheduleGuide />

      <SiteFooter />
    </main>
  );
}
