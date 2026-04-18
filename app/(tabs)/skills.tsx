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
import { skillCategories, mockSkills } from '@/constants/data';
import { SkillCard } from '@/components/skills/SkillCard';
import { Skill } from '@/types/skills';

export default function SkillsScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showOnlyFree, setShowOnlyFree] = useState(false);
  const [searchText, setSearchText] = useState('');

  const filteredSkills = mockSkills.filter(skill => {
    const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
    const matchesFree = !showOnlyFree || skill.price === null;
    const matchesSearch = !searchText ||
      skill.name.toLowerCase().includes(searchText.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesFree && matchesSearch;
  });

  const handleSkillPress = (skill: Skill) => {
    console.log('Pressed skill:', skill.id);
    // TODO: 导航到详情页
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.fixedHeader}>
        <View style={styles.header}>
          <View style={styles.searchBar}>
            <TextInput
              style={styles.searchInput}
              placeholder="搜索技能..."
              placeholderTextColor={Colors.textLight}
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>

          <Pressable
            style={[styles.freeFilter, showOnlyFree && styles.freeFilterActive]}
            onPress={() => setShowOnlyFree(!showOnlyFree)}
          >
            <Text style={[styles.freeFilterText, showOnlyFree && styles.freeFilterTextActive]}>
              🔄 仅看可交换
            </Text>
          </Pressable>
        </View>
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
            {skillCategories.map(cat => (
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

        <View style={styles.exchangeSection}>
          <Text style={styles.sectionTitle}>💡 技能交换池</Text>
          <Text style={styles.sectionDesc}>用你的技能交换想学的技能</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.exchangeList}
          >
            <View style={styles.exchangeCard}>
              <Text style={styles.exchangeMy}>我教：英语</Text>
              <Text style={styles.exchangeWant}>换：会做饭</Text>
            </View>
            <View style={styles.exchangeCard}>
              <Text style={styles.exchangeMy}>我教：修电脑</Text>
              <Text style={styles.exchangeWant}>换：会理发</Text>
            </View>
            <View style={styles.exchangeCard}>
              <Text style={styles.exchangeMy}>我教：弹吉他</Text>
              <Text style={styles.exchangeWant}>换：健身指导</Text>
            </View>
          </ScrollView>
        </View>

        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>
            附近技能达人
            {selectedCategory !== 'all' && (
              <Text style={styles.clearText}> (清除筛选)</Text>
            )}
          </Text>

          {filteredSkills.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={styles.emptyTitle}>暂无技能</Text>
              <Text style={styles.emptyDesc}>换个分类试试</Text>
            </View>
          ) : (
            filteredSkills.map(skill => (
              <SkillCard
                key={skill.id}
                skill={skill}
                onPress={() => handleSkillPress(skill)}
              />
            ))
          )}
        </View>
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
  fixedHeader: {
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
  freeFilter: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  freeFilterActive: {
    backgroundColor: Colors.secondary + '20',
    borderColor: Colors.secondary,
  },
  freeFilterText: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
  },
  freeFilterTextActive: {
    color: Colors.secondary,
    fontWeight: '600',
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
  exchangeSection: {
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    marginTop: Spacing.sm,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Colors.border,
  },
  sectionTitle: {
    fontSize: FontSizes.bodyLarge,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  sectionDesc: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  clearText: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.primary,
    fontWeight: 'normal',
  },
  exchangeList: {
    gap: Spacing.sm,
  },
  exchangeCard: {
    backgroundColor: Colors.secondary + '15',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    minWidth: 140,
  },
  exchangeMy: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  exchangeWant: {
    fontSize: FontSizes.bodySmall,
    color: Colors.secondary,
  },
  listSection: {
    padding: Spacing.md,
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
