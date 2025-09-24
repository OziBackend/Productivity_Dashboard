# 📌 Productivity Dashboard

A simple dashboard where you can:

1. Add tasks ✅
2. Track notes 📝
3. See a live clock ⏰
4. Search/filter tasks 🔍
5. Toggle dark/light mode 🌙☀️

This project has all basics of `React` + All the major `Hooks`

### 🛠 Features + Hooks Covered

1. Task Manager (Add/Delete/Complete Tasks)
    a. `useState` → Manage tasks list
    b. `useEffect` → Store tasks in localStorage
    c. `useRef` → Auto-focus input field
2. Notes Section
    a. `useState` → Manage notes
    b. `useEffect` → Persist notes in localStorage
3. Clock Component
    a. `useEffect` with cleanup → Real-time clock updates
4. Theme Toggle (Dark/Light)
    a. `useContext` → Global theme state
    b. `useEffect` → Apply theme to <body>
5. Search & Filter Tasks
    a. `useMemo` → Optimize filtering tasks
6. Counter Demo
    a. `useReducer` → Demonstrate reducer pattern
7. Custom Hook
    a. Create `useLocalStorage` hook to reuse logic