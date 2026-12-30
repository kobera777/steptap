"use client";

import { useEffect, useRef } from "react";
import {
  mobifitness,
  mobifitnessWidgets,
  type MobifitnessWidgetType,
} from "@/data/mobifitness";
import "./mobifitness-widget.css";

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

    host.append(container, script);
    return () => host.replaceChildren();
  }, [type, suffix]);

  return (
    <div className="mf-widget">
      <div ref={hostRef} className="mf-widget-host" />
      <p className="mf-widget-note">
        Не загрузилось?{" "}
        <a href={directUrl} target="_blank" rel="noopener noreferrer">
          Открыть «{title}» в новой вкладке
        </a>
      </p>
    </div>
  );
}
