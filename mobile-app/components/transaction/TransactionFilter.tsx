import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/Colors';
import { TransactionType } from '../../types';

interface TransactionFilterProps {
  onFilterChange: (type: TransactionType | 'ALL') => void;
}

export const TransactionFilter: React.FC<TransactionFilterProps> = ({
  onFilterChange,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<TransactionType | 'ALL'>('ALL');

  const filters: Array<{ value: TransactionType | 'ALL'; label: string }> = [
    { value: 'ALL', label: 'Wszystkie' },
    { value: 'DEPOSIT', label: 'Zasilenia' },
    { value: 'BUY', label: 'Kupno' },
    { value: 'SELL', label: 'Sprzedaż' },
  ];

  const handleFilterPress = (filter: TransactionType | 'ALL') => {
    setSelectedFilter(filter);
    onFilterChange(filter);
  };

  return (
    <View style={styles.container}>
      {filters.map((filter) => (
        <TouchableOpacity
          key={filter.value}
          style={[
            styles.filterButton,
            selectedFilter === filter.value && styles.filterButtonActive,
          ]}
          onPress={() => handleFilterPress(filter.value)}
        >
          <Text
            style={[
              styles.filterText,
              selectedFilter === filter.value && styles.filterTextActive,
            ]}
          >
            {filter.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  filterButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: Colors.light.card,
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: Colors.light.primary,
  },
  filterText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});