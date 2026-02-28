import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { COLORS, FONT_REGULAR, FONT_BOLD } from '../constants/theme';

function Header(props) {
  var activeGoals = props.activeGoals;
  var totalGoals = props.totalGoals;

  return (
    <View style={[styles.headerContainer, { backgroundColor: COLORS.primary }]}>
      <View style={styles.headerTop}>
        <View style={styles.headerCenter}>
          <Text style={styles.headerEmoji}>🌿</Text>
          <Text style={styles.headerTitle}>Bloom</Text>
        </View>
        <View style={styles.headerRight}>
          {totalGoals > 0 && (
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeText}>{activeGoals}</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

var styles = StyleSheet.create({
  headerContainer: {
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  headerEmoji: {
    fontSize: 26,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: FONT_BOLD,
    color: '#fff',
  },
  headerRight: {
    width: 40,
    alignItems: 'flex-end',
  },
  headerBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 12,
    minWidth: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  headerBadgeText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: FONT_BOLD,
  },
});

export default Header;
