import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Terminal, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { useEditorStore } from '@/stores/useEditorStore';
import { Button } from '@/components/ui/button';

const Console = () => {
  const { consoleOutput, clearConsole } = useEditorStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new output arrives
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [consoleOutput]);

  const getIcon = (type: 'log' | 'error' | 'warn') => {
    switch (type) {
      case 'error':
        return <AlertCircle className="w-4 h-4 text-destructive" />;
      case 'warn':
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      default:
        return <Info className="w-4 h-4 text-primary" />;
    }
  };

  const getTextColor = (type: 'log' | 'error' | 'warn') => {
    switch (type) {
      case 'error':
        return 'text-destructive';
      case 'warn':
        return 'text-warning';
      default:
        return 'text-foreground';
    }
  };

  return (
    <div className="h-full flex flex-col bg-editor-panel">
      {/* Console Header */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-editor-tab">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4" />
          <h3 className="text-sm font-medium">Console</h3>
          {consoleOutput.length > 0 && (
            <span className="text-xs bg-muted px-2 py-1 rounded">
              {consoleOutput.length}
            </span>
          )}
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={clearConsole}
          className="h-8 px-2 text-muted-foreground hover:text-foreground"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Console Output */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-2 space-y-1 font-mono text-sm"
      >
        <AnimatePresence>
          {consoleOutput.length === 0 ? (
            <div className="text-muted-foreground text-center py-8">
              <Terminal className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Console output will appear here</p>
              <p className="text-xs mt-1">Run your JavaScript code to see logs</p>
            </div>
          ) : (
            consoleOutput.map((output, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-start gap-2 p-2 rounded hover:bg-muted/50 transition-colors"
              >
                <div className="flex-shrink-0 mt-0.5">
                  {getIcon(output.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className={`break-words ${getTextColor(output.type)}`}>
                    {output.message}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {output.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Console;