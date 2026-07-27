import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Calendar, 
  FileText, 
  Trash2, 
  Copy, 
  ExternalLink,
  Filter,
  ArrowLeft,
  Save,
  Download,
  Maximize2,
  Minimize2,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useEditorStore } from '@/stores/useEditorStore';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import toast from 'react-hot-toast';
import Editor from '@monaco-editor/react';
import JSZip from 'jszip';

const Projects = () => {
  const { 
    savedProjects, 
    loadProject, 
    deleteProject, 
    duplicateProject, 
    createProject,
    files,
    activeTab,
    setActiveTab,
    updateFileContent,
    saveProject,
    theme,
    addConsoleOutput,
    isFullscreenPreview,
    toggleFullscreenPreview,
    currentProject
  } = useEditorStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'date'>('date');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editingName, setEditingName] = useState('');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const filteredProjects = savedProjects
    .filter(project => 
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.description && project.description.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  const handleCreateProject = () => {
    if (newProjectName.trim()) {
      createProject(newProjectName, 'A fresh coding project');
      toast.success('New project created!');
      setShowCreateDialog(false);
      setNewProjectName('');
      setSelectedProject(currentProject?.id || null);
    } else {
      toast.error('Please enter a project name');
    }
  };

  const handleProjectClick = (projectId: string) => {
    loadProject(projectId);
    setSelectedProject(projectId);
    toast.success('Project loaded!');
  };

  const handleBackToProjects = () => {
    setSelectedProject(null);
  };

  const handleSaveProject = () => {
    try {
      saveProject();
      toast.success('Project saved successfully!');
    } catch (error) {
      toast.error('Failed to save project');
    }
  };

  const handleDownloadProject = () => {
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

  const updateProjectName = () => {
    if (editingName.trim() && currentProject) {
      setIsEditingName(false);
      toast.success('Project name updated!');
    }
  };

  const updatePreview = () => {
    if (!iframeRef.current) return;

    const htmlFile = files.find(f => f.language === 'html');
    const cssFile = files.find(f => f.language === 'css');
    const jsFile = files.find(f => f.language === 'javascript');

    const html = htmlFile?.content || '';
    const css = cssFile?.content || '';
    const js = jsFile?.content || '';

    const srcDoc = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Preview</title>
        <style>${css}</style>
      </head>
      <body>
        ${html}
        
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
    if (selectedProject) {
      const timer = setTimeout(updatePreview, 300);
      return () => clearTimeout(timer);
    }
  }, [files, selectedProject]);

  const activeFile = files.find(file => file.id === activeTab);

  const handleDeleteProject = (projectId: string) => {
    deleteProject(projectId);
    toast.success('Project deleted!');
  };

  const handleDuplicateProject = (projectId: string) => {
    duplicateProject(projectId);
    toast.success('Project duplicated!');
  };

  const getLanguageStats = (project: any) => {
    const languages = project.files.map((f: any) => f.language);
    const counts = languages.reduce((acc: any, lang: string) => {
      acc[lang] = (acc[lang] || 0) + 1;
      return acc;
    }, {});
    
    return Object.entries(counts).map(([lang, count]) => `${count} ${lang}`).join(', ');
  };

  // If a project is selected, show the editor
  if (selectedProject && currentProject) {
    return (
      <div className="h-screen flex flex-col bg-background">
        {/* Project Header */}
        <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button variant="ghost" size="sm" onClick={handleBackToProjects}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Projects
                </Button>
              </motion.div>
              
              <div className="flex items-center gap-2">
                {isEditingName ? (
                  <div className="flex items-center gap-2">
                    <Input
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && updateProjectName()}
                      className="h-8 w-64"
                      autoFocus
                    />
                    <Button size="sm" onClick={updateProjectName}>Save</Button>
                  </div>
                ) : (
                  <h1 
                    className="text-xl font-semibold cursor-pointer hover:text-primary transition-colors"
                    onClick={() => {
                      setIsEditingName(true);
                      setEditingName(currentProject.name);
                    }}
                  >
                    {currentProject.name}
                  </h1>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button variant="ghost" size="sm" onClick={handleSaveProject}>
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button variant="ghost" size="sm" onClick={handleDownloadProject}>
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Editor Layout */}
        <div className="flex-1 flex">
          {/* Left Panel - Code Editor */}
          <div className="w-1/2 flex flex-col border-r border-border/50">
            {/* Editor Tabs */}
            <div className="border-b border-border/50 bg-card/30">
              <div className="flex items-center px-4 py-2 overflow-x-auto">
                {files.map((file) => (
                  <motion.button
                    key={file.id}
                    onClick={() => setActiveTab(file.id)}
                    className={`px-4 py-2 text-sm whitespace-nowrap rounded-t-lg transition-all ${
                      activeTab === file.id
                        ? 'bg-background text-foreground border-t border-l border-r border-border'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="mr-2">{file.icon}</span>
                    {file.name}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Code Editor */}
            <div className="flex-1">
              {activeFile ? (
                <Editor
                  height="100%"
                  language={activeFile.language}
                  value={activeFile.content}
                  onChange={(value) => value !== undefined && updateFileContent(activeFile.id, value)}
                  theme={theme === 'dark' ? 'vs-dark' : 'light'}
                  options={{
                    minimap: { enabled: true },
                    fontSize: 14,
                    lineNumbers: 'on',
                    automaticLayout: true,
                    tabSize: 2,
                    wordWrap: 'on',
                    fontFamily: '"Fira Code", "Cascadia Code", "SF Mono", "Monaco", "Inconsolata", "Roboto Mono", "Source Code Pro", monospace',
                    fontLigatures: true,
                    formatOnPaste: true,
                    formatOnType: true,
                  }}
                />
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <p>No file selected</p>
                    <p className="text-sm">Select a file to start coding</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Live Preview */}
          <div className="w-1/2 flex flex-col">
            <div className="border-b border-border/50 bg-card/30">
              <div className="flex items-center justify-between px-4 py-2">
                <h3 className="text-sm font-medium">Live Preview</h3>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleFullscreenPreview}
                  >
                    {isFullscreenPreview ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </Button>
                </motion.div>
              </div>
            </div>
            
            <motion.div 
              className={`flex-1 bg-white relative ${isFullscreenPreview ? 'fixed inset-0 z-50' : ''}`}
              initial={false}
              animate={isFullscreenPreview ? { scale: 1.02 } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <iframe
                ref={iframeRef}
                className="w-full h-full border-0"
                title="Live Preview"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">My Projects</h1>
            <p className="text-muted-foreground">
              Manage and organize your coding projects
            </p>
          </div>
          
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </motion.div>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Project</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="project-name">Project Name</Label>
                  <Input
                    id="project-name"
                    placeholder="Enter project name..."
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleCreateProject()}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateProject} className="bg-gradient-primary">
                    Create Project
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4 mb-8"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Sort by {sortBy}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setSortBy('date')}>
              <Calendar className="w-4 h-4 mr-2" />
              Date Modified
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSortBy('name')}>
              <FileText className="w-4 h-4 mr-2" />
              Name
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </motion.div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center py-12"
        >
          <div className="text-6xl mb-4">📂</div>
          <h3 className="text-xl font-semibold mb-2">
            {searchQuery ? 'No projects found' : 'No projects yet'}
          </h3>
          <p className="text-muted-foreground mb-6">
            {searchQuery 
              ? 'Try adjusting your search terms'
              : 'Create your first project to get started'
            }
          </p>
          {!searchQuery && (
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-primary">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Your First Project
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Project</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="project-name">Project Name</Label>
                    <Input
                      id="project-name"
                      placeholder="Enter project name..."
                      value={newProjectName}
                      onChange={(e) => setNewProjectName(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleCreateProject()}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleCreateProject} className="bg-gradient-primary">
                      Create Project
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Card className="h-full hover:shadow-medium transition-all duration-300 cursor-pointer border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg truncate group-hover:text-primary transition-colors">{project.name}</CardTitle>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="w-1 h-1 bg-current rounded-full"></div>
                          <div className="w-1 h-1 bg-current rounded-full"></div>
                          <div className="w-1 h-1 bg-current rounded-full"></div>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => handleProjectClick(project.id)}>
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Open
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDuplicateProject(project.id)}>
                          <Copy className="w-4 h-4 mr-2" />
                          Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleDeleteProject(project.id)}
                          className="text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  {project.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>
                  )}
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    {/* File count and languages */}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {project.files.length} file{project.files.length !== 1 ? 's' : ''}
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {getLanguageStats(project)}
                      </span>
                    </div>
                    
                    {/* Dates */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Created {new Date(project.createdAt).toLocaleDateString()}</span>
                      <span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex gap-2">
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                        <Button 
                          size="sm" 
                          className="w-full" 
                          onClick={() => handleProjectClick(project.id)}
                        >
                          <ExternalLink className="w-4 h-4 mr-1" />
                          Open
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Projects;