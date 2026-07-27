import { useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { useEditorStore } from '@/stores/useEditorStore';

interface CodeEditorProps {
  height?: string;
}

const CodeEditor = ({ height = '100%' }: CodeEditorProps) => {
  const editorRef = useRef(null);
  const { files, activeTab, updateFileContent, theme } = useEditorStore();
  
  const activeFile = files.find(file => file.id === activeTab);

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;
    
    // Setup keyboard shortcuts
    editor.addCommand(
      monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyF,
      () => {
        // Format document
        editor.getAction('editor.action.formatDocument').run();
      }
    );
  };

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined && activeFile) {
      updateFileContent(activeFile.id, value);
    }
  };

  // Monaco editor options
  const editorOptions = {
    minimap: { enabled: true },
    fontSize: 14,
    lineNumbers: 'on' as const,
    roundedSelection: false,
    scrollBeyondLastLine: false,
    automaticLayout: true,
    tabSize: 2,
    insertSpaces: true,
    wordWrap: 'on' as const,
    lineHeight: 1.5,
    fontFamily: '"Fira Code", "Cascadia Code", "SF Mono", "Monaco", "Inconsolata", "Roboto Mono", "Source Code Pro", monospace',
    fontLigatures: true,
    cursorBlinking: 'smooth' as const,
    cursorSmoothCaretAnimation: true,
    smoothScrolling: true,
    contextmenu: true,
    mouseWheelZoom: true,
    multiCursorModifier: 'ctrlCmd' as const,
    formatOnPaste: true,
    formatOnType: true,
    autoIndent: 'full' as const,
    bracketPairColorization: {
      enabled: true
    },
    guides: {
      indentation: true,
      bracketPairs: true
    },
    suggest: {
      showKeywords: true,
      showSnippets: true,
      showFunctions: true,
      showConstructors: true,
      showFields: true,
      showVariables: true,
      showClasses: true,
      showStructs: true,
      showInterfaces: true,
      showModules: true,
      showProperties: true,
      showEvents: true,
      showOperators: true,
      showUnits: true,
      showValues: true,
      showConstants: true,
      showEnums: true,
      showEnumMembers: true,
      showColors: true,
      showFiles: true,
      showReferences: true,
      showFolders: true,
      showTypeParameters: true,
    }
  };

  if (!activeFile) {
    return (
      <div className="h-full flex items-center justify-center text-muted-foreground">
        <div className="text-center">
          <p>No file selected</p>
          <p className="text-sm">Create a new file to start coding</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <Editor
        height={height}
        language={activeFile.language}
        value={activeFile.content}
        onChange={handleEditorChange}
        onMount={handleEditorDidMount}
        theme={theme === 'dark' ? 'vs-dark' : 'light'}
        options={editorOptions}
        loading={
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        }
      />
    </div>
  );
};

export default CodeEditor;