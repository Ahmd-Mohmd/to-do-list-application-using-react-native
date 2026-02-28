import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  Alert,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import {
  useFonts,
  SpaceMono_400Regular,
  SpaceMono_700Bold,
} from '@expo-google-fonts/space-mono';

// ── Constants ───────────────────────────────────────
import { COLORS } from './constants/theme';

// ── Components ──────────────────────────────────────
import Header from './components/Header';
import GoalInput from './components/GoalInput';
import FilterTabs from './components/FilterTabs';
import GoalItem from './components/GoalItem';
import EditTaskModal from './components/EditTaskModal';
import EmptyState from './components/EmptyState';

export default function App() {
  // ══════════════════════════════════════════════════
  // STATE
  // ══════════════════════════════════════════════════
  var _goal = useState('');
  var enteredGoal = _goal[0];
  var setEnteredGoal = _goal[1];

  var _goals = useState([]);
  var goals = _goals[0];
  var setGoals = _goals[1];

  var _editModal = useState(false);
  var editModalOpen = _editModal[0];
  var setEditModalOpen = _editModal[1];

  var _editGoalId = useState(null);
  var editGoalId = _editGoalId[0];
  var setEditGoalId = _editGoalId[1];

  var _editGoalText = useState('');
  var editGoalText = _editGoalText[0];
  var setEditGoalText = _editGoalText[1];

  var _filter = useState('all');
  var filter = _filter[0];
  var setFilter = _filter[1];

  // ── Load Fonts ────────────────────────────────────
  var fontsResult = useFonts({
    SpaceMono_400Regular: SpaceMono_400Regular,
    SpaceMono_700Bold: SpaceMono_700Bold,
  });
  var fontsLoaded = fontsResult[0];

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={{ marginTop: 12, color: COLORS.primary, fontSize: 14 }}>Loading...</Text>
      </View>
    );
  }

  // ── Derived Data ──────────────────────────────────
  var filteredGoals = goals.filter(function (g) {
    if (filter === 'active') return !g.completed;
    if (filter === 'completed') return g.completed;
    return true;
  });

  var totalGoals = goals.length;
  var completedGoals = goals.filter(function (g) { return g.completed; }).length;
  var activeGoals = totalGoals - completedGoals;

  // ══════════════════════════════════════════════════
  // HANDLERS
  // ══════════════════════════════════════════════════

  // ── Add Goal ──────────────────────────────────────
  function addGoalHandler() {
    if (enteredGoal.trim().length === 0) {
      Alert.alert('Oops!', 'Please enter a goal before adding.');
      return;
    }

    var now = new Date();
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    if (hours === 0) hours = 12;
    var timeStr = String(hours) + ':' + (minutes < 10 ? '0' : '') + String(minutes) + ' ' + ampm;

    var newGoal = {
      id: Date.now().toString() + Math.random().toString(),
      text: enteredGoal.trim(),
      completed: false,
      createdAt: timeStr,
    };

    setGoals(function (prev) { return prev.concat([newGoal]); });
    setEnteredGoal('');
  }

  // ── Toggle Complete ───────────────────────────────
  function toggleGoalHandler(goalId) {
    setGoals(function (prev) {
      return prev.map(function (g) {
        if (g.id === goalId) return Object.assign({}, g, { completed: !g.completed });
        return g;
      });
    });
  }

  // ── Delete Goal ───────────────────────────────────
  function deleteGoalHandler(goalId) {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: function () {
          setGoals(function (prev) {
            return prev.filter(function (g) { return g.id !== goalId; });
          });
        },
      },
    ]);
  }

  // ── Edit Goal ─────────────────────────────────────
  function startEditGoal(goalId, goalText) {
    setEditGoalId(goalId);
    setEditGoalText(goalText);
    setEditModalOpen(true);
  }

  function saveEditGoal() {
    if (editGoalText.trim().length === 0) {
      Alert.alert('Oops!', 'Task text cannot be empty.');
      return;
    }
    setGoals(function (prev) {
      return prev.map(function (g) {
        if (g.id === editGoalId) return Object.assign({}, g, { text: editGoalText.trim() });
        return g;
      });
    });
    setEditModalOpen(false);
    setEditGoalId(null);
    setEditGoalText('');
  }

  // ── Clear All Tasks ───────────────────────────────
  function clearAllTasks() {
    Alert.alert('Clear All', 'Remove all tasks from this list?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: function () {
          setGoals([]);
        },
      },
    ]);
  }

  // ══════════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════════
  return (
    <View style={styles.appContainer}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* ═══════ MAIN CONTENT ═══════ */}
      <View style={styles.mainContent}>
        <Header
          activeGoals={activeGoals}
          totalGoals={totalGoals}
          completedGoals={completedGoals}
        />

        <GoalInput
          enteredGoal={enteredGoal}
          onChangeText={function (text) { setEnteredGoal(text); }}
          onAddGoal={addGoalHandler}
          listName="Tasks"
          listColor={COLORS.primary}
        />

        <FilterTabs
          filter={filter}
          onSetFilter={setFilter}
          totalGoals={totalGoals}
          activeGoals={activeGoals}
          completedGoals={completedGoals}
          listColor={COLORS.primary}
          onClearAll={clearAllTasks}
        />

        {/* ── Goal List ──────────────────────────── */}
        <FlatList
          style={styles.flatList}
          contentContainerStyle={filteredGoals.length === 0 ? styles.emptyListContainer : styles.listContent}
          data={filteredGoals}
          keyExtractor={function (item) { return item.id; }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<EmptyState totalGoals={totalGoals} filter={filter} />}
          renderItem={function (info) {
            return (
              <GoalItem
                item={info.item}
                listColor={COLORS.primary}
                onToggle={toggleGoalHandler}
                onEdit={startEditGoal}
                onDelete={deleteGoalHandler}
              />
            );
          }}
        />
      </View>

      {/* ═══════ MODALS ═══════ */}
      <EditTaskModal
        visible={editModalOpen}
        editGoalText={editGoalText}
        onChangeText={function (text) { setEditGoalText(text); }}
        onSave={saveEditGoal}
        onClose={function () { setEditModalOpen(false); }}
        listColor={COLORS.primary}
      />
    </View>
  );
}

// ═══════════════════════════════════════════════════
// STYLES (only App-level styles remain here)
// ═══════════════════════════════════════════════════
var styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.offWhite,
  },
  appContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  mainContent: {
    flex: 1,
  },
  flatList: {
    flex: 1,
    marginHorizontal: 16,
    marginTop: 8,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyListContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
