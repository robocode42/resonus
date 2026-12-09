/**
 * Artist card for grids and carousels: round photo with the name below,
 * centered. The twin of `AlbumCard`, which already existed; artists were
 * previously drawn by hand on each screen.
 */
import { Link } from 'expo-router';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COVER, coverArtUrl, type Artist } from '@/api/data';
import { fontSize, lineHeight, spacing, themed, useTheme } from '@/theme';
import { haptic } from '@/lib/haptics';
import { bump } from '@/lib/perfLog';
import { openArtistMenu } from './ArtistMenuSheet';
import { Cover } from './Cover';
import { ExternalBadge } from './ExternalBadge';

interface Props {
  artist: Artist;
  width?: number;
}

export const ArtistCard = memo(function ArtistCard({ artist, width = 150 }: Props) {
  bump('render · ArtistCard');
  // Memoised, so it has to ask for a repaint on a theme change itself.
  useTheme();
  const cover = coverArtUrl(artist.coverArt ?? artist.id, COVER.card);

  return (
    <Link href={`/artist/${artist.id}`} asChild>
      {/* expo-router merges the Link style into this child; it must be a
          single object, not an array, so we flatten it. */}
      <Pressable
        style={StyleSheet.flatten([styles.container, { width }])}
        onLongPress={() => {
          haptic('light');
          openArtistMenu(artist);
        }}
      >
        <Cover uri={cover} size={width} rounded />
        {/* The cloud rides along with the name, and a name long enough to be
            cut gives way to it instead (the name's `flexShrink`). */}
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {artist.name}
          </Text>
          <ExternalBadge isExternal={artist.isExternal} />
        </View>
      </Pressable>
    </Link>
  );
});

const styles = themed((colors) => ({
  container: { gap: spacing.xs, alignItems: 'center' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  name: {
    color: colors.text,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
    fontWeight: '500',
    marginTop: spacing.xs,
    textAlign: 'center',
    // Gives way to the badge instead of pushing it off the card.
    flexShrink: 1,
  },
}));
