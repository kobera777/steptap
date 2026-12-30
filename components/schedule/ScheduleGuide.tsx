import { SignupLink } from "@/components/layout/SignupLink";
import { Arrow } from "@/components/ui/Arrow";
import { scheduleGuide } from "@/data/classes";
import "./schedule-guide.css";

/** Подсказка под расписанием — вместо длинных описаний из MobiFitness. */
export function ScheduleGuide() {
  return (
    <section className="sg-section" id="levels">
      <p className="sg-kicker">{scheduleGuide.kicker}</p>
      <h2>{scheduleGuide.title}</h2>

      <ul className="sg-levels">
        {scheduleGuide.levels.map(({ color, name, who, text }) => (
          <li key={name} className={`sg-${color}`}>
            <h3>{name}</h3>
            <strong>{who}</strong>
            <p>{text}</p>
          </li>
        ))}
      </ul>

      <div className="sg-foot">
        <dl>
          {scheduleGuide.formats.map(({ name, text }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>

        <SignupLink className="sg-help">
          НЕ ЗНАЮ СВОЙ УРОВЕНЬ — ПОМОГИТЕ <Arrow />
        </SignupLink>
      </div>
    </section>
  );
}
