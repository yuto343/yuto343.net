import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";

const TIMELINE_COLLECTIONS = [
  "event",
  "career",
  "development",
  "writing",
] as const;

type TimelineCollection = (typeof TIMELINE_COLLECTIONS)[number];
export type TimelineEntry = CollectionEntry<TimelineCollection>;

// 本番ビルドでは draft: true の項目を除く。開発サーバー（astro dev）では
// 公開前の確認のために下書きも返す。
const isVisible = ({ data }: TimelineEntry) =>
  !import.meta.env.PROD || !data.draft;

export async function getTimelineEntries(
  collection: TimelineCollection
): Promise<TimelineEntry[]> {
  const entries: TimelineEntry[] = await getCollection(collection);
  return entries.filter(isVisible);
}

export async function getAllTimelineEntries(): Promise<TimelineEntry[]> {
  const entries = await Promise.all(TIMELINE_COLLECTIONS.map(getTimelineEntries));
  return entries.flat();
}
