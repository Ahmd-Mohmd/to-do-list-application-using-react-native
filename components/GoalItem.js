import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { COLORS, FONT_REGULAR, FONT_BOLD } from '../constants/theme';

function GoalItem(props) {
  var item = props.item;
  var listColor = props.listColor;
  var onToggle = props.onToggle;
  var onEdit = props.onEdit;
  var onDelete = props.onDelete;

  return (
    <View style={[styles.goalItem, item.completed && styles.goalItemCompleted]}>
      {/* Checkbox */}
      <TouchableOpacity
        onPress={function () { onToggle(item.id); }}
        style={[
          styles.checkbox,
          item.completed && [styles.checkboxDone, { backgroundColor: listColor, borderColor: listColor }],
        ]}
        activeOpacity={0.7}
      >
        {item.completed && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      {/* Goal Content */}
      <View style={styles.goalContent}>
        <Text style={[styles.goalText, item.completed && styles.goalTextCompleted]}>
          {item.text}
        </Text>
        <Text style={styles.goalTime}>
          {item.completed ? '✅ Completed' : '🕐 ' + item.createdAt}
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.goalActions}>
        <TouchableOpacity
          style={[styles.actionBtn, styles.editBtn]}
          onPress={function () { onEdit(item.id, item.text); }}
          activeOpacity={0.7}
        >
          <Text style={styles.editBtnText}>✏️</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.deleteBtn]}
          onPress={function () { onDelete(item.id); }}
          activeOpacity={0.7}
        >
          <Text style={styles.deleteBtnText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

var styles = StyleSheet.create({
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  goalItemCompleted: {
    backgroundColor: COLORS.completedBg,
    borderColor: COLORS.accent,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2.5,
    borderColor: COLORS.light,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  checkboxDone: {
    borderWidth: 0,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: 15,
    fontFamily: FONT_BOLD,
  },
  goalContent: {
    flex: 1,
  },
  goalText: {
    fontSize: 14,
    color: COLORS.dark,
    fontFamily: FONT_BOLD,
    lineHeight: 20,
  },
  goalTextCompleted: {
    textDecorationLine: 'line-through',
    color: COLORS.secondary,
    fontFamily: FONT_REGULAR,
  },
  goalTime: {
    fontSize: 11,
    color: COLORS.secondary,
    marginTop: 3,
    fontFamily: FONT_REGULAR,
  },
  goalActions: {
    flexDirection: 'row',
    marginLeft: 8,
    gap: 6,
  },
  actionBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBtn: {
    backgroundColor: '#EEF5E8',
    borderWidth: 1,
    borderColor: COLORS.light,
  },
  editBtnText: {
    fontSize: 15,
  },
  deleteBtn: {
    backgroundColor: COLORS.deleteBg,
    borderWidth: 1,
    borderColor: COLORS.deleteBorder,
  },
  deleteBtnText: {
    fontSize: 15,
  },
});

export default GoalItem;
