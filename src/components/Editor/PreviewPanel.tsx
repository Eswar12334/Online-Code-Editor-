import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Minimize2, Download, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEditorStore } from '@/stores/useEditorStore';
import JSZip from 'jszip';
import toast from 'react-hot-toast';

const PreviewPanel = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const { 
    files, 
    addConsoleOutput, 
    isFullscreenPreview, 
    toggleFullscreenPreview,
    saveProject,
    currentProject
  } = useEditorStore();

  const htmlFile = files.find(f => f.language === 'html');
  const cssFile = files.find(f => f.language === 'css');
  const jsFile = files.find(f => f.language === 'javascript');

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

  const handleSave = () => {
    try {
      saveProject();
      toast.success('Project saved successfully!');
    } catch (error) {
      toast.error('Failed to save project');
    }
  };

  const updatePreview = () => {
    if (!iframeRef.current) return;

    const html = htmlFile?.content || '';
    const css = cssFile?.content || '';
    const js = jsFile?.content || '';

    // Create the complete HTML document with CSS and JS
    const srcDoc = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Preview</title>
        <style>
          ${css}
        </style>
      </head>
      <body>
        ${html}
        
        <!-- Animated Code Editor Watermark -->
        <div style="
          position: fixed;
          bottom: 10px;
          right: 10px;
          background: linear-gradient(45deg, rgba(0, 0, 0, 0.8), rgba(66, 66, 66, 0.8));
          color: white;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 10px;
          font-family: monospace;
          z-index: 9999;
          pointer-events: none;
          animation: watermarkPulse 3s ease-in-out infinite;
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(4px);
        ">
          ✨ Code Editor – Powered by YourBrand ✨
        </div>
        
        <style>
          @keyframes watermarkPulse {
            0%, 100% { opacity: 0.7; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.05); }
          }
        </style>
        
        <script>
          // Capture console logs and send to parent
          const originalLog = console.log;
          const originalError = console.error;
          const originalWarn = console.warn;
          
          console.log = function(...args) {
            originalLog.apply(console, args);
            window.parent.postMessage({
              type: 'console',
              level: 'log',
              data: args.map(arg => 
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
              ).join(' ')
            }, '*');
          };
          
          console.error = function(...args) {
            originalError.apply(console, args);
            window.parent.postMessage({
              type: 'console',
              level: 'error',
              data: args.map(arg => 
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
              ).join(' ')
            }, '*');
          };
          
          console.warn = function(...args) {
            originalWarn.apply(console, args);
            window.parent.postMessage({
              type: 'console',
              level: 'warn',
              data: args.map(arg => 
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
              ).join(' ')
            }, '*');
          };
          
          // Capture runtime errors
          window.addEventListener('error', function(e) {
            window.parent.postMessage({
              type: 'console',
              level: 'error',
              data: \`Error: \${e.message} at line \${e.lineno}\`
            }, '*');
          });
          
          try {
            ${js}
          } catch (error) {
            console.error('JavaScript Error:', error.message);
          }
        </script>
      </body>
      </html>
    `;

    iframeRef.current.srcdoc = srcDoc;
  };

  // Listen for messages from iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'console') {
        addConsoleOutput(event.data.level, event.data.data);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [addConsoleOutput]);

  // Update preview when files change
  useEffect(() => {
    const timer = setTimeout(updatePreview, 300); // Debounce updates
    return () => clearTimeout(timer);
  }, [htmlFile?.content, cssFile?.content, jsFile?.content]);

  return (
    <motion.div 
      className={`w-full h-full bg-white relative ${isFullscreenPreview ? 'fixed inset-0 z-50' : ''}`}
      initial={false}
      animate={isFullscreenPreview ? { scale: 1.02 } : { scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Preview Controls */}
      <div className="absolute top-2 right-2 z-10 flex gap-2">
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSave}
            className="bg-black/20 hover:bg-black/30 text-white backdrop-blur-sm"
          >
            <Save className="w-4 h-4" />
          </Button>
        </motion.div>
        
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDownload}
            className="bg-black/20 hover:bg-black/30 text-white backdrop-blur-sm"
          >
            <Download className="w-4 h-4" />
          </Button>
        </motion.div>
        
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleFullscreenPreview}
            className="bg-black/20 hover:bg-black/30 text-white backdrop-blur-sm"
          >
            {isFullscreenPreview ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </Button>
        </motion.div>
      </div>

      <iframe
        ref={iframeRef}
        className="w-full h-full border-0"
        title="Code Preview"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      />
    </motion.div>
  );
};

export default PreviewPanel;