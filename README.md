# 🌿 Bloom — Task Manager

A beautiful, nature-themed to-do list mobile application built with **React Native** and **Expo**. Bloom helps you organize your tasks with a clean interface, smooth interactions, and a calming green-inspired design.

---

## 📱 Features

### Core Task Management
- **Add Tasks** — Quickly add tasks with a single tap or keyboard submit
- **Edit Tasks** — Modify task text via a dedicated edit modal
- **Delete Tasks** — Remove tasks with a confirmation dialog
- **Toggle Complete** — Mark tasks as done/undone with styled checkboxes
- **Clear All** — Bulk-remove all tasks at once

### Filtering
- **Filter Tabs** — Switch between All, Active, and Done views with live counts

### User Experience
- **Responsive Design** — Adapts to iOS and Android platform conventions
- **Keyboard Avoidance** — Modals properly handle keyboard display on both platforms
- **Empty States** — Friendly illustrations when the list is empty or all tasks are complete
- **Time Stamps** — Each task records the time it was created (12-hour format with AM/PM)

---

## 🎨 Color Palette

| Role        | Name        | Hex       | Preview |
|-------------|-------------|-----------|---------|
| Primary     | Deep Sage   | `#84B179` | 🟩      |
| Secondary   | Medium Green| `#A2CB8B` | 🟩      |
| Light       | Soft Mint   | `#C7EABB` | 🟩      |
| Accent      | Pale Lime   | `#E8F5BD` | 🟨      |
| Dark        | Forest      | `#2D3A29` | ⬛      |
| Off White   | Off White   | `#FAFCF5` | ⬜      |
| Background  | Soft Gray   | `#F3F6EE` | ⬜      |

---

## 🔤 Typography

| Weight  | Font Name               | Usage                          |
|---------|-------------------------|--------------------------------|
| Regular | `SpaceMono_400Regular`  | Body text, timestamps, labels  |
| Bold    | `SpaceMono_700Bold`     | Headings, buttons, numbers     |

Loaded via [`@expo-google-fonts/space-mono`](https://github.com/expo/google-fonts/tree/master/font-packages/space-mono).

---

## 🛠 Tech Stack

| Technology       | Purpose                            |
|------------------|------------------------------------|
| React Native     | Cross-platform mobile UI framework |
| Expo             | Development toolchain & build system|
| React Hooks      | State management (`useState`)      |
| FlatList         | Performant scrollable task list    |
| Modal            | Edit task dialog                   |
| Alert            | Native confirmation dialogs        |
| StyleSheet       | Component-scoped styling           |

---

## 📁 Project Structure

```
to do list/
├── app.js                        # Main App — state, handlers, composition
├── constants/
│   └── theme.js                  # Colors, fonts
└── components/
    ├── Header.js                 # Top header with app title and active badge
    ├── GoalInput.js              # Task text input + add button
    ├── FilterTabs.js             # All / Active / Done filter tabs
    ├── GoalItem.js               # Individual task row
    ├── EditTaskModal.js          # Edit task modal dialog
    └── EmptyState.js             # Empty list placeholder
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- Expo CLI (`npm install -g expo-cli`)

### Installation
```bash
# Install dependencies
npm install

# Start the development server
npx expo start
```

### Dependencies
```
react
react-native
expo
@expo-google-fonts/space-mono
expo-font
```

---

## 📄 License

This project is developed for academic purposes as part of **Mobile Development — Senior 2, Second Term**.
