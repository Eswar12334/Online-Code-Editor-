import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Eye, Code, Palette, Zap, Globe, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useEditorStore } from '@/stores/useEditorStore';
import toast from 'react-hot-toast';

const Templates = () => {
  const { createProject } = useEditorStore();

  const templates = [
    {
      id: 'basic-html',
      name: 'Basic HTML Page',
      description: 'A simple HTML page with semantic structure and basic styling',
      category: 'HTML',
      difficulty: 'Beginner',
      icon: <Globe className="w-6 h-6" />,
      tags: ['HTML', 'CSS', 'Beginner'],
      fileCount: 3
    },
    {
      id: 'tailwind-starter',
      name: 'Tailwind CSS Starter',
      description: 'Modern responsive website using Tailwind CSS framework',
      category: 'CSS',
      difficulty: 'Intermediate',
      icon: <Palette className="w-6 h-6" />,
      tags: ['HTML', 'Tailwind', 'Responsive'],
      fileCount: 3
    },
    {
      id: 'react-cdn',
      name: 'React CDN Starter',
      description: 'Get started with React using CDN links - no build tools required',
      category: 'JavaScript',
      difficulty: 'Intermediate',
      icon: <Zap className="w-6 h-6" />,
      tags: ['React', 'JavaScript', 'Components'],
      fileCount: 3
    },
    {
      id: 'typescript-starter',
      name: 'TypeScript Starter',
      description: 'Get started with TypeScript for type-safe JavaScript development',
      category: 'TypeScript',
      difficulty: 'Intermediate',
      icon: <Code className="w-6 h-6" />,
      tags: ['TypeScript', 'JavaScript', 'Types'],
      fileCount: 3
    },
    {
      id: 'javascript-es6',
      name: 'Modern JavaScript (ES6+)',
      description: 'Learn modern JavaScript features with ES6+ syntax and concepts',
      category: 'JavaScript',
      difficulty: 'Intermediate',
      icon: <Zap className="w-6 h-6" />,
      tags: ['JavaScript', 'ES6', 'Modern'],
      fileCount: 3
    }
  ];

  const getTemplateFiles = (templateId: string) => {
    switch (templateId) {
      case 'basic-html':
        return [
          {
            id: 'html',
            name: 'index.html',
            language: 'html' as const,
            content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Basic HTML Page</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1>Welcome to My Website</h1>
        <nav>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
        </nav>
    </header>
    
    <main>
        <section id="home">
            <h2>Home Section</h2>
            <p>This is a basic HTML page with semantic structure.</p>
        </section>
        
        <section id="about">
            <h2>About Section</h2>
            <p>Learn more about this template.</p>
        </section>
    </main>
    
    <footer>
        <p>&copy; 2024 My Website. All rights reserved.</p>
    </footer>
    
    <script src="script.js"></script>
</body>
</html>`,
            icon: '🌐'
          },
          {
            id: 'css',
            name: 'style.css',
            language: 'css' as const,
            content: `/* Basic HTML Page Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Arial', sans-serif;
    line-height: 1.6;
    color: #333;
    background: #f4f4f4;
}

header {
    background: #2c3e50;
    color: white;
    padding: 1rem 0;
    text-align: center;
}

nav a {
    color: white;
    text-decoration: none;
    margin: 0 1rem;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    transition: background 0.3s;
}

nav a:hover {
    background: rgba(255, 255, 255, 0.1);
}

main {
    max-width: 800px;
    margin: 2rem auto;
    padding: 0 1rem;
}

section {
    background: white;
    margin: 2rem 0;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

footer {
    background: #34495e;
    color: white;
    text-align: center;
    padding: 1rem 0;
    margin-top: 2rem;
}`,
            icon: '🎨'
          },
          {
            id: 'js',
            name: 'script.js',
            language: 'javascript' as const,
            content: `// Basic HTML Page JavaScript
console.log('Basic HTML page loaded!');

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add welcome message
window.addEventListener('load', () => {
    console.log('Welcome to your basic HTML page!');
    
    // Add some interactivity
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.addEventListener('mouseenter', () => {
            section.style.transform = 'translateY(-2px)';
            section.style.transition = 'transform 0.3s ease';
        });
        
        section.addEventListener('mouseleave', () => {
            section.style.transform = 'translateY(0)';
        });
    });
});`,
            icon: '⚡'
          }
        ];
      
      case 'tailwind-starter':
        return [
          {
            id: 'html',
            name: 'index.html',
            language: 'html' as const,
            content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tailwind CSS Starter</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="style.css">
</head>
<body class="bg-gray-50">
    <div class="min-h-screen flex flex-col">
        <!-- Navigation -->
        <nav class="bg-white shadow-lg">
            <div class="max-w-7xl mx-auto px-4">
                <div class="flex justify-between h-16">
                    <div class="flex items-center">
                        <span class="text-xl font-bold text-gray-800">Tailwind Starter</span>
                    </div>
                    <div class="flex space-x-8 items-center">
                        <a href="#" class="text-gray-600 hover:text-blue-600 transition">Home</a>
                        <a href="#" class="text-gray-600 hover:text-blue-600 transition">About</a>
                        <a href="#" class="text-gray-600 hover:text-blue-600 transition">Contact</a>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="flex-1 flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
            <div class="text-center text-white">
                <h1 class="text-5xl font-bold mb-4">Welcome to Tailwind CSS</h1>
                <p class="text-xl mb-8">Build modern responsive websites with utility-first CSS</p>
                <button class="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                    Get Started
                </button>
            </div>
        </section>

        <!-- Features Section -->
        <section class="py-16 bg-white">
            <div class="max-w-7xl mx-auto px-4">
                <h2 class="text-3xl font-bold text-center mb-12">Features</h2>
                <div class="grid md:grid-cols-3 gap-8">
                    <div class="text-center p-6 rounded-lg border hover:shadow-lg transition">
                        <div class="text-4xl mb-4">⚡</div>
                        <h3 class="text-xl font-semibold mb-2">Fast Development</h3>
                        <p class="text-gray-600">Build components quickly with utility classes</p>
                    </div>
                    <div class="text-center p-6 rounded-lg border hover:shadow-lg transition">
                        <div class="text-4xl mb-4">📱</div>
                        <h3 class="text-xl font-semibold mb-2">Responsive Design</h3>
                        <p class="text-gray-600">Mobile-first responsive design out of the box</p>
                    </div>
                    <div class="text-center p-6 rounded-lg border hover:shadow-lg transition">
                        <div class="text-4xl mb-4">🎨</div>
                        <h3 class="text-xl font-semibold mb-2">Customizable</h3>
                        <p class="text-gray-600">Easily customize with your brand colors</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-gray-800 text-white py-8">
            <div class="max-w-7xl mx-auto px-4 text-center">
                <p>&copy; 2024 Tailwind Starter. Built with Tailwind CSS.</p>
            </div>
        </footer>
    </div>
    
    <script src="script.js"></script>
</body>
</html>`,
            icon: '🌐'
          },
          {
            id: 'css',
            name: 'style.css',
            language: 'css' as const,
            content: `/* Custom styles to complement Tailwind CSS */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

body {
    font-family: 'Inter', sans-serif;
}

/* Custom animations */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in-up {
    animation: fadeInUp 0.6s ease-out;
}

/* Custom gradients */
.bg-custom-gradient {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Hover effects */
.hover-lift {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}`,
            icon: '🎨'
          },
          {
            id: 'js',
            name: 'script.js',
            language: 'javascript' as const,
            content: `// Tailwind CSS Starter JavaScript
console.log('Tailwind CSS starter loaded!');

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
        }
    });
}, observerOptions);

// Observe all feature cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.grid > div');
    cards.forEach(card => {
        observer.observe(card);
        card.classList.add('hover-lift');
    });
});

// Interactive button
const button = document.querySelector('button');
if (button) {
    button.addEventListener('click', () => {
        alert('Welcome to Tailwind CSS! Start building amazing websites.');
    });
}`,
            icon: '⚡'
          }
        ];
      
      case 'react-cdn':
        return [
          {
            id: 'html',
            name: 'index.html',
            language: 'html' as const,
            content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>React CDN Starter</title>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="root"></div>
    
    <script type="text/babel" src="script.js"></script>
</body>
</html>`,
            icon: '🌐'
          },
          {
            id: 'css',
            name: 'style.css',
            language: 'css' as const,
            content: `/* React CDN Starter Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
}

.app {
    background: white;
    border-radius: 20px;
    padding: 2rem;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    max-width: 500px;
    width: 100%;
    text-align: center;
}

.header {
    margin-bottom: 2rem;
}

.title {
    color: #333;
    margin-bottom: 0.5rem;
    font-size: 2.5rem;
}

.subtitle {
    color: #666;
    margin-bottom: 2rem;
}

.counter {
    background: #f8f9fa;
    border-radius: 12px;
    padding: 2rem;
    margin: 2rem 0;
}

.count {
    font-size: 3rem;
    font-weight: bold;
    color: #667eea;
    margin-bottom: 1rem;
}

.button {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 1rem;
    cursor: pointer;
    margin: 0 0.5rem;
    transition: all 0.3s ease;
}

.button:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

.button:active {
    transform: translateY(0);
}

.todo-app {
    margin-top: 2rem;
    text-align: left;
}

.todo-input {
    width: 100%;
    padding: 12px;
    border: 2px solid #e9ecef;
    border-radius: 8px;
    font-size: 1rem;
    margin-bottom: 1rem;
}

.todo-item {
    display: flex;
    align-items: center;
    padding: 0.5rem 0;
    border-bottom: 1px solid #e9ecef;
}

.todo-item:last-child {
    border-bottom: none;
}

.todo-checkbox {
    margin-right: 0.5rem;
}

.todo-text {
    flex: 1;
}

.todo-text.completed {
    text-decoration: line-through;
    color: #6c757d;
}`,
            icon: '🎨'
          },
          {
            id: 'js',
            name: 'script.js',
            language: 'javascript' as const,
            content: `// React CDN Starter
const { useState } = React;

// Counter Component
function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div className="counter">
            <div className="count">{count}</div>
            <button 
                className="button" 
                onClick={() => setCount(count - 1)}
            >
                -
            </button>
            <button 
                className="button" 
                onClick={() => setCount(count + 1)}
            >
                +
            </button>
            <button 
                className="button" 
                onClick={() => setCount(0)}
            >
                Reset
            </button>
        </div>
    );
}

// Todo Component
function TodoApp() {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    
    const addTodo = () => {
        if (inputValue.trim()) {
            setTodos([...todos, { 
                id: Date.now(), 
                text: inputValue, 
                completed: false 
            }]);
            setInputValue('');
        }
    };
    
    const toggleTodo = (id) => {
        setTodos(todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };
    
    return (
        <div className="todo-app">
            <h3>Todo List</h3>
            <div>
                <input
                    className="todo-input"
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                    placeholder="Add a new todo..."
                />
                <button className="button" onClick={addTodo}>
                    Add Todo
                </button>
            </div>
            <div>
                {todos.map(todo => (
                    <div key={todo.id} className="todo-item">
                        <input
                            type="checkbox"
                            className="todo-checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                        />
                        <span className={\`todo-text \${todo.completed ? 'completed' : ''}\`}>
                            {todo.text}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Main App Component
function App() {
    return (
        <div className="app">
            <div className="header">
                <h1 className="title">React CDN Starter</h1>
                <p className="subtitle">
                    Start building React apps without build tools!
                </p>
            </div>
            
            <Counter />
            <TodoApp />
        </div>
    );
}

// Render the app
ReactDOM.render(<App />, document.getElementById('root'));

console.log('React CDN app loaded successfully!');`,
            icon: '⚡'
          }
        ];
      
      case 'typescript-starter':
        return [
          {
            id: 'html',
            name: 'index.html',
            language: 'html' as const,
            content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TypeScript Starter</title>
    <script src="https://unpkg.com/typescript@latest/lib/typescript.js"></script>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>TypeScript Starter</h1>
            <p>Type-safe JavaScript development</p>
        </header>
        
        <main>
            <section class="demo-section">
                <h2>User Management Demo</h2>
                <div id="user-info"></div>
                <div id="user-list"></div>
            </section>
            
            <section class="calculator-section">
                <h2>Calculator Demo</h2>
                <div id="calculator"></div>
            </section>
        </main>
    </div>
    
    <script src="script.js"></script>
</body>
</html>`,
            icon: '🌐'
          },
          {
            id: 'css',
            name: 'style.css',
            language: 'css' as const,
            content: `/* TypeScript Starter Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    background: linear-gradient(135deg, #2196F3 0%, #21CBF3 100%);
    min-height: 100vh;
    color: #333;
}

.container {
    max-width: 800px;
    margin: 0 auto;
    padding: 2rem;
}

header {
    text-align: center;
    color: white;
    margin-bottom: 3rem;
}

header h1 {
    font-size: 3rem;
    margin-bottom: 0.5rem;
    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

header p {
    font-size: 1.2rem;
    opacity: 0.9;
}

main {
    display: grid;
    gap: 2rem;
}

.demo-section,
.calculator-section {
    background: white;
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
}

.demo-section h2,
.calculator-section h2 {
    color: #2196F3;
    margin-bottom: 1.5rem;
    font-size: 1.5rem;
}

.user-card {
    background: #f8f9fa;
    padding: 1rem;
    border-radius: 8px;
    margin: 1rem 0;
    border-left: 4px solid #2196F3;
}

.user-card h3 {
    color: #333;
    margin-bottom: 0.5rem;
}

.user-card p {
    color: #666;
    margin: 0.25rem 0;
}

.calculator {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.5rem;
    max-width: 300px;
}

.calc-display {
    grid-column: 1 / -1;
    background: #f8f9fa;
    border: 2px solid #e9ecef;
    border-radius: 8px;
    padding: 1rem;
    font-size: 1.5rem;
    text-align: right;
    margin-bottom: 0.5rem;
}

.calc-btn {
    background: #2196F3;
    color: white;
    border: none;
    padding: 1rem;
    border-radius: 8px;
    font-size: 1rem;
    cursor: pointer;
    transition: background 0.2s ease;
}

.calc-btn:hover {
    background: #1976D2;
}

.calc-btn.operator {
    background: #FF9800;
}

.calc-btn.operator:hover {
    background: #F57C00;
}`,
            icon: '🎨'
          },
          {
            id: 'js',
            name: 'script.js',
            language: 'javascript' as const,
            content: `// TypeScript Starter (compiled to JavaScript)
console.log('TypeScript starter loaded!');

// Interface definitions (shown as comments since this is JS)
// interface User {
//     id: number;
//     name: string;
//     email: string;
//     age: number;
//     isActive: boolean;
// }

// User class with TypeScript-style methods
class User {
    constructor(id, name, email, age, isActive = true) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.age = age;
        this.isActive = isActive;
    }
    
    getDisplayName() {
        return \`\${this.name} (\${this.email})\`;
    }
    
    isAdult() {
        return this.age >= 18;
    }
    
    getStatus() {
        return this.isActive ? 'Active' : 'Inactive';
    }
}

// UserManager class
class UserManager {
    constructor() {
        this.users = [];
    }
    
    addUser(user) {
        this.users.push(user);
        this.renderUsers();
    }
    
    getActiveUsers() {
        return this.users.filter(user => user.isActive);
    }
    
    getUserById(id) {
        return this.users.find(user => user.id === id);
    }
    
    renderUsers() {
        const userListElement = document.getElementById('user-list');
        if (!userListElement) return;
        
        userListElement.innerHTML = this.users.map(user => \`
            <div class="user-card">
                <h3>\${user.getDisplayName()}</h3>
                <p>Age: \${user.age} (\${user.isAdult() ? 'Adult' : 'Minor'})</p>
                <p>Status: \${user.getStatus()}</p>
            </div>
        \`).join('');
    }
}

// Calculator class
class Calculator {
    constructor() {
        this.display = '0';
        this.previousValue = null;
        this.operation = null;
        this.waitingForOperand = false;
    }
    
    inputDigit(digit) {
        if (this.waitingForOperand) {
            this.display = String(digit);
            this.waitingForOperand = false;
        } else {
            this.display = this.display === '0' ? String(digit) : this.display + digit;
        }
        this.updateDisplay();
    }
    
    inputOperator(nextOperator) {
        const inputValue = parseFloat(this.display);
        
        if (this.previousValue === null) {
            this.previousValue = inputValue;
        } else if (this.operation) {
            const currentValue = this.previousValue || 0;
            const newValue = this.calculate(currentValue, inputValue, this.operation);
            
            this.display = String(newValue);
            this.previousValue = newValue;
            this.updateDisplay();
        }
        
        this.waitingForOperand = true;
        this.operation = nextOperator;
    }
    
    calculate(firstValue, secondValue, operation) {
        switch (operation) {
            case '+': return firstValue + secondValue;
            case '-': return firstValue - secondValue;
            case '*': return firstValue * secondValue;
            case '/': return firstValue / secondValue;
            case '=': return secondValue;
            default: return secondValue;
        }
    }
    
    clear() {
        this.display = '0';
        this.previousValue = null;
        this.operation = null;
        this.waitingForOperand = false;
        this.updateDisplay();
    }
    
    updateDisplay() {
        const displayElement = document.getElementById('calc-display');
        if (displayElement) {
            displayElement.textContent = this.display;
        }
    }
    
    render() {
        const calculatorElement = document.getElementById('calculator');
        if (!calculatorElement) return;
        
        calculatorElement.innerHTML = \`
            <div id="calc-display" class="calc-display">0</div>
            <button class="calc-btn" onclick="calculator.clear()">C</button>
            <button class="calc-btn operator" onclick="calculator.inputOperator('/')">/</button>
            <button class="calc-btn operator" onclick="calculator.inputOperator('*')">*</button>
            <button class="calc-btn operator" onclick="calculator.inputOperator('-')">-</button>
            <button class="calc-btn" onclick="calculator.inputDigit(7)">7</button>
            <button class="calc-btn" onclick="calculator.inputDigit(8)">8</button>
            <button class="calc-btn" onclick="calculator.inputDigit(9)">9</button>
            <button class="calc-btn operator" onclick="calculator.inputOperator('+')">+</button>
            <button class="calc-btn" onclick="calculator.inputDigit(4)">4</button>
            <button class="calc-btn" onclick="calculator.inputDigit(5)">5</button>
            <button class="calc-btn" onclick="calculator.inputDigit(6)">6</button>
            <button class="calc-btn" onclick="calculator.inputDigit(1)">1</button>
            <button class="calc-btn" onclick="calculator.inputDigit(2)">2</button>
            <button class="calc-btn" onclick="calculator.inputDigit(3)">3</button>
            <button class="calc-btn operator" onclick="calculator.inputOperator('=')" style="grid-row: span 2">=</button>
            <button class="calc-btn" onclick="calculator.inputDigit(0)" style="grid-column: span 2">0</button>
            <button class="calc-btn" onclick="calculator.inputDigit('.')">.</button>
        \`;
        this.updateDisplay();
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    // Create user manager instance
    const userManager = new UserManager();
    
    // Add sample users
    const sampleUsers = [
        new User(1, 'John Doe', 'john@example.com', 25),
        new User(2, 'Jane Smith', 'jane@example.com', 17),
        new User(3, 'Bob Johnson', 'bob@example.com', 30, false)
    ];
    
    sampleUsers.forEach(user => userManager.addUser(user));
    
    // Display user info
    const userInfoElement = document.getElementById('user-info');
    if (userInfoElement) {
        const activeUsers = userManager.getActiveUsers();
        userInfoElement.innerHTML = \`
            <p><strong>Total Users:</strong> \${userManager.users.length}</p>
            <p><strong>Active Users:</strong> \${activeUsers.length}</p>
        \`;
    }
    
    // Create and render calculator
    window.calculator = new Calculator();
    calculator.render();
});`,
            icon: '⚡'
          }
        ];
      
      case 'javascript-es6':
        return [
          {
            id: 'html',
            name: 'index.html',
            language: 'html' as const,
            content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Modern JavaScript (ES6+)</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>Modern JavaScript (ES6+)</h1>
            <p>Explore the latest JavaScript features</p>
        </header>
        
        <main>
            <section class="feature-demos">
                <div class="demo-card" id="async-demo">
                    <h3>Async/Await Demo</h3>
                    <button id="fetch-btn">Fetch Random Quote</button>
                    <div id="quote-result"></div>
                </div>
                
                <div class="demo-card" id="array-methods">
                    <h3>Array Methods</h3>
                    <div id="array-output"></div>
                </div>
                
                <div class="demo-card" id="destructuring-demo">
                    <h3>Destructuring & Spread</h3>
                    <div id="destructuring-output"></div>
                </div>
                
                <div class="demo-card" id="classes-demo">
                    <h3>ES6 Classes</h3>
                    <div id="classes-output"></div>
                </div>
            </section>
        </main>
    </div>
    
    <script type="module" src="script.js"></script>
</body>
</html>`,
            icon: '🌐'
          },
          {
            id: 'css',
            name: 'style.css',
            language: 'css' as const,
            content: `/* Modern JavaScript (ES6+) Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    color: #333;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
}

header {
    text-align: center;
    color: white;
    margin-bottom: 3rem;
}

header h1 {
    font-size: 3rem;
    margin-bottom: 0.5rem;
    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

header p {
    font-size: 1.2rem;
    opacity: 0.9;
}

.feature-demos {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.demo-card {
    background: white;
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.demo-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 48px rgba(0,0,0,0.15);
}

.demo-card h3 {
    color: #667eea;
    margin-bottom: 1.5rem;
    font-size: 1.3rem;
    border-bottom: 2px solid #f0f0f0;
    padding-bottom: 0.5rem;
}

button {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-bottom: 1rem;
}

button:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

button:active {
    transform: translateY(0);
}

#quote-result {
    background: #f8f9fa;
    padding: 1rem;
    border-radius: 8px;
    margin-top: 1rem;
    border-left: 4px solid #667eea;
    font-style: italic;
    min-height: 60px;
    display: flex;
    align-items: center;
}

.loading {
    color: #667eea;
    font-style: normal;
}

.quote {
    line-height: 1.6;
}

.quote-author {
    margin-top: 0.5rem;
    font-weight: bold;
    color: #667eea;
    font-style: normal;
}

.code-example {
    background: #2d3748;
    color: #e2e8f0;
    padding: 1rem;
    border-radius: 8px;
    margin: 1rem 0;
    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
    font-size: 0.9rem;
    overflow-x: auto;
}

.result-item {
    background: #f0f8ff;
    padding: 0.5rem 1rem;
    margin: 0.5rem 0;
    border-radius: 6px;
    border-left: 3px solid #667eea;
}

.highlight {
    color: #667eea;
    font-weight: bold;
}`,
            icon: '🎨'
          },
          {
            id: 'js',
            name: 'script.js',
            language: 'javascript' as const,
            content: `// Modern JavaScript (ES6+) Features Demo
console.log('Modern JavaScript features demo loaded!');

// 1. Async/Await and Fetch API
class QuoteService {
    static async fetchRandomQuote() {
        try {
            // Using a simple quote API (fallback to local data if API fails)
            const quotes = [
                { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
                { text: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
                { text: "Life is what happens to you while you're busy making other plans.", author: "John Lennon" },
                { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
                { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" }
            ];
            
            // Simulate API call with delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const randomIndex = Math.floor(Math.random() * quotes.length);
            return quotes[randomIndex];
        } catch (error) {
            throw new Error('Failed to fetch quote');
        }
    }
}

// 2. Arrow Functions and Template Literals
const displayQuote = (quote) => {
    const quoteElement = document.getElementById('quote-result');
    if (quoteElement) {
        quoteElement.innerHTML = \`
            <div class="quote">"\${quote.text}"</div>
            <div class="quote-author">— \${quote.author}</div>
        \`;
    }
};

// 3. Destructuring Assignment and Spread Operator
const demonstrateDestructuring = () => {
    const person = {
        name: 'John Doe',
        age: 30,
        city: 'New York',
        country: 'USA',
        hobbies: ['reading', 'coding', 'traveling']
    };
    
    // Object destructuring
    const { name, age, ...otherInfo } = person;
    
    // Array destructuring
    const [firstHobby, secondHobby, ...remainingHobbies] = person.hobbies;
    
    // Spread operator with arrays
    const moreHobbies = ['photography', 'gaming'];
    const allHobbies = [...person.hobbies, ...moreHobbies];
    
    // Spread operator with objects
    const updatedPerson = {
        ...person,
        age: 31,
        occupation: 'Developer'
    };
    
    const output = document.getElementById('destructuring-output');
    if (output) {
        output.innerHTML = \`
            <div class="result-item">
                <strong>Original Person:</strong> \${JSON.stringify(person, null, 2).slice(0, 100)}...
            </div>
            <div class="result-item">
                <strong>Destructured:</strong> Name: \${name}, Age: \${age}
            </div>
            <div class="result-item">
                <strong>First Hobby:</strong> \${firstHobby}
            </div>
            <div class="result-item">
                <strong>All Hobbies:</strong> \${allHobbies.join(', ')}
            </div>
            <div class="result-item">
                <strong>Updated Person Age:</strong> \${updatedPerson.age}
            </div>
        \`;
    }
};

// 4. Array Methods (map, filter, reduce, etc.)
const demonstrateArrayMethods = () => {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    
    // Map - transform each element
    const squared = numbers.map(n => n ** 2);
    
    // Filter - get elements that match condition
    const evenNumbers = numbers.filter(n => n % 2 === 0);
    
    // Reduce - accumulate values
    const sum = numbers.reduce((acc, n) => acc + n, 0);
    
    // Find - get first matching element
    const firstGreaterThanFive = numbers.find(n => n > 5);
    
    // Some/Every - boolean checks
    const hasEvenNumbers = numbers.some(n => n % 2 === 0);
    const allPositive = numbers.every(n => n > 0);
    
    const output = document.getElementById('array-output');
    if (output) {
        output.innerHTML = \`
            <div class="result-item">
                <strong>Original:</strong> [\${numbers.join(', ')}]
            </div>
            <div class="result-item">
                <strong>Squared:</strong> [\${squared.join(', ')}]
            </div>
            <div class="result-item">
                <strong>Even Numbers:</strong> [\${evenNumbers.join(', ')}]
            </div>
            <div class="result-item">
                <strong>Sum:</strong> \${sum}
            </div>
            <div class="result-item">
                <strong>First > 5:</strong> \${firstGreaterThanFive}
            </div>
            <div class="result-item">
                <strong>Has Even:</strong> \${hasEvenNumbers}, <strong>All Positive:</strong> \${allPositive}
            </div>
        \`;
    }
};

// 5. ES6 Classes with inheritance
class Vehicle {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }
    
    getInfo() {
        return \`\${this.brand} (\${this.year})\`;
    }
    
    start() {
        return 'Vehicle started';
    }
}

class Car extends Vehicle {
    constructor(brand, year, model, fuelType = 'gasoline') {
        super(brand, year);
        this.model = model;
        this.fuelType = fuelType;
    }
    
    getFullInfo() {
        return \`\${super.getInfo()} - \${this.model} (\${this.fuelType})\`;
    }
    
    start() {
        return \`\${this.model} engine started!\`;
    }
    
    // Static method
    static compareCars(car1, car2) {
        return car1.year - car2.year;
    }
}

const demonstrateClasses = () => {
    const car1 = new Car('Toyota', 2022, 'Camry', 'hybrid');
    const car2 = new Car('Honda', 2021, 'Civic');
    
    const output = document.getElementById('classes-output');
    if (output) {
        output.innerHTML = \`
            <div class="result-item">
                <strong>Car 1:</strong> \${car1.getFullInfo()}
            </div>
            <div class="result-item">
                <strong>Car 2:</strong> \${car2.getFullInfo()}
            </div>
            <div class="result-item">
                <strong>Starting Car 1:</strong> \${car1.start()}
            </div>
            <div class="result-item">
                <strong>Year Difference:</strong> \${Car.compareCars(car1, car2)} years
            </div>
        \`;
    }
};

// Event listeners and initialization
document.addEventListener('DOMContentLoaded', () => {
    // Fetch quote button
    const fetchBtn = document.getElementById('fetch-btn');
    if (fetchBtn) {
        fetchBtn.addEventListener('click', async () => {
            const quoteResult = document.getElementById('quote-result');
            if (quoteResult) {
                quoteResult.innerHTML = '<div class="loading">Loading quote...</div>';
            }
            
            try {
                const quote = await QuoteService.fetchRandomQuote();
                displayQuote(quote);
            } catch (error) {
                quoteResult.innerHTML = \`<div style="color: red;">Error: \${error.message}</div>\`;
            }
        });
    }
    
    // Initialize other demos
    demonstrateArrayMethods();
    demonstrateDestructuring();
    demonstrateClasses();
    
    console.log('All ES6+ demos initialized!');
});

// 6. Module exports (for demonstration)
export { QuoteService, Vehicle, Car };`,
            icon: '⚡'
          }
        ];
      
      default:
        return [];
    }
  };

  const handleUseTemplate = (template: any) => {
    const templateFiles = getTemplateFiles(template.id);
    if (templateFiles.length > 0) {
      // Create project with template files
      const projectId = `project_${Date.now()}`;
      const newProject = {
        id: projectId,
        name: template.name,
        description: template.description,
        files: templateFiles,
        createdAt: new Date(),
        updatedAt: new Date(),
        isPublic: false
      };
      
      // Use the store's internal state update
      useEditorStore.setState((state) => ({
        currentProject: newProject,
        files: templateFiles,
        activeTab: templateFiles[0]?.id || 'html',
        savedProjects: [...state.savedProjects, newProject]
      }));
      
      toast.success(`Template "${template.name}" loaded!`);
    } else {
      // Fallback to default creation
      createProject(template.name, template.description);
      toast.success(`Template "${template.name}" created!`);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold mb-4">Project Templates</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Kickstart your coding journey with our carefully crafted templates. 
          From basic HTML to modern TypeScript and React projects.
        </p>
      </motion.div>

      {/* Templates Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-medium transition-shadow duration-300 group">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-primary">{template.icon}</div>
                  <Badge className={getDifficultyColor(template.difficulty)}>
                    {template.difficulty}
                  </Badge>
                </div>
                
                <CardTitle className="text-lg mb-2">{template.name}</CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {template.description}
                </p>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {template.tags.map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  {/* File count */}
                  <div className="text-sm text-muted-foreground">
                    {template.fileCount} files included
                  </div>
                  
                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button 
                      className="flex-1" 
                      asChild
                    >
                      <Link to="/editor" onClick={() => handleUseTemplate(template)}>
                        <Code className="w-4 h-4 mr-1" />
                        Use Template
                      </Link>
                    </Button>
                    
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-center mt-16 p-8 bg-muted/50 rounded-lg"
      >
        <h2 className="text-2xl font-bold mb-4">Can't find what you need?</h2>
        <p className="text-muted-foreground mb-6">
          Start with a blank project and create something amazing from scratch.
        </p>
        <Button asChild className="bg-gradient-primary">
          <Link to="/editor">
            <Plus className="w-4 h-4 mr-2" />
            Create Blank Project
          </Link>
        </Button>
      </motion.div>
    </div>
  );
};

export default Templates;