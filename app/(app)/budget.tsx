import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const BUDGET_CATEGORIES = [
  { id: '1', title: 'Food & Drinks', budget: 'Rp 2.000.000', spent: 'Rp 1.200.000', icon: 'restaurant' },
  { id: '2', title: 'Transportation', budget: 'Rp 800.000', spent: 'Rp 400.000', icon: 'bus' },
  { id: '3', title: 'Shopping', budget: 'Rp 1.000.000', spent: 'Rp 750.000', icon: 'cart' },
  { id: '4', title: 'Bills', budget: 'Rp 1.500.000', spent: 'Rp 1.500.000', icon: 'receipt' },
];

export default function Budget() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Budget</Text>
        <TouchableOpacity onPress={() => {}}>
          <Ionicons name="add" size={24} color="#007AFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Monthly Budget</Text>
          <Text style={styles.summaryAmount}>Rp 5.300.000</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '73%' }]} />
          </View>
          <Text style={styles.summarySpent}>Rp 3.850.000 spent</Text>
        </View>

        <Text style={styles.sectionTitle}>Budget Categories</Text>
        {BUDGET_CATEGORIES.map((category) => (
          <View key={category.id} style={styles.categoryItem}>
            <View style={styles.categoryHeader}>
              <View style={styles.categoryLeft}>
                <View style={styles.categoryIcon}>
                  <Ionicons name={category.icon as keyof typeof Ionicons.glyphMap} size={20} color="#007AFF" />
                </View>
                <Text style={styles.categoryTitle}>{category.title}</Text>
              </View>
              <TouchableOpacity>
                <Ionicons name="ellipsis-horizontal" size={20} color="#666" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.budgetInfo}>
              <Text style={styles.budgetAmount}>{category.budget}</Text>
              <Text style={styles.spentAmount}>{category.spent}</Text>
            </View>
            
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${(parseInt(category.spent.replace(/[^0-9]/g, '')) / 
                            parseInt(category.budget.replace(/[^0-9]/g, ''))) * 100}%` 
                  }
                ]} 
              />
            </View>
          </View>
        ))}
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
  summary: {
    backgroundColor: '#007AFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 30,
  },
  summaryTitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.8,
  },
  summaryAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 8,
  },
  summarySpent: {
    fontSize: 14,
    color: '#fff',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  categoryItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#f0f8ff',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  budgetInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  budgetAmount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  spentAmount: {
    fontSize: 14,
    color: '#666',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 3,
  },
}); 