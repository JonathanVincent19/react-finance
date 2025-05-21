import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const SPENDING_DATA = [
  { category: 'Food & Drinks', percentage: 35, amount: 'Rp 1.200.000', color: '#007AFF' },
  { category: 'Transportation', percentage: 20, amount: 'Rp 400.000', color: '#34C759' },
  { category: 'Shopping', percentage: 25, amount: 'Rp 750.000', color: '#FF9500' },
  { category: 'Bills', percentage: 20, amount: 'Rp 1.500.000', color: '#FF3B30' },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const MONTHLY_DATA = [2100, 1800, 2300, 1950, 2400, 1850];

export default function Analytics() {
  const maxAmount = Math.max(...MONTHLY_DATA);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analytics</Text>
        <TouchableOpacity onPress={() => {}}>
          <Ionicons name="filter" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Spending Distribution</Text>
          <View style={styles.pieChart}>
            {/* Simple representation of pie chart segments */}
            {SPENDING_DATA.map((item, index) => (
              <View key={index} style={styles.pieChartLegend}>
                <View style={[styles.legendColor, { backgroundColor: item.color }]} />
                <View style={styles.legendText}>
                  <Text style={styles.legendTitle}>{item.category}</Text>
                  <Text style={styles.legendPercentage}>{item.percentage}% • {item.amount}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Monthly Spending Trend</Text>
          <View style={styles.barChart}>
            {MONTHLY_DATA.map((amount, index) => (
              <View key={index} style={styles.barContainer}>
                <View 
                  style={[
                    styles.bar, 
                    { 
                      height: (amount / maxAmount) * 150,
                      backgroundColor: amount === maxAmount ? '#007AFF' : '#E5E5EA'
                    }
                  ]} 
                />
                <Text style={styles.barLabel}>{MONTHS[index]}</Text>
                <Text style={styles.barValue}>Rp {amount}k</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.insightsCard}>
          <Text style={styles.insightsTitle}>Key Insights</Text>
          <View style={styles.insightItem}>
            <Ionicons name="trending-up" size={24} color="#34C759" />
            <Text style={styles.insightText}>Your spending increased by 15% compared to last month</Text>
          </View>
          <View style={styles.insightItem}>
            <Ionicons name="restaurant" size={24} color="#FF9500" />
            <Text style={styles.insightText}>Food & Drinks is your highest spending category</Text>
          </View>
          <View style={styles.insightItem}>
            <Ionicons name="trophy" size={24} color="#007AFF" />
            <Text style={styles.insightText}>You stayed within budget in 4 out of 6 categories</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
  },
  pieChart: {
    marginTop: 10,
  },
  pieChartLegend: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  legendText: {
    flex: 1,
  },
  legendTitle: {
    fontSize: 14,
    color: '#333',
  },
  legendPercentage: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 200,
    paddingTop: 20,
  },
  barContainer: {
    alignItems: 'center',
    width: (width - 80) / 6,
  },
  bar: {
    width: 20,
    borderRadius: 10,
  },
  barLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
  },
  barValue: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
  },
  insightsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  insightsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
  },
}); 