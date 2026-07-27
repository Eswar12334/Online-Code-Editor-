import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FileTab {
  id: string;
  name: string;
  language: 'html' | 'css' | 'javascript' | 'typescript' | 'react';
  content: string;
  icon: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  files: FileTab[];
  createdAt: Date;
  updatedAt: Date;
  isPublic: boolean;
}

interface EditorState {
  // Editor state
  activeTab: string;
  files: FileTab[];
  isPreviewVisible: boolean;
  isConsoleVisible: boolean;
  isFullscreenPreview: boolean;
  consoleOutput: Array<{ type: 'log' | 'error' | 'warn'; message: string; timestamp: Date }>;
  
  // Project state
  currentProject: Project | null;
  savedProjects: Project[];
  
  // UI state
  isLoading: boolean;
  theme: 'light' | 'dark';
  
  // User state
  user: User | null;
  isLoggedIn: boolean;
  
  // Actions
  setActiveTab: (tabId: string) => void;
  updateFileContent: (fileId: string, content: string) => void;
  addFile: (file: Omit<FileTab, 'id'>) => void;
  removeFile: (fileId: string) => void;
  togglePreview: () => void;
  toggleConsole: () => void;
  toggleFullscreenPreview: () => void;
  addConsoleOutput: (type: 'log' | 'error' | 'warn', message: string) => void;
  clearConsole: () => void;
  
  // Project actions
  createProject: (name: string, description?: string) => void;
  saveProject: () => void;
  loadProject: (projectId: string) => void;
  deleteProject: (projectId: string) => void;
  duplicateProject: (projectId: string) => void;
  
  // Theme
  toggleTheme: () => void;
  
  // User actions
  login: (email: string, name: string) => void;
  logout: () => void;
  
  // Reset
  resetEditor: () => void;
}

const defaultFiles: FileTab[] = [
  {
    id: 'html',
    name: 'index.html',
    language: 'html',
    content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Code Editor</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Welcome to Code Editor</h1>
        <p>Start coding your amazing project!</p>
        <button onclick="greet()">Click me!</button>
    </div>
    
    <script src="script.js"></script>
</body>
</html>`,
    icon: '🌐'
  },
  {
    id: 'css',
    name: 'style.css',
    language: 'css',
    content: `/* Code Editor Styles */
body {
    font-family: 'Arial', sans-serif;
    margin: 0;
    padding: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
}

.container {
    background: white;
    padding: 3rem;
    border-radius: 20px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
    text-align: center;
    max-width: 500px;
    width: 100%;
}

h1 {
    color: #333;
    margin-bottom: 1rem;
    font-size: 2.5rem;
}

p {
    color: #666;
    margin-bottom: 2rem;
    font-size: 1.1rem;
}

button {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    padding: 12px 30px;
    border-radius: 50px;
    font-size: 1rem;
    cursor: pointer;
    transition: transform 0.2s ease;
}

button:hover {
    transform: translateY(-2px);
}`,
    icon: '🎨'
  },
  {
    id: 'js',
    name: 'script.js',
    language: 'javascript',
    content: `// Welcome to Code Editor!
console.log('Code Editor loaded successfully!');

function greet() {
    const name = prompt('What\'s your name?');
    if (name) {
        alert(\`Hello, \${name}! Welcome to Code Editor!\`);
        console.log(\`User greeted: \${name}\`);
    }
}

// Demo: Log current time
console.log('Current time:', new Date().toLocaleTimeString());

// Demo: Array operations
const languages = ['HTML', 'CSS', 'JavaScript'];
console.log('Supported languages:', languages);

// Demo: Object creation
const project = {
    name: 'My First Project',
    type: 'Web Application',
    created: new Date()
};

console.log('Project info:', project);`,
    icon: '⚡'
  }
];

export const useEditorStore = create<EditorState>()(
  persist(
    (set, get) => ({
      // Initial state
      activeTab: 'html',
      files: defaultFiles,
      isPreviewVisible: true,
      isConsoleVisible: false,
      isFullscreenPreview: false,
      consoleOutput: [],
      currentProject: null,
      savedProjects: [],
      isLoading: false,
      theme: 'dark',
      user: null,
      isLoggedIn: false,

      // File actions
      setActiveTab: (tabId) => set({ activeTab: tabId }),
      
      updateFileContent: (fileId, content) => set((state) => ({
        files: state.files.map(file =>
          file.id === fileId ? { ...file, content } : file
        )
      })),
      
      addFile: (newFile) => set((state) => {
        const id = `file_${Date.now()}`;
        return {
          files: [...state.files, { ...newFile, id }],
          activeTab: id
        };
      }),
      
      removeFile: (fileId) => set((state) => {
        const newFiles = state.files.filter(file => file.id !== fileId);
        const newActiveTab = state.activeTab === fileId 
          ? (newFiles[0]?.id || '') 
          : state.activeTab;
        return {
          files: newFiles,
          activeTab: newActiveTab
        };
      }),

      // UI actions
      togglePreview: () => set((state) => ({ isPreviewVisible: !state.isPreviewVisible })),
      toggleConsole: () => set((state) => ({ isConsoleVisible: !state.isConsoleVisible })),
      toggleFullscreenPreview: () => set((state) => ({ isFullscreenPreview: !state.isFullscreenPreview })),
      
      addConsoleOutput: (type, message) => set((state) => ({
        consoleOutput: [...state.consoleOutput, {
          type,
          message,
          timestamp: new Date()
        }]
      })),
      
      clearConsole: () => set({ consoleOutput: [] }),

      // Project actions
      createProject: (name, description) => set((state) => {
        const newProject: Project = {
          id: `project_${Date.now()}`,
          name,
          description,
          files: [...defaultFiles],
          createdAt: new Date(),
          updatedAt: new Date(),
          isPublic: false
        };
        return {
          currentProject: newProject,
          files: newProject.files,
          activeTab: 'html'
        };
      }),
      
      saveProject: () => set((state) => {
        if (!state.currentProject) return state;
        
        const updatedProject = {
          ...state.currentProject,
          files: state.files,
          updatedAt: new Date()
        };
        
        const existingIndex = state.savedProjects.findIndex(p => p.id === updatedProject.id);
        let newSavedProjects;
        
        if (existingIndex >= 0) {
          newSavedProjects = state.savedProjects.map((p, i) =>
            i === existingIndex ? updatedProject : p
          );
        } else {
          newSavedProjects = [...state.savedProjects, updatedProject];
        }
        
        return {
          currentProject: updatedProject,
          savedProjects: newSavedProjects
        };
      }),
      
      loadProject: (projectId) => set((state) => {
        const project = state.savedProjects.find(p => p.id === projectId);
        if (!project) return state;
        
        return {
          currentProject: project,
          files: project.files,
          activeTab: project.files[0]?.id || 'html'
        };
      }),
      
      deleteProject: (projectId) => set((state) => ({
        savedProjects: state.savedProjects.filter(p => p.id !== projectId),
        currentProject: state.currentProject?.id === projectId ? null : state.currentProject
      })),
      
      duplicateProject: (projectId) => set((state) => {
        const project = state.savedProjects.find(p => p.id === projectId);
        if (!project) return state;
        
        const duplicatedProject: Project = {
          ...project,
          id: `project_${Date.now()}`,
          name: `${project.name} (Copy)`,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        
        return {
          savedProjects: [...state.savedProjects, duplicatedProject]
        };
      }),

      // Theme
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      // User actions
      login: (email, name) => set({
        user: { id: `user_${Date.now()}`, email, name },
        isLoggedIn: true
      }),
      
      logout: () => set({
        user: null,
        isLoggedIn: false
      }),

      // Reset
      resetEditor: () => set({
        files: defaultFiles,
        activeTab: 'html',
        isPreviewVisible: true,
        isConsoleVisible: false,
        consoleOutput: [],
        currentProject: null
      })
    }),
    {
      name: 'code-editor-storage',
      partialize: (state) => ({
        savedProjects: state.savedProjects,
        theme: state.theme,
        user: state.user,
        isLoggedIn: state.isLoggedIn
      })
    }
  )
);