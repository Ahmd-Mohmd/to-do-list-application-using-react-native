import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { COLORS, FONT_REGULAR, FONT_BOLD } from '../constants/theme';

function FilterTabs(props) {
  var filter = props.filter;
  var onSetFilter = props.onSetFilter;
  var totalGoals = props.totalGoals;
  var activeGoals = props.activeGoals;
  var completedGoals = props.completedGoals;
  var listColor = props.listColor;
  var onClearAll = props.onClearAll;

  if (totalGoals === 0) return null;

  var tabs = [
    { key: 'all', label: 'All', count: totalGoals },
    { key: 'active', label: 'Active', count: activeGoals },
    { key: 'completed', label: 'Done', count: completedGoals },
  ];

  return (
    <View style={styles.filterRow}>
      {tabs.map(function (tab) {
        var isActive = filter === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.filterTab,
              isActive && [styles.filterTabActive, { backgroundColor: listColor + '18', borderColor: listColor }],
            ]}
            onPress={function () { onSetFilter(tab.key); }}
            activeOpacity={0.7}
          >
            <Text style={[styles.filterTabText, isActive && { color: listColor, fontFamily: FONT_BOLD }]}>
              {tab.label}
            </Text>
            <View style={[styles.filterBadge, isActive && { backgroundColor: listColor }]}>
              <Text style={[styles.filterBadgeText, isActive && { color: COLORS.white }]}>{tab.count}</Text>
            </View>
          </TouchableOpacity>
        );
      })}
      {completedGoals > 0 && (
        <TouchableOpacity onPress={onClearAll} style={styles.clearBtn}>
          <Text style={styles.clearBtnText}>Clear</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

var styles = StyleSheet.create({
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 4,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    backgroundColor: COLORS.white,
  },
  filterTabActive: {
    borderWidth: 1.5,
  },
  filterTabText: {
    fontSize: 12,
    fontFamily: FONT_REGULAR,
    color: COLORS.subtleText,
  },
  filterBadge: {
    backgroundColor: COLORS.accent,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
    paddingHorizontal: 4,
  },
  filterBadgeText: {
    fontSize: 10,
    fontFamily: FONT_BOLD,
    color: COLORS.primary,
  },
  clearBtn: {
    marginLeft: 'auto',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  clearBtnText: {
    fontSize: 12,
    fontFamily: FONT_BOLD,
    color: COLORS.red,
  },
});

export default FilterTabs;
