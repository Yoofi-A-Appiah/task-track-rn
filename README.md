# React Native Task Tracker

Must‑Haves (Core Scope)

1. Task List (FlatList)
2. Shows title and status (Todo | In‑Progress | Done).
3. Client‑side search by title and filter by status.
4. Pull‑to‑refresh (simulated) and empty state.
5. Add / Edit Task
6. Form fields: title (required), status (enum), and optional description .
7. Basic validation: prevent empty title; show an inline error.
8. Reuse the same screen for add & edit (prefill on edit).
9. State Management
10. Redux Toolkit slice for tasks with actions: addTask , updateTask , deleteTask .
11. Selectors for filtered/search results.
12. Navigation
13. Two screens is enough: TaskList and TaskForm (Stack or Expo Router).
14. Styling
15. NativeWind classes for layout/spacing/typography.
16. A clean, consistent look (buttons, inputs, list items, empty state).

Keep data in memory for speed. If time remains, persist to AsyncStorage (see Nice‑to‑Haves).
Nice‑to‑Haves (Pick 1–2 if you have time)
• Persistence: Save/load tasks with @react-native-async-storage/async-storage .
• Attachment (image): Pick an image with expo-image-picker and store file URI on the task;
show a tiny thumbnail in the list.
1
• Status badges & simple theming: small visual polish.
Tech Constraints
• Expo (latest stable) + TypeScript
• Redux Toolkit ( @reduxjs/toolkit , react-redux )
• NativeWind ( nativewind , tailwindcss )
• React Navigation (stack) or Expo Router
• Testing is optional in this timebox; if added, 1 reducer test is plenty
