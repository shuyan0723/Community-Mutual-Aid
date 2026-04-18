import { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Pressable,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { Colors, FontSizes, Spacing, BorderRadius } from '@/constants/colors';
import { helpCategories, mockHelpRequests } from '@/constants/data';
import { HelpCard } from '@/components/help/HelpCard';
import { HelpRequest } from '@/types/help';

const CARD_PADDING = 8;

export default function HelpScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filteredRequests = useMemo(() => {
    return mockHelpRequests.filter(item => {
      const matchesCategory = !selectedCategory || item.category === selectedCategory;
      const matchesSearch = !searchText ||
        item.title.toLowerCase().includes(searchText.toLowerCase()) ||
        item.description.toLowerCase().includes(searchText.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchText]);

  const { leftData, rightData } = useMemo(() => {
    const left: HelpRequest[] = [];
    const right: HelpRequest[] = [];
    filteredRequests.forEach((item, index) => {
      if (index % 2 === 0) {
        left.push(item);
      } else {
        right.push(item);
      }
    });
    return { leftData: left, rightData: right };
  }, [filteredRequests]);

  const handleCategoryPress = useCallback((categoryId: string) => {
    setSelectedCategory(prev => (prev === categoryId ? null : categoryId));
  }, []);

  const handleHelpPress = useCallback((item: HelpRequest) => {
    console.log('Pressed help:', item.id);
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.locationBar}>
          <Text style={styles.locationIcon}>📍</Text>
          <Text style={styles.locationText}>幸福小区</Text>
        </View>

        <View style={styles.searchBar}>
          <TextInput
            style={styles.searchInput}
            placeholder="搜索求助..."
            placeholderTextColor={Colors.textLight}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      <View style={styles.categories}>
        <Text style={styles.sectionTitle}>分类</Text>
        <View style={styles.categoryGrid}>
          {helpCategories.map(cat => (
            <Pressable
              key={cat.id}
              style={[
                styles.categoryItem,
                selectedCategory === cat.id && styles.categoryItemSelected,
              ]}
              onPress={() => handleCategoryPress(cat.id)}
            >
              <Text style={styles.categoryIcon}>{cat.icon}</Text>
              <Text style={[
                styles.categoryName,
                selectedCategory === cat.id && styles.categoryNameSelected,
              ]}>
                {cat.name}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>附近求助</Text>
        {selectedCategory && (
          <Pressable onPress={() => setSelectedCategory(null)}>
            <Text style={styles.clearText}>清除筛选</Text>
          </Pressable>
        )}
      </View>

      {filteredRequests.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyTitle}>暂无求助</Text>
            <Text style={styles.emptyDesc}>换个分类试试</Text>
          </View>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.primary}
            />
          }
        >
          <View style={styles.masonryContainer}>
            <View style={styles.column}>
              {leftData.map(item => (
                <View key={item.id} style={styles.cardWrapper}>
                  <HelpCard item={item} onPress={() => handleHelpPress(item)} />
                </View>
              ))}
            </View>
            <View style={styles.column}>
              {rightData.map(item => (
                <View key={item.id} style={styles.cardWrapper}>
                  <HelpCard item={item} onPress={() => handleHelpPress(item)} />
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      )}

      <Pressable style={styles.fab}>
        <Text style={styles.fabIcon}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  locationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  locationIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  locationText: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.text,
    fontWeight: '600',
  },
  searchBar: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    height: 40,
    justifyContent: 'center',
  },
  searchInput: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.text,
  },
  categories: {
    padding: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.bodyLarge,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  categoryItem: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    minWidth: 70,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryItemSelected: {
    backgroundColor: Colors.primary + '15',
    borderColor: Colors.primary,
  },
  categoryIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  categoryName: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textSecondary,
  },
  categoryNameSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  clearText: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.primary,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
  },
  masonryContainer: {
    flexDirection: 'row',
  },
  column: {
    flex: 1,
  },
  cardWrapper: {
    marginBottom: CARD_PADDING,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  emptyTitle: {
    fontSize: FontSizes.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  emptyDesc: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
  },
  fab: {
    position: 'absolute',
    right: Spacing.md,
    bottom: Spacing.xl + 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 100,
  },
  fabIcon: {
    fontSize: 32,
    color: Colors.surface,
    fontWeight: '300',
  },
});
