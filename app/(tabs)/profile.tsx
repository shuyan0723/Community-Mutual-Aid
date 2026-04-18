import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { Colors, FontSizes, Spacing, BorderRadius } from '@/constants/colors';
import { currentUser } from '@/constants/data';
import { Card } from '@/components/common/Card';
import { Avatar } from '@/components/common/Avatar';

export default function ProfileScreen() {
  const menuItems = [
    { icon: '📜', title: '我的求助', count: 3 },
    { icon: '🤝', title: '我的帮助', count: 12 },
    { icon: '🏪', title: '我的发布', count: 5 },
    { icon: '⭐', title: '收藏的技能', count: 8 },
    { icon: '🎁', title: '我的奖励', count: 2 },
    { icon: '🔔', title: '消息通知', count: 5 },
    { icon: '⚙️', title: '设置', count: null },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Avatar uri={currentUser.avatar} size={80} borderColor={Colors.surface} />
          <Pressable style={styles.editButton}>
            <Text style={styles.editButtonText}>编辑</Text>
          </Pressable>
        </View>

        <Text style={styles.name}>{currentUser.name}</Text>
        <Text style={styles.location}>
          📍 {currentUser.community} {currentUser.building}
        </Text>
        <Text style={styles.joinDate}>加入于 {currentUser.joinDate}</Text>

        <View style={styles.creditBox}>
          <Text style={styles.creditLabel}>信用分</Text>
          <Text style={styles.creditValue}>{currentUser.creditScore}</Text>
          <Text style={styles.creditLevel}>良好</Text>
        </View>
      </View>

      <View style={styles.statsSection}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{currentUser.stats.helpedCount}</Text>
          <Text style={styles.statLabel}>帮助</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{currentUser.stats.thankCount}</Text>
          <Text style={styles.statLabel}>感谢</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{currentUser.stats.soldCount}</Text>
          <Text style={styles.statLabel}>出售</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{currentUser.stats.exchangeCount}</Text>
          <Text style={styles.statLabel}>交换</Text>
        </View>
      </View>

      <View style={styles.badgesSection}>
        <Text style={styles.sectionTitle}>🏆 我的徽章</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.badgesList}
        >
          {currentUser.badges.map(badge => (
            <Card key={badge.id} padding={Spacing.md} style={styles.badgeCard}>
              <Text style={styles.badgeIcon}>{badge.icon}</Text>
              <Text style={styles.badgeName}>{badge.name}</Text>
              <Text style={styles.badgeDesc}>{badge.description}</Text>
            </Card>
          ))}
          <Card padding={Spacing.md} style={[styles.badgeCard, styles.badgeLocked]}>
            <Text style={styles.badgeIcon}>🔒</Text>
            <Text style={styles.badgeName}>待解锁</Text>
            <Text style={styles.badgeDesc}>继续努力</Text>
          </Card>
        </ScrollView>
      </View>

      <View style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <Card key={index} padding={Spacing.md} style={styles.menuItem}>
            <View style={styles.menuLeft}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuTitle}>{item.title}</Text>
            </View>
            <View style={styles.menuRight}>
              {item.count !== null && (
                <View style={styles.badgeCount}>
                  <Text style={styles.badgeCountText}>{item.count}</Text>
                </View>
              )}
              <Text style={styles.menuArrow}>›</Text>
            </View>
          </Card>
        ))}
      </View>

      <Pressable style={styles.inviteButton}>
        <Text style={styles.inviteIcon}>🎁</Text>
        <Text style={styles.inviteText}>邀请邻居，获得奖励</Text>
      </Pressable>

      <View style={styles.footer}>
        <Text style={styles.footerText}>NeighborHelp v1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.surface,
    alignItems: 'center',
    padding: Spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: -10,
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.md,
  },
  editButtonText: {
    fontSize: FontSizes.bodySmall,
    color: Colors.surface,
    fontWeight: '600',
  },
  name: {
    fontSize: FontSizes.headingMedium,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  location: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  joinDate: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textLight,
    marginBottom: Spacing.md,
  },
  creditBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.verified + '15',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  creditLabel: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
  },
  creditValue: {
    fontSize: FontSizes.headingSmall,
    fontWeight: 'bold',
    color: Colors.verified,
  },
  creditLevel: {
    fontSize: FontSizes.bodySmall,
    color: Colors.verified,
  },
  statsSection: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSizes.headingMedium,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  badgesSection: {
    padding: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.bodyLarge,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  badgesList: {
    gap: Spacing.sm,
  },
  badgeCard: {
    width: 120,
    alignItems: 'center',
  },
  badgeLocked: {
    opacity: 0.6,
  },
  badgeIcon: {
    fontSize: 32,
    marginBottom: Spacing.xs,
  },
  badgeName: {
    fontSize: FontSizes.bodyMedium,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
  },
  badgeDesc: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  menuSection: {
    padding: Spacing.md,
    paddingTop: 0,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: Spacing.md,
  },
  menuTitle: {
    fontSize: FontSizes.bodyLarge,
    color: Colors.text,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeCount: {
    backgroundColor: Colors.danger,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 10,
    marginRight: Spacing.sm,
  },
  badgeCountText: {
    fontSize: FontSizes.bodySmall,
    color: Colors.surface,
    fontWeight: '600',
  },
  menuArrow: {
    fontSize: 24,
    color: Colors.textLight,
  },
  inviteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary + '15',
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
  },
  inviteIcon: {
    fontSize: 20,
    marginRight: Spacing.sm,
  },
  inviteText: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.primary,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    padding: Spacing.md,
  },
  footerText: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textLight,
  },
});
