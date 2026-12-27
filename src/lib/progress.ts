export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

type Options = {
  /** Percentage already done when tracking starts. */
  from: number;
  /** The longest to wait for the tasks, in milliseconds. */
  limit: number;
  onProgress: (percent: number) => void;
};

/**
 * Reports real loading progress as each task settles, and always ends at 100.
 * The tasks are optional extras (fonts, 3D stars), so one that fails still counts as finished.
 */
export async function trackProgress(tasks: Promise<unknown>[], { from, limit, onProgress }: Options) {
  let finished = 0;
  let open = true;
  onProgress(from);
  const tracked = tasks.map((task) =>
    task
      .catch(() => undefined)
      .then(() => {
        finished += 1;
        if (open) onProgress(Math.round(from + ((100 - from) * finished) / (tasks.length + 1)));
      }),
  );
  await Promise.race([Promise.all(tracked), wait(limit)]);
  open = false;
  onProgress(100);
}
