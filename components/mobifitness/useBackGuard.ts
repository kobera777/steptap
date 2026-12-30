import { useEffect } from "react";

/** Как часто проверяем, не добавил ли виджет записи в историю. */
const POLL_MS = 250;

type NavigationLike = {
  currentEntry: { index: number } | null;
  entries(): { key: string }[];
  traverseTo(key: string): { committed: Promise<unknown>; finished: Promise<unknown> };
};

/**
 * Чтобы кнопка «Назад» уводила со страницы с первого раза.
 *
 * Виджет внутри iframe сам переходит на «#recovery» → «#/recovery», и эти
 * переходы попадают в общую историю вкладки. «Назад» возвращает iframe на
 * «#recovery», а он тут же снова идёт вперёд — посетитель застревает.
 *
 * Поэтому после переходов виджета кладём в историю свою запись. «Назад» с неё
 * вызывает popstate уже на нашей странице, и мы уходим сразу на предыдущую.
 */
export function useBackGuard() {
  useEffect(() => {
    const nav = (window as unknown as { navigation?: NavigationLike }).navigation;
    const pageIndex = nav?.currentEntry?.index ?? -1;
    const startLength = window.history.length;

    let knownLength = startLength;
    let seenLength = startLength;
    let guard = 0;

    const timer = window.setInterval(() => {
      const length = window.history.length;
      // Ждём, пока виджет закончит серию переходов.
      const settled = length === seenLength;
      seenLength = length;
      if (!settled || length === knownLength) return;

      guard += 1;
      window.history.pushState({ mfGuard: guard }, "");
      knownLength = seenLength = window.history.length;
    }, POLL_MS);

    const onPopState = (event: PopStateEvent) => {
      if (guard === 0 || event.state?.mfGuard === guard) return;

      const previous = pageIndex > 0 ? nav?.entries()[pageIndex - 1] : undefined;
      if (nav && previous) {
        const { committed, finished } = nav.traverseTo(previous.key);
        committed.catch(() => {});
        finished.catch(() => {});
      } else {
        window.history.go(startLength - knownLength);
      }
    };

    window.addEventListener("popstate", onPopState);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);
}
