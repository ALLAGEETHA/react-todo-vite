# React To-Do List Application

A modern, interactive To-Do List application built with React and Vite. This application allows users to efficiently manage their tasks with a clean and intuitive user interface.

## 📋 Features

- ✅ **Add Tasks**: Create new to-do items quickly
- ✅ **Mark as Completed**: Toggle task completion status with checkboxes
- ✅ **Delete Tasks**: Remove tasks that are no longer needed
- ✅ **Edit Tasks**: Update existing task descriptions inline
- ✅ **Responsive Design**: Works seamlessly on desktop and mobile devices
- ✅ **Modern UI**: Beautiful, user-friendly interface with smooth animations

## 🚀 Getting Started

### Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 14 or higher)
- **npm** (version 6 or higher) or **yarn**

You can check if you have these installed by running:

```bash
node --version
npm --version
```

### Installation

1. **Clone the repository** (or download and extract the project):

   ```bash
   git clone <repository-url>
   cd react-todo-vite
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

   This will install all required packages including React, ReactDOM, and Vite.

### Running the Application

1. **Start the development server**:

   ```bash
   npm run dev
   ```

2. **Open your browser**:

   The application will be available at `http://localhost:5173` (or another port if 5173 is busy). The terminal will display the exact URL.

3. **Build for production** (optional):

   ```bash
   npm run build
   ```

   This creates an optimized production build in the `dist` folder.

4. **Preview production build** (optional):

   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
react-todo-vite/
├── index.html          # Main HTML file
├── package.json        # Project dependencies and scripts
├── vite.config.js      # Vite configuration
├── README.md          # Project documentation
└── src/
    ├── main.jsx       # Application entry point
    ├── App.jsx        # Main App component (state management)
    ├── App.css        # Global styles
    └── components/
        ├── Header.jsx      # Header component
        ├── ToDoList.jsx    # List container component
        └── ToDoItem.jsx    # Individual task component
    └── styles/
        └── todo.css   # Component-specific styles
```

## 🎯 How to Use

1. **Adding a Task**:
   - Type your task in the input field
   - Click "Add Task" button or press Enter
   - The task will appear in your list

2. **Completing a Task**:
   - Click the checkbox next to the task
   - Or click directly on the task text
   - Completed tasks will be crossed out

3. **Editing a Task**:
   - Click the "Edit" button next to the task
   - Modify the text in the input field
   - Click "Save" or press Enter to save changes

4. **Deleting a Task**:
   - Click the "Delete" button next to the task
   - The task will be removed immediately

## 🛠️ Technologies Used

- **React 18.3.1**: JavaScript library for building user interfaces
- **Vite 6.0.0**: Next-generation frontend build tool
- **React Hooks**: useState for state management
- **CSS3**: Modern styling with flexbox and transitions

## 📝 Assignment Requirements Met

- ✅ React application created with Vite
- ✅ All required components (App, Header, ToDoList, ToDoItem)
- ✅ State management using useState hook
- ✅ Props passed correctly between components
- ✅ Dynamic list rendering using map function
- ✅ Unique keys for list items
- ✅ Event handling for add, complete, delete, and edit operations
- ✅ Styled and user-friendly interface
- ✅ Comprehensive README with instructions

## 📦 Dependencies

### Production Dependencies
- `react`: ^18.3.1
- `react-dom`: ^18.3.1

### Development Dependencies
- `vite`: ^6.0.0
- `@vitejs/plugin-react-swc`: ^3.7.0

## 🌐 Browser Support

This application works on all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is created as an assignment submission.

## 👨‍💻 Author

Created as part of React Assignment-1.

---

**Note**: Make sure to remove `node_modules` folder before submitting to GitHub. Run `npm install` again when needed to restore dependencies.
