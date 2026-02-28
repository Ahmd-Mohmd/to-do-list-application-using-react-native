import React from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, Text, Platform } from 'react-native';
import { COLORS, FONT_REGULAR, FONT_BOLD } from '../constants/theme';

function GoalInput(props) {
  var enteredGoal = props.enteredGoal;
  var onChangeText = props.onChangeText;
  var onAddGoal = props.onAddGoal;
  var listName = props.listName;
  var listColor = props.listColor;

  return (
    <View style={styles.inputContainer}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.textInput}
          placeholder={'Add a task to ' + listName + '...'}
          placeholderTextColor={COLORS.secondary}
          onChangeText={onChangeText}
          value={enteredGoal}
          onSubmitEditing={onAddGoal}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: listColor }]}
          onPress={onAddGoal}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonIcon}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

var styles = StyleSheet.create({
  inputContainer: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: COLORS.light,
    overflow: 'hidden',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 15 : 12,
    fontSize: 15,
    color: COLORS.dark,
    fontFamily: FONT_REGULAR,
  },
  addButton: {
    width: 52,
    height: 52,
    borderRadius: 16,
    margin: 4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  addButtonIcon: {
    fontSize: 28,
    fontFamily: FONT_BOLD,
    color: COLORS.white,
  },
});

export default GoalInput;
