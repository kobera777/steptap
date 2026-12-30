"use client";

import { useEffect, useRef, useState } from "react";
import {
  mobifitness,
  mobifitnessWidgets,
  type MobifitnessWidgetType,
} from "@/data/mobifitness";
import { useBackGuard } from "./useBackGuard";
import "./mobifitness-widget.css";

/** Через сколько миллисекунд предупреждаем, что загрузка затянулась. */
const SLOW_AFTER_MS = 10_000;

type LoadState = "loading" | "slow" | "ready";

/**
 * Официальный виджет MobiFitness. Их скрипт сам вставляет iframe в контейнер.
 *
 * Скрипт добавляем вручную при каждом открытии страницы, а не через
 * next/script: тот загружает файл один раз, и при повторном переходе по меню
 * виджет остался бы пустым.
 */
export function MobifitnessWidget({ type }: { type: MobifitnessWidgetType }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const { suffix, directUrl, title } = mobifitnessWidgets[type];
  const [state, setState] = useState<LoadState>("loading");

  useBackGuard();

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const container = document.createElement("div");
    container.id = `mf_${type}_widget_cont_${suffix}`;

    const script = document.createElement("script");
    script.async = true;
    script.id = `mobifitness_personal_widget_script_${suffix}`;
    script.src = mobifitness.scriptUrl;
    Object.assign(script.dataset, {
      div: container.id,
      test: "0",
      debug: "0",
      domain: mobifitness.domain,
      code: mobifitness.code,
      version: mobifitness.version,
      type,
      language: mobifitness.language,
      club: mobifitness.club,
    });

    // Готово, когда iframe загрузился и скрипт задал ему высоту больше нуля.
    let frameLoaded = false;
    const checkReady = () => {
      const frame = host.querySelector("iframe");
      if (!frameLoaded || !frame || frame.offsetHeight === 0) return;
      observer.disconnect();
      window.clearTimeout(slowTimer);
      setState("ready");
    };
    const onFrameLoad = (event: Event) => {
      if (!(event.target instanceof HTMLIFrameElement)) return;
      frameLoaded = true;
      checkReady();
    };
    const observer = new MutationObserver(checkReady);
    observer.observe(host, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["height"],
    });
    // Событие load не всплывает — ловим на фазе погружения.
    host.addEventListener("load", onFrameLoad, true);
    // Только предупреждаем: загрузка при этом продолжается.
    const slowTimer = window.setTimeout(() => setState("slow"), SLOW_AFTER_MS);

    host.append(container, script);
    return () => {
      observer.disconnect();
      window.clearTimeout(slowTimer);
      host.removeEventListener("load", onFrameLoad, true);
      host.replaceChildren();
    };
  }, [type, suffix]);

  return (
    <div className={`mf-widget mf-widget-${type} is-${state}`}>
      <div className="mf-widget-stage" aria-busy={state !== "ready"}>
        <div ref={hostRef} className="mf-widget-host" />

        <div className="mf-widget-status" role="status">
          {state !== "ready" && (
            <>
              <span className="mf-widget-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <p>
                {state === "slow"
                  ? "Загрузка занимает больше времени, чем обычно"
                  : "Загружаем…"}
              </p>
            </>
          )}
          {state === "slow" && (
            <a
              className="mf-widget-open"
              href={directUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Открыть «{title}» в новой вкладке
            </a>
          )}
        </div>
      </div>

      <p className="mf-widget-note">
        Не загрузилось?{" "}
        <a href={directUrl} target="_blank" rel="noopener noreferrer">
          Открыть «{title}» в новой вкладке
        </a>
      </p>
    </div>
  );
}
