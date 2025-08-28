import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

export default function LeaderboardScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.backArrow}>←</Text>
        <Text style={styles.headerTitle}>Leaderboard</Text>
      </View>

      {/* Summer Shopping Spree Card */}
      <View style={styles.summerCard}>
        <Text style={styles.summerTitle}>Summer Shopping Spree</Text>
        <Text style={styles.summerDate}>📅 April 1, 2025 - April 30, 2025</Text>
        <View style={styles.summerBottomRow}>
          <View style={styles.prizeBox}>
            <Text style={styles.prizeText}>Top Prize: iPhone 15 Pro</Text>
          </View>
          <View>
            <Text style={styles.remainingText}>Remaining</Text>
            <Text style={styles.remainingDays}>12 days</Text>
          </View>
        </View>
      </View>

      {/* Your Current Rank Card */}
      <View style={styles.rankCard}>
        <View style={styles.rankHeader}>
          <Text style={styles.rankHeaderText}>Your Current Rank</Text>
          <View style={styles.rankBadge}>
            <Text style={styles.rankBadgeText}>Rank 15</Text>
          </View>
        </View>

        <View style={styles.userInfo}>
          <View style={styles.avatarPlaceholder} />
          <View>
            <Text style={styles.userName}>John Smith</Text>
            <Text style={styles.userPoints}>3,200 points</Text>
          </View>
        </View>

        <View style={styles.nextRankRow}>
          <Text style={styles.nextRankText}>Next Rank: </Text>
          <Text style={styles.nextRankNumber}>#14</Text>
          <Text style={styles.nextRankPoints}> ↑ 300 points needed</Text>
        </View>

        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBarFill, { flex: 3200 }]} />
          <View style={[styles.progressBarEmpty, { flex: 3500 - 3200 }]} />
        </View>
        <View style={styles.progressLabelsRow}>
          <Text style={styles.progressLabel}>3,200 points</Text>
          <Text style={styles.progressLabel}>3,500 points</Text>
        </View>

        <View style={styles.nextRankUser}>
          <View style={styles.rankNumberCircle}>
            <Text style={styles.rankNumberText}>14</Text>
          </View>
          <View>
            <Text style={styles.nextRankUserName}>Alex Johnson</Text>
            <Text style={styles.nextRankUserPoints}>3,500 points</Text>
          </View>
        </View>
      </View>

      {/* Top Performers Podium */}
      <Text style={styles.sectionTitle}>Top Performers</Text>
      <View style={styles.podiumRow}>
        <View style={styles.podiumItem}>
          <View style={[styles.podiumCircle, { borderColor: "#B0B6C1" }]} />
          <Text style={styles.podiumName}>Alex Johnson</Text>
          <Text style={styles.podiumPoints}>29,800</Text>
          <View style={[styles.podiumBlock, { backgroundColor: "#94A0BA" }]}>
            <Text style={styles.podiumBlockText}>#2</Text>
          </View>
        </View>
        <View style={styles.podiumItem}>
          <View style={[styles.podiumCircle, { borderColor: "#F4C150" }]} />
          <View style={styles.crownCircle}>
            <Text style={styles.crownText}>👑</Text>
            <View style={styles.podiumNumberCircleGold}>
              <Text style={styles.podiumNumberTextGold}>1</Text>
            </View>
          </View>
          <Text style={styles.podiumName}>Alex Johnson</Text>
          <Text style={styles.podiumPoints}>32,500</Text>
          <View style={[styles.podiumBlock, { backgroundColor: "#EFB300" }]}>
            <Text style={styles.podiumBlockText}>#1</Text>
          </View>
        </View>
        <View style={styles.podiumItem}>
          <View style={[styles.podiumCircle, { borderColor: "#D98A2D" }]} />
          <Text style={styles.podiumName}>Alex Johnson</Text>
          <Text style={styles.podiumPoints}>29,800</Text>
          <View style={[styles.podiumBlock, { backgroundColor: "#C17823" }]}>
            <Text style={styles.podiumBlockText}>#3</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsRow}>
        <TouchableOpacity style={[styles.tabButton, styles.activeTab]}>
          <Text style={styles.activeTabText}>This Month</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabButton}>
          <Text style={styles.tabText}>All Time</Text>
        </TouchableOpacity>
      </View>

      {/* Top Performers List */}
      <Text style={styles.sectionTitle}>
        Top Performers <Text style={styles.participantText}>1000 participant</Text>
      </Text>

      {[1,2,3,4,5,6,7].map((rank) => (
        <View key={rank} style={styles.listItem}>
          <View style={styles.rankCircle}>
            <Text style={styles.rankCircleText}>{rank}</Text>
          </View>
          <View style={styles.avatarPlaceholderSmall} />
          <View style={{ flex: 1, marginLeft: 8 }}>
            <Text style={styles.listUserName}>Alex Johnson</Text>
            <Text style={styles.listUserPoints}>32,500 points</Text>
          </View>
          {rank === 1 && (
            <View style={[styles.medalBadge, { backgroundColor: "#FFD93B" }]}>
              <Text style={styles.medalText}>Gold</Text>
            </View>
          )}
          {rank === 2 && (
            <View style={[styles.medalBadge, { backgroundColor: "#A4AAB0" }]}>
              <Text style={styles.medalText}>Silver</Text>
            </View>
          )}
          {rank === 3 && (
            <View style={[styles.medalBadge, { backgroundColor: "#CEAE6A" }]}>
              <Text style={styles.medalText}>Bronze</Text>
            </View>
          )}
        </View>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
    paddingHorizontal: 12,
  },
  header: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  backArrow: {
    fontSize: 20,
    fontWeight: "700",
    marginRight: 12,
  },
  headerTitle: {
    fontWeight: "700",
    fontSize: 17,
  },
  summerCard: {
    backgroundColor: "#5745C1",
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },
  summerTitle: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 8,
  },
  summerDate: {
    color: "#c1c1ee",
    marginBottom: 14,
  },
  summerBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  prizeBox: {
    backgroundColor: "#8272F3",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 18,
  },
  prizeText: {
    color: "white",
    fontWeight: "600",
    fontSize: 13,
  },
  remainingText: {
    color: "#B2A8E8",
    fontSize: 12,
  },
  remainingDays: {
    color: "white",
    fontWeight: "600",
    fontSize: 15,
    marginTop: 4,
  },
  rankCard: {
    backgroundColor: "#704DF5",
    borderRadius: 10,
    padding: 16,
    marginBottom: 20,
  },
  rankHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rankHeaderText: {
    fontWeight: "700",
    color: "white",
  },
  rankBadge: {
    backgroundColor: "#8363FC",
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  rankBadgeText: {
    fontWeight: "700",
    fontSize: 13,
    color: "white",
  },
  userInfo: {
    flexDirection: "row",
    marginTop: 14,
    marginBottom: 10,
    alignItems: "center",
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#C0C0C0",
    marginRight: 14,
  },
  userName: {
    fontWeight: "700",
    fontSize: 18,
    color: "white",
  },
  userPoints: {
    color: "#E5DDF5",
  },
  nextRankRow: {
    flexDirection: "row",
    marginBottom: 8,
  },
  nextRankText: {
    color: "#B5B3E9",
  },
  nextRankNumber: {
    fontWeight: "700",
    color: "white",
  },
  nextRankPoints: {
    color: "#5F52B5",
  },
  progressBarContainer: {
    flexDirection: "row",
    height: 5,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 6,
  },
  progressBarFill: {
    backgroundColor: "#9C7CF6",
  },
  progressBarEmpty: {
    backgroundColor: "#F2ECFF",
  },
  progressLabelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressLabel: {
    color: "white",
    fontSize: 12,
  },
  nextRankUser: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },
  rankNumberCircle: {
    backgroundColor: "#EEF1F5",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  rankNumberText: {
    fontWeight: "700",
    color: "#7B88A4",
  },
  nextRankUserName: {
    fontWeight: "700",
  },
  nextRankUserPoints: {
    color: "#9C9C9C",
  },
  sectionTitle: {
    fontWeight: "700",
    fontSize: 17,
    marginBottom: 14,
  },
  podiumRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  podiumItem: {
    alignItems: "center",
    flex: 1,
  },
  podiumCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    marginBottom: 6,
    backgroundColor: "#F4F5F7",
  },
  podiumName: {
    fontWeight: "700",
    fontSize: 14,
  },
  podiumPoints: {
    fontSize: 12,
    marginBottom: 6,
  },
  podiumBlock: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  podiumBlockText: {
    fontWeight: "700",
    color: "white",
    fontSize: 16,
  },
  crownCircle: {
    position: "absolute",
    top: -28,
    left: 20,
    zIndex: 10,
  },
  crownText: {
    fontSize: 18,
  },
  podiumNumberCircleGold: {
    position: "absolute",
    backgroundColor: "#FFD93B",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    top: 18,
    left: 8,
  },
  podiumNumberTextGold: {
    fontWeight: "700",
  },
  tabsRow: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    marginBottom: 18,
    overflow: "hidden",
    alignSelf: "center",
    width: "60%",
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#fff",
  },
  tabText: {
    fontWeight: "700",
    color: "#A3A3A3",
  },
  activeTabText: {
    fontWeight: "700",
    color: "#3B3B3B",
  },
  participantText: {
    fontWeight: "400",
    fontSize: 14,
    color: "#716F8E",
  },
  listItem: {
    backgroundColor: "#F8F8F9",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 10,
  },
  rankCircle: {
    backgroundColor: "#D8D8D8",
    borderRadius: 16,
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  rankCircleText: {
    fontWeight: "700",
  },
  avatarPlaceholderSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#C0C0C0",
    marginLeft: 8,
  },
  listUserName: {
    fontWeight: "700",
    fontSize: 15,
  },
  listUserPoints: {
    fontSize: 12,
    color: "#666",
  },
  medalBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  medalText: {
    color: "#3B3B3B",
    fontWeight: "700",
  },
});
