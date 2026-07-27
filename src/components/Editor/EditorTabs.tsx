import { motion } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { useEditorStore } from '@/stores/useEditorStore';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const EditorTabs = () => {
  const { files, activeTab, setActiveTab, removeFile, addFile } = useEditorStore();

  const handleAddFile = (type: 'html' | 'css' | 'javascript' | 'typescript' | 'react') => {
    const extensions = {
      html: '.html',
      css: '.css',
      javascript: '.js',
      typescript: '.ts',
      react: '.tsx'
    };

    const icons = {
      html: '🌐',
      css: '🎨',
      javascript: '⚡',
      typescript: '🔷',
      react: '⚛️'
    };

    const templates = {
      html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New HTML File</title>
</head>
<body>
    <h1>Hello World!</h1>
</body>
</html>`,
      css: `/* New CSS File */
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
}`,
      javascript: `// New JavaScript File
console.log('Hello from JavaScript!');`,
      typescript: `// New TypeScript File
interface User {
  id: number;
  name: string;
  email: string;
}

const user: User = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com'
};

console.log('Hello from TypeScript!', user);`,
      react: `// New React Component
import React, { useState } from 'react';

interface Props {
  title?: string;
}

const NewComponent: React.FC<Props> = ({ title = 'Hello World' }) => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{title}</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};

export default NewComponent;`
    };

    const newFileName = `new-file${extensions[type]}`;
    
    addFile({
      name: newFileName,
      language: type,
      content: templates[type],
      icon: icons[type]
    });
  };

  const handleCloseTab = (e: React.MouseEvent, fileId: string) => {
    e.stopPropagation();
    if (files.length > 1) {
      removeFile(fileId);
    }
  };

  return (
    <div className="flex items-center bg-editor-sidebar border-b border-border">
      <div className="flex overflow-x-auto scrollbar-hide">
        {files.map((file) => (
          <motion.div
            key={file.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className={`relative flex items-center px-4 py-3 border-r border-border cursor-pointer group min-w-0 ${
              activeTab === file.id
                ? 'bg-editor-tab-active text-foreground'
                : 'bg-editor-tab hover:bg-editor-tab-active/50 text-muted-foreground hover:text-foreground'
            }`}
            onClick={() => setActiveTab(file.id)}
          >
            <span className="mr-2 text-sm">{file.icon}</span>
            <span className="text-sm font-medium truncate min-w-0 max-w-32">
              {file.name}
            </span>
            
            {files.length > 1 && (
              <button
                onClick={(e) => handleCloseTab(e, file.id)}
                className="ml-2 p-1 rounded hover:bg-muted opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            )}
            
            {activeTab === file.id && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Add File Button */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="ml-2 p-2 h-8 w-8 hover:bg-muted"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onClick={() => handleAddFile('html')}>
            <span className="mr-2">🌐</span>
            HTML File
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAddFile('css')}>
            <span className="mr-2">🎨</span>
            CSS File
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAddFile('javascript')}>
            <span className="mr-2">⚡</span>
            JavaScript File
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAddFile('typescript')}>
            <span className="mr-2">🔷</span>
            TypeScript File
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleAddFile('react')}>
            <span className="mr-2">⚛️</span>
            React Component
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default EditorTabs;