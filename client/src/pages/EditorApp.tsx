import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { featureContentCopy } from '@/lib/featureContentCopy';
import { useTranslation } from 'react-i18next';
import { useProject } from '@/contexts/ProjectContext';
import { trpc } from '@/lib/trpc';
import { suggestExtension, detectLanguage, detectLanguageFromExtension, getExtensionByLanguage } from '@/lib/fileTemplates';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { BackupManager } from '@/components/BackupManager';
import { BackupDropdown } from '@/components/BackupDropdown';
import { CodeEditor } from '@/components/CodeEditor';
import { PreviewPanel } from '@/components/PreviewPanel';
import { PerfCheck } from '@/components/PerfCheck';
import { AIAssistant } from '@/components/AIAssistant';
import { ProjectCollaborators } from '@/components/ProjectCollaborators';
import { ProjectLaunchWizard } from '@/components/ProjectLaunchWizard';
import { TwoFactorSetup } from '@/components/TwoFactorSetup';
import { VersionHistory } from '@/components/VersionHistory';
import { TemplateMarketplace } from '@/components/TemplateMarketplace';
import { NewProjectDialog } from '@/components/NewProjectDialog';
import { AppFooter } from '@/components/AppFooter';
import { AdBanner } from '@/components/AdBanner';
import { TechAd } from '@/components/TechAd';
import { FileExplorer } from '@/components/FileExplorer';
import SearchResultsPanel from '@/components/SearchResultsPanel';
import { GreenBoxHybrid } from '@/components/GreenBoxHybrid';
import { useAutosave } from '@/hooks/useAutosave';
import { getLoginUrl } from '@/const';
import { getEditorAppCopy } from '@/lib/editorAppCopy';
import type { EditorAppCopyKey } from '@/lib/editorAppCopy';
import { getEditorAppLabelFallback } from '@/lib/editorAppLabelFallbacks';
import { normalizePreviewPath } from '@/lib/previewFileResolver';
import { normalizeAssistantProjectPath } from '@/lib/assistantProjectContext';
import type { AssistantProjectMove } from '@/lib/assistantCodeFiles';
import { validateAssistantProjectReferences } from '@/lib/assistantProjectIntegrity';
import { createPreviewAssetDocument, isPreviewBinaryAsset } from '@/lib/previewAssets';
import { createPreviewDataDocument } from '@/lib/previewDataViewer';
import { createPreviewRuntimeDocument, getPreviewExecutionSupport, getPreviewRuntimeNotice } from '@/lib/previewRuntime';
import { Loader2, Save, Play, Bot, FolderOpen, FileCode, Search, Menu, X, LogOut, Download, Upload, FolderUp, FilePlus, FolderPlus, Monitor, Smartphone, RotateCw, ChevronDown, CheckCircle2, AlertCircle, Store, Minus, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from '@/components/ui/dropdown-menu';
import { Helmet } from "react-helmet-async";

const normalizeExplorerPath = (path: string) => path.split('/').filter(Boolean).join('/');

function EditorPreviewMirror({ depth = 4 }: { depth?: number }) {
  if (depth <= 0) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-950 text-cyan-400 text-2xl font-semibold">
        &infin;
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col overflow-hidden bg-slate-900">
      <div className="h-8 shrink-0 flex items-center justify-between border-b border-slate-700 bg-slate-800 px-3 text-[10px] text-slate-300">
        <span className="font-semibold text-white">Tatik.space <span className="ml-1 rounded bg-slate-600 px-1 py-0.5 text-[8px]">PRO</span></span>
        <span className="hidden sm:inline">Soluzioni · Analisi · Risorse</span>
      </div>
      <div className="min-h-0 flex-1 flex">
        <div className="w-[42%] border-r border-slate-700 bg-slate-950 p-3 font-mono text-[10px] leading-5 text-slate-300 select-none">
          <div className="mb-2 text-sky-400">index.html</div>
          <div><span className="text-pink-400">&lt;main</span> <span className="text-amber-300">class</span>=<span className="text-emerald-400">&quot;workspace&quot;</span><span className="text-pink-400">&gt;</span></div>
          <div className="pl-3"><span className="text-pink-400">&lt;h1&gt;</span>Tatik.space<span className="text-pink-400">&lt;/h1&gt;</span></div>
          <div className="pl-3"><span className="text-pink-400">&lt;section</span> <span className="text-amber-300">id</span>=<span className="text-emerald-400">&quot;preview&quot;</span><span className="text-pink-400">&gt;</span></div>
          <div className="pl-6 text-slate-500">/* {depth} */</div>
          <div><span className="text-pink-400">&lt;/main&gt;</span></div>
        </div>
        <div className="w-[58%] flex flex-col bg-white">
          <div className="h-8 shrink-0 flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3 text-[10px] text-slate-700">
            <span>Anteprima</span>
            <span className="rounded border border-slate-300 px-2 py-0.5">Aggiorna</span>
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden bg-slate-50">
            {depth > 0 ? (
              <div className="absolute inset-2 opacity-95">
                <EditorPreviewMirror depth={depth - 1} />
              </div>
            ) : (
              <EditorPreviewMirror depth={0} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EditorApp() {
  const { user, loading: authLoading } = useAuth();
  const { language } = useLanguage();
  const sponsorLabel = (featureContentCopy[language] ?? featureContentCopy.en).sponsorLink;
  const { t: i18nT } = useTranslation();
  const editorText = (key: EditorAppCopyKey, values: Record<string, string | number> = {}) =>
    getEditorAppCopy(language, key, values);
  const editorLabel = (key: string) =>
    getEditorAppLabelFallback(language, key as Parameters<typeof getEditorAppLabelFallback>[1]) ?? i18nT(key);
  const { setCurrentProject: setContextProject } = useProject();
  const [currentProject, setCurrentProject] = useState<number | null>(null);
  const [currentFile, setCurrentFile] = useState<any>(null);
  const [editorContent, setEditorContent] = useState('');
  const [htmlContent, setHtmlContent] = useState('');
  const [previewNavigationHash, setPreviewNavigationHash] = useState('');
  const [cssContent, setCssContent] = useState('');
  const [jsContent, setJsContent] = useState('');
  const [externalPreviewUrl, setExternalPreviewUrl] = useState<string | null>(null);
  const [isCheckingDevServer, setIsCheckingDevServer] = useState(false);
  const [detectedViteProject, setDetectedViteProject] = useState(false);
  const [previewMode, setPreviewMode] = useState<'static' | 'vite-react' | 'compiled'>('static');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchPanelOpen, setSearchPanelOpen] = useState(true);
  const [jumpToLine, setJumpToLine] = useState<number | null>(null);
  const [editorHighlights, setEditorHighlights] = useState<{ from: number; to: number }[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState<'plaintext' | 'javascript' | 'typescript' | 'html' | 'css' | 'python' | 'xml' | 'json' | 'markdown' | 'sql'>('plaintext');
  const [showBackupDialog, setShowBackupDialog] = useState(false);
  const [newProjectDialogOpen, setNewProjectDialogOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [trialDaysLeft, setTrialDaysLeft] = useState(60);
  const [isPromoCollapsed, setIsPromoCollapsed] = useState<boolean>(() => {
    try {
      const savedPreference = localStorage.getItem('editor_promo_collapsed');
      if (savedPreference !== null) return savedPreference === '1';
      return window.matchMedia('(max-width: 1023px)').matches;
    } catch (e) {
      return typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches;
    }
  });
  const [versions, setVersions] = useState<any[]>([]);
  const [localFiles, setLocalFiles] = useState<any[]>([]);
  const [isLoadingFolder, setIsLoadingFolder] = useState(false);
  const [openedFolderName, setOpenedFolderName] = useState<string | null>(null);
  const [previewKey, setPreviewKey] = useState(0);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [editorRotated, setEditorRotated] = useState(false);
  const [rotatedEditorExtraHeight, setRotatedEditorExtraHeight] = useState(0);
  const [previewRotated, setPreviewRotated] = useState(false);
  const [rotatedPreviewExtraHeight, setRotatedPreviewExtraHeight] = useState(0);
  const editorRotateAreaRef = useRef<HTMLDivElement>(null);
  const editorRotateContentRef = useRef<HTMLDivElement>(null);
  const [savingFilePath, setSavingFilePath] = useState<string | null>(null);
  const [savingFileName, setSavingFileName] = useState<string | null>(null);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [customSavePath, setCustomSavePath] = useState('');
  const [savingFileContent, setSavingFileContent] = useState<string>('');
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved' | 'error'>('saved');
  const [selectedDirectoryHandle, setSelectedDirectoryHandle] = useState<any>(null);
  const [newFileDialogOpen, setNewFileDialogOpen] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [suggestedExtension, setSuggestedExtension] = useState('');
  const [suggestedLanguage, setSuggestedLanguage] = useState('');
  const [detectedLanguageLabel, setDetectedLanguageLabel] = useState('');
  const [newFolderDialogOpen, setNewFolderDialogOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [openFiles, setOpenFiles] = useState<any[]>([]);
  const [confirmCloseDialogOpen, setConfirmCloseDialogOpen] = useState(false);
  const [pendingCloseTarget, setPendingCloseTarget] = useState<{
    type: 'file' | 'folder';
    path: string;
    hideFromExplorer: boolean;
  } | null>(null);
  const [closedExplorerPaths, setClosedExplorerPaths] = useState<string[]>([]);
  const [sidebarWidth, setSidebarWidth] = useState(256); // default 16rem (64 * 4)
  const [editorWidth, setEditorWidth] = useState(150); // Initial min width
  const [previewWidth, setPreviewWidth] = useState(200); // Preview panel width
  const [isResizing, setIsResizing] = useState<'sidebar' | 'editor' | 'preview' | null>(null);

  // Use refs to keep track of current state for event listeners
  const isResizingRef = useRef<'sidebar' | 'editor' | 'preview' | null>(null);
  const resizeStartRef = useRef<any>({});
  const sidebarWidthRef = useRef(256);
  const editorWidthRef = useRef(150);
  const previewWidthRef = useRef(200);
  const projectSetupAttemptedRef = useRef(false);

  useEffect(() => {
    const area = editorRotateAreaRef.current;
    const content = editorRotateContentRef.current;
    if (!area || !content) return;

    let measurementFrame = 0;
    const updateRotatedSize = () => {
      if (measurementFrame) cancelAnimationFrame(measurementFrame);
      measurementFrame = requestAnimationFrame(() => {
        measurementFrame = 0;
        const { width, height } = area.getBoundingClientRect();
        const rotatedWidth = `${height}px`;
        const rotatedHeight = `${width}px`;
        if (content.style.getPropertyValue('--rotated-content-width') !== rotatedWidth) {
          content.style.setProperty('--rotated-content-width', rotatedWidth);
        }
        if (content.style.getPropertyValue('--rotated-content-height') !== rotatedHeight) {
          content.style.setProperty('--rotated-content-height', rotatedHeight);
        }
      });
    };

    updateRotatedSize();
    const observer = new ResizeObserver(updateRotatedSize);
    observer.observe(area);
    return () => {
      observer.disconnect();
      if (measurementFrame) cancelAnimationFrame(measurementFrame);
    };
  }, [editorRotated]);

  const isBinaryAsset = (fileName: string) => isPreviewBinaryAsset(fileName);

  const readProjectFile = (file: File): Promise<string> => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error ?? new Error(`Unable to read ${file.name}`));
    if (isBinaryAsset(file.name)) reader.readAsDataURL(file);
    else reader.readAsText(file);
  });

  // Update refs whenever state changes
  useEffect(() => {
    isResizingRef.current = isResizing;
  }, [isResizing]);

  useEffect(() => {
    sidebarWidthRef.current = sidebarWidth;
    document.documentElement.style.setProperty('--sidebar-width', `${sidebarWidth}px`);
  }, [sidebarWidth]);

  useEffect(() => {
    editorWidthRef.current = editorWidth;
  }, [editorWidth]);

  useEffect(() => {
    previewWidthRef.current = previewWidth;
  }, [previewWidth]);



  // Update global project context when folder is opened
  useEffect(() => {
    if (openedFolderName) {
      setContextProject(1, openedFolderName); // Use folder name as project name
    }
    // Don't reset the context when folder is closed - keep it so user can navigate back
  }, [openedFolderName, setContextProject]);

  // Load folder from localStorage when navigating from Files page
  useEffect(() => {
    try {
      const folderName = localStorage.getItem('editor_current_folder');
      if (folderName) {
        const folderFilesJson = localStorage.getItem(`editor_folder_${folderName}`);
        if (folderFilesJson) {
          const folderFiles = JSON.parse(folderFilesJson);
          setOpenedFolderName(folderName);
          setLocalFiles(folderFiles);
          // Clean up localStorage
          localStorage.removeItem('editor_current_folder');
          localStorage.removeItem(`editor_folder_${folderName}`);
          toast.success(editorText('folderLoaded', { name: folderName }));
        }
      }
    } catch (err) {
      console.error('Error loading folder from localStorage:', err);
    }
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem("tatik_purchased_marketplace_template");
    if (!stored) return;
    try {
      const imported = JSON.parse(stored) as {
        title?: string;
        fileName?: string;
        content?: string;
        files?: Array<{ name: string; path?: string; content: string }>;
      };
      const importedFiles = Array.isArray(imported.files) && imported.files.length
        ? imported.files.map((file, index) => ({
            id: `marketplace-${Date.now()}-${index}`,
            name: file.name,
            path: file.path || file.name,
            content: file.content,
            type: "file" as const,
            isLocal: true,
          }))
        : [{
            id: `marketplace-${Date.now()}`,
            name: imported.fileName || "template.html",
            path: imported.fileName || "template.html",
            content: imported.content || "",
            type: "file" as const,
            isLocal: true,
          }];
      const initialFile = importedFiles.find((file) => /\.html?$/i.test(file.name)) || importedFiles[0];
      setLocalFiles((current) => [...current, ...importedFiles]);
      setOpenedFolderName(imported.title || editorText('purchasedTemplate'));
      setCurrentFile(initialFile);
      setEditorContent(initialFile.content);
      const extension = initialFile.name.split(".").pop()?.toLowerCase();
      const languageByExtension: Record<string, typeof selectedLanguage> = {
        html: "html", htm: "html", css: "css", js: "javascript", jsx: "javascript",
        ts: "typescript", tsx: "typescript", json: "json", md: "markdown",
      };
      setSelectedLanguage(languageByExtension[extension || ""] || "plaintext");
      localStorage.removeItem("tatik_purchased_marketplace_template");
      toast.success(editorText('templateAcquired', { name: imported.title || initialFile.name }));
    } catch (error) {
      console.error("Impossibile importare il template acquistato", error);
      toast.error(editorText('templateUnreadable'));
      localStorage.removeItem("tatik_purchased_marketplace_template");
    }
  }, []);

  const { data: projects = [], isLoading: projectsLoading } = trpc.projects.list.useQuery(undefined, {
    enabled: !!user,
  });

  const utils = trpc.useContext();

  const createProjectMutation = trpc.projects.create.useMutation({
    onSuccess: (data) => {
      console.log('[EditorApp] Project created:', data.id);
      // Auto-select the newly created project
      setCurrentProject(data.id);
      utils.projects.list.invalidate();
    },
  });

  // Auto-select first project when list is loaded, or create one if list is empty
  useEffect(() => {
    if (projectSetupAttemptedRef.current) return; // Already attempted setup
    if (!user) return; // Not authenticated yet
    if (projectsLoading) return; // Still loading projects

    projectSetupAttemptedRef.current = true;

    if (projects.length === 0) {
      console.log('[EditorApp] No projects found, creating default project');
      createProjectMutation.mutate({
        name: editorText('newDefaultProject'),
        description: editorText('defaultProjectDescription'),
      });
    } else if (projects.length > 0 && !currentProject) {
      console.log('[EditorApp] Auto-selecting first project:', projects[0].id);
      setCurrentProject(projects[0].id);
    }
  }, [projects, projectsLoading, user, createProjectMutation]);

  const { data: files = [], isLoading: filesLoading } = trpc.files.list.useQuery(
    { projectId: currentProject! },
    { enabled: !!currentProject }
  );

  const previewFiles = useMemo(() => {
    const merged = new Map<string, any>();
    [...files, ...localFiles].forEach(file => {
      merged.set(file.path, file);
    });

    if (currentFile) {
      const existing = merged.get(currentFile.path);
      merged.set(currentFile.path, {
        ...(existing || currentFile),
        ...currentFile,
        content: editorContent,
      });
    }

    return Array.from(merged.values());
  }, [files, localFiles, currentFile, editorContent]);
  const explorerFiles = useMemo(
    () => [...files, ...localFiles].filter(file =>
      !closedExplorerPaths.some(path => {
        const normalizedFilePath = normalizeExplorerPath(file.path);
        return normalizedFilePath === path || normalizedFilePath.startsWith(`${path}/`);
      })
    ),
    [files, localFiles, closedExplorerPaths],
  );
  const createFileMutation = trpc.files.create.useMutation({
    onSuccess: (res) => {
      console.log('[DEBUG] createFileMutation onSuccess:', res);
      toast.success(editorText('serverFileCreated'));
      // Invalidate server files list so it refreshes
      if (currentProject) {
        utils.files.list.invalidate({ projectId: currentProject });
      }
    },
    onError: (err) => {
      toast.error(editorText('createFileError', { error: err.message }));
    },
  });
  const createAssistantFilesMutation = trpc.files.createAssistantFiles.useMutation();
  const updateFilePathMutation = trpc.files.updatePath.useMutation();
  const renameFolderMutation = trpc.files.renameFolder.useMutation();

  // copied template helper
  const [copiedTemplate, setCopiedTemplate] = useState<{ code: string; name: string } | null>(null);
  const [templateToOpen, setTemplateToOpen] = useState<{ code: string; name: string; fileName: string } | null>(null);
  const [fileToOpenId, setFileToOpenId] = useState<string | null>(null);
  const openAttemptedRef = useRef(false);

  useEffect(() => {
    const stored = localStorage.getItem('copied_template');
    if (stored) {
      try {
        setCopiedTemplate(JSON.parse(stored));
      } catch { }
    }

    // Check if we need to open a template from localStorage
    const storedTemplate = localStorage.getItem('template_to_open');
    if (storedTemplate) {
      try {
        const templateData = JSON.parse(storedTemplate);
        console.log('[EditorApp] Found template_to_open in localStorage:', templateData.fileName);
        setTemplateToOpen(templateData);
      } catch (err) {
        console.error('[EditorApp] Failed to parse template_to_open:', err);
      }
    }

    // Check if we need to open a file from localStorage
    const fileId = localStorage.getItem('to_open_file_id');
    if (fileId) {
      setFileToOpenId(fileId);
    }
  }, []);

  // Auto-open file when navigating from Files page
  useEffect(() => {
    if (fileToOpenId && files.length > 0 && !openAttemptedRef.current) {
      const foundFile = files.find((f: any) => f.id === parseInt(fileToOpenId));
      if (foundFile) {
        setCurrentFile(foundFile);
        setEditorContent(foundFile.content || '');
        // Detect language from filename
        const ext = foundFile.name?.split('.').pop()?.toLowerCase() || 'html';
        const langMap: any = { html: 'html', css: 'css', js: 'javascript', jsx: 'javascript', ts: 'typescript', tsx: 'typescript', json: 'json', py: 'python', java: 'java', rb: 'ruby', php: 'php', xml: 'xml', sql: 'sql' };
        setSelectedLanguage(langMap[ext] || 'html');
        localStorage.removeItem('to_open_file_id');
        setFileToOpenId(null);
        openAttemptedRef.current = true;
        toast.success(editorText('fileOpened', { name: foundFile.name }));
      }
    }
  }, [files, fileToOpenId]);

  const handleOpenCopiedTemplate = async () => {
    if (!copiedTemplate) return;
    try {
      const fileName = `${copiedTemplate.name.replace(/\s+/g, '_')}.html`;
      const fileResult = await createFileMutation.mutateAsync({
        name: fileName,
        content: copiedTemplate.code,
        projectId: currentProject!,
        path: `/${fileName}`,
      });

      // Reload files list to get the new file
      await new Promise(r => setTimeout(r, 500));

      // Find and select the newly created file
      const newFile = {
        id: fileResult.fileId,
        name: fileName,
        content: copiedTemplate.code,
        path: `/${fileName}`,
        projectId: currentProject,
      };

      setCurrentFile(newFile);
      setEditorContent(copiedTemplate.code);
      setSelectedLanguage('html');
      toast.success(editorText('templateLoaded', { name: copiedTemplate.name }));

      localStorage.removeItem('copied_template');
      setCopiedTemplate(null);
    } catch (error) {
      toast.error(editorText('templateOpenError'));
    }
  };

  // Manually open the template that was marked for opening after purchase
  const handleOpenTemplateFromPurchase = async () => {
    if (!templateToOpen) return;
    if (!currentProject) {
      toast.error(editorText('noProjectForTemplate'));
      return;
    }

    try {
      const fileResult = await createFileMutation.mutateAsync({
        name: templateToOpen.fileName,
        content: templateToOpen.code,
        projectId: currentProject,
        path: `/${templateToOpen.fileName}`,
      });

      const newFile = {
        id: fileResult.fileId,
        name: templateToOpen.fileName,
        content: templateToOpen.code,
        path: `/${templateToOpen.fileName}`,
        projectId: currentProject,
      };

      setCurrentFile(newFile);
      setEditorContent(templateToOpen.code);
      setSelectedLanguage('html');
      toast.success(editorText('templateLoaded', { name: templateToOpen.name }));
      localStorage.removeItem('template_to_open');
      setTemplateToOpen(null);
    } catch (err) {
      console.error('[EditorApp] Error opening template from purchase (manual):', err);
      toast.error(editorText('templateOpenError'));
    }
  };

  // Auto-open template if coming from purchase
  useEffect(() => {
    const openTemplateFromPurchaseAsync = async () => {
      console.log('[EditorApp] Template opening check:', { templateToOpen: !!templateToOpen, currentProject });

      if (!templateToOpen) {
        console.log('[EditorApp] No template to open');
        return;
      }

      if (!currentProject) {
        console.log('[EditorApp] Waiting for currentProject to be set...');
        return;
      }

      try {
        console.log('[EditorApp] Opening template:', templateToOpen.fileName);
        const fileResult = await createFileMutation.mutateAsync({
          name: templateToOpen.fileName,
          content: templateToOpen.code,
          projectId: currentProject,
          path: `/${templateToOpen.fileName}`,
        });

        // Reload files list to get the new file
        await new Promise(r => setTimeout(r, 500));

        // Find and select the newly created file
        const newFile = {
          id: fileResult.fileId,
          name: templateToOpen.fileName,
          content: templateToOpen.code,
          path: `/${templateToOpen.fileName}`,
          projectId: currentProject,
        };

        setCurrentFile(newFile);
        setEditorContent(templateToOpen.code);
        setSelectedLanguage('html');
        toast.success(editorText('templateLoaded', { name: templateToOpen.name }));

        localStorage.removeItem('template_to_open');
        setTemplateToOpen(null);
      } catch (error) {
        console.error('[EditorApp] Error opening template from purchase:', error);
        toast.error(editorText('templateOpenError'));
      }
    };

    openTemplateFromPurchaseAsync();
  }, [templateToOpen, currentProject]);

  const updateFileMutation = trpc.files.update.useMutation({
    onSuccess: () => {
      toast.success(editorText('fileSaved'));
    },
    onError: (error) => {
      toast.error(editorText('saveError', { error: error.message }));
    },
  });

  const logoutMutation = trpc.auth.logout.useMutation({
    onSuccess: () => {
      window.location.href = '/';
    },
  });

  // Load panel sizes from localStorage
  useEffect(() => {
    try {
      const total = window.innerWidth;
      const sidebar = 256;
      const remaining = total - sidebar - 16; // 16 = space for dividers
      const editor = Math.floor(remaining * 0.5);
      const preview = remaining - editor;
      setSidebarWidth(sidebar);
      setEditorWidth(Math.max(200, editor));
      setPreviewWidth(Math.max(200, preview));
    } catch (err) {
      console.warn('Failed to reset panel sizes:', err);
    }
  }, []);

  // Initialize session start time for editing metrics
  useEffect(() => {
    if (!sessionStorage.getItem('sessionStart')) {
      sessionStorage.setItem('sessionStart', new Date().toISOString());
    }
  }, []);

  // Calculate editor width on mount if not set
  useEffect(() => {
    const calculateEditorWidth = () => {
      const mainElement = document.querySelector('main');
      if (mainElement && editorWidth <= 150) { // Only calculate if still at default
        const mainWidth = mainElement.getBoundingClientRect().width;
        if (mainWidth > 0) {
          const calculated = Math.max(300, mainWidth * 0.6);
          setEditorWidth(calculated);
        }
      }
    };

    // Try immediately and also after a small delay
    calculateEditorWidth();
    const timer = setTimeout(calculateEditorWidth, 200);

    return () => clearTimeout(timer);
  }, []);

  // Save panel sizes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tatik_panel_sizes', JSON.stringify({ sidebarWidth, editorWidth, previewWidth }));
    } catch (err) {
      console.warn('Failed to save panel sizes:', err);
    }
  }, [sidebarWidth, editorWidth, previewWidth]);

  // Handle global mouse move for resizing SIDEBAR-EDITOR divisor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizingRef.current !== 'sidebar') return;

      const delta = e.clientX - resizeStartRef.current.x;
      const minSidebar = 150;
      const maxSidebar = 400;
      const newSidebarWidth = Math.max(minSidebar, Math.min(maxSidebar, resizeStartRef.current.width + delta));
      const sidebarDelta = newSidebarWidth - resizeStartRef.current.width;
      const newEditorWidth = Math.max(200, (resizeStartRef.current as any).editorWidth - sidebarDelta);

      setSidebarWidth(newSidebarWidth);
      setEditorWidth(newEditorWidth);
      // Update refs immediately
      sidebarWidthRef.current = newSidebarWidth;
      editorWidthRef.current = newEditorWidth;
    };

    const handleMouseUp = () => {
      if (isResizingRef.current === 'sidebar') {
        isResizingRef.current = null;
        document.body.style.userSelect = '';
        setIsResizing(null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, false);
    window.addEventListener('mouseup', handleMouseUp, true);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove, false);
      window.removeEventListener('mouseup', handleMouseUp, true);
    };
  }, []);

  // Handle global mouse move for resizing EDITOR-PREVIEW divisor
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isResizingRef.current !== 'editor') return;

      const delta = e.clientX - resizeStartRef.current.x;
      const minEditorWidth = 200;
      const newEditorWidth = Math.max(minEditorWidth, resizeStartRef.current.width + delta);
      const editorDelta = newEditorWidth - resizeStartRef.current.width;
      const newPreviewWidth = Math.max(200, (resizeStartRef.current as any).previewWidth - editorDelta);

      setEditorWidth(newEditorWidth);
      setPreviewWidth(newPreviewWidth);
      // Update refs immediately
      editorWidthRef.current = newEditorWidth;
      previewWidthRef.current = newPreviewWidth;
    };

    const handleMouseUp = () => {
      if (isResizingRef.current === 'editor') {
        isResizingRef.current = null;
        document.body.style.userSelect = '';
        setIsResizing(null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, false);
    window.addEventListener('mouseup', handleMouseUp, true);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove, false);
      window.removeEventListener('mouseup', handleMouseUp, true);
    };
  }, []);

  // Update preview content in real-time based on selected language and editor content
  // SINGLE effect that handles all preview updates
  useEffect(() => {
    console.log('[Preview Effect] Triggered:', {
      currentFile: currentFile?.name,
      editorContentLength: editorContent.length,
      filesCount: files.length,
      localFilesCount: localFiles.length,
      openedFolderName: openedFolderName
    });

    // Check if file explorer is empty - reset preview
    const totalFiles = files.length + localFiles.length;
    if (totalFiles === 0 && !currentFile) {
      console.log('[Preview Effect] No files available - resetting preview');
      setHtmlContent('');
      setCssContent('');
      setJsContent('');
      return;
    }

    // Keep the complete project available while allowing local HTML links to change pages.
    if (openedFolderName) {
      const currentPath = currentFile?.path || currentFile?.name || '';
      if (currentFile && getPreviewExecutionSupport(currentPath) === 'data') {
        setHtmlContent(createPreviewDataDocument(currentPath, editorContent, language));
        setCssContent('');
        setJsContent('');
        return;
      }
      console.log('[Preview Effect] Folder opened - loading complete project');
      const allFiles = previewFiles;
      if (allFiles.length > 0) {
        let indexHtmlContent = '';
        let cssContent = '';
        let jsContent = '';

        if (currentFile && /\.html$/i.test(currentFile.path || currentFile.name || '')) {
          indexHtmlContent = editorContent;
        } else {
          // Find index.html or first HTML file
          for (const f of allFiles) {
            const fileName = (f.path || f.name).toLowerCase();
            if (fileName.includes('index.html')) {
              indexHtmlContent = f.content || '';
              console.log('[Preview] Found index.html:', indexHtmlContent.length, 'bytes');
              break;
            }
          }

          // If no index.html, use first HTML file
          if (!indexHtmlContent) {
            for (const f of allFiles) {
              const fileName = (f.path || f.name).toLowerCase();
              if (fileName.endsWith('.html')) {
                indexHtmlContent = f.content || '';
                console.log('[Preview] Found first HTML file:', fileName, indexHtmlContent.length, 'bytes');
                break;
              }
            }
          }
        }

        // Collect all CSS and JS files
        for (const f of allFiles) {
          const fileName = (f.path || f.name).toLowerCase();
          if (fileName.endsWith('.css')) {
            cssContent += (f.content || '') + '\n';
          } else if (fileName.endsWith('.js') && !fileName.includes('package.json')) {
            jsContent += (f.content || '') + '\n';
          }
        }

        console.log('[Preview] Loading project - HTML:', indexHtmlContent.length, 'bytes, CSS:', cssContent.length, 'bytes, JS:', jsContent.length, 'bytes');

        // Update preview with project files
        if (indexHtmlContent) {
          setHtmlContent(indexHtmlContent);
          setCssContent(cssContent);
          setJsContent(jsContent);
        }
      }
      return;
    }

    // If editing a file (and no folder is opened), show its content with related files
    if (currentFile) {
      const fileName = (currentFile.name || currentFile.path).toLowerCase();
      const fileContent = editorContent || currentFile.content || '';

      console.log('[Preview Effect] Has currentFile:', { fileName, fileContentLength: fileContent.length });

      // Get all available files for finding related content
      // Always include localFiles even if no folder is opened (single files get added to localFiles)
      const allFiles = previewFiles;

      if (isBinaryAsset(fileName) && fileContent.startsWith('data:')) {
        setHtmlContent(createPreviewAssetDocument(fileName, fileContent, language));
        setCssContent('');
        setJsContent('');
        return;
      }

      const currentSupport = getPreviewExecutionSupport(fileName);
      if (currentSupport === 'compiled') {
        setHtmlContent('<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="root"></div></body></html>');
        setCssContent('');
        setJsContent('');
        return;
      }
      if (currentSupport === 'data') {
        setHtmlContent(createPreviewDataDocument(fileName, fileContent, language));
        setCssContent('');
        setJsContent('');
        return;
      }

      // Show HTML files directly
      if (fileName.endsWith('.html')) {
        console.log('[Preview] ✅ Showing HTML file:', fileName, 'Content length:', fileContent.length);
        setHtmlContent(fileContent);
        // Collect related CSS and JS files
        let relatedCss = '';
        let relatedJs = '';
        for (const f of allFiles) {
          const fname = (f.path || f.name).toLowerCase();
          if (fname.endsWith('.css')) {
            relatedCss += (f.content || '') + '\n';
          } else if (fname.endsWith('.js') && !fname.includes('package.json')) {
            relatedJs += (f.content || '') + '\n';
          }
        }
        setCssContent(relatedCss);
        setJsContent(relatedJs);
        return;
      }
      // Show CSS in preview with related HTML and JS
      else if (fileName.endsWith('.css')) {
        console.log('[Preview] ✅ Showing CSS file:', fileName);

        // Find HTML file or create basic one
        let htmlContent = '';
        for (const f of allFiles) {
          const fname = (f.path || f.name).toLowerCase();
          if (fname.endsWith('.html')) {
            htmlContent = f.content || '';
            break;
          }
        }
        // If no HTML found, create basic structure
        if (!htmlContent) {
          htmlContent = `<!DOCTYPE html>
<html>
<head>
  <title>${editorText('preview')}</title>
  <style></style>
</head>
<body>
  <h1>${editorText('cssPreview')}</h1>
  <p>${editorText('cssLinkActive')}</p>
</body>
</html>`;
        }

        // Collect all other CSS and JS files
        let allCss = fileContent + '\n';
        let allJs = '';
        for (const f of allFiles) {
          const fname = (f.path || f.name).toLowerCase();
          if (fname.endsWith('.css') && fname !== fileName) {
            allCss += (f.content || '') + '\n';
          } else if (fname.endsWith('.js') && !fname.includes('package.json')) {
            allJs += (f.content || '') + '\n';
          }
        }

        setHtmlContent(htmlContent);
        setCssContent(allCss);
        setJsContent(allJs);
        return;
      }
      // Show JS in preview with related HTML and CSS
      else if (fileName.endsWith('.js') || fileName.endsWith('.javascript')) {
        console.log('[Preview] ✅ Showing JavaScript file:', fileName);

        // Find HTML file or create basic one
        let htmlContent = '';
        for (const f of allFiles) {
          const fname = (f.path || f.name).toLowerCase();
          if (fname.endsWith('.html')) {
            htmlContent = f.content || '';
            break;
          }
        }
        // If no HTML found, create basic structure
        if (!htmlContent) {
          const isTypeScript = fileName.endsWith('.ts');
          const langLabel = isTypeScript ? 'TypeScript' : 'JavaScript';
          htmlContent = `<!DOCTYPE html>
<html>
<head>
  <title>${editorText('preview')}</title>
</head>
<body>
  <h1>${editorText('javascriptPreview', { language: langLabel })}</h1>
  <p id="output">${editorText('javascriptRunning', { language: langLabel })}</p>
  <script></script>
</body>
</html>`;
        }

        // Collect all CSS files and other JS files
        let allCss = '';
        let allJs = fileContent + '\n';
        for (const f of allFiles) {
          const fname = (f.path || f.name).toLowerCase();
          if (fname.endsWith('.css')) {
            allCss += (f.content || '') + '\n';
          } else if (fname.endsWith('.js') && fname !== fileName && !fname.includes('package.json')) {
            allJs += (f.content || '') + '\n';
          }
        }

        setHtmlContent(htmlContent);
        setCssContent(allCss);
        setJsContent(allJs);
        return;
      } else if (/\.(?:jsx|ts|tsx)$/i.test(fileName)) {
        setHtmlContent('<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="root"></div></body></html>');
        setCssContent('');
        setJsContent('');
        return;
      } else {
        const previewNotice = getPreviewRuntimeNotice(fileName, language);
        setHtmlContent(createPreviewRuntimeDocument(
          previewNotice.heading,
          previewNotice.explanation,
          language,
        ));
        setCssContent('');
        setJsContent('');
        return;
      }
    }

    // If no file being edited, build complete project from files
    // Always use localFiles if available (includes single uploaded files)
    // Otherwise, combine server files and local files
    const allFiles = previewFiles;
    if (allFiles.length > 0) {
      console.log('[Preview Effect] Building project from all files, count:', allFiles.length, 'openedFolder:', openedFolderName);
      let indexHtmlContent = '';
      let cssContent = '';
      let jsContent = '';

      // Find index.html or first HTML file
      for (const f of allFiles) {
        const fileName = (f.path || f.name).toLowerCase();
        if (fileName.includes('index.html')) {
          indexHtmlContent = f.content || '';
          console.log('[Preview] Found index.html:', indexHtmlContent.length, 'bytes');
          break;
        }
      }

      // If no index.html, use first HTML file
      if (!indexHtmlContent) {
        for (const f of allFiles) {
          const fileName = (f.path || f.name).toLowerCase();
          if (fileName.endsWith('.html')) {
            indexHtmlContent = f.content || '';
            console.log('[Preview] Found first HTML file:', fileName, indexHtmlContent.length, 'bytes');
            break;
          }
        }
      }

      // Collect all CSS and JS files
      for (const f of allFiles) {
        const fileName = (f.path || f.name).toLowerCase();
        if (fileName.endsWith('.css')) {
          cssContent += (f.content || '') + '\n';
        } else if (fileName.endsWith('.js') && !fileName.includes('package.json')) {
          jsContent += (f.content || '') + '\n';
        }
      }

      console.log('[Preview] Loading project - HTML:', indexHtmlContent.length, 'bytes, CSS:', cssContent.length, 'bytes, JS:', jsContent.length, 'bytes');

      // Update preview with project files
      if (indexHtmlContent) {
        setHtmlContent(indexHtmlContent);
        setCssContent(cssContent);
        setJsContent(jsContent);
      }
    }
  }, [currentFile, editorContent, previewFiles, openedFolderName]);

  // Keep runtime projects separate from the static HTML/CSS/JS renderer.
  useEffect(() => {
    const allFiles = previewFiles;
    const names = new Set(allFiles.map(f => (f.path || f.name || '').toLowerCase()));
    const packageFile = allFiles.find(file => (file.path || file.name || '').toLowerCase().endsWith('package.json'));
    let packageJson: any = null;
    if (packageFile?.content) {
      try {
        packageJson = JSON.parse(packageFile.content);
      } catch {
        packageJson = null;
      }
    }
    const dependencies = {
      ...(packageJson?.dependencies || {}),
      ...(packageJson?.devDependencies || {}),
    };
    const hasViteConfig = Array.from(names).some(n => /(^|\/)vite\.config\./.test(n));
    const hasReactRuntime = Boolean(dependencies.react || dependencies['react-dom']);
    const hasViteRuntime = Boolean(dependencies.vite || hasViteConfig);
    const hasRuntimeEntry = Array.from(names).some(n =>
      /(^|\/)(src\/)?main\.(jsx?|tsx?)$/.test(n)
      || /(^|\/)(src\/)?index\.(jsx?|tsx?)$/.test(n),
    );

    const detectedReactProject = hasReactRuntime && hasRuntimeEntry;
    const detected = hasViteRuntime || detectedReactProject;
    setDetectedViteProject(detected);
    setPreviewMode(detectedReactProject ? 'compiled' : detected ? 'vite-react' : 'static');

    if (!detected || detectedReactProject) {
      setExternalPreviewUrl(null);
      setIsCheckingDevServer(false);
      return;
    }

    // Try common dev server ports and current origin
    const baseUrl = window.location.origin;
    const candidateUrls = [
      `${baseUrl.replace(/^http/, 'http')}:5173`,
      `${baseUrl.replace(/^http/, 'http')}:3000`,
      `${baseUrl.replace(/^http/, 'http')}:3001`,
      `${baseUrl.replace(/^http/, 'http')}:5174`,
      'http://localhost:5173',
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:5174'
    ];
    let cancelled = false;
    setIsCheckingDevServer(true);
    (async () => {
      for (const url of candidateUrls) {
        try {
          // Try a simple fetch with no-cors; if it resolves assume server responding
          await fetch(url, { mode: 'no-cors' as RequestMode });
          if (cancelled) return;
          console.log('[DevServer Detection] reachable:', url);
          setExternalPreviewUrl(url);
          setIsCheckingDevServer(false);
          return;
        } catch (e) {
          console.log('[DevServer Detection] not reachable:', url, e);
        }
      }
      if (!cancelled) {
        setExternalPreviewUrl(null);
        setIsCheckingDevServer(false);
      }
    })();

    return () => { cancelled = true; };
  }, [previewFiles]);



  const handleDownloadFile = () => {
    if (!currentFile) {
      toast.error(editorText('noFileSelected'));
      return;
    }

    try {
      const content = currentFile.content || '';
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = currentFile.name || 'file.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success(editorLabel('fileDownloaded'));
    } catch (err) {
      console.error('Errore download file:', err);
      toast.error(editorText('downloadError'));
    }
  };

  const handleLocalSave = () => {
    if (!currentFile) {
      toast.error(editorText('noFileSelected'));
      return;
    }

    let mimeType = 'text/plain';
    let fileName = currentFile.name || 'file.txt';

    if (fileName.endsWith('.js') || selectedLanguage === 'javascript') {
      mimeType = 'application/javascript';
      if (!fileName.endsWith('.js')) fileName += '.js';
    } else if (fileName.endsWith('.ts') || selectedLanguage === 'typescript') {
      mimeType = 'application/typescript';
      if (!fileName.endsWith('.ts')) fileName += '.ts';
    } else if (fileName.endsWith('.html') || selectedLanguage === 'html') {
      mimeType = 'text/html';
      if (!fileName.endsWith('.html')) fileName += '.html';
    } else if (fileName.endsWith('.css') || selectedLanguage === 'css') {
      mimeType = 'text/css';
      if (!fileName.endsWith('.css')) fileName += '.css';
    } else if (fileName.endsWith('.py') || selectedLanguage === 'python') {
      mimeType = 'application/x-python';
      if (!fileName.endsWith('.py')) fileName += '.py';
    } else if (fileName.endsWith('.json') || selectedLanguage === 'json') {
      mimeType = 'application/json';
      if (!fileName.endsWith('.json')) fileName += '.json';
    } else if (fileName.endsWith('.xml') || selectedLanguage === 'xml') {
      mimeType = 'application/xml';
      if (!fileName.endsWith('.xml')) fileName += '.xml';
    } else if (fileName.endsWith('.sql') || selectedLanguage === 'sql') {
      mimeType = 'application/sql';
      if (!fileName.endsWith('.sql')) fileName += '.sql';
    } else if (fileName.endsWith('.md') || selectedLanguage === 'markdown') {
      mimeType = 'text/markdown';
      if (!fileName.endsWith('.md')) fileName += '.md';
    }

    try {
      const element = document.createElement('a');
      const fileBlob = new Blob([editorContent], { type: mimeType });
      element.href = URL.createObjectURL(fileBlob);
      element.download = fileName;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      URL.revokeObjectURL(element.href);
      toast.success(editorText('savedLocally', { name: fileName }));
    } catch (err) {
      console.error('Errore salvataggio locale:', err);
      toast.error(editorText('localSaveError'));
    }
  };

  const updateEditorFilePath = (oldPath: string, newPath: string, newName: string) => {
    setLocalFiles(prev => prev.map(file =>
      file.path === oldPath ? { ...file, name: newName, path: newPath } : file
    ));
    setOpenFiles(prev => prev.map(file =>
      file.path === oldPath ? { ...file, name: newName, path: newPath } : file
    ));
    setCurrentFile((prev: any) => prev?.path === oldPath
      ? { ...prev, name: newName, path: newPath }
      : prev);
  };

  const updateEditorFolderPath = (oldPath: string, newPath: string) => {
    const sourcePrefix = `${oldPath}/`;
    const updateFilePath = (file: any) => {
      if (!file.path.startsWith(sourcePrefix)) return file;
      const path = `${newPath}${file.path.slice(oldPath.length)}`;
      return { ...file, name: path.slice(path.lastIndexOf('/') + 1), path };
    };

    setLocalFiles(prev => prev.map(updateFilePath));
    setOpenFiles(prev => prev.map(updateFilePath));
    setCurrentFile((prev: any) => prev ? updateFilePath(prev) : prev);
    setOpenedFolderName(prev =>
      prev === oldPath ? newPath : prev?.startsWith(sourcePrefix) ? `${newPath}${prev.slice(oldPath.length)}` : prev
    );
  };

  const handleMoveFile = async (sourcePath: string, destinationFolderPath: string) => {
    const name = sourcePath.split('/').pop();
    if (!name) throw new Error(editorText('invalidFileName'));
    const destinationPath = destinationFolderPath ? `${destinationFolderPath}/${name}` : name;
    if (destinationPath === sourcePath) return;
    if (previewFiles.some(file => file.path === destinationPath)) {
      throw new Error(language === 'it' ? 'Esiste già un file con questo percorso.' : 'A file already exists at this path.');
    }

    const localFile = localFiles.find(file => file.path === sourcePath);
    if (localFile?.isLocal) {
      updateEditorFilePath(sourcePath, destinationPath, name);
      toast.success(editorText('fileMoved', { path: destinationFolderPath }));
      return;
    }

    const serverFile = files.find(file => file.path === sourcePath);
    if (!serverFile || !currentProject) {
      throw new Error(language === 'it' ? 'File del progetto non trovato.' : 'Project file not found.');
    }
    await updateFilePathMutation.mutateAsync({
      fileId: serverFile.id,
      name,
      path: destinationPath,
    });
    updateEditorFilePath(sourcePath, destinationPath, name);
    await utils.files.list.invalidate({ projectId: currentProject });
    toast.success(editorText('fileMoved', { path: destinationFolderPath }));
  };

  const handleRenameFile = async (oldPath: string, newName: string) => {
    const normalizedName = newName.trim();
    if (
      !normalizedName
      || normalizedName.length > 255
      || normalizedName === '.'
      || normalizedName === '..'
      || /[\\/\u0000-\u001f]/.test(normalizedName)
    ) {
      throw new Error(editorText('invalidFileName'));
    }
    const pathParts = oldPath.split('/');
    pathParts[pathParts.length - 1] = normalizedName;
    const newPath = pathParts.join('/');
    if (newPath.length > 500) throw new Error(editorText('invalidFileName'));
    if (newPath !== oldPath && previewFiles.some(file => file.path === newPath)) {
      throw new Error(language === 'it' ? 'Esiste già un file con questo percorso.' : 'A file already exists at this path.');
    }

    const localFile = localFiles.find(file => file.path === oldPath);
    if (localFile?.isLocal) {
      updateEditorFilePath(oldPath, newPath, normalizedName);
      return;
    }

    const serverFile = files.find(file => file.path === oldPath);
    if (!serverFile || !currentProject) {
      throw new Error(language === 'it' ? 'File del progetto non trovato.' : 'Project file not found.');
    }
    await updateFilePathMutation.mutateAsync({
      fileId: serverFile.id,
      name: normalizedName,
      path: newPath,
    });
    updateEditorFilePath(oldPath, newPath, normalizedName);
    await utils.files.list.invalidate({ projectId: currentProject });
  };

  const handleRenameFolder = async (folderPath: string, newName: string) => {
    const normalizedName = newName.trim();
    if (
      !normalizedName
      || normalizedName.length > 255
      || normalizedName === '.'
      || normalizedName === '..'
      || /[\\/\u0000-\u001f]/.test(normalizedName)
    ) {
      throw new Error(editorText('invalidFolderName'));
    }
    if (normalizedName === folderPath.slice(folderPath.lastIndexOf('/') + 1)) return;

    const separator = folderPath.lastIndexOf('/');
    const newPath = separator === -1
      ? normalizedName
      : `${folderPath.slice(0, separator)}/${normalizedName}`;
    const sourcePrefix = `${folderPath}/`;
    if (
      newPath.length > 500
      || newPath === folderPath
      || newPath.startsWith(sourcePrefix)
      || folderPath.startsWith(`${newPath}/`)
    ) {
      throw new Error(editorText('invalidFolderName'));
    }

    const descendants = previewFiles.filter(file => file.path.startsWith(sourcePrefix));
    if (descendants.length === 0 || descendants.some(file =>
      `${newPath}${file.path.slice(folderPath.length)}`.length > 500
    )) {
      throw new Error(editorText('invalidFolderName'));
    }
    const conflicts = previewFiles.some(file => {
      if (file.path.startsWith(sourcePrefix)) return false;
      return file.path === newPath
        || file.path.startsWith(`${newPath}/`)
        || newPath.startsWith(`${file.path}/`);
    });
    if (conflicts) {
      throw new Error(language === 'it'
        ? 'Esiste già un file o una cartella con questo percorso.'
        : 'A file or folder already exists at this path.');
    }

    const cloudFiles = files.filter(file => file.path.startsWith(sourcePrefix));
    if (cloudFiles.length > 0) {
      if (!currentProject) {
        throw new Error(language === 'it' ? 'Progetto non disponibile.' : 'Project unavailable.');
      }
      await renameFolderMutation.mutateAsync({
        projectId: currentProject,
        folderPath,
        newName: normalizedName,
      });
      await utils.files.list.invalidate({ projectId: currentProject });
    }

    updateEditorFolderPath(folderPath, newPath);
  };

  const handleCreateNewFile = () => {
    console.log('[DEBUG] handleCreateNewFile called, openedFolderName:', openedFolderName);
    if (!newFileName.trim()) {
      toast.error(editorText('invalidFileName'));
      return;
    }

    // Get suggested extension and template
    const suggestion = suggestExtension(newFileName);
    let fileNameWithExt = newFileName;

    // Add extension if not already present
    if (!newFileName.includes('.')) {
      fileNameWithExt = `${newFileName}.${suggestion.extension}`;
    }

    const filePath = openedFolderName ? `${openedFolderName}/${fileNameWithExt}` : fileNameWithExt;
    console.log('[DEBUG] Creating file:', { name: fileNameWithExt, path: filePath, language: suggestion.language, template: suggestion.template });

    const newFile = {
      id: Math.random(),
      name: fileNameWithExt,
      type: 'file' as const,
      path: filePath,
      content: suggestion.template, // Use template as initial content
      isLocal: true,
    };

    setLocalFiles(prev => {
      const newFiles = [
        ...prev,
        newFile
      ];
      console.log('[DEBUG] Updated localFiles:', newFiles);
      return newFiles;
    });

    // Automatically select and open the newly created file
    setCurrentFile(newFile);
    setEditorContent(suggestion.template);
    setSelectedLanguage(suggestion.language as any);

    toast.success(editorText('createdWithTemplate', { name: fileNameWithExt, language: suggestion.language }));
    setNewFileDialogOpen(false);
    setNewFileName('');
    setSuggestedExtension('');
    setSuggestedLanguage('');
  };

  const handleCreateNewFolder = () => {
    console.log('[DEBUG] handleCreateNewFolder called, openedFolderName:', openedFolderName);
    if (!newFolderName.trim()) {
      toast.error(editorText('invalidFolderName'));
      return;
    }
    const folderPath = openedFolderName ? `${openedFolderName}/${newFolderName}` : newFolderName;
    const gitkeepPath = `${folderPath}/.gitkeep`;
    console.log('[DEBUG] Creating folder placeholder:', { folderPath, gitkeepPath });

    setLocalFiles(prev => {
      const newFiles = [
        ...prev,
        {
          id: Math.random(),
          name: newFolderName,
          type: 'folder' as const,
          path: folderPath,
          children: [],
          isLocal: true,
        },
        {
          id: Math.random(),
          name: '.gitkeep',
          type: 'file' as const,
          path: gitkeepPath,
          content: '',
          isLocal: true,
          isFolderPlaceholder: true,
        }
      ];
      console.log('[DEBUG] Updated localFiles (folder):', newFiles);
      return newFiles;
    });

    toast.success(editorText('folderCreated', { name: newFolderName }));
    setNewFolderDialogOpen(false);
    setNewFolderName('');
  };

  // Open file in tabs (adds to `openFiles` if not present)
  const openFile = (file: any) => {
    console.log('[openFile] Called with:', { name: file.name, path: file.path, contentLength: (file.content || '').length });
    const path = file.path;
    setOpenFiles(prev => {
      const exists = prev.find(f => f.path === path);
      if (exists) return prev;
      const fileObj = {
        ...file,
        content: file.content ?? '',
        savedContent: file.content ?? '',
      };
      console.log('[openFile] Adding to tabs:', { path, contentLength: (fileObj.content || '').length });
      return [...prev, fileObj];
    });
    // Set current and editor content
    console.log('[openFile] Setting currentFile and editorContent:', { name: file.name, contentLength: (file.content || '').length });
    setCurrentFile(file);
    setEditorContent(file.content || '');
    setPreviewNavigationHash('');
  };

  const handleEditorChange = (val: string) => {
    setSaveStatus('unsaved');
    setEditorContent(val);

    // Auto-detect language from content if plaintext
    if (selectedLanguage === 'plaintext' && val.trim().length >= 3) {
      const detected = detectLanguage(val);
      if (detected !== 'plaintext') {
        setDetectedLanguageLabel(detected);
        const extension = getExtensionByLanguage(detected);
        const newFileName = `nuovo-file.${extension}`;
        const newPath = newFileName;

        const newFile = {
          id: Date.now(),
          name: newFileName,
          path: newPath,
          content: val,
          type: 'file',
          isLocal: true,
        };

        // Create or update - always remove old "nuovo-file" entries
        setCurrentFile(newFile);
        setOpenFiles(prev => {
          const filtered = prev.filter(f => !f.name?.startsWith('nuovo-file') && !f.path?.startsWith('nuovo-file'));
          return [...filtered, newFile];
        });
        setLocalFiles(prev => {
          const filtered = prev.filter(f => !f.name?.startsWith('nuovo-file') && !f.path?.startsWith('nuovo-file'));
          return [...filtered, newFile];
        });
        setSelectedLanguage(detected as any);
      } else {
        setDetectedLanguageLabel('');
      }
    } else {
      setDetectedLanguageLabel('');
    }

    if (currentFile) {
      if (!(selectedLanguage === 'plaintext' && val.trim().length >= 3)) {
        setOpenFiles(prev => prev.map(f => f.path === currentFile.path ? { ...f, content: val } : f));
        setLocalFiles(prev => prev.map(f => f.path === currentFile.path ? { ...f, content: val } : f));
      }
    }
  };

  const closeFileImmediate = (path: string, hideFromExplorer = false) => {
    if (hideFromExplorer) {
      const normalizedPath = normalizeExplorerPath(path);
      setClosedExplorerPaths(prev => prev.includes(normalizedPath) ? prev : [...prev, normalizedPath]);
    }
    setOpenFiles(prev => {
      const next = prev.filter(f => f.path !== path);
      // If no more files and no folder opened, reset preview
      if (next.length === 0 && !openedFolderName) {
        setHtmlContent('');
        setCssContent('');
        setJsContent('');
      }
      return next;
    });

    setCurrentFile((prev: any) => {
      if (!prev) return null;
      if (prev.path === path) {
        // set to last open file
        const remaining = openFiles.filter(f => f.path !== path);
        if (remaining.length > 0) {
          const last = remaining[remaining.length - 1];
          setEditorContent(last.content || '');
          return last as any;
        }
        setEditorContent('');
        return null;
      }
      return prev;
    });
  };

  const attemptCloseFile = (path: string, hideFromExplorer = false) => {
    setPendingCloseTarget({ type: 'file', path, hideFromExplorer });
    setConfirmCloseDialogOpen(true);
  };

  const closeFolderImmediate = (path: string, hideFromExplorer = true) => {
    const normalizedPath = normalizeExplorerPath(path);
    const prefix = `${normalizedPath}/`;
    if (hideFromExplorer) {
      setClosedExplorerPaths(prev => prev.includes(normalizedPath) ? prev : [...prev, normalizedPath]);
    }
    const remainingFiles = openFiles.filter(file => !normalizeExplorerPath(file.path).startsWith(prefix));
    setOpenFiles(remainingFiles);

    if (currentFile && normalizeExplorerPath(currentFile.path).startsWith(prefix)) {
      const nextFile = remainingFiles[remainingFiles.length - 1] ?? null;
      setCurrentFile(nextFile);
      setEditorContent(nextFile?.content ?? '');
      if (!nextFile) {
        setHtmlContent('');
        setCssContent('');
        setJsContent('');
      }
    }
    if (openedFolderName && normalizeExplorerPath(openedFolderName) === normalizedPath) setOpenedFolderName(null);
    toast.success(editorText('folderClosed'));
  };

  const attemptCloseFolder = (path: string) => {
    setPendingCloseTarget({ type: 'folder', path, hideFromExplorer: true });
    setConfirmCloseDialogOpen(true);
  };

  const cancelClosePrompt = () => {
    setConfirmCloseDialogOpen(false);
    setPendingCloseTarget(null);
  };

  const handleConfirmCloseSave = async () => {
    const target = pendingCloseTarget;
    if (!target) return;

    try {
      if (target.type === 'file') {
        const file = openFiles.find(item => item.path === target.path)
          ?? previewFiles.find(item => item.path === target.path);
        if (!file) throw new Error(language === 'it' ? 'File non trovato.' : 'File not found.');
        const content = currentFile?.path === target.path
          ? editorContent
          : openFiles.find(item => item.path === target.path)?.content ?? file.content ?? '';
        const isLocalOnly = localFiles.some(item => item.path === target.path)
          && !files.some(item => item.path === target.path);
        if (isLocalOnly && !currentProject) {
          throw new Error(language === 'it'
            ? 'Apri un progetto prima di salvare questo file e chiuderlo.'
            : 'Open a project before saving and closing this file.');
        }
        await handleExplorerSaveFile(target.path, content);
        closeFileImmediate(target.path, target.hideFromExplorer);
      } else {
        const normalizedFolderPath = normalizeExplorerPath(target.path);
        const prefix = `${normalizedFolderPath}/`;
        const folderFiles = previewFiles.filter(file =>
          normalizeExplorerPath(file.path).startsWith(prefix)
        );
        for (const file of folderFiles) {
          const openFile = openFiles.find(item => item.path === file.path);
          const content = currentFile?.path === file.path
            ? editorContent
            : openFile?.content ?? file.content ?? '';
          const baseline = openFile?.savedContent ?? file.content ?? '';
          const localOnly = localFiles.some(item => item.path === file.path)
            && !files.some(item => item.path === file.path);
          if (localOnly || content !== baseline) {
            if (localOnly && !currentProject) {
              throw new Error(language === 'it'
                ? 'Apri un progetto prima di salvare i file della cartella.'
                : 'Open a project before saving the folder files.');
            }
            await handleExplorerSaveFile(file.path, content);
          }
        }
        closeFolderImmediate(target.path);
      }
      setConfirmCloseDialogOpen(false);
      setPendingCloseTarget(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : editorText('serverSaveError'));
    }
  };

  const handleConfirmCloseDiscard = () => {
    const target = pendingCloseTarget;
    if (!target) return;

    if (target.type === 'file') {
      const discardedFile = openFiles.find(file => file.path === target.path);
      const originalContent = discardedFile?.savedContent
        ?? localFiles.find(file => file.path === target.path)?.content
        ?? files.find(file => file.path === target.path)?.content
        ?? '';
      setLocalFiles(prev => prev.map(file =>
        file.path === target.path ? { ...file, content: originalContent } : file
      ));
      closeFileImmediate(target.path, target.hideFromExplorer);
    } else {
      const prefix = `${normalizeExplorerPath(target.path)}/`;
      setLocalFiles(prev => prev.map(file => {
        if (!normalizeExplorerPath(file.path).startsWith(prefix)) return file;
        const openFile = openFiles.find(item => item.path === file.path);
        return openFile ? { ...file, content: openFile.savedContent ?? file.content } : file;
      }));
      closeFolderImmediate(target.path);
    }
    setConfirmCloseDialogOpen(false);
    setPendingCloseTarget(null);
  };

  const handleSaveFile = async (contentOverride?: string, fileToSave: any = currentFile): Promise<boolean> => {
    if (!fileToSave) {
      toast.error(editorText('noFileSelected'));
      return false;
    }

    const contentToSave = contentOverride ?? editorContent;
    setSaveStatus('saving');
    console.log('[DEBUG] handleSaveFile called', {
      currentFile: { name: fileToSave.name, path: fileToSave.path, isLocal: fileToSave.isLocal },
      editorContent: { length: contentToSave.length },
      selectedLanguage: fileToSave.language || selectedLanguage,
      currentProject
    });

    // If this is a local-only file (created in the client), it will have `isLocal: true`.
    // If there is a current project, create the file on the server and remove the local placeholder.
    if (fileToSave.isLocal) {
      console.log('[DEBUG] File is LOCAL - checking if project exists...');
      if (currentProject) {
        try {
          console.log('[DEBUG] HasProject - creating on server...');
          const payload = {
            projectId: currentProject,
            name: fileToSave.name,
            path: fileToSave.path,
            content: contentToSave,
            language: fileToSave.language || selectedLanguage,
          } as const;

          console.log('[DEBUG] createFile payload:', payload);

          const res = await createFileMutation.mutateAsync(payload as any);

          // Remove local placeholder and set currentFile to server file
          setLocalFiles(prev => prev.filter(f => f.path !== fileToSave.path));
          const newServerFile = {
            ...fileToSave,
            id: res.fileId,
            name: fileToSave.name,
            type: 'file' as const,
            path: fileToSave.path,
            content: contentToSave,
            isLocal: false,
          };
          setCurrentFile((prev: any) => prev?.path === fileToSave.path ? newServerFile : prev);
          // Invalidate server list handled by mutation onSuccess; optionally refetch now
          if (currentProject) utils.files.list.invalidate({ projectId: currentProject });
          // Update openFiles savedContent so tab reflects saved state
          setOpenFiles(prev => {
            const exists = prev.some(f => f.path === newServerFile.path);
            if (exists) {
              return prev.map(f => f.path === newServerFile.path
                ? { ...newServerFile, content: contentToSave, savedContent: contentToSave }
                : f);
            }
            return [...prev, { ...newServerFile, content: contentToSave, savedContent: contentToSave }];
          });
          toast.success(editorText('serverFileSaved'));
          setSaveStatus('saved');
        } catch (err: any) {
          console.error('Errore durante la creazione file sul server:', err);
          toast.error(editorText('serverSaveError'));
          setSaveStatus('error');
          return false;
        }
      } else {
        // No project open: prompt user to save to local filesystem
        console.log('[DEBUG] No project - exporting to filesystem...');
        handleExportFile(fileToSave.path, contentToSave);
      }
    } else {
      // Existing DB file: update via RPC
      console.log('[DEBUG] File is SERVER file - updating...');
      try {
        await updateFileMutation.mutateAsync({
          fileId: fileToSave.id,
          content: contentToSave,
        });
        // Mark the tab as saved only after the server confirms the update.
        setOpenFiles(prev => prev.map(f => f.path === fileToSave.path ? { ...f, content: contentToSave, savedContent: contentToSave } : f));
        setCurrentFile((prev: any) => prev?.path === fileToSave.path
          ? { ...prev, content: contentToSave, savedContent: contentToSave }
          : prev);
        setSaveStatus('saved');
      } catch (err) {
        console.error('Errore durante il salvataggio del file sul server:', err);
        setSaveStatus('error');
        return false;
      }
    }

    // Save version history locally
    setVersions(prev => [
      {
        id: Date.now().toString(),
        timestamp: new Date(),
        content: contentToSave,
        label: editorText('manualSave', { time: new Date().toLocaleTimeString(language) }),
      },
      ...prev.slice(0, 19),
    ]);
    return true;
  };

  const handleAssistantApplyCode = async (code: string) => {
    if (!currentFile) {
      toast.error(editorText('noFileSelected'));
      return;
    }
    setEditorContent(code);
    setOpenFiles(prev => prev.map(file => file.path === currentFile.path ? { ...file, content: code } : file));
    setLocalFiles(prev => prev.map(file => file.path === currentFile.path ? { ...file, content: code } : file));
    const saved = await handleSaveFile(code);
    if (!saved) throw new Error(editorText('serverSaveError'));
  };

  const handleAssistantCreateFiles = async (
    assistantFiles: Array<{ path: string; content: string }>,
    assistantMoves: AssistantProjectMove[] = [],
  ) => {
    if (!currentProject) {
      throw new Error(language === 'it'
        ? 'Apri o crea un progetto prima di generare file.'
        : 'Open or create a project before generating files.');
    }
    const canonicalPath = (path: string) => normalizeAssistantProjectPath(path)?.toLowerCase() || null;
    const existingByPath = new Map(files.map(file => [canonicalPath(file.path), file]));
    const filesToSave = assistantFiles.map(file => {
      const path = normalizeAssistantProjectPath(file.path);
      if (!path) {
        throw new Error(language === 'it' ? `Percorso file non valido: ${file.path}` : `Invalid file path: ${file.path}`);
      }
      const name = path.split('/').pop()!;
      return { ...file, path, name, language: detectLanguageFromExtension(name) };
    });
    const outputPaths = new Set(filesToSave.map(file => canonicalPath(file.path)));
    if (outputPaths.size !== filesToSave.length) {
      throw new Error(language === 'it' ? 'La risposta contiene percorsi file duplicati.' : 'The response contains duplicate file paths.');
    }

    const normalizedMoves = assistantMoves.map(move => {
      const fromPath = normalizeAssistantProjectPath(move.fromPath);
      const toPath = normalizeAssistantProjectPath(move.toPath);
      if (!fromPath || !toPath) {
        throw new Error(language === 'it' ? 'Il piano contiene un percorso file non valido.' : 'The plan contains an invalid file path.');
      }
      const sourceKey = canonicalPath(fromPath)!;
      const targetKey = canonicalPath(toPath)!;
      if (!existingByPath.has(sourceKey)) {
        throw new Error(language === 'it'
          ? `Il file da spostare non è salvato nel progetto: ${fromPath}`
          : `The file to move is not saved in this project: ${fromPath}`);
      }
      if (!outputPaths.has(targetKey)) {
        throw new Error(language === 'it'
          ? `Manca il contenuto generato per la destinazione: ${toPath}`
          : `Generated destination content is missing: ${toPath}`);
      }
      if (existingByPath.has(targetKey)) {
        throw new Error(language === 'it'
          ? `La destinazione esiste già e non può essere sovrascritta durante uno spostamento: ${toPath}`
          : `The destination already exists and cannot be overwritten by a move: ${toPath}`);
      }
      if (outputPaths.has(sourceKey)) {
        throw new Error(language === 'it'
          ? `Il file sorgente non deve essere generato di nuovo come file separato: ${fromPath}`
          : `The source must not also be generated as a separate file: ${fromPath}`);
      }
      return { fromPath, toPath };
    });

    const moveSources = new Set(normalizedMoves.map(move => canonicalPath(move.fromPath)));
    const moveTargets = new Set(normalizedMoves.map(move => canonicalPath(move.toPath)));
    if (moveSources.size !== normalizedMoves.length || moveTargets.size !== normalizedMoves.length
      || normalizedMoves.some(move => moveSources.has(canonicalPath(move.toPath)))) {
      throw new Error(language === 'it'
        ? 'Il piano contiene spostamenti duplicati o incrociati.'
        : 'The plan contains duplicate or overlapping moves.');
    }

    const referenceIssues = validateAssistantProjectReferences(
      files.map(file => ({ path: file.path, content: file.content })),
      filesToSave,
      normalizedMoves,
    );
    if (referenceIssues.length > 0) {
      const issueLines = referenceIssues.slice(0, 8).map(issue => {
        const detail = issue.reason === 'stale'
          ? (language === 'it' ? 'riferimento al vecchio percorso' : 'reference still points to old path')
          : (language === 'it' ? 'file non presente nel progetto' : 'file is not in the project');
        return `• ${issue.sourcePath} → ${issue.reference} (${detail})`;
      });
      const extraCount = referenceIssues.length - issueLines.length;
      throw new Error(language === 'it'
        ? `Non ho salvato i file: ${referenceIssues.length} riferimenti locali non sono collegati correttamente.\n${issueLines.join('\n')}${extraCount > 0 ? `\n• e altri ${extraCount}` : ''}\nChiedi all'assistente di includere o correggere questi file prima di applicare il progetto.`
        : `Files were not saved: ${referenceIssues.length} local references are not connected correctly.\n${issueLines.join('\n')}${extraCount > 0 ? `\n• and ${extraCount} more` : ''}\nAsk the assistant to include or fix these files before applying the project.`);
    }

    const filesToUpdate = filesToSave.filter(file => {
      const path = canonicalPath(file.path);
      return path ? existingByPath.has(path) : false;
    });
    if (filesToUpdate.length > 0 || normalizedMoves.length > 0) {
      const lines = [
        ...normalizedMoves.slice(0, 5).map(move => `• ${move.fromPath} → ${move.toPath}`),
        ...filesToUpdate.slice(0, Math.max(0, 5 - normalizedMoves.length)).map(file => `• ${file.path}`),
      ];
      const remainingCount = normalizedMoves.length + filesToUpdate.length - lines.length;
      const confirmation = language === 'it'
        ? `L'assistente applicherà ${normalizedMoves.length} spostamenti e aggiornerà ${filesToUpdate.length} file esistenti:\n${lines.join('\n')}${remainingCount > 0 ? `\n• e altri ${remainingCount}` : ''}\n\nI percorsi sorgente saranno rimossi solo come parte dello spostamento confermato. Vuoi continuare?`
        : `The assistant will apply ${normalizedMoves.length} moves and update ${filesToUpdate.length} existing files:\n${lines.join('\n')}${remainingCount > 0 ? `\n• and ${remainingCount} more` : ''}\n\nSource paths will be removed only as part of the confirmed move. Continue?`;
      if (!window.confirm(confirmation)) return null;
    }

    const created = await createAssistantFilesMutation.mutateAsync({
      projectId: currentProject,
      files: filesToSave,
      moves: normalizedMoves,
    });
    await utils.files.list.invalidate({ projectId: currentProject });
    const savedByPath = new Map(created.files.map(file => [canonicalPath(file.path), file]));
    const destinationBySource = new Map(normalizedMoves.map(move => [
      canonicalPath(move.fromPath),
      move.toPath,
    ]));
    setOpenFiles(prev => prev.map(openFile => {
      const openPath = canonicalPath(openFile.path);
      const destinationPath = openPath ? destinationBySource.get(openPath) : undefined;
      const saved = savedByPath.get(canonicalPath(destinationPath || openFile.path));
      return saved
        ? { ...openFile, ...saved, content: saved.content || '', savedContent: saved.content || '' }
        : openFile;
    }));
    const currentPath = currentFile ? canonicalPath(currentFile.path) : null;
    const currentDestination = currentPath ? destinationBySource.get(currentPath) : undefined;
    const currentSaved = savedByPath.get(canonicalPath(currentDestination || currentFile?.path || ''));
    const first = currentSaved || created.files[0];
    if (first) {
      const file = {
        ...first,
        type: 'file' as const,
        content: first.content || '',
        savedContent: first.content || '',
      };
      setCurrentFile(file);
      setEditorContent(file.content);
      setSelectedLanguage(detectLanguageFromExtension(file.name) as any);
      setOpenFiles(prev => [...prev.filter(openFile => canonicalPath(openFile.path) !== canonicalPath(file.path)), file]);
    }
    return { created: created.createdCount, updated: created.updatedCount, moved: created.movedCount };
  };

  const handleExportFile = (path: string, content: string) => {
    // Stores file info for save dialog
    const fileName = path.split('/').pop() || 'file.txt';
    setSavingFilePath(path);
    setSavingFileName(fileName);
    setSavingFileContent(content);
    setCustomSavePath(path);
    setSaveDialogOpen(true);
  };

  const handleExplorerSaveFile = async (path: string, fileContent: string) => {
    const openFile = openFiles.find(file => file.path === path);
    const content = currentFile?.path === path
      ? editorContent
      : openFile?.content ?? localFiles.find(file => file.path === path)?.content ?? fileContent;
    const localFile = localFiles.find(file => file.path === path);

    if (localFile && !files.some(file => file.path === path)) {
      if (!currentProject) {
        handleExportFile(path, content);
        return;
      }

      const name = path.split('/').pop();
      if (!name) throw new Error(editorText('invalidFileName'));
      const result = await createFileMutation.mutateAsync({
        projectId: currentProject,
        name,
        path,
        content,
        language: detectLanguageFromExtension(name),
      });
      const savedFile = {
        ...localFile,
        id: result.fileId,
        content,
        savedContent: content,
        isLocal: false,
      };
      setLocalFiles(prev => prev.filter(file => file.path !== path));
      setOpenFiles(prev => prev.map(file => file.path === path ? savedFile : file));
      setCurrentFile((prev: any) => prev?.path === path ? savedFile : prev);
      await utils.files.list.invalidate({ projectId: currentProject });
      return;
    }

    const serverFile = files.find(file => file.path === path);
    if (!serverFile || !currentProject) {
      throw new Error(language === 'it' ? 'File del progetto non trovato.' : 'Project file not found.');
    }

    await updateFileMutation.mutateAsync({
      fileId: serverFile.id,
      content,
    });
    setOpenFiles(prev => prev.map(file =>
      file.path === path ? { ...file, content, savedContent: content } : file
    ));
    setCurrentFile((prev: any) => prev?.path === path
      ? { ...prev, content, savedContent: content }
      : prev);
    await utils.files.list.invalidate({ projectId: currentProject });
  };

  const handleLinkClick = (href: string, fragment = '') => {
    const targetPath = normalizePreviewPath(href, openedFolderName || '').toLowerCase();
    const files = previewFiles;
    const foundFile = files.find(file =>
      normalizePreviewPath(file.path || file.name || '', openedFolderName || '').toLowerCase() === targetPath,
    );

    if (foundFile) {
      openFile(foundFile);
      setPreviewNavigationHash(fragment);

      // Detect file type and set language
      const fileName = (foundFile.name || foundFile.path).toLowerCase();
      if (fileName.endsWith('.html')) {
        setSelectedLanguage('html');
      } else if (fileName.endsWith('.css')) {
        setSelectedLanguage('css');
      } else if (fileName.endsWith('.js')) {
        setSelectedLanguage('javascript');
      } else if (fileName.endsWith('.ts')) {
        setSelectedLanguage('typescript');
      }
    } else {
      setPreviewNavigationHash('');
      toast.info(editorText('fileNotFound', { path: href }));
    }
  };
  const handleSaveLocal = async (fileName: string) => {
    try {
      const dirHandle = selectedDirectoryHandle ?? await (window as any).showDirectoryPicker();
      setSelectedDirectoryHandle(dirHandle);
      const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(savingFileContent);
      await writable.close();
      setSaveDialogOpen(false);
      toast.success(editorText('fileSavedToFolder', { name: fileName }));
      setSaveStatus('saved');
      // Update localFiles state so FileExplorer reflects new content
      const savedPath = openedFolderName ? `${openedFolderName}/${fileName}` : fileName;
      setLocalFiles(prev => {
        const exists = prev.some(f => f.path === savedPath);
        if (exists) {
          return prev.map(f => f.path === savedPath ? { ...f, content: savingFileContent } : f);
        }
        return [
          ...prev,
          {
            id: Math.random(),
            name: fileName,
            type: 'file' as const,
            path: savedPath,
            content: savingFileContent,
            isLocal: true,
          }
        ];
      });
      // Set current file to the saved file
      const newCurrent = { id: Math.random(), name: fileName, type: 'file', path: openedFolderName ? `${openedFolderName}/${fileName}` : fileName, content: savingFileContent };
      setCurrentFile(newCurrent as any);
      setEditorContent(savingFileContent);
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        console.error('Errore salvataggio:', err);
        toast.error(editorText('fileSaveError'));
        setSaveStatus('error');
      }
    }
  };

  const handleSaveToOriginalFolder = async () => {
    if (openedFolderName) {
      // Se una cartella è aperta, salva direttamente lì per mantenere la struttura
      const fileName = savingFileName || 'file.txt';
      const pathParts = (savingFilePath || '').split('/').filter(Boolean);
      const relativePath = pathParts[0] === openedFolderName
        ? pathParts.slice(1).join('/')
        : pathParts.join('/');

      try {
      const dirHandle = selectedDirectoryHandle ?? await (window as any).showDirectoryPicker();
      setSelectedDirectoryHandle(dirHandle);
      const targetPath = relativePath ? relativePath.split('/') : [fileName];
      let currentDir = dirHandle;

        // Naviga/crea le cartelle
        for (let i = 0; i < targetPath.length - 1; i++) {
          currentDir = await currentDir.getDirectoryHandle(targetPath[i], { create: true });
        }

        const fileHandle = await currentDir.getFileHandle(fileName, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(savingFileContent);
        await writable.close();
        setSaveDialogOpen(false);
        toast.success(editorText('folderStructureSaved', { name: fileName }));
        setSaveStatus('saved');
        // Update localFiles with saved content
        const savedPath = savingFilePath || (openedFolderName ? `${openedFolderName}/${fileName}` : fileName);
        setLocalFiles(prev => {
          const exists = prev.some(f => f.path === savedPath);
          if (exists) {
            return prev.map(f => f.path === savedPath ? { ...f, content: savingFileContent } : f);
          }
          return [
            ...prev,
            {
              id: Math.random(),
              name: fileName,
              type: 'file' as const,
              path: savedPath,
              content: savingFileContent,
              isLocal: true,
            }
          ];
        });
        const newCurrent = { id: Math.random(), name: fileName, type: 'file', path: savedPath, content: savingFileContent };
        setCurrentFile(newCurrent as any);
        setEditorContent(savingFileContent);
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          console.error('Errore salvataggio:', err);
          toast.error(editorText('fileSaveError'));
          setSaveStatus('error');
        }
      }
    } else {
      handleSaveLocal(savingFileName || 'file.txt');
    }
  };

  const handleSaveAs = async () => {
    const suggestedName = customSavePath.trim().split(/[\\/]/).pop() || savingFileName || 'file.txt';
    try {
      if (typeof (window as any).showSaveFilePicker !== 'function') {
        toast.error(editorText('browserSaveUnsupported'));
        setSaveStatus('error');
        return;
      }

      setSaveStatus('saving');
      const fileHandle = await (window as any).showSaveFilePicker({
        suggestedName,
        types: [{
          description: 'File di progetto',
          accept: { 'text/plain': ['.txt', '.md', '.json', '.html', '.css', '.js', '.ts', '.py', '.xml', '.sql'] },
        }],
      });
      const writable = await fileHandle.createWritable();
      await writable.write(savingFileContent);
      await writable.close();
      setSaveDialogOpen(false);
      setSaveStatus('saved');
      toast.success(editorText('savedLocally', { name: fileHandle.name }));
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        console.error('Errore Salva con nome:', err);
        setSaveStatus('error');
        toast.error(editorText('fileSaveError'));
      }
    }
  };

  const handleSaveToCloud = async () => {
    if (!currentProject) {
      toast.error(editorText('noCloudProject'));
      setSaveStatus('error');
      return;
    }

    setSaveStatus('saving');
    try {
      const mergedFiles = [...files, ...localFiles].reduce<any[]>((all, file) => {
        const existingIndex = all.findIndex(item => item.path === file.path);
        if (existingIndex >= 0) {
          all[existingIndex] = { ...all[existingIndex], ...file };
        } else {
          all.push(file);
        }
        return all;
      }, []);

      if (currentFile) {
        const currentIndex = mergedFiles.findIndex(file => file.path === currentFile.path);
        if (currentIndex >= 0) {
          mergedFiles[currentIndex] = { ...mergedFiles[currentIndex], content: editorContent };
        } else {
          mergedFiles.push({
            ...currentFile,
            content: editorContent,
            isLocal: true,
          });
        }
      }

      for (const file of mergedFiles) {
        const serverFile = files.find(item => item.path === file.path);
        if (serverFile) {
          await updateFileMutation.mutateAsync({
            fileId: serverFile.id,
            content: file.content || '',
          });
        } else {
          await createFileMutation.mutateAsync({
            projectId: currentProject,
            name: file.name || file.path.split('/').pop() || 'file.txt',
            path: file.path,
            content: file.content || '',
            language: file.language || detectLanguage(file.content || ''),
          });
        }
      }

      await utils.files.list.invalidate({ projectId: currentProject });
      setSaveDialogOpen(false);
      setSaveStatus('saved');
      toast.success(editorText('projectSavedCloud'));
    } catch (err) {
      console.error('Errore salvataggio cloud:', err);
      setSaveStatus('error');
      toast.error(editorText('cloudSaveError'));
    }
  };

  const handleSellFromEditor = () => {
    const projectFiles = previewFiles
      .filter((file) => file.type !== "folder" && typeof file.content === "string" && !isBinaryAsset(file.name || file.path || ""))
      .map((file) => ({
        name: file.name || file.path?.split("/").pop() || "file.txt",
        path: file.path || file.name,
        content: file.path === currentFile?.path ? editorContent : file.content,
      }));
    if (!projectFiles.length && currentFile) {
      projectFiles.push({ name: currentFile.name || "template.html", path: currentFile.path, content: editorContent });
    }
    const serialized = JSON.stringify({ format: "tatik-project-v1", files: projectFiles }, null, 2);
    if (!serialized || serialized.length > 2 * 1024 * 1024) {
      toast.error(editorText('projectTooLarge'));
      return;
    }
    try {
      sessionStorage.setItem("tatik_marketplace_seller_draft", JSON.stringify({
        title: openedFolderName || currentProject ? (openedFolderName || `Progetto ${currentProject}`) : currentFile?.name?.replace(/\.[^.]+$/, "") || "Il mio template",
        files: projectFiles,
      }));
      window.location.assign("/marketplace/developer");
    } catch (error) {
      console.error("Impossibile preparare il progetto per il marketplace", error);
      toast.error(editorText('marketplaceTransferError'));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        // Create a local file entry and open it so explorer and tabs reflect the file
        const fileObj = {
          id: Math.random(),
          name: file.name,
          type: 'file' as const,
          path: file.webkitRelativePath && file.webkitRelativePath.length > 0 ? file.webkitRelativePath : file.name,
          content: content,
          language: detectLanguageFromExtension(file.name),
          isLocal: true,
        };

        setLocalFiles(prev => [fileObj, ...prev]);
        // Open in editor (adds to tabs and sets currentFile)
        openFile(fileObj as any);
        toast.success(editorText('fileUploaded', { name: file.name }));
      };
      if (isBinaryAsset(file.name)) reader.readAsDataURL(file);
      else reader.readAsText(file);
    });
  };

  // Recursively process dropped items from drag-and-drop
  const processDroppedItems = async (dataTransferItems: DataTransferItemList): Promise<any[]> => {
    const items: any[] = [];

    const processItem = async (item: any, path: string = ''): Promise<any[]> => {
      const results: any[] = [];

      if (item.isFile) {
        const file: File = await new Promise((resolve) => item.file(resolve));
        return readProjectFile(file).then(content => {
          const filePath = path ? `${path}/${file.name}` : file.name;
          results.push({
            id: Math.random(),
            name: file.name,
            type: 'file' as const,
            path: filePath,
            content,
            language: detectLanguageFromExtension(file.name),
          });
          return results;
        }).catch(error => {
          console.error(`Errore lettura: ${file.name}`, error);
          return results;
        });
      } else if (item.isDirectory) {
        const dirPath = path ? `${path}/${item.name}` : item.name;
        const dirReader = item.createReader();

        return new Promise((resolve) => {
          dirReader.readEntries(async (entries: any[]) => {
            for (const entry of entries) {
              const entryResults = await processItem(entry, dirPath);
              results.push(...entryResults);
            }
            resolve(results);
          });
        });
      }

      return results;
    };

    for (let i = 0; i < dataTransferItems.length; i++) {
      const item = dataTransferItems[i].webkitGetAsEntry();
      if (item) {
        const itemResults = await processItem(item);
        items.push(...itemResults);
      }
    }

    return items;
  };

  const handleDirectoryPicker = async () => {
    try {
      const dirHandle = await (window as any).showDirectoryPicker();
      setIsLoadingFolder(true);

      const files: any[] = [];

      const walkDirectory = async (handle: any, path: string = '') => {
        for await (const entry of handle.values()) {
          if (entry.kind === 'file') {
            const file = await entry.getFile();
            const fullPath = path ? `${path}/${file.name}` : file.name;

            const content = await readProjectFile(file).catch(error => {
              console.log('[handleDirectoryPicker] ❌ Errore lettura:', file.name, error);
              return '';
            });

            files.push({
              id: Math.random(),
              name: file.name,
              type: 'file' as const,
              path: fullPath,
              content,
              language: detectLanguageFromExtension(file.name),
              isLocal: true  // Mark as local file so savemechanism works
            });
          } else if (entry.kind === 'directory') {
            const subPath = path ? `${path}/${entry.name}` : entry.name;
            await walkDirectory(entry, subPath);
          }
        }
      };

      const rootFolderName = dirHandle.name;
      await walkDirectory(dirHandle, rootFolderName);

      if (files.length > 0) {
        console.log('[handleDirectoryPicker] ✅ Directory loaded:', {
          folderName: rootFolderName,
          filesCount: files.length,
          filesWithContent: files.filter(f => f.content && f.content.length > 0).length
        });
        // Reset open files and preview when loading new project
        setOpenFiles([]);
        setCurrentFile(null);
        setEditorContent('');
        setHtmlContent('');
        setCssContent('');
        setJsContent('');
        // Replace localFiles completely (don't merge with old ones)
        setLocalFiles(files);
        setOpenedFolderName(dirHandle.name);
        toast.success(editorText('folderFilesUploaded', { count: files.length, name: dirHandle.name }));
      } else {
        console.log('[handleDirectoryPicker] ⚠️ Nessun file trovato');
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        console.error('Errore showDirectoryPicker:', err);
        toast.error(editorText('folderUploadBrowserError'));
      }
    } finally {
      setIsLoadingFolder(false);
    }
  };

  const handleDragAndDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const items = e.dataTransfer.items;
    if (!items) return;

    setIsLoadingFolder(true);

    try {
      const droppedFiles = await processDroppedItems(items);

      if (droppedFiles.length > 0) {
        const rootFolder = droppedFiles[0].path.split('/').filter(Boolean)[0];
        if (rootFolder && droppedFiles.some(file => file.path.includes('/'))) {
          setOpenedFolderName(rootFolder);
        }
        setLocalFiles(prev => {
          const pathMap = new Map(prev.map(f => [f.path, f]));
          droppedFiles.forEach(f => pathMap.set(f.path, f));
          return Array.from(pathMap.values());
        });
        toast.success(editorText('filesUploadedFromFolder', { count: droppedFiles.length }));
      }
    } catch (err) {
      console.error('Errore drag-drop:', err);
      toast.error(editorText('uploadError'));
    } finally {
      setIsLoadingFolder(false);
    }
  };

  const handleFolderUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsLoadingFolder(true);
    const uploadPromises = Array.from(files).map((file) => {
      return new Promise<any>((resolve) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const content = event.target?.result as string;
          const filePath = (file as any).webkitRelativePath || file.name;

          resolve({
            id: Math.random(),
            name: file.name,
            type: 'file' as const,
            path: filePath,
            content,
            language: detectLanguageFromExtension(file.name),
          });
        };
        reader.onerror = () => {
          console.error(`Errore: ${file.name}`);
          resolve(null);
        };

        try {
          if (isBinaryAsset(file.name)) reader.readAsDataURL(file);
          else reader.readAsText(file);
        } catch {
          console.error(`Errore lettura file: ${file.name}`);
          resolve(null);
        }
      });
    });

    Promise.all(uploadPromises).then((uploadedFilesRaw) => {
      const uploadedFiles = uploadedFilesRaw.filter(f => f !== null);

      if (uploadedFiles.length > 0) {
        const rootFolder = uploadedFiles[0].path.split('/').filter(Boolean)[0];
        if (rootFolder && uploadedFiles.some(file => file.path.includes('/'))) {
          setOpenedFolderName(rootFolder);
        }
        setLocalFiles(prev => {
          const pathMap = new Map(prev.map(f => [f.path, f]));
          uploadedFiles.forEach(f => pathMap.set(f.path, f));
          return Array.from(pathMap.values());
        });
        toast.success(editorText('filesUploadedFromFolder', { count: uploadedFiles.length }));
      }
      setIsLoadingFolder(false);
    }).catch((err) => {
      console.error('Errore upload cartella:', err);
      toast.error(editorText('uploadError'));
      setIsLoadingFolder(false);
    });
  };

  const handleTemplateInsert = (code: string, language: string) => {
    setEditorContent(code);

    // Map language to selectedLanguage type
    const langMap: Record<string, any> = {
      'javascript': 'javascript',
      'typescript': 'typescript',
      'python': 'plaintext',
      'java': 'plaintext',
      'json': 'json',
      'sql': 'sql',
      'html': 'html',
      'css': 'css',
    };

    const selectedLang = langMap[language.toLowerCase()] || 'plaintext';
    setSelectedLanguage(selectedLang);

    const extension = getExtensionByLanguage(language);
    const newFileName = `nuovo-file.${extension}`;
    const newPath = `/nuovo-file.${extension}`;

    const newFile = {
      id: Date.now(),
      name: newFileName,
      path: newPath,
      content: code,
      type: 'file',
      isLocal: true,
    };

    setCurrentFile(newFile);
    setOpenFiles(prev => {
      const filtered = prev.filter(f => !f.name?.startsWith('nuovo-file') && !f.path?.startsWith('/nuovo-file'));
      return [...filtered, newFile];
    });
    setLocalFiles(prev => {
      const filtered = prev.filter(f => !f.name?.startsWith('nuovo-file') && !f.path?.startsWith('/nuovo-file'));
      return [...filtered, newFile];
    });

    setDetectedLanguageLabel(language.toUpperCase());

    // Auto-run preview for HTML templates
    if (language.toLowerCase() === 'html') {
      setHtmlContent(code);
      setJsContent('');
      setCssContent('');
      toast.success(editorText('templateInsertedPreview', { language }));
    } else if (language.toLowerCase() === 'css') {
      setCssContent(code);
      setHtmlContent('');
      setJsContent('');
      toast.success(editorText('templateInserted', { language }));
    } else if (language.toLowerCase() === 'javascript') {
      setJsContent(code);
      setHtmlContent('');
      setCssContent('');
      toast.success(editorText('templateInserted', { language }));
    }
  };

  const handleRunCode = () => {
    const languageToRun = selectedLanguage === 'plaintext' ? detectLanguage(editorContent) : selectedLanguage;
    const currentFileName = currentFile?.name || currentFile?.path || '';
    const executionSupport = getPreviewExecutionSupport(currentFileName);
    if (executionSupport === 'compiled') {
      setHtmlContent('<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="root"></div></body></html>');
      setJsContent('');
      setCssContent('');
    } else if (executionSupport === 'data') {
      setHtmlContent(createPreviewDataDocument(currentFileName, editorContent, language));
      setJsContent('');
      setCssContent('');
    } else if (languageToRun === 'html') {
      setHtmlContent(editorContent);
      setJsContent('');
      setCssContent('');
    } else if (languageToRun === 'css') {
      setCssContent(editorContent);
    } else if (/\.(?:jsx|tsx?)$/i.test(currentFileName)) {
      setHtmlContent('<!doctype html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="root"></div></body></html>');
      setCssContent('');
      setJsContent('');
    } else if (languageToRun === 'javascript') {
      setJsContent(editorContent);
    } else {
      const fileName = currentFileName || `file.${getExtensionByLanguage(languageToRun)}`;
      const previewNotice = getPreviewRuntimeNotice(fileName, language);
      toast.error(previewNotice.explanation);
      return;
    }
    toast.success(editorText('codeExecuted'));
  };

  const handleRestoreBackup = (snapshot: string) => {
    try {
      const restoredFiles = JSON.parse(snapshot);

      // Update localFiles with restored files
      setLocalFiles(restoredFiles);

      // Close all currently open files
      setOpenFiles([]);

      // Clear the editor
      setEditorContent('');
      setCurrentFile(null);

      // If there are restored files, open the first one
      if (restoredFiles.length > 0) {
        const firstFile = restoredFiles[0];
        setCurrentFile(firstFile);
        setEditorContent(firstFile.content || '');

        // Add to open files
        setOpenFiles([{
          ...firstFile,
          savedContent: firstFile.content || ''
        }]);

        // Detect language from file extension
        const fileName = firstFile.name.toLowerCase();
        if (fileName.endsWith('.html')) {
          setSelectedLanguage('html');
          setHtmlContent(firstFile.content || '');
          setCssContent('');
          setJsContent('');
        } else if (fileName.endsWith('.css')) {
          setSelectedLanguage('css');
          setHtmlContent('');
          setCssContent(firstFile.content || '');
          setJsContent('');
        } else if (fileName.endsWith('.js') || fileName.endsWith('.javascript')) {
          setSelectedLanguage('javascript');
          setHtmlContent('');
          setCssContent('');
          setJsContent(firstFile.content || '');
        } else if (fileName.endsWith('.ts') || fileName.endsWith('.typescript')) {
          setSelectedLanguage('typescript');
          setHtmlContent('');
          setCssContent('');
          setJsContent(firstFile.content || '');
        } else {
          setSelectedLanguage('plaintext');
          setHtmlContent('');
          setCssContent('');
          setJsContent('');
        }
      }

      toast.success(editorText('backupRestored', { count: restoredFiles.length }));
    } catch (error) {
      console.error('Errore durante il ripristino del backup:', error);
      toast.error(editorText('backupRestoreError'));
    }
  };

  const handleRestoreVersion = (version: any) => {
    setEditorContent(version.content);
    toast.success(editorText('versionRestored'));
  };

  // Live highlight matches in the currently open file as the user types in search
  useEffect(() => {
    if (!searchQuery) {
      setEditorHighlights([]);
      setJumpToLine(null);
      return;
    }

    const q = searchQuery;
    if (!currentFile) return;

    const content = (currentFile.content ?? editorContent) || '';
    const lower = content.toLowerCase();
    const ql = q.toLowerCase();
    const ranges: { from: number; to: number }[] = [];
    let idx = 0;
    while (true) {
      const found = lower.indexOf(ql, idx);
      if (found === -1) break;
      ranges.push({ from: found, to: found + q.length });
      idx = found + q.length;
    }

    setEditorHighlights(ranges);
    if (ranges.length > 0) {
      const first = ranges[0];
      const line = content.slice(0, first.from).split(/\r?\n/).length;
      setJumpToLine(line);
    } else {
      setJumpToLine(null);
    }
  }, [searchQuery, currentFile, editorContent]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="editor-app-root relative h-screen overflow-hidden bg-slate-950">
        <div
          className="pointer-events-none h-full select-none opacity-45 blur-[1px]"
          aria-hidden="true"
          inert={true}
        >
          <EditorPreviewMirror />
        </div>
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/55 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="editor-access-title"
        >
          <Card className="w-full max-w-md p-8 text-center border-slate-700 bg-slate-900/95 shadow-2xl">
            <h2 id="editor-access-title" className="mb-3 text-2xl font-bold text-white">
              {editorText('accessRequired')}
            </h2>
            <p className="mb-6 text-sm leading-6 text-slate-300">
              {editorText('accessPrompt')}
            </p>
            <Button asChild className="w-full">
              <a href="/login?next=%2Feditor">{i18nT('login')}</a>
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="editor-app-root h-screen flex flex-col bg-slate-900 text-white">
      <header className="editor-app-header w-full min-w-0 bg-slate-800 border-b border-slate-700 px-4 md:px-20 py-0 flex items-center justify-between" style={{ height: '50px' }}>
        <div className="editor-app-header-title flex min-w-0 flex-1 items-center gap-2 sm:gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            aria-expanded={isSidebarOpen}
            aria-controls="editor-file-explorer"
            className="text-white hover:bg-slate-700"
          >
            {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <h1 className="min-w-0 truncate whitespace-nowrap text-sm sm:text-xl font-bold">
            {editorText('projectTitle')}
          </h1>
        </div>
        <div className="editor-app-header-actions ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={handleSellFromEditor}
          className="editor-sell-template-button border-slate-600 text-white hover:bg-slate-700"
          aria-label={editorText('sellTemplate')}
          title={editorText('sellTemplate')}
        >
          <Store className="h-4 w-4 sm:hidden" />
          <span className="hidden sm:inline">{editorText('sellTemplate')}</span>
        </Button>
        <div className="editor-save-status flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs text-slate-300" aria-live="polite">
            {saveStatus === 'saving' && <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-400" />}
            {saveStatus === 'saved' && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
            {saveStatus === 'unsaved' && <Save className="h-3.5 w-3.5 text-amber-400" />}
            {saveStatus === 'error' && <AlertCircle className="h-3.5 w-3.5 text-red-400" />}
            <span>
              {saveStatus === 'saving'
                ? editorText('saving')
                : saveStatus === 'error'
                  ? editorText('saveFailed')
                  : saveStatus === 'unsaved'
                    ? editorText('unsavedChanges')
                    : editorText('saved')}
            </span>
          </div>
          <div className="hidden lg:block">
            <AdBanner />
          </div>
        </div>
      </header>

      <div className="editor-workspace-layout flex-1 flex overflow-hidden relative min-h-0 min-w-0">
        {isSidebarOpen && (
          <button
            type="button"
            className="editor-file-explorer-backdrop"
            aria-label={i18nT('close')}
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        {isSidebarOpen && (
          <aside
            id="editor-file-explorer"
            className="editor-file-explorer bg-slate-800 border-r border-slate-700 flex flex-col"
            style={{ width: `${sidebarWidth}px`, minWidth: '150px', maxWidth: '400px', position: 'relative' }}
          >
            {/* Search Results Panel - Positioned absolutely within sidebar */}
            {searchQuery && searchPanelOpen && (
              <div
                className="z-50 overflow-auto flex flex-col bg-slate-900 border border-slate-700 p-0.5 text-xs"
                style={{
                  position: 'absolute',
                  left: '0px',
                  top: '90px',
                  width: '100%',
                  height: 'calc(100% - 90px)',
                  boxSizing: 'border-box'
                }}
              >
                <div className="flex items-center justify-between mb-0 flex-shrink-0">
                  <div className="text-xs font-semibold">{editorText('searchResults')}</div>
                  <button onClick={() => setSearchPanelOpen(false)} className="text-xs text-slate-400 px-1.5 py-0.5 border border-slate-700 rounded bg-slate-800 hover:bg-slate-700 flex-shrink-0">{editorText('hide')}</button>
                </div>
                {/* In-Search Premium Result (sponsored) */}
                {searchQuery && searchQuery.trim().length > 0 && (
                  <div className="mb-0.5 p-1 rounded border border-slate-700 bg-gradient-to-r from-indigo-900/60 to-slate-900/40 w-full min-w-0">
                    <div className="flex items-start justify-between gap-1 w-full min-w-0">
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] text-indigo-200 font-semibold">{editorText('sponsored')}</div>
                        <div className="text-[9px] text-slate-300 truncate">{editorText('sponsoredDescription')}</div>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <a href="https://example.com/best-react-library" target="_blank" rel="noreferrer noopener" className="text-[9px] bg-indigo-600 hover:bg-indigo-700 text-white px-1.5 py-0.5 rounded">{editorText('discover')}</a>
                      </div>
                    </div>
                    <div className="text-[8px] text-slate-400 mt-0.5">{editorText('sponsoredDisclosure')}</div>
                  </div>
                )}

                <div className="overflow-auto flex-1 min-h-0">
                  <SearchResultsPanel
                    query={searchQuery}
                    localFiles={previewFiles}
                    onOpenMatch={(file: any, line: any, from: any, to: any) => {
                      // open file and highlight
                      setCurrentFile(file as any);
                      setEditorContent(file.content || '');
                      setSelectedLanguage(file.name?.endsWith('.html') ? 'html' : file.name?.endsWith('.css') ? 'css' : file.name?.endsWith('.js') ? 'javascript' : 'plaintext');
                      setJumpToLine(line);
                      setEditorHighlights([{ from, to }]);
                      setSearchPanelOpen(false);
                    }}
                  />
                </div>
              </div>
            )}

            <div className="px-4 py-2 border-b border-slate-700 flex items-center gap-2 h-10">
              <h2 className="text-sm font-semibold text-slate-300">{i18nT('fileExplorer')}</h2>
              {openedFolderName && (
                <div className="flex items-center justify-between gap-2 ml-auto">
                  <p className="text-xs text-blue-400">
                    📁 {openedFolderName}
                  </p>
                </div>
              )}
            </div>

            <div
              className="flex-1 overflow-y-auto p-4 border-2 border-dashed border-slate-600 hover:border-slate-400 transition-colors rounded min-h-0"
              style={{ display: 'flex', flexDirection: 'column' }}
              onDragOver={(e) => {
                e.preventDefault();
                e.currentTarget.classList.add('bg-slate-700');
              }}
              onDragLeave={(e) => {
                e.currentTarget.classList.remove('bg-slate-700');
              }}
              onDrop={(e) => {
                e.currentTarget.classList.remove('bg-slate-700');
                handleDragAndDrop(e as any);
              }}
            >
              {isLoadingFolder && (
                <div className="flex items-center justify-center h-full">
                  <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
                </div>
              )}
              {!isLoadingFolder && (
                <FileExplorer
                  files={explorerFiles}
                  selectedPath={currentFile?.path}
                  onSelectFile={(file) => {
                    if (file.type === 'file') {
                      console.log('[FileExplorer Click]', {
                        fileName: file.name,
                        path: file.path,
                        contentLength: (file.content || '').length,
                        hasContent: !!file.content
                      });

                      // Open file in editor tabs
                      openFile(file);

                      // Detect language and update preview based on file extension
                      const fileName = (file.name || file.path || '').toLowerCase();
                      const detectedLang = file.language || detectLanguageFromExtension(file.name || file.path || '') || detectLanguage(file.content || '');

                      setSelectedLanguage(detectedLang as 'plaintext' | 'javascript' | 'typescript' | 'html' | 'css' | 'python' | 'xml' | 'json' | 'markdown' | 'sql');

                      if (fileName.endsWith('.html')) {
                        console.log('[FileExplorer] Setting HTML preview, content length:', (file.content || '').length);
                        setHtmlContent(file.content || '');
                        setCssContent('');
                        setJsContent('');
                      } else if (fileName.endsWith('.css')) {
                        console.log('[FileExplorer] Setting CSS preview, content length:', (file.content || '').length);
                        setHtmlContent('');
                        setCssContent(file.content || '');
                        setJsContent('');
                      } else if (fileName.endsWith('.js') || fileName.endsWith('.javascript')) {
                        console.log('[FileExplorer] Setting JS preview, content length:', (file.content || '').length);
                        setHtmlContent('');
                        setCssContent('');
                        setJsContent(file.content || '');
                      } else if (fileName.endsWith('.ts') || fileName.endsWith('.typescript')) {
                        console.log('[FileExplorer] Setting TS preview, content length:', (file.content || '').length);
                        setHtmlContent('');
                        setCssContent('');
                        setJsContent(file.content || '');
                      } else {
                        console.log('[FileExplorer] Setting plaintext preview');
                        setHtmlContent('');
                        setCssContent('');
                        setJsContent('');
                      }
                    }
                  }}
                  onRefreshFile={(path) => { console.log('[FileExplorer] refresh requested for', path); setPreviewKey(k => k + 1); }}
                  onCloseFile={(path) => { attemptCloseFile(path, true); }}
                  onCloseFolder={attemptCloseFolder}
                  onMoveFile={handleMoveFile}
                  onRenameFile={handleRenameFile}
                  onRenameFolder={handleRenameFolder}
                  onSaveFile={handleExplorerSaveFile}
                />
              )}
            </div>

            {/* Sidebar promo (editor) - vertical layout, collapsible with arrow */}
            <div className="px-3 mt-3">
              <div
                id="editor-trial-promo"
                className="w-full overflow-hidden transition-all duration-300"
                style={{ height: isPromoCollapsed ? 0 : 'auto' }}
                aria-hidden={isPromoCollapsed}
              >
                {!isPromoCollapsed && (
                  <div className="editor-trial-promo-card relative w-full flex flex-col items-center justify-center gap-1 border-t border-slate-700 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-3 pt-8 pb-2 rounded">
                    <button
                      type="button"
                      aria-label={editorLabel('collapsePromo')}
                      title={editorLabel('collapsePromo')}
                      aria-expanded="true"
                      aria-controls="editor-trial-promo"
                      className="absolute top-0 right-0 inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      onClick={() => {
                        try {
                          localStorage.setItem('editor_promo_collapsed', '1');
                        } catch (e) {
                          // ignore
                        }
                        setIsPromoCollapsed(true);
                      }}
                    >
                      <X size={20} />
                    </button>
                    <span className="text-[10px] text-slate-300 uppercase tracking-widest font-semibold">{editorLabel('freeTrialLabel')}</span>

                    <span style={{ color: '#60a5fa' }} className="text-lg font-extrabold leading-tight">
                      {trialDaysLeft}
                    </span>

                    <span className="text-xs text-white">{editorLabel('days')}</span>

                    <span className="text-xs font-semibold text-slate-100">{editorLabel('plan')}</span>

                    <Button
                      className="h-7 px-3 text-xs font-semibold shadow-lg mt-0.5"
                      style={{
                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                        color: 'white',
                        border: 'none'
                      }}
                      onClick={() => toast.info(editorText('upgradeInDevelopment'))}
                    >
                      {i18nT('upgradeToPro')}
                    </Button>
                  </div>
                )}
              </div>

              {isPromoCollapsed && (
                <button
                  type="button"
                  className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded border border-slate-700 text-xs text-slate-300 transition-colors hover:bg-slate-700/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  aria-label={editorLabel('expandPromo')}
                  title={editorLabel('expandPromo')}
                  aria-expanded="false"
                  aria-controls="editor-trial-promo"
                  onClick={() => {
                    try {
                      localStorage.setItem('editor_promo_collapsed', '0');
                    } catch (e) {
                      // ignore
                    }
                    setIsPromoCollapsed(false);
                  }}
                >
                  <ChevronDown size={18} />
                  <span>{editorLabel('expandPromo')}</span>
                </button>
              )}
            </div>

            <div className="p-3 border-t border-slate-700" style={{ position: 'relative' }}>
              <AdBanner position="sidebar" />
            </div>

            <div className="p-3 border-t border-slate-700">
              <a
                href="/sponsor"
                className="flex min-h-11 w-full items-center justify-center rounded border border-rose-800/80 bg-rose-950/30 px-3 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-900/50 hover:text-white"
              >
                {sponsorLabel} Tatik.space
              </a>
            </div>

            <div className="p-3 border-t border-slate-700" style={{ position: 'relative' }}>
              <GreenBoxHybrid
                stats={{
                  filesCount: localFiles.length + files.length,
                  totalLines: Math.floor(
                    ([...localFiles, ...files]
                      .reduce((sum, f) => sum + (f.content || '').split('\n').length, 0))
                  ),
                  editingMinutes: Math.floor(
                    (Date.now() - (new Date(sessionStorage.getItem('sessionStart') || Date.now()).getTime())) / 60000
                  ),
                  projectSize: (() => {
                    const bytes = [...localFiles, ...files].reduce((sum, f) => sum + (f.content || '').length, 0);
                    if (bytes < 1024) return bytes + ' B';
                    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
                    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
                  })(),
                }}
              />
            </div>
          </aside>
        )}


        {/* DIVIDER 1: Sidebar ↔ Editor (positioned between sidebar and main) */}
        {isSidebarOpen && (
          <div
            className="hidden lg:block cursor-col-resize hover:bg-slate-600/50 transition-colors"
            style={{
              position: 'relative',
              width: 8,
              height: '100%',
              zIndex: 40,
              backgroundColor: 'rgba(100, 116, 139, 0.3)'
            }}
            onMouseDown={(e) => {
              e.preventDefault();
              isResizingRef.current = 'sidebar';
              // Save all three initial widths for mirror compensation
              resizeStartRef.current = {
                x: e.clientX,
                width: sidebarWidthRef.current,
                editorWidth: editorWidthRef.current,
                previewWidth: previewWidthRef.current
              };
              document.body.style.userSelect = 'none';
              setIsResizing('sidebar');
            }}
          >
            <div style={{ width: 3, height: '100%', margin: '0 auto', background: 'rgba(148,163,184,0.5)', borderRadius: 1.5 }} />
          </div>
        )}

        <main className="editor-main-panel flex-1 flex flex-col min-w-0">
          <div className="editor-toolbar bg-slate-800 border-b border-slate-700 px-4 py-2 flex items-center gap-3 min-h-[40px] h-auto overflow-x-auto">
            <div className="editor-toolbar-search flex items-center gap-2 min-w-0 flex-shrink-0">
              <Search className="h-4 w-4 text-slate-400" />
              <Input
                placeholder={editorText('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchPanelOpen(true)}
                className="editor-toolbar-search-input max-w-[220px] bg-slate-900 border-slate-700 text-white"
              />
              <button
                onClick={() => setSearchPanelOpen(!searchPanelOpen)}
                title={searchPanelOpen ? editorText('hideSearchResults') : editorText('showSearchResults')}
                className={`text-xs px-1.5 py-0.5 border rounded flex-shrink-0 transition-colors ${searchPanelOpen ? 'border-indigo-600 bg-indigo-600/20 text-indigo-300' : 'border-slate-700 bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
              >
                {searchPanelOpen ? '▼' : '▶'}
              </button>
            </div>

            <div className="editor-toolbar-actions flex items-center gap-1 flex-wrap flex-shrink-0">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-1 px-2 py-1">
                    <FileCode className="h-4 w-4" />
                    File
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => document.getElementById('file-upload')?.click()}>
                    <Upload className="mr-2 h-4 w-4" />
                    {editorLabel('uploadFile')}
                  </DropdownMenuItem>
                  {templateToOpen && (
                    <>
                      <DropdownMenuItem onClick={handleOpenTemplateFromPurchase}>
                        <FilePlus className="mr-2 h-4 w-4" />
                        {editorLabel('openPurchasedTemplate')}
                      </DropdownMenuItem>
                      <div className="my-1 h-px bg-slate-200 dark:bg-slate-700" />
                    </>
                  )}
                  <DropdownMenuItem onClick={handleDirectoryPicker}>
                    <FolderUp className="mr-2 h-4 w-4" />
                    {editorLabel('uploadFolder')}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setNewFileDialogOpen(true)}>
                    <FilePlus className="mr-2 h-4 w-4" />
                    {i18nT('newFile')}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setNewFolderDialogOpen(true)}>
                    <FolderPlus className="mr-2 h-4 w-4" />
                    {i18nT('newFolder')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <input
                id="file-upload"
                name="file-upload"
                type="file"
                multiple
                className="hidden"
                onChange={handleFileUpload}
              />
              <input
                id="folder-upload"
                name="folder-upload"
                type="file"
                multiple
                className="hidden"
                onChange={handleFolderUpload}
                disabled={isLoadingFolder}
                {...({ directory: true, webkitdirectory: true, mozdirectory: true } as any)}
              />

              <TemplateMarketplace onInsert={setEditorContent} onInsertWithLanguage={handleTemplateInsert} />
              <Button size="sm" className="flex-shrink-0 px-1 py-0.5" onClick={() => setShowBackupDialog(true)} variant="outline">
                <FileCode className="mr-1 h-3.5 w-3.5" />
                {i18nT('backup')}
              </Button>
              <VersionHistory versions={versions} onRestore={handleRestoreVersion} />
              <AIAssistant
               projectId={currentProject}
               projectName={projects.find(project => project.id === currentProject)?.name}
                projectFiles={previewFiles}
                currentFilePath={currentFile?.path}
                currentFileContent={currentFile ? editorContent : undefined}
                onCodeInsert={handleAssistantApplyCode}
                onCreateFiles={handleAssistantCreateFiles}
              />
              {currentProject !== null && projects.find(project => project.id === currentProject)?.canManageMembers && (
                <ProjectCollaborators projectId={currentProject} />
              )}
              <ProjectLaunchWizard
                files={previewFiles}
                projectId={currentProject}
                projectName={projects.find(project => project.id === currentProject)?.name || `Progetto ${currentProject ?? ''}`}
                language={language}
              />
            </div>
          </div>

          {/* Search results panel */}

          <div className="editor-workspace-panels flex-1 flex overflow-auto gap-0 relative min-h-0">
            {/* EDITOR PANEL */}
            <div
              className="editor-code-panel border-r border-slate-700 flex flex-col min-h-0"
              data-rotated={editorRotated}
              style={{
                flex: `0 0 ${Math.round(editorWidth)}px`,
                minWidth: '200px',
                overflowX: 'auto',
                overflowY: 'hidden',
                '--rotated-editor-extra-height': `${rotatedEditorExtraHeight}px`
              } as React.CSSProperties}
            >
              {/* Tabs for open files */}
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 border-b border-slate-700 overflow-hidden flex-shrink-0 min-w-0">
                {openFiles.length === 0 ? (
                  currentFile ? (
                    <button
                      className={`flex items-center gap-2 px-4 py-3 rounded ${currentFile ? 'bg-slate-700' : ''}`}
                      onClick={() => {
                        // keep focus on currentFile
                      }}
                    >
                      <span className="text-sm">{currentFile?.name}</span>
                    </button>
                  ) : (
                    <div className="text-sm text-slate-400 px-4 py-3">{editorLabel('noFileOpen')}</div>
                  )
                ) : (
                  openFiles.map((f) => (
                    <button
                      key={f.path}
                      onClick={() => {
                        setCurrentFile(f);
                        setEditorContent(f.content || '');
                      }}
                      className={`flex items-center gap-2 px-4 py-3 rounded ${currentFile?.path === f.path ? 'bg-slate-700' : 'hover:bg-slate-800'}`}
                    >
                      <span className="text-sm">{f.name}</span>
                      <button onClick={(e) => { e.stopPropagation(); attemptCloseFile(f.path); }} className="ml-1 text-slate-400 hover:text-white">
                        <X className="h-3 w-3" />
                      </button>
                    </button>
                  ))
                )}
                <div className="ml-auto flex shrink-0 items-center gap-1 lg:hidden">
                  {editorRotated && (
                    <>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-11 w-11"
                        aria-label="Riduci altezza area editor"
                        title="Riduci altezza area editor"
                        disabled={rotatedEditorExtraHeight === 0}
                        onClick={() => setRotatedEditorExtraHeight((height) => Math.max(0, height - 80))}
                      >
                        <Minus className="h-5 w-5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-11 w-11"
                        aria-label="Aumenta altezza area editor"
                        title="Aumenta altezza area editor"
                        disabled={rotatedEditorExtraHeight >= 640}
                        onClick={() => setRotatedEditorExtraHeight((height) => Math.min(640, height + 80))}
                      >
                        <Plus className="h-5 w-5" />
                      </Button>
                    </>
                  )}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-11 w-11"
                    aria-label="Ruota area editor di 90 gradi"
                    aria-pressed={editorRotated}
                    title="Ruota area editor di 90 gradi"
                    onClick={() => setEditorRotated((rotated) => !rotated)}
                  >
                    <RotateCw className={`h-4 w-4 transition-transform ${editorRotated ? 'rotate-90' : ''}`} />
                  </Button>
                </div>
              </div>
              <div ref={editorRotateAreaRef} className="mobile-rotate-area mobile-rotate-code-area flex-1 flex flex-col min-h-0 h-full" data-rotated={editorRotated} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div ref={editorRotateContentRef} className="mobile-rotate-content mobile-rotate-code-content flex-1 flex flex-col min-h-0">
                {/* Language detection — subtle pill (non-intrusive) */}
                {detectedLanguageLabel && detectedLanguageLabel !== 'plaintext' && (
                  <div className="flex items-center gap-3 px-3 py-1 mb-2">
                    <div className="text-[11px] text-slate-400">{i18nT('language')}</div>
                    <div className="px-2 py-0.5 bg-slate-800 text-slate-200 rounded text-[12px] font-medium">
                      {detectedLanguageLabel}
                    </div>
                    {currentFile && (
                      <div className="ml-auto text-[12px] text-slate-400 truncate max-w-[40%]">
                        {currentFile.name || 'nuovo-file.js'}
                      </div>
                    )}
                  </div>
                )}
                <div className="min-h-0 min-w-0 flex-1">
                  <CodeEditor
                    value={editorContent}
                    onChange={handleEditorChange}
                    language={selectedLanguage}
                    height="100%"
                    highlightRanges={editorHighlights}
                    jumpToLine={jumpToLine}
                    autoDetectLanguage={selectedLanguage === 'plaintext'}
                    rotationFrame={editorRotated}
                  />
                </div>
                </div>
              </div>
            </div>

            {/* DIVIDER 2: Editor ↔ Preview */}
            <div
              className="hidden lg:block cursor-col-resize hover:bg-slate-600/50 transition-colors"
              style={{
                position: 'relative',
                width: 8,
                height: '100%',
                backgroundColor: 'rgba(100, 116, 139, 0.3)'
              }}
              onMouseDown={(e) => {
                e.preventDefault();
                isResizingRef.current = 'editor';
                resizeStartRef.current = {
                  x: e.clientX,
                  width: editorWidthRef.current,
                  previewWidth: previewWidthRef.current
                };
                document.body.style.userSelect = 'none';
                setIsResizing('editor');
              }}
            >
              <div style={{ width: 3, height: '100%', margin: '0 auto', background: 'rgba(148,163,184,0.5)', borderRadius: 1.5 }} />
            </div>

            {/* PREVIEW PANEL */}
            <div
              className="editor-preview-panel bg-white flex flex-col min-h-0 h-full"
              data-rotated={previewRotated}
              style={{
                flex: `1 1 0`,
                overflow: 'hidden',
                '--rotated-preview-extra-height': `${rotatedPreviewExtraHeight}px`
              } as React.CSSProperties}
            >
              <div className="editor-preview-header px-4 py-2 bg-slate-800 border-b border-slate-700 text-white text-sm font-semibold flex-shrink-0 flex items-center justify-between gap-4">
                {/* Left: ANTEPRIMA + Aggiorna button */}
                <div className="flex flex-col items-center gap-1">
                  <div className="text-xs font-medium">{i18nT('preview')}</div>
                  <Button size="sm" className="flex-shrink-0 px-2 py-1" onClick={() => setPreviewKey(k => k + 1)} variant="outline">
                    {i18nT('refreshPreview')}
                  </Button>
                </div>

                {/* Center: PerfCheck */}
                <div className="editor-preview-metrics flex-1 flex justify-center px-4">
                  <PerfCheck />
                </div>

                {/* Right: Device buttons */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <Button size="sm" className={previewDevice === 'desktop' ? 'bg-slate-700 text-white' : ''} onClick={() => setPreviewDevice('desktop')} aria-pressed={previewDevice === 'desktop'} title={editorText('desktop')}>
                      <Monitor size={14} />
                    </Button>
                    <Button size="sm" className={previewDevice === 'mobile' ? 'bg-slate-700 text-white' : ''} onClick={() => setPreviewDevice('mobile')} aria-pressed={previewDevice === 'mobile'} title={editorText('mobile')}>
                      <Smartphone size={14} />
                    </Button>
                  </div>
                  <div className="flex items-center gap-1">
                    {previewRotated && (
                      <>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="h-11 w-11 lg:hidden"
                          aria-label="Riduci altezza area anteprima"
                          title="Riduci altezza area anteprima"
                          disabled={rotatedPreviewExtraHeight === 0}
                          onClick={() => setRotatedPreviewExtraHeight((height) => Math.max(0, height - 80))}
                        >
                          <Minus className="h-5 w-5" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          className="h-11 w-11 lg:hidden"
                          aria-label="Aumenta altezza area anteprima"
                          title="Aumenta altezza area anteprima"
                          disabled={rotatedPreviewExtraHeight >= 640}
                          onClick={() => setRotatedPreviewExtraHeight((height) => Math.min(640, height + 80))}
                        >
                          <Plus className="h-5 w-5" />
                        </Button>
                      </>
                    )}
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="h-11 w-11 lg:hidden"
                      aria-label="Ruota area anteprima di 90 gradi"
                      aria-pressed={previewRotated}
                      title="Ruota area anteprima di 90 gradi"
                      onClick={() => setPreviewRotated((rotated) => !rotated)}
                    >
                      <RotateCw className={`h-4 w-4 transition-transform ${previewRotated ? 'rotate-90' : ''}`} />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="mobile-rotate-area flex-1 relative min-h-0 w-full p-4" data-rotated={previewRotated} style={{ height: '100%', overflow: 'auto' }}>
                <div className="mobile-rotate-content w-full h-full">
                {previewMode === 'vite-react' && !externalPreviewUrl ? (
                  <div className="p-6 h-full flex flex-col items-center justify-center text-center">
                    <div className="mb-3 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                      {editorText('vitePreview')}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{editorText('viteRuntime')}</h3>
                    <p className="text-sm text-slate-500 mb-4">{editorText('devServerNotFound')}</p>
                    <div className="text-sm text-left max-w-md">
                      <p className="mb-2">{editorText('runtimeInstructions')}</p>
                      <pre className="bg-slate-900 p-3 rounded text-xs text-white">pnpm install
                        pnpm run dev</pre>
                      <p className="mt-3">{editorText('runtimeOpenInstructions')}</p>
                    </div>
                    <div className="mt-4">
                      <Button asChild>
                        <a href="http://localhost:5173" target="_blank" rel="noreferrer">{editorText('openDevServer')}</a>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-start justify-center overflow-hidden">
                    <div
                      style={{
                        width: previewDevice === 'desktop' ? '100%' : 375,
                        maxWidth: '100%',
                        height: '100%',
                        overflow: 'auto',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                        border: '1px solid rgba(148,163,184,0.12)',
                        borderRadius: 8,
                        background: '#ffffff',
                        margin: 16
                      }}
                    >
                      <PreviewPanel
                        mode={previewMode}
                        htmlContent={htmlContent}
                        cssContent={cssContent}
                        jsContent={jsContent}
                        pythonFileName={
                          currentFile && /\.py$/i.test(currentFile.path || currentFile.name || '')
                            ? currentFile.path || currentFile.name
                            : undefined
                        }
                        pythonSource={
                          currentFile && /\.py$/i.test(currentFile.path || currentFile.name || '')
                            ? editorContent
                            : undefined
                        }
                        externalUrl={externalPreviewUrl}
                        localFiles={previewFiles}
                        openedFolderName={openedFolderName}
                        entryPath={
                          currentFile && /\.(?:html?|jsx|tsx?|m?js|vue|svelte)$/i.test(currentFile.path || currentFile.name || '')
                            ? currentFile.path || currentFile.name
                            : previewFiles.find(file => file.content === htmlContent && /\.html?$/i.test(file.path || file.name || ''))?.path
                        }
                        navigationHash={previewNavigationHash}
                        onLinkClick={handleLinkClick}
                        key={previewKey}
                      />
                    </div>
                  </div>
                )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Dialog open={showBackupDialog} onOpenChange={setShowBackupDialog}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editorLabel('backupManagement')}</DialogTitle>
            <DialogDescription>
              {editorLabel('createManageBackup')}
            </DialogDescription>
          </DialogHeader>
          <BackupManager
            projectId={currentProject ?? 0}
            currentFiles={[...files, ...localFiles]}
            onRestore={handleRestoreBackup}
          />
        </DialogContent>
      </Dialog>

      {/* Confirm close dialog for unsaved files */}
      <Dialog
        open={confirmCloseDialogOpen}
        onOpenChange={(open) => {
          setConfirmCloseDialogOpen(open);
          if (!open) setPendingCloseTarget(null);
        }}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {pendingCloseTarget?.type === 'folder'
                ? editorText('closeFolder')
                : editorText('closeFileQuestion')}
            </DialogTitle>
            <DialogDescription>
              {editorText('saveChangesBeforeClose', {
                name: pendingCloseTarget?.type === 'folder'
                  ? pendingCloseTarget.path
                  : openFiles.find(file => file.path === pendingCloseTarget?.path)?.name
                    || pendingCloseTarget?.path
                    || '',
              })}
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-2 mt-4">
            <Button onClick={handleConfirmCloseSave}>{editorText('save')}</Button>
            <Button variant="destructive" onClick={handleConfirmCloseDiscard}>{editorText('discard')}</Button>
            <Button variant="outline" onClick={cancelClosePrompt}>{editorText('cancel')}</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Save File Dialog */}
      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editorText('saveFile', { name: savingFileName || '' })}</DialogTitle>
            <DialogDescription>
              {editorText('chooseDestination')}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3">
            {/* Option 1: Save to original folder */}
            <Button
              onClick={() => handleSaveToOriginalFolder()}
              className="w-full justify-start"
              variant="outline"
            >
              <FolderOpen className="mr-2 h-4 w-4" />
              {editorText('saveInChosenFolder')}
            </Button>
            <p className="text-xs text-slate-400 text-center">
              {editorText('preserveFolderStructure')}
            </p>

            {/* Option 2: Save As */}
            <div className="space-y-2 pt-2">
              <div>
                <label className="text-sm font-medium">{editorText('customFileName')}</label>
                <Input
                  placeholder={editorText('customFileNamePlaceholder')}
                  value={customSavePath}
                  onChange={(e) => setCustomSavePath(e.target.value)}
                  className="text-sm mt-1"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveAs();
                  }}
                />
              </div>
              <Button
                onClick={() => handleSaveAs()}
                className="w-full justify-start"
                variant="outline"
              >
                <FileCode className="mr-2 h-4 w-4" />
                {editorText('saveAs')}
              </Button>
            </div>

            {/* Option 3: Save to Cloud */}
            <Button
              onClick={handleSaveToCloud}
              className="w-full justify-start"
              variant="outline"
            >
              <Upload className="mr-2 h-4 w-4" />
            {editorText('saveProjectCloud')}
            </Button>
          </div>

          <DialogFooter>
            <div className="flex items-center gap-3">
              <div className="text-xs text-slate-400">{editorText('safeCopyLabel')}</div>
              <Button variant="outline" onClick={() => setSaveDialogOpen(false)}>
                {editorText('cancel')}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <NewProjectDialog
        isOpen={newProjectDialogOpen}
        onClose={() => setNewProjectDialogOpen(false)}
        onCreateProject={(name, files) => {
          toast.success(editorText('projectCreated', { name }));
          setNewProjectDialogOpen(false);
        }}
      />

      {/* New File Dialog */}
      <Dialog open={newFileDialogOpen} onOpenChange={setNewFileDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editorText('newFileTitle')}</DialogTitle>
            <DialogDescription>{editorText('newFileDescription')}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Input
              id="newFileName"
              name="newFileName"
              placeholder={editorText('newFilePlaceholder')}
              value={newFileName}
              onChange={(e) => {
                setNewFileName(e.target.value);
                if (e.target.value.trim()) {
                  const suggestion = suggestExtension(e.target.value);
                  setSuggestedExtension(suggestion.extension);
                  setSuggestedLanguage(suggestion.language);
                }
              }}
              onKeyDown={(e) => { if (e.key === 'Enter') handleCreateNewFile(); }}
              autoFocus
            />
            {suggestedExtension && (
              <div className="flex items-center justify-between p-2 bg-slate-700 rounded text-sm">
                <span className="text-gray-300">{editorText('suggestedExtension')}</span>
                <span className="font-mono bg-slate-600 px-2 py-1 rounded text-blue-400">
                  .{suggestedExtension}
                </span>
              </div>
            )}
            {suggestedLanguage && suggestedLanguage !== 'plaintext' && (
              <div className="flex items-center justify-between p-2 bg-slate-700 rounded text-sm">
                <span className="text-gray-300">{i18nT('language')}:</span>
                <span className="font-semibold text-green-400 capitalize">
                  {suggestedLanguage}
                </span>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewFileDialogOpen(false)}>{editorText('cancel')}</Button>
            <Button onClick={handleCreateNewFile} disabled={!newFileName.trim()}>{i18nT('newFile')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New Folder Dialog */}
      <Dialog open={newFolderDialogOpen} onOpenChange={setNewFolderDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editorText('newFolderTitle')}</DialogTitle>
            <DialogDescription>{editorText('newFolderDescription')}</DialogDescription>
          </DialogHeader>
          <Input id="newFolderName" name="newFolderName" placeholder={editorText('newFolderPlaceholder')} value={newFolderName} onChange={(e) => setNewFolderName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') handleCreateNewFolder(); }} autoFocus />
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewFolderDialogOpen(false)}>{editorText('cancel')}</Button>
            <Button onClick={handleCreateNewFolder}>{i18nT('newFolder')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Floating Tech Ad */}
      <div className="fixed bottom-4 right-4 w-72 z-50">
        <TechAd />
      </div>
    </div>
  );
}
