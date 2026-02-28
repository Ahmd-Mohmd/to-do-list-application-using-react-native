# Bloom — Task Manager Application

## Project Report

---

## 1. Introduction

**Bloom** is a mobile task management application designed to help users organize their daily activities with a clean, nature-inspired interface. The application focuses on delivering a simple, focused user experience with intuitive controls and a visually appealing green-toned design language.

The app is built using **React Native** with **Expo**, enabling cross-platform deployment on both iOS and Android from a single JavaScript codebase.

---

## 2. Objectives

- Develop a fully functional to-do list application using React Native
- Create a polished UI with consistent theming and responsive layout
- Practice component-based architecture with clean separation of concerns
- Demonstrate proficiency in React Hooks and state management

---

## 3. Technology Stack

| Technology                    | Role                                         |
|-------------------------------|----------------------------------------------|
| **React Native**              | Cross-platform mobile UI framework           |
| **Expo**                      | Development toolchain, build system, and font loading |
| **React Hooks**               | State management (`useState`)                |
| **FlatList**                  | Efficient, scrollable rendering of task list |
| **Modal**                     | Dialog window for editing tasks              |
| **Alert**                     | Native confirmation dialogs for destructive actions |
| **StyleSheet**                | Component-scoped styling system              |
| **@expo-google-fonts/space-mono** | Custom typography (SpaceMono Regular & Bold) |

---

## 4. Design System

### 4.1 Color Palette

The application uses a nature-inspired green palette to create a calming, focused environment:

| Role           | Name          | Hex Code   | Description                      |
|----------------|---------------|------------|----------------------------------|
| **Primary**    | Deep Sage     | `#84B179`  | Main brand color, buttons, accents |
| **Secondary**  | Medium Green  | `#A2CB8B`  | Placeholder text, subtle accents |
| **Light**      | Soft Mint     | `#C7EABB`  | Input borders, checkbox outlines |
| **Accent**     | Pale Lime     | `#E8F5BD`  | Filter badges, highlight backgrounds |
| **Dark**       | Forest        | `#2D3A29`  | Primary text color               |
| **Off White**  | Off White     | `#FAFCF5`  | Loading screen background        |
| **Background** | Soft Gray     | `#F3F6EE`  | Main app background              |

### 4.2 Typography

The application uses **SpaceMono**, a monospaced Google Font, loaded via Expo's font system:

| Weight     | Font Name                | Usage                                    |
|------------|--------------------------|------------------------------------------|
| **400**    | `SpaceMono_400Regular`   | Body text, timestamps, labels, subtitles |
| **700**    | `SpaceMono_700Bold`      | Headings, buttons, numbers, badges       |

The monospaced nature of SpaceMono gives the app a clean, technical aesthetic that complements the task management theme.

### 4.3 Iconography

Instead of a third-party icon library, the app uses **native emoji characters** for all icons:

- **Action indicators**: ✏️ 🗑️ ✅ 🕐 ✓ ✕
- **Empty states**: 🌱 🎉 📭
- **Branding**: 🌿 (app logo)

---

## 5. Application Features

### 5.1 Task Management (CRUD)

- **Create**: Users add tasks via a text input with an add button. Tasks are timestamped with the creation time in 12-hour format.
- **Read**: Tasks are displayed in a scrollable `FlatList` with checkbox, text, timestamp, and action buttons.
- **Update**: Tapping the edit button opens a modal where task text can be modified.
- **Delete**: Tapping the delete button triggers a native confirmation alert before removal.
- **Toggle**: Tapping the checkbox marks a task complete (with strikethrough styling) or incomplete.

### 5.2 Filtering

- **Filter tabs**: switch between All, Active, and Done views with real-time count badges
- **Clear button**: bulk-remove all tasks when completed tasks exist

### 5.3 User Experience

- **Platform adaptation**: padding and spacing adjust for iOS vs Android
- **Keyboard avoidance**: the edit modal uses `KeyboardAvoidingView` for proper layout on both platforms
- **Empty states**: contextual messages with emoji when the list is empty or all tasks are complete
- **Loading screen**: activity indicator shown while custom fonts are loading

---

## 6. Application Architecture

### 6.1 Project Structure

```
to do list/
├── app.js                        # Main component — state, handlers, composition
├── constants/
│   └── theme.js                  # Color palette, font names
└── components/
    ├── Header.js                 # Top header with app title and active task badge
    ├── GoalInput.js              # Text input + add button row
    ├── FilterTabs.js             # All / Active / Done tab bar with badges
    ├── GoalItem.js               # Single task row (checkbox, text, timestamps, actions)
    ├── EditTaskModal.js          # Modal dialog for editing a task's text
    └── EmptyState.js             # Placeholder shown when task list is empty
```

### 6.2 State Management

All application state is managed in `app.js` using React's `useState` hook:

| State Variable    | Type     | Purpose                              |
|-------------------|----------|--------------------------------------|
| `enteredGoal`     | String   | Current text input value             |
| `goals`           | Array    | Array of task objects                |
| `editModalOpen`   | Boolean  | Whether the edit modal is showing    |
| `editGoalId`      | String   | ID of the task being edited          |
| `editGoalText`    | String   | Current text in the edit modal input |
| `filter`          | String   | Active filter: 'all', 'active', or 'completed' |

### 6.3 Data Flow

State is managed centrally in `App` and passed down to child components via props. Handler functions are also passed as callbacks. This follows a **top-down, unidirectional data flow** pattern consistent with React best practices.

---

## 7. Challenges & Solutions

| Challenge                           | Solution                                                      |
|-------------------------------------|---------------------------------------------------------------|
| Managing state across many components | Centralized state in `App.js`, passed via props              |
| Keyboard overlapping modals         | Applied `KeyboardAvoidingView` with platform-specific behavior|
| Consistent theming across components | Extracted all colors and fonts to `constants/theme.js`       |
| Code maintainability                | Refactored into 6 focused components + 1 constant file       |

---

## 8. Screenshots

### Screenshot 1 — Home Page
![Home Page](Home%20page.PNG)

### Screenshot 2 — Task View
![Task View](Task%20view.PNG)

### Screenshot 3 — Active Tasks Filter
![Active Tasks Filter](Task%20view%20active.PNG)

### Screenshot 4 — Done Tasks Filter
![Done Tasks Filter](Task%20view%20done%20filter.PNG)

### Screenshot 5 — Edit Task Modal
![Edit Task Modal](edit%20task%20name.PNG)

---

## 9. Conclusion

Bloom is a fully functional, well-designed task management application that demonstrates core React Native concepts including component architecture, state management with hooks, modal dialogs, and platform-adaptive styling. The nature-inspired design creates an engaging user experience, while the modular code structure ensures maintainability and extensibility.

---

*Developed as part of the Mobile Development course — Faculty of Engineering, Senior 2, Second Term.*
