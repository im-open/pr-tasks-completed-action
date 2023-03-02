export interface Task {
  name: string;
  checked: boolean;
}

export const DEFAULT_PATTERN = '^ *- +\\[(?<checked> +|[xX])\\](?<name>.+)$';

export default function get(pattern: RegExp, body?: string): Task[] {
  if (!pattern) throw new TypeError('Missing pattern');
  if (!body?.trim()) {
    return [];
  }

  return [...body.matchAll(pattern)]
    .map(match => ({
      checked: Boolean(match.groups?.checked.trim()),
      name: match.groups?.name.trim()
    }))
    .filter((task): task is Task => Boolean(task.name));
}
