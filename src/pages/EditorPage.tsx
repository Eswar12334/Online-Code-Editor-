import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { Save, Download, Play, Settings, Eye, EyeOff, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEditorStore } from '@/stores/useEditorStore';
import EditorTabs from '@/components/Editor/EditorTabs';
import CodeEditor from '@/components/Editor/CodeEditor';
import PreviewPanel from '@/components/Editor/PreviewPanel';
import Console from '@/components/Editor/Console';

import toast from 'react-hot-toast';
import JSZip from 'jszip';

const EditorPage = () => {
  const {
    files,
    activeTab,
    isPreviewVisible,
    isConsoleVisible,
    currentProject,
    togglePreview,
    toggleConsole,
    saveProject,
    createProject,
    theme
  } = useEditorStore();

  const [isSaving, setIsSaving] = useState(false);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      if (!currentProject) {
        createProject('Untitled Project', 'A new coding project');
      }
      saveProject();
      toast.success('Project saved successfully!');
    } catch (error) {
      toast.error('Failed to save project');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownload = () => {
    try {
      const zip = new JSZip();
      
      files.forEach(file => {
        zip.file(file.name, file.content);
      });

      zip.generateAsync({ type: 'blob' }).then(content => {
        const url = URL.createObjectURL(content);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${currentProject?.name || 'project'}.zip`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success('Project downloaded successfully!');
      });
    } catch (error) {
      toast.error('Failed to download project');
    }
  };

  const activeFile = files.find(f => f.id === activeTab);

  return (
    <div className="h-screen flex flex-col bg-editor-bg">
      {/* Editor Toolbar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-4 bg-editor-sidebar border-b border-border"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">
            {currentProject?.name || 'Untitled Project'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* View Controls */}
          <Button
            variant="ghost"
            size="sm"
            onClick={togglePreview}
            className={isPreviewVisible ? 'text-primary' : 'text-muted-foreground'}
          >
            {isPreviewVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            Preview
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={toggleConsole}
            className={isConsoleVisible ? 'text-primary' : 'text-muted-foreground'}
          >
            <Terminal className="w-4 h-4" />
            Console
          </Button>

          {/* Action Buttons */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSave}
            disabled={isSaving}
          >
            <Save className="w-4 h-4 mr-1" />
            {isSaving ? 'Saving...' : 'Save'}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleDownload}
          >
            <Download className="w-4 h-4 mr-1" />
            Download
          </Button>
        </div>
      </motion.div>

      {/* Editor Tabs */}
      <EditorTabs />

      {/* Main Editor Area */}
      <div className="flex-1 flex">
        <PanelGroup direction="horizontal">
          {/* Code Editor Panel */}
          <Panel defaultSize={50} minSize={30}>
            <div className="h-full">
              <CodeEditor />
            </div>
          </Panel>

          {/* Resizer */}
          {isPreviewVisible && (
            <PanelResizeHandle className="w-2 bg-border hover:bg-primary/20 transition-colors" />
          )}

          {/* Preview Panel */}
          {isPreviewVisible && (
            <Panel defaultSize={50} minSize={30}>
              <PanelGroup direction="vertical">
                {/* Preview */}
                <Panel defaultSize={isConsoleVisible ? 70 : 100} minSize={30}>
                  <div className="h-full border-l border-border">
                    <div className="h-8 bg-editor-tab border-b border-border flex items-center px-4">
                      <span className="text-sm font-medium">Preview</span>
                    </div>
                    <div className="h-[calc(100%-2rem)]">
                      <PreviewPanel />
                    </div>
                  </div>
                </Panel>

                {/* Console */}
                {isConsoleVisible && (
                  <>
                    <PanelResizeHandle className="h-2 bg-border hover:bg-primary/20 transition-colors" />
                    <Panel defaultSize={30} minSize={20}>
                      <div className="h-full border-l border-border border-t border-border">
                        <Console />
                      </div>
                    </Panel>
                  </>
                )}
              </PanelGroup>
            </Panel>
          )}

          {/* Console Only (when preview is hidden) */}
          {!isPreviewVisible && isConsoleVisible && (
            <>
              <PanelResizeHandle className="w-2 bg-border hover:bg-primary/20 transition-colors" />
              <Panel defaultSize={50} minSize={30}>
                <div className="h-full border-l border-border">
                  <Console />
                </div>
              </Panel>
            </>
          )}
        </PanelGroup>
      </div>
    </div>
  );
};

export default EditorPage;