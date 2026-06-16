import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { brandOrangeGradient, theme } from '@/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

// Category chips. "Featured" is the curated default view (Guardrail #1:
// the feed is the studio's own vetted roster, never empty on day one).
const CATEGORIES = ['Featured', 'Logos', 'Photo', 'Video', '3D', 'Motion'] as const;

// Curated featured roster — placeholder data for the studio's own creatives.
const FEATURED: {
  id: string;
  title: string;
  creative: string;
  category: string;
  price: string;
  icon: IconName;
}[] = [
  {
    id: '1',
    title: 'Brand identity system',
    creative: 'Studio Nirmala',
    category: 'Logos',
    price: 'from Rp 4.5M',
    icon: 'shapes-outline',
  },
  {
    id: '2',
    title: 'Product photography',
    creative: 'Rangga Putra',
    category: 'Photo',
    price: 'from Rp 2M',
    icon: 'camera-outline',
  },
  {
    id: '3',
    title: 'Launch film',
    creative: 'Sinema Kira',
    category: 'Video',
    price: 'from Rp 8M',
    icon: 'videocam-outline',
  },
];

// In-progress project surfaced by the Resume bar.
const RESUME = {
  title: 'Wedding film — Dewi & Arya',
  detail: 'In review · v2',
  icon: 'film-outline' as IconName,
};

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0]);

  return (
    <View style={styles.root}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        {/* Persistent top bar: logo mark + wordmark + (+) + bell */}
        <View style={styles.topBar}>
          <View style={styles.brand}>
            <LinearGradient
              colors={brandOrangeGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.logoMark}>
              <Text style={styles.logoLetter}>B</Text>
            </LinearGradient>
            <Text style={styles.wordmark}>Blend</Text>
          </View>
          <View style={styles.topActions}>
            <TouchableOpacity
              style={styles.iconButton}
              accessibilityLabel="Start a project"
              onPress={() => {}}>
              <Ionicons name="add" size={26} color={theme.colors.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              accessibilityLabel="Notifications"
              onPress={() => {}}>
              <Ionicons
                name="notifications-outline"
                size={22}
                color={theme.colors.textPrimary}
              />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Category chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}>
            {CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <TouchableOpacity
                  key={category}
                  onPress={() => setActiveCategory(category)}
                  style={[styles.chip, active ? styles.chipActive : styles.chipInactive]}>
                  <Text
                    style={[
                      styles.chipLabel,
                      active ? styles.chipLabelActive : styles.chipLabelInactive,
                    ]}>
                    {category}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Resume bar */}
          <TouchableOpacity style={styles.resumeBar} onPress={() => {}}>
            <View style={styles.resumeThumb}>
              <Ionicons name={RESUME.icon} size={22} color={theme.colors.textSecondary} />
            </View>
            <View style={styles.resumeText}>
              <Text style={styles.resumeLabel}>Resume</Text>
              <Text style={styles.resumeTitle} numberOfLines={1}>
                {RESUME.title}
              </Text>
              <Text style={styles.resumeDetail}>{RESUME.detail}</Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={theme.colors.placeholder}
            />
          </TouchableOpacity>

          {/* Featured carousel */}
          <Text style={styles.sectionTitle}>Featured</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carousel}>
            {FEATURED.map((item) => (
              <TouchableOpacity key={item.id} style={styles.card} onPress={() => {}}>
                <View style={styles.cardImage}>
                  <Ionicons
                    name={item.icon}
                    size={40}
                    color={theme.colors.placeholder}
                  />
                </View>
                <Text style={styles.cardTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.cardCreative} numberOfLines={1}>
                  {item.creative}
                </Text>
                <Text style={styles.cardPrice}>{item.price}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Start a project — secondary (outlined) button per §4 */}
          <TouchableOpacity style={styles.startButton} onPress={() => {}}>
            <Ionicons name="add" size={20} color={theme.colors.textPrimary} />
            <Text style={styles.startButtonLabel}>Start a project</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  safeArea: {
    flex: 1,
  },

  // Top bar
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.colors.divider,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  logoMark: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoLetter: {
    color: theme.colors.white,
    fontSize: theme.font.size.title,
    fontWeight: theme.font.weight.bold,
  },
  wordmark: {
    color: theme.colors.textPrimary,
    fontSize: theme.font.size.heading,
    fontWeight: theme.font.weight.bold,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Scroll body
  scrollContent: {
    paddingBottom: theme.spacing.xxl * 2,
  },

  // Category chips
  chipRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
  },
  chip: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: theme.colors.textPrimary,
    borderColor: theme.colors.textPrimary,
  },
  chipInactive: {
    backgroundColor: theme.colors.background,
    borderColor: theme.colors.border,
  },
  chipLabel: {
    fontSize: theme.font.size.body,
    fontWeight: theme.font.weight.medium,
  },
  chipLabelActive: {
    color: theme.colors.white,
  },
  chipLabelInactive: {
    color: theme.colors.textPrimary,
  },

  // Resume bar
  resumeBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginHorizontal: theme.spacing.lg,
    padding: theme.spacing.md,
    borderRadius: theme.radius.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  resumeThumb: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.card - 4,
    backgroundColor: theme.colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resumeText: {
    flex: 1,
    gap: 2,
  },
  resumeLabel: {
    fontSize: theme.font.size.caption,
    fontWeight: theme.font.weight.semibold,
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  resumeTitle: {
    fontSize: theme.font.size.body,
    fontWeight: theme.font.weight.semibold,
    color: theme.colors.textPrimary,
  },
  resumeDetail: {
    fontSize: theme.font.size.small,
    color: theme.colors.textSecondary,
  },

  // Section
  sectionTitle: {
    fontSize: theme.font.size.title,
    fontWeight: theme.font.weight.bold,
    color: theme.colors.textPrimary,
    marginTop: theme.spacing.xxl,
    marginBottom: theme.spacing.md,
    marginHorizontal: theme.spacing.lg,
  },

  // Featured carousel
  carousel: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  card: {
    width: 240,
  },
  cardImage: {
    height: 150,
    borderRadius: theme.radius.card,
    backgroundColor: theme.colors.divider,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  cardTitle: {
    fontSize: theme.font.size.body,
    fontWeight: theme.font.weight.semibold,
    color: theme.colors.textPrimary,
  },
  cardCreative: {
    fontSize: theme.font.size.small,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  cardPrice: {
    fontSize: theme.font.size.small,
    color: theme.colors.textPrimary,
    fontWeight: theme.font.weight.medium,
    marginTop: theme.spacing.xs,
  },

  // Start a project (secondary / outlined)
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xxl,
    marginHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.background,
  },
  startButtonLabel: {
    fontSize: theme.font.size.title,
    fontWeight: theme.font.weight.semibold,
    color: theme.colors.textPrimary,
  },
});
