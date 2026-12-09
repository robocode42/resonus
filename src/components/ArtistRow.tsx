/**
 * Artist row for lists: small round photo, name, and album count. The
 * list-mode sibling of `ArtistCard`; until now it only existed loose inside
 * the Library.
 */
import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { COVER, coverArtUrl, type Artist } from '@/api/data';
import { usePressFeedback } from '@/hooks/usePressFeedback';
import { haptic } from '@/lib/haptics';
import { albumsLabel } from '@/i18n';
import { useSettings } from '@/store/settings';
import { fontSize, spacing, themed } from '@/theme';
import { bump } from '@/lib/perfLog';
import { openArtistMenu } from './ArtistMenuSheet';
import { Cover } from './Cover';
import { ExternalBadge } from './ExternalBadge';

export function ArtistRow({ artist, sub }: { artist: Artist; sub?: string }) {
  const coverSize = useSettings((s) => (s.listDensity === 'compact' ? 44 : 56));
  bump('render · ArtistRow');
  const lang = useSettings((s) => s.language);
  const press = usePressFeedback();
  // The fade sits outside the Link: its child is handed to a `Slot`, which
  // refuses an array of styles, and an animated one cannot be flattened into
  // the single object it wants.
  return (
    <Animated.View style={press.style}>
      <Link href={`/artist/${artist.id}`} asChild>
        <Pressable
          style={styles.row}
          onPressIn={press.onPressIn}
          onPressOut={press.onPressOut}
          onLongPress={() => {
            haptic('light');
            openArtistMenu(artist);
          }}
        >
          <Cover uri={coverArtUrl(artist.coverArt ?? artist.id, COVER.thumb)} size={coverSize} rounded />
          <View style={styles.info}>
            {/* The cloud rides along with the name, and a name long enough to
                be cut gives way to it instead (the name's `flexShrink`). */}
            <View style={styles.nameRow}>
              <Text style={styles.name} numberOfLines={1}>
                {artist.name}
              </Text>
              <ExternalBadge isExternal={artist.isExternal} />
            </View>
            <Text style={styles.sub}>{sub ?? albumsLabel(artist.albumCount ?? 0, lang)}</Text>
          </View>
        </Pressable>
      </Link>
    </Animated.View>
  );
}

const styles = themed((colors) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  info: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  // `flexShrink` so a long name gives way to the badge instead of pushing it
  // off the row.
  name: { color: colors.text, fontSize: fontSize.md, fontWeight: '500', flexShrink: 1 },
  sub: { color: colors.textSecondary, fontSize: fontSize.xs, marginTop: 2 },
}));
