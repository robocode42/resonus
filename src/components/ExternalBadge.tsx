/**
 * The little cloud next to a title: this entry is not in the library.
 *
 * A proxy (Octo-Fiesta, sonicpipe) streams entries from music providers the
 * library does not own, and merges them into the lists search and an enriched
 * album produce. The mark is what tells the two apart while a list mixes
 * them: the entry plays, but it is not yours, and it can be gone tomorrow.
 *
 * Only the external case gets a badge, and nothing at all is the default: an
 * entry the server does not mark is in the library, which is every entry
 * before a proxy merged providers into the lists and every server that knows
 * nothing of the field.
 *
 * Always on, with no switch of its own, unlike the E badge: the E answers a
 * preference (whether to read advisories out), while this answers a fact
 * about the entry, and a list that hid the fact would answer the question
 * wrongly rather than neutrally.
 */
import Icon from '@/components/Icon';
import { useT } from '@/i18n';
import { useTheme } from '@/theme';

export function ExternalBadge({ isExternal }: { isExternal?: boolean }) {
  const t = useT();
  // The live palette, subscribed: the badge carries the colour as a prop, so
  // the row's own theme subscription does not reach it, and a theme change
  // would otherwise leave the cloud in the appearance it was drawn in.
  const { textMuted } = useTheme();
  // Strictly true: the field is a JSON boolean wherever a proxy sends it at
  // all, and absent or false both mean the entry is in the library.
  if (isExternal !== true) return null;
  return (
    <Icon
      name="cloud-outline"
      size={13}
      color={textMuted}
      accessibilityLabel={t('Not in your library')}
    />
  );
}