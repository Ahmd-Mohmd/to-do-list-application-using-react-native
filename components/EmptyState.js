import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_REGULAR, FONT_BOLD } from '../constants/theme';

function EmptyState(props) {
  var totalGoals = props.totalGoals;
  var filter = props.filter;

  var emoji;
  var title;
  var subtitle;

  if (totalGoals === 0) {
    emoji = '🌱';
    title = 'No tasks yet';
    subtitle = 'Add your first task above';
  } else if (filter === 'active') {
    emoji = '🎉';
    title = 'All caught up!';
    subtitle = 'Great job finishing everything!';
  } else {
    emoji = '📭';
    title = 'No completed tasks';
    subtitle = 'Complete tasks to see them here';
  }

  return (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyEmoji}>{emoji}</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptySubtitle}>{subtitle}</Text>
    </View>
  );
}

var styles = StyleSheet.create({
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyEmoji: {
    fontSize: 52,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: FONT_BOLD,
    color: COLORS.primary,
  },
  emptySubtitle: {
    fontSize: 13,
    color: COLORS.secondary,
    marginTop: 6,
    fontFamily: FONT_REGULAR,
    textAlign: 'center',
  },
});

export default EmptyState;
