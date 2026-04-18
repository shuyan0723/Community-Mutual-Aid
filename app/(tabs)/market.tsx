import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  Pressable,
} from 'react-native';
import { Colors, FontSizes, Spacing, BorderRadius } from '@/constants/colors';
import { marketCategories, mockMarketItems } from '@/constants/data';
import { ItemCard } from '@/components/market/ItemCard';
import { MarketItem } from '@/types/market';

type FilterType = 'all' | 'sale' | 'free' | 'rent';

export default function MarketScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [searchText, setSearchText] = useState('');

  const filteredItems = mockMarketItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesSearch = !searchText ||
      item.title.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesType && matchesSearch && item.status === 'available';
  });

  const handleItemPress = (item: MarketItem) => {
    console.log('Pressed item:', item.id);
    // TODO: 导航到详情页
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <TextInput
            style={styles.searchInput}
            placeholder="搜索物品..."
            placeholderTextColor={Colors.textLight}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.typeFilters}
          contentContainerStyle={styles.typeFiltersContent}
        >
          {[
            { key: 'all', label: '全部' },
            { key: 'sale', label: '出售' },
            { key: 'free', label: '免费' },
            { key: 'rent', label: '租赁' },
          ].map(type => (
            <Pressable
              key={type.key}
              style={[
                styles.typeFilter,
                filterType === type.key && styles.typeFilterActive,
              ]}
              onPress={() => setFilterType(type.key as FilterType)}
            >
              <Text style={[
                styles.typeFilterText,
                filterType === type.key && styles.typeFilterTextActive,
              ]}>
                {type.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.categories}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContent}
          >
            {marketCategories.map(cat => (
              <Pressable
                key={cat.id}
                style={[
                  styles.categoryItem,
                  selectedCategory === cat.id && styles.categoryItemSelected,
                ]}
                onPress={() => setSelectedCategory(cat.id)}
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
          </ScrollView>
        </View>

        {filteredItems.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyTitle}>暂无物品</Text>
            <Text style={styles.emptyDesc}>换个分类试试</Text>
          </View>
        ) : (
          <View style={styles.itemsGrid}>
            {filteredItems.map(item => (
              <ItemCard
                key={item.id}
                item={item}
                onPress={() => handleItemPress(item)}
              />
            ))}
          </View>
        )}
      </ScrollView>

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
    paddingBottom: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchBar: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    height: 40,
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  searchInput: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.text,
  },
  typeFilters: {
    maxHeight: 40,
  },
  typeFiltersContent: {
    paddingRight: Spacing.sm,
  },
  typeFilter: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.background,
    marginRight: Spacing.sm,
  },
  typeFilterActive: {
    backgroundColor: Colors.primary,
  },
  typeFilterText: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  typeFilterTextActive: {
    color: Colors.surface,
  },
  content: {
    flex: 1,
  },
  categories: {
    paddingVertical: Spacing.sm,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  categoryItem: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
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
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: Spacing.sm,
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
  },
  fabIcon: {
    fontSize: 32,
    color: Colors.surface,
    fontWeight: '300',
  },
});
