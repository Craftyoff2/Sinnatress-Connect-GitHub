const vscode = require('vscode');
const path = require('path');
const crypto = require('crypto');
const PACKAGE = require('./package.json');
const PALETTE = PACKAGE.contributes.colors;
const VALID_COLOR_IDS = new Set(PALETTE.map(({ id }) => id));
const DEFAULT_PRESET = 'base16';
let splashPanel;
let settingsPanel;
let studioPanel;
const FILE_TYPE_CACHE_TTL_MS = 3000;
const FILE_TYPE_CACHE_LIMIT = 3000;
const fileTypeCache = new Map();

const PRESETS = {
  pastel: {
    yellow: '#e8c879', orange: '#df9b72', red: '#d97e83', pink: '#d88eb7',
    purple: '#ad91c2', blue: '#83a9d2', cyan: '#7ebeba', green: '#95b982',
    brown: '#ad846a', grey: '#9299a3', maroon: '#aa6671'
  },
  oceanic: {
    yellow: '#e8bd59', orange: '#dd845b', red: '#df5f6c', pink: '#c96eaa',
    purple: '#9b7bd0', blue: '#51a8d1', cyan: '#48bbbb', green: '#60b48b',
    brown: '#a16f50', grey: '#8393a8', maroon: '#8c4059'
  },
  vivid: {
    yellow: '#ffd43b', orange: '#ff8b38', red: '#ff5263', pink: '#f05ab5',
    purple: '#ad72ff', blue: '#4e9cff', cyan: '#21c8d1', green: '#52cf78',
    brown: '#b87443', grey: '#9aa5b5', maroon: '#a83752'
  }
};

const FAMILY_COLORS = {
  yellow: ['lmvs.yellow', 'lmvs.lightYellow', 'lmvs.darkYellow'],
  orange: ['lmvs.orange', 'lmvs.lightOrange', 'lmvs.darkOrange'],
  red: ['lmvs.red', 'lmvs.lightRed'],
  pink: ['lmvs.pink', 'lmvs.lightPink'],
  purple: ['lmvs.purple', 'lmvs.lightPurple', 'lmvs.darkPurple'],
  blue: ['lmvs.blue', 'lmvs.lightBlue', 'lmvs.darkBlue'],
  cyan: ['lmvs.cyan', 'lmvs.lightCyan', 'lmvs.darkCyan'],
  green: ['lmvs.green', 'lmvs.lightGreen', 'lmvs.darkGreen'],
  brown: ['lmvs.brown', 'lmvs.lightBrown', 'lmvs.darkBrown'],
  grey: ['lmvs.grey', 'lmvs.lightGrey', 'lmvs.darkGrey'],
  maroon: ['lmvs.maroon']
};

const PRESET_MENU = [
  { label: 'Base16 defaults', description: 'Restore the extension’s built-in light and dark colors.', id: 'base16' },
  { label: 'Soft Pastel', description: 'A gentler, lower contrast palette.', id: 'pastel' },
  { label: 'Oceanic', description: 'Cool blues and teals with warm accents.', id: 'oceanic' },
  { label: 'Vivid', description: 'Brighter colors with stronger separation.', id: 'vivid' }
];

// 1. ALL FILE EXTENSIONS MAPPED TO EXACT ICON COLORS
const EXTENSION_MAP = {
  // YELLOW FAMILY
  '.js': 'lmvs.yellow',
  '.mjs': 'lmvs.yellow',
  '.cjs': 'lmvs.yellow',
  '.es6': 'lmvs.yellow',
  '.json': 'lmvs.yellow',
  '.jsonc': 'lmvs.yellow',
  '.json5': 'lmvs.yellow',
  '.yaml': 'lmvs.darkYellow',
  '.yml': 'lmvs.darkYellow',
  '.txt': 'lmvs.lightYellow',
  '.log': 'lmvs.lightYellow',
  '.rst': 'lmvs.lightYellow',

  // ORANGE FAMILY
  '.html': 'lmvs.orange',
  '.htm': 'lmvs.orange',
  '.xhtml': 'lmvs.orange',
  '.svelte': 'lmvs.orange',
  '.rs': 'lmvs.orange',
  '.swift': 'lmvs.orange',
  '.svg': 'lmvs.lightOrange',
  '.ttf': 'lmvs.lightOrange',
  '.otf': 'lmvs.lightOrange',
  '.woff': 'lmvs.lightOrange',
  '.woff2': 'lmvs.lightOrange',
  '.eot': 'lmvs.lightOrange',
  '.xml': 'lmvs.darkOrange',
  '.xsl': 'lmvs.darkOrange',
  '.zip': 'lmvs.darkOrange',
  '.rar': 'lmvs.darkOrange',
  '.7z': 'lmvs.darkOrange',
  '.tar': 'lmvs.darkOrange',
  '.gz': 'lmvs.darkOrange',
  '.bz2': 'lmvs.darkOrange',

  // Minecraft resource packs, data packs, worlds, and structure files
  '.mcmeta': 'lmvs.lightBlue',
  '.mcfunction': 'lmvs.green',
  '.nbt': 'lmvs.brown',
  '.mca': 'lmvs.darkOrange',
  '.mcr': 'lmvs.darkOrange',
  '.schem': 'lmvs.lightGreen',
  '.schematic': 'lmvs.lightGreen',
  '.mcstructure': 'lmvs.purple',
  '.mcworld': 'lmvs.green',
  '.mcpack': 'lmvs.green',
  '.mcaddon': 'lmvs.green',
  '.mcproject': 'lmvs.lightBlue',

  // RED & MAROON FAMILY
  '.rb': 'lmvs.red',
  '.erb': 'lmvs.red',
  '.gemspec': 'lmvs.red',
  '.java': 'lmvs.red',
  '.jar': 'lmvs.red',
  '.class': 'lmvs.red',
  '.pdf': 'lmvs.red',
  '.gitignore': 'lmvs.lightRed',
  '.gitattributes': 'lmvs.lightRed',
  '.gitmodules': 'lmvs.lightRed',
  '.scala': 'lmvs.red',
  '.sc': 'lmvs.red',
  '.pl': 'lmvs.maroon',
  '.pm': 'lmvs.maroon',

  // PINK FAMILY
  '.scss': 'lmvs.pink',
  '.sass': 'lmvs.pink',
  '.graphql': 'lmvs.pink',
  '.gql': 'lmvs.pink',
  '.fig': 'lmvs.lightPink',
  '.sketch': 'lmvs.lightPink',
  '.psd': 'lmvs.lightPink',
  '.ai': 'lmvs.lightPink',

  // PURPLE FAMILY
  '.php': 'lmvs.purple',
  '.phtml': 'lmvs.purple',
  '.less': 'lmvs.purple',
  '.kt': 'lmvs.blue',
  '.kts': 'lmvs.blue',
  '.mp4': 'lmvs.purple',
  '.mov': 'lmvs.purple',
  '.avi': 'lmvs.purple',
  '.mkv': 'lmvs.purple',
  '.webm': 'lmvs.purple',
  '.mp3': 'lmvs.purple',
  '.wav': 'lmvs.purple',
  '.ogg': 'lmvs.purple',
  '.flac': 'lmvs.purple',
  '.lua': 'lmvs.lightPurple',
  '.ex': 'lmvs.lightPurple',
  '.exs': 'lmvs.lightPurple',
  '.erl': 'lmvs.lightPurple',
  '.cs': 'lmvs.green',
  '.csx': 'lmvs.green',
  '.vb': 'lmvs.darkPurple',
  '.fs': 'lmvs.darkPurple',
  '.sln': 'lmvs.darkPurple',
  '.csproj': 'lmvs.darkPurple',

  // BLUE FAMILY
  '.css': 'lmvs.blue',
  '.jsx': 'lmvs.blue',
  '.c': 'lmvs.blue',
  '.h': 'lmvs.blue',
  '.cpp': 'lmvs.blue',
  '.hpp': 'lmvs.blue',
  '.cc': 'lmvs.blue',
  '.cxx': 'lmvs.blue',
  '.ts': 'lmvs.darkBlue',
  '.tsx': 'lmvs.darkBlue',
  '.ps1': 'lmvs.darkBlue',
  '.psm1': 'lmvs.darkBlue',
  '.go': 'lmvs.lightBlue',
  '.mod': 'lmvs.lightBlue',
  '.sum': 'lmvs.lightBlue',
  '.png': 'lmvs.lightBlue',
  '.jpg': 'lmvs.lightBlue',
  '.jpeg': 'lmvs.lightBlue',
  '.gif': 'lmvs.lightBlue',
  '.webp': 'lmvs.lightBlue',
  '.ico': 'lmvs.lightBlue',
  '.bmp': 'lmvs.lightBlue',

  // CYAN FAMILY
  '.md': 'lmvs.cyan',
  '.markdown': 'lmvs.cyan',
  '.mdx': 'lmvs.cyan',
  '.dart': 'lmvs.cyan',
  '.ejs': 'lmvs.lightCyan',
  '.hbs': 'lmvs.lightCyan',
  '.pug': 'lmvs.lightCyan',
  '.jade': 'lmvs.lightCyan',
  '.twig': 'lmvs.lightCyan',
  '.blade.php': 'lmvs.lightCyan',
  '.sql': 'lmvs.darkCyan',
  '.sqlite': 'lmvs.darkCyan',
  '.sqlite3': 'lmvs.darkCyan',
  '.db': 'lmvs.darkCyan',
  '.prisma': 'lmvs.darkCyan',

  // GREEN FAMILY
  '.py': 'lmvs.green',
  '.pyw': 'lmvs.green',
  '.ipynb': 'lmvs.green',
  '.vue': 'lmvs.green',
  '.sh': 'lmvs.green',
  '.bash': 'lmvs.green',
  '.zsh': 'lmvs.green',
  '.fish': 'lmvs.green',
  '.bat': 'lmvs.green',
  '.cmd': 'lmvs.green',
  '.env': 'lmvs.lightGreen',
  '.csv': 'lmvs.lightGreen',
  '.tsv': 'lmvs.lightGreen',
  '.xls': 'lmvs.darkGreen',
  '.xlsx': 'lmvs.darkGreen',
  '.ods': 'lmvs.darkGreen',

  // BROWN FAMILY
  '.coffee': 'lmvs.brown',
  '.cson': 'lmvs.brown',
  '.cake': 'lmvs.brown',
  '.csvdata': 'lmvs.lightBrown',
  '.patch': 'lmvs.darkGrey',
  '.diff': 'lmvs.darkGrey',
  '.lockb': 'lmvs.darkBrown',
  '.tgz': 'lmvs.darkBrown',
  '.xz': 'lmvs.darkBrown',

  // GREY FAMILY
  '.toml': 'lmvs.grey',
  '.ini': 'lmvs.grey',
  '.cfg': 'lmvs.grey',
  '.conf': 'lmvs.grey',
  '.properties': 'lmvs.grey',
  '.editorconfig': 'lmvs.lightGrey',
  '.prettierrc': 'lmvs.lightGrey',
  '.eslintrc': 'lmvs.lightGrey',
  '.lock': 'lmvs.darkGrey',
  '.exe': 'lmvs.darkGrey',
  '.dll': 'lmvs.darkGrey',
  '.so': 'lmvs.darkGrey',
  '.bin': 'lmvs.darkGrey',
  '.o': 'lmvs.darkGrey',

  // File types present in the Sinnatress icon theme
  '.adb': 'lmvs.orange',
  '.asm': 'lmvs.orange',
  '.astro': 'lmvs.orange',
  '.clj': 'lmvs.darkGrey',
  '.cljc': 'lmvs.darkGrey',
  '.cljs': 'lmvs.darkGrey',
  '.cls': 'lmvs.lightBlue',
  '.cob': 'lmvs.lightBlue',
  '.cr': 'lmvs.grey',
  '.d': 'lmvs.red',
  '.doc': 'lmvs.lightGrey',
  '.docker': 'lmvs.lightBlue',
  '.dockerfile': 'lmvs.lightBlue',
  '.docx': 'lmvs.lightGrey',
  '.edn': 'lmvs.darkGrey',
  '.f90': 'lmvs.purple',
  '.fsi': 'lmvs.blue',
  '.fsx': 'lmvs.blue',
  '.gd': 'lmvs.cyan',
  '.gemfile': 'lmvs.red',
  '.git-commit': 'lmvs.darkGrey',
  '.gitkeep': 'lmvs.cyan',
  '.git-rebase': 'lmvs.darkGrey',
  '.groovy': 'lmvs.cyan',
  '.handlebars': 'lmvs.orange',
  '.hcl': 'lmvs.blue',
  '.hs': 'lmvs.purple',
  '.jl': 'lmvs.purple',
  '.js.coffee': 'lmvs.brown',
  '.m': 'lmvs.darkGrey',
  '.ml': 'lmvs.orange',
  '.nim': 'lmvs.yellow',
  '.nix': 'lmvs.blue',
  '.out': 'lmvs.grey',
  '.pas': 'lmvs.blue',
  '.perl': 'lmvs.maroon',
  '.proto': 'lmvs.blue',
  '.r': 'lmvs.darkGrey',
  '.rkt': 'lmvs.red',
  '.skp': 'lmvs.lightGrey',
  '.sol': 'lmvs.grey',
  '.tcl': 'lmvs.lightBlue',
  '.tex': 'lmvs.red',
  '.tf': 'lmvs.blue',
  '.tif': 'lmvs.grey',
  '.v': 'lmvs.blue',
  '.vala': 'lmvs.purple',
  '.wat': 'lmvs.purple',
  '.zig': 'lmvs.yellow'
};

// 2. EXACT SPECIAL FILENAMES
const FILENAME_MAP = {
  'dockerfile': 'lmvs.lightBlue',
  'docker-compose.yml': 'lmvs.lightBlue',
  'docker-compose.yaml': 'lmvs.lightBlue',
  'makefile': 'lmvs.red',
  'cmakelists.txt': 'lmvs.orange',
  'package.json': 'lmvs.green',
  'package-lock.json': 'lmvs.darkGrey',
  'yarn.lock': 'lmvs.darkGrey',
  'pnpm-lock.yaml': 'lmvs.darkGrey',
  'tsconfig.json': 'lmvs.darkBlue',
  'jsconfig.json': 'lmvs.yellow',
  '.gitignore': 'lmvs.lightRed',
  '.gitattributes': 'lmvs.lightRed',
  '.env': 'lmvs.lightGreen',
  '.env.local': 'lmvs.lightGreen',
  '.env.development': 'lmvs.lightGreen',
  '.env.production': 'lmvs.lightGreen',
  'readme.md': 'lmvs.cyan',
  'license': 'lmvs.lightYellow',
  'license.md': 'lmvs.lightYellow',
  'pack.mcmeta': 'lmvs.lightBlue',
  'server.properties': 'lmvs.green',
  'fabric.mod.json': 'lmvs.lightGreen',
  'paper-global.yml': 'lmvs.darkGreen',
  'paper-world-defaults.yml': 'lmvs.darkGreen'
};

// 3. FOLDER NAMES (Helps organize your 20+ folders!)
const FOLDER_MAP = {
  'src': 'lmvs.blue',
  'source': 'lmvs.blue',
  'app': 'lmvs.blue',
  'components': 'lmvs.lightBlue',
  'pages': 'lmvs.orange',
  'views': 'lmvs.orange',
  'public': 'lmvs.lightOrange',
  'assets': 'lmvs.lightOrange',
  'images': 'lmvs.lightBlue',
  'img': 'lmvs.lightBlue',
  'icons': 'lmvs.lightOrange',
  'fonts': 'lmvs.lightOrange',
  'styles': 'lmvs.pink',
  'css': 'lmvs.blue',
  'scss': 'lmvs.pink',
  'js': 'lmvs.yellow',
  'scripts': 'lmvs.yellow',
  'utils': 'lmvs.darkYellow',
  'helpers': 'lmvs.darkYellow',
  'lib': 'lmvs.darkYellow',
  'api': 'lmvs.purple',
  'server': 'lmvs.purple',
  'backend': 'lmvs.purple',
  'routes': 'lmvs.purple',
  'controllers': 'lmvs.purple',
  'models': 'lmvs.darkCyan',
  'database': 'lmvs.darkCyan',
  'db': 'lmvs.darkCyan',
  'config': 'lmvs.grey',
  'settings': 'lmvs.grey',
  'test': 'lmvs.green',
  'tests': 'lmvs.green',
  '__tests__': 'lmvs.green',
  'docs': 'lmvs.cyan',
  'dist': 'lmvs.darkGrey',
  'build': 'lmvs.darkGrey',
  'datapacks': 'lmvs.green',
  'data packs': 'lmvs.green',
  'resourcepacks': 'lmvs.lightBlue',
  'resource-packs': 'lmvs.lightBlue',
  'behavior_packs': 'lmvs.green',
  'behaviorpacks': 'lmvs.green',
  'functions': 'lmvs.green',
  'structures': 'lmvs.brown',
  'loot_tables': 'lmvs.orange',
  'recipes': 'lmvs.orange',
  'advancements': 'lmvs.purple',
  'textures': 'lmvs.lightBlue',
  'models': 'lmvs.purple',
  'blockstates': 'lmvs.lightGreen',
  'world': 'lmvs.darkGreen',
  'node_modules': 'lmvs.darkGrey'
};

function customColor(mapping, key) {
  if (!Object.prototype.hasOwnProperty.call(mapping, key)) return { matched: false };
  const value = mapping[key];
  if (value === '') return { matched: true, colorId: undefined };
  return { matched: true, colorId: VALID_COLOR_IDS.has(value) ? value : undefined };
}

function normalizedMap(mapping, normalizeKey = key => key.toLowerCase()) {
  return Object.fromEntries(Object.entries(mapping).map(([key, value]) => [normalizeKey(key), value]));
}

function findExtensionColor(fileName, customExtensions) {
  const normalizeExtension = extension => {
    const normalized = extension.toLowerCase();
    return normalized.startsWith('.') ? normalized : `.${normalized}`;
  };
  const normalizedCustom = normalizedMap(customExtensions, normalizeExtension);
  let start = fileName.indexOf('.');
  while (start !== -1) {
    const extension = fileName.slice(start);
    if (Object.prototype.hasOwnProperty.call(normalizedCustom, extension)) {
      return normalizedCustom[extension];
    }
    if (Object.prototype.hasOwnProperty.call(EXTENSION_MAP, extension)) {
      return EXTENSION_MAP[extension];
    }
    start = fileName.indexOf('.', start + 1);
  }
  return undefined;
}

function fileIsDirectory(uri) {
  const key = uri.toString();
  const now = Date.now();
  const cached = fileTypeCache.get(key);
  if (cached && (cached.pending || cached.expiresAt > now)) {
    fileTypeCache.delete(key);
    fileTypeCache.set(key, cached);
    return cached.pending || Promise.resolve(cached.isDirectory);
  }

  const entry = { expiresAt: now + FILE_TYPE_CACHE_TTL_MS, pending: undefined, isDirectory: undefined };
  entry.pending = vscode.workspace.fs.stat(uri).then(stat => {
    const isDirectory = (stat.type & vscode.FileType.Directory) !== 0;
    if (fileTypeCache.get(key) === entry) {
      entry.isDirectory = isDirectory;
      entry.pending = undefined;
      entry.expiresAt = Date.now() + FILE_TYPE_CACHE_TTL_MS;
    }
    return isDirectory;
  }).catch(() => {
    if (fileTypeCache.get(key) === entry) fileTypeCache.delete(key);
    return undefined;
  });
  fileTypeCache.set(key, entry);

  if (fileTypeCache.size > FILE_TYPE_CACHE_LIMIT) {
    for (const [oldKey] of fileTypeCache) {
      fileTypeCache.delete(oldKey);
      if (fileTypeCache.size <= FILE_TYPE_CACHE_LIMIT) break;
    }
  }
  return entry.pending;
}

function invalidateFileType(uri) {
  fileTypeCache.delete(uri.toString());
}

async function getDecoration(uri) {
  if (uri.scheme !== 'file') return undefined;
  const settings = vscode.workspace.getConfiguration('sinnatressConnect', uri);
  if (!settings.get('enabled', true)) return undefined;

  const name = path.basename(uri.fsPath).toLowerCase();
  const filesEnabled = settings.get('files.enabled', true);
  const foldersEnabled = settings.get('folders.enabled', true);
  if (!filesEnabled && !foldersEnabled) return undefined;

  const customFolders = foldersEnabled
    ? normalizedMap(settings.get('customColors.folders', {}))
    : {};
  const customFilenames = filesEnabled
    ? normalizedMap(settings.get('customColors.filenames', {}))
    : {};
  const extensionColor = filesEnabled
    ? findExtensionColor(name, settings.get('customColors.extensions', {}))
    : undefined;
  const hasFolderRule = Object.prototype.hasOwnProperty.call(FOLDER_MAP, name)
    || Object.prototype.hasOwnProperty.call(customFolders, name);
  const hasFileRule = Object.prototype.hasOwnProperty.call(FILENAME_MAP, name)
    || Object.prototype.hasOwnProperty.call(customFilenames, name)
    || extensionColor !== undefined;
  if (!hasFolderRule && !hasFileRule) return undefined;

  const isDirectory = await fileIsDirectory(uri);
  if (isDirectory === undefined) return undefined;

  let colorId;
  if (isDirectory) {
    if (!foldersEnabled) return undefined;
    const custom = customColor(customFolders, name);
    colorId = custom.matched ? custom.colorId : FOLDER_MAP[name];
  } else {
    if (!filesEnabled) return undefined;
    const custom = customColor(customFilenames, name);
    if (custom.matched) {
      colorId = custom.colorId;
    } else {
      colorId = FILENAME_MAP[name] || extensionColor;
    }
  }

  if (!VALID_COLOR_IDS.has(colorId)) return undefined;
  return { color: new vscode.ThemeColor(colorId), propagate: false };
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function themeDefaults() {
  return vscode.window.activeColorTheme.kind === vscode.ColorThemeKind.Light ? 'light' : 'dark';
}

function currentPaletteColors() {
  const kind = themeDefaults();
  const overrides = vscode.workspace.getConfiguration('workbench').get('colorCustomizations', {});
  const themeOverrides = overrides[`[${vscode.window.activeColorTheme.name}]`] || {};
  return PALETTE.map(color => ({
    ...color,
    value: themeOverrides[color.id] || overrides[color.id] || color.defaults[kind]
  }));
}

function showPalette() {
  const panel = vscode.window.createWebviewPanel(
    'sinnatressConnect.palette',
    'Sinnatress Connect Palette',
    vscode.ViewColumn.One,
    { enableScripts: false }
  );
  const colors = currentPaletteColors();
  const swatches = colors.map(color => `
    <article class="swatch">
      <div class="sample" style="background:${escapeHtml(color.value)}"></div>
      <div class="label">${escapeHtml(color.id.replace('lmvs.', ''))}</div>
      <code>${escapeHtml(color.value)}</code>
    </article>`).join('');

  panel.webview.html = `<!doctype html>
  <html lang="en"><head><meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sinnatress Connect palette</title>
    <style>
      body { padding: 28px; color: var(--vscode-foreground); background: var(--vscode-editor-background); font-family: var(--vscode-font-family); }
      h1 { margin: 0 0 8px; font-size: 24px; } p { opacity: .8; margin: 0 0 24px; }
      .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
      .swatch { overflow: hidden; border: 1px solid var(--vscode-panel-border); border-radius: 8px; background: var(--vscode-sideBar-background); }
      .sample { height: 72px; border-bottom: 1px solid var(--vscode-panel-border); }
      .label, code { display: block; padding: 8px 10px 0; } .label { font-weight: 600; }
      code { padding-top: 3px; padding-bottom: 10px; opacity: .75; }
    </style></head>
    <body><h1>Sinnatress Connect</h1>
    <p>Palette preview for the active ${escapeHtml(themeDefaults())} theme. Theme color overrides are included.</p>
    <section class="grid">${swatches}</section></body></html>`;
}

function showLegend() {
  const entries = new Map();
  for (const [extension, colorId] of Object.entries(EXTENSION_MAP)) {
    if (!entries.has(colorId)) entries.set(colorId, []);
    entries.get(colorId).push(extension);
  }
  const items = [...entries.entries()].map(([colorId, extensions]) => ({
    label: `${colorId.replace('lmvs.', '')}`,
    description: colorId,
    detail: `Examples: ${extensions.slice(0, 7).join(', ')}${extensions.length > 7 ? ', …' : ''}`
  }));
  const folderEntries = new Map();
  for (const [folder, colorId] of Object.entries(FOLDER_MAP)) {
    if (!folderEntries.has(colorId)) folderEntries.set(colorId, []);
    folderEntries.get(colorId).push(folder);
  }
  for (const [colorId, folders] of folderEntries) {
    items.push({
      label: `${colorId.replace('lmvs.', '')} · folders`,
      description: colorId,
      detail: `Examples: ${folders.slice(0, 7).join(', ')}${folders.length > 7 ? ', …' : ''}`
    });
  }
  items.push({ label: 'Special filenames and folders', description: 'Custom rules', detail: 'Dockerfile, package.json, README.md, src, assets, tests, docs, and more.' });
  vscode.window.showQuickPick(items, {
    title: 'Sinnatress Connect File Color Legend',
    placeHolder: 'Color IDs and example file extensions'
  });
}

const MINECRAFT_TEXT_COLORS = {
  '0': '#000000', '1': '#0000AA', '2': '#00AA00', '3': '#00AAAA',
  '4': '#AA0000', '5': '#AA00AA', '6': '#FFAA00', '7': '#AAAAAA',
  '8': '#555555', '9': '#5555FF', 'a': '#55FF55', 'b': '#55FFFF',
  'c': '#FF5555', 'd': '#FF55FF', 'e': '#FFFF55', 'f': '#FFFFFF'
};
const MINECRAFT_SECTION = '\u00a7';

function minecraftTextDecorationGroups(document) {
  const text = document.getText();
  const groups = new Map();
  const state = { color: undefined, bold: false, italic: false, underline: false, strike: false };
  const codes = [...text.matchAll(/\u00a7([0-9a-fk-or])/gi)];
  let spanStart = 0;

  const addSpan = end => {
    if (end <= spanStart) return;
    if (!state.color && !state.bold && !state.italic && !state.underline && !state.strike) return;
    const key = [state.color || 'default', state.bold ? 'b' : '', state.italic ? 'i' : '', state.underline ? 'u' : '', state.strike ? 's' : ''].join(':');
    if (!groups.has(key)) {
      groups.set(key, {
        options: {
          ...(state.color ? { color: state.color } : {}),
          ...(state.bold ? { fontWeight: 'bold' } : {}),
          ...(state.italic ? { fontStyle: 'italic' } : {}),
          ...(state.underline || state.strike
            ? { textDecoration: [state.underline ? 'underline' : '', state.strike ? 'line-through' : ''].filter(Boolean).join(' ') }
            : {})
        },
        ranges: []
      });
    }
    groups.get(key).ranges.push(new vscode.Range(document.positionAt(spanStart), document.positionAt(end)));
  };

  for (const match of codes) {
    addSpan(match.index);
    const code = match[1].toLowerCase();
    spanStart = match.index + match[0].length;
    if (Object.prototype.hasOwnProperty.call(MINECRAFT_TEXT_COLORS, code)) {
      state.color = MINECRAFT_TEXT_COLORS[code];
      state.bold = state.italic = state.underline = state.strike = false;
    } else if (code === 'r') {
      state.color = undefined;
      state.bold = state.italic = state.underline = state.strike = false;
    } else if (code === 'l') state.bold = true;
    else if (code === 'o') state.italic = true;
    else if (code === 'n') state.underline = true;
    else if (code === 'm') state.strike = true;
    // §k changes the glyphs themselves in Minecraft. VS Code decorations cannot
    // safely randomize text without changing the editable document, so it is ignored.
  }
  addSpan(text.length);
  return groups;
}

function applyMinecraftTextPreview(editor, decorationTypes) {
  const enabled = vscode.workspace.getConfiguration('sinnatressConnect', editor.document.uri)
    .get('minecraftFormatting.enabled', true);
  if (!enabled) {
    for (const type of decorationTypes.values()) editor.setDecorations(type, []);
    return;
  }

  const groups = minecraftTextDecorationGroups(editor.document);
  const used = new Set();
  for (const [key, group] of groups) {
    if (!decorationTypes.has(key)) {
      decorationTypes.set(key, vscode.window.createTextEditorDecorationType(group.options));
    }
    const type = decorationTypes.get(key);
    editor.setDecorations(type, group.ranges);
    used.add(type);
  }
  for (const type of decorationTypes.values()) {
    if (!used.has(type)) editor.setDecorations(type, []);
  }
}

function updateMinecraftTextPreviews(decorationTypes, editors = vscode.window.visibleTextEditors) {
  for (const editor of editors) applyMinecraftTextPreview(editor, decorationTypes);
}

function showSplashScreen(context) {
  if (splashPanel) {
    splashPanel.reveal(vscode.ViewColumn.Active);
    return;
  }

  const panel = vscode.window.createWebviewPanel(
    'sinnatressConnect.splash',
    'Sinnatress Connect',
    vscode.ViewColumn.Active,
    {
      enableCommandUris: ['sinnatressConnect.openStudio', 'workbench.action.closeActiveEditor'],
      localResourceRoots: [vscode.Uri.joinPath(context.extensionUri, 'assets')]
    }
  );
  splashPanel = panel;
  panel.onDidDispose(() => {
    if (splashPanel === panel) splashPanel = undefined;
  }, undefined, context.subscriptions);

  const logo = panel.webview.asWebviewUri(
    vscode.Uri.joinPath(context.extensionUri, 'assets', 'sinnatress-connect-logo.png')
  );
  panel.webview.html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${panel.webview.cspSource} data:; style-src 'unsafe-inline';">
  <title>Sinnatress Connect</title>
  <style>
    :root { color-scheme: light dark; }
    * { box-sizing: border-box; }
    body {
      min-height: 100vh; margin: 0; display: grid; place-items: center; overflow: hidden;
      color: var(--vscode-foreground); background: var(--vscode-editor-background);
      font-family: var(--vscode-font-family), sans-serif;
    }
    .backdrop {
      position: fixed; inset: 0; pointer-events: none;
      background:
        radial-gradient(ellipse at 50% 40%, color-mix(in srgb, var(--vscode-textLink-foreground) 18%, transparent), transparent 54%),
        radial-gradient(circle at 50% 48%, transparent 0 170px, color-mix(in srgb, var(--vscode-textLink-foreground) 10%, transparent) 171px 172px, transparent 173px 226px, color-mix(in srgb, var(--vscode-textLink-foreground) 7%, transparent) 227px 228px, transparent 229px);
      animation: backdrop-in 1.2s ease both;
    }
    main {
      width: min(680px, calc(100vw - 40px)); padding: clamp(32px, 7vw, 72px) 28px;
      display: flex; flex-direction: column; align-items: center; text-align: center;
      animation: rise-in .85s cubic-bezier(.2,.8,.2,1) both;
    }
    .logo-frame {
      width: 144px; height: 144px; display: grid; place-items: center; margin-bottom: 30px;
      border: 1px solid color-mix(in srgb, var(--vscode-textLink-foreground) 35%, transparent);
      border-radius: 38px; background: color-mix(in srgb, var(--vscode-editor-background) 72%, transparent);
      box-shadow: 0 0 60px color-mix(in srgb, var(--vscode-textLink-foreground) 22%, transparent), inset 0 0 28px color-mix(in srgb, var(--vscode-textLink-foreground) 8%, transparent);
      animation: logo-glow 3.2s ease-in-out 2;
    }
    .logo { width: 104px; height: 104px; object-fit: contain; animation: logo-arrive .95s .12s cubic-bezier(.16,1,.3,1) both; }
    .eyebrow { margin: 0 0 12px; color: var(--vscode-textLink-foreground); font-size: 11px; font-weight: 700; letter-spacing: .24em; text-transform: uppercase; opacity: 0; animation: fade-in .55s .35s ease forwards; }
    h1 { margin: 0; font-size: clamp(30px, 6vw, 48px); line-height: 1.1; font-weight: 650; letter-spacing: -.045em; }
    h1 span { color: var(--vscode-textLink-foreground); }
    .subtitle { max-width: 430px; margin: 16px 0 30px; color: var(--vscode-descriptionForeground); font-size: 15px; line-height: 1.65; opacity: 0; animation: fade-in .55s .55s ease forwards; }
    .actions { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; opacity: 0; animation: fade-in .55s .72s ease forwards; }
    .button { min-width: 176px; padding: 11px 17px; border: 1px solid var(--vscode-button-border, transparent); border-radius: 6px; color: var(--vscode-button-foreground); background: var(--vscode-button-background); font-size: 13px; font-weight: 600; text-decoration: none; transition: background .18s ease, transform .18s ease; }
    .button:hover { background: var(--vscode-button-hoverBackground); transform: translateY(-2px); }
    .button.secondary { color: var(--vscode-foreground); border-color: var(--vscode-panel-border); background: color-mix(in srgb, var(--vscode-editor-background) 60%, transparent); }
    .credits { display: flex; align-items: center; gap: 12px; margin-top: 54px; color: var(--vscode-descriptionForeground); font-size: 11px; letter-spacing: .08em; text-transform: uppercase; opacity: 0; animation: fade-in .6s .9s ease forwards; }
    .credits strong { color: var(--vscode-foreground); font-weight: 650; }
    .separator { width: 3px; height: 3px; border-radius: 50%; background: var(--vscode-textLink-foreground); }
    @keyframes rise-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes logo-arrive { from { opacity: 0; transform: scale(.72) rotate(-8deg); } to { opacity: 1; transform: scale(1) rotate(0); } }
    @keyframes logo-glow { 0%, 100% { box-shadow: 0 0 46px color-mix(in srgb, var(--vscode-textLink-foreground) 16%, transparent), inset 0 0 24px color-mix(in srgb, var(--vscode-textLink-foreground) 6%, transparent); } 50% { box-shadow: 0 0 68px color-mix(in srgb, var(--vscode-textLink-foreground) 30%, transparent), inset 0 0 34px color-mix(in srgb, var(--vscode-textLink-foreground) 11%, transparent); } }
    @keyframes fade-in { to { opacity: 1; } }
    @keyframes backdrop-in { from { opacity: 0; transform: scale(.94); } to { opacity: 1; transform: scale(1); } }
    @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; } }
  </style>
</head>
<body>
  <div class="backdrop" aria-hidden="true"></div>
  <main>
    <div class="logo-frame"><img class="logo" src="${logo}" alt="Sinnatress Connect logo"></div>
    <p class="eyebrow">A Crafty Productions creation</p>
    <h1>Sinnatress <span>Connect</span></h1>
    <p class="subtitle">A more personal workspace starts with the details. Make every project feel like yours.</p>
    <div class="actions">
      <a class="button" href="command:sinnatressConnect.openStudio">Open Sinnatress Studio</a>
      <a class="button secondary" href="command:workbench.action.closeActiveEditor">Continue to your workspace</a>
    </div>
    <footer class="credits"><span>Powered by <strong>Visual Studio</strong></span><i class="separator"></i><span>Created by <strong>Crafty Productions</strong></span></footer>
  </main>
</body>
</html>`;
}

function valueForTarget(configuration, key, target, fallback) {
  const inspected = configuration.inspect(key);
  const targetValue = target === 'workspace'
    ? inspected?.workspaceValue ?? inspected?.workspaceFolderValue
    : inspected?.globalValue;
  if (targetValue !== undefined) return targetValue;
  if (target === 'workspace' && inspected?.globalValue !== undefined) return inspected.globalValue;
  return inspected?.defaultValue ?? fallback;
}

function customSettingsSnapshot(target) {
  const configuration = vscode.workspace.getConfiguration('sinnatressConnect');
  const workbench = vscode.workspace.getConfiguration('workbench');
  const activeEditorTheme = valueForTarget(workbench, 'colorTheme', target, '');
  const activeIconTheme = valueForTarget(workbench, 'iconTheme', target, '');
  const mapValue = (key) => {
    const value = valueForTarget(configuration, key, target, {});
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  };
  return {
    enabled: valueForTarget(configuration, 'enabled', target, true),
    filesEnabled: valueForTarget(configuration, 'files.enabled', target, true),
    foldersEnabled: valueForTarget(configuration, 'folders.enabled', target, true),
    splashOnStartup: valueForTarget(configuration, 'splash.showOnStartup', target, false),
    preset: valueForTarget(configuration, 'preset', target, DEFAULT_PRESET),
    editorTheme: activeEditorTheme === 'Sinnatress Connect Midnight'
      ? 'midnight'
      : activeEditorTheme === 'Sinnatress Connect Daylight'
        ? 'daylight'
        : activeEditorTheme === 'Sinnatress Connect Aurora' ? 'aurora' : 'keep',
    iconTheme: activeIconTheme === 'sinnatress-connect-icons'
      ? 'sinnatress'
      : activeIconTheme === 'vs-seti' ? 'seti' : 'keep',
    extensions: mapValue('customColors.extensions'),
    filenames: mapValue('customColors.filenames'),
    folders: mapValue('customColors.folders')
  };
}

function validateSettingsMap(value, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${label} must be a JSON object.`);
  }
  const result = {};
  for (const [rawKey, rawColor] of Object.entries(value)) {
    const key = rawKey.trim();
    const color = typeof rawColor === 'string' ? rawColor.trim() : undefined;
    if (!key) throw new Error(`${label} contains an empty name.`);
    if (color !== '' && !VALID_COLOR_IDS.has(color)) {
      throw new Error(`${label}: “${key}” must use one of the Sinnatress palette IDs or an empty value.`);
    }
    result[key] = color;
  }
  return result;
}

async function saveCustomSettings(message, panel) {
  const hasWorkspace = Boolean(vscode.workspace.workspaceFolders?.length);
  const targetName = message.target === 'workspace' && hasWorkspace ? 'workspace' : 'global';
  const target = targetName === 'workspace'
    ? vscode.ConfigurationTarget.Workspace
    : vscode.ConfigurationTarget.Global;
  const values = message.values || {};
  const presetIds = ['base16', ...Object.keys(PRESETS)];
  if (typeof values.enabled !== 'boolean'
    || typeof values.filesEnabled !== 'boolean'
    || typeof values.foldersEnabled !== 'boolean'
    || typeof values.splashOnStartup !== 'boolean'
    || !['keep', 'midnight', 'daylight', 'aurora'].includes(values.editorTheme)
    || !['keep', 'sinnatress', 'seti'].includes(values.iconTheme)
    || !presetIds.includes(values.preset)) {
    throw new Error('Review the switches and choose a valid color preset.');
  }
  const maps = {
    extensions: validateSettingsMap(values.extensions, 'Extension colors'),
    filenames: validateSettingsMap(values.filenames, 'Filename colors'),
    folders: validateSettingsMap(values.folders, 'Folder colors')
  };
  const configuration = vscode.workspace.getConfiguration('sinnatressConnect');
  const updates = [
    ['enabled', values.enabled],
    ['files.enabled', values.filesEnabled],
    ['folders.enabled', values.foldersEnabled],
    ['splash.showOnStartup', values.splashOnStartup],
    ['preset', values.preset],
    ['customColors.extensions', maps.extensions],
    ['customColors.filenames', maps.filenames],
    ['customColors.folders', maps.folders]
  ];
  for (const [key, value] of updates) {
    const current = valueForTarget(configuration, key, targetName, undefined);
    if (JSON.stringify(current) !== JSON.stringify(value)) {
      await configuration.update(key, value, target, false);
    }
  }
  const workbench = vscode.workspace.getConfiguration('workbench');
  const editorTheme = values.editorTheme === 'midnight'
    ? 'Sinnatress Connect Midnight'
    : values.editorTheme === 'daylight'
      ? 'Sinnatress Connect Daylight'
      : values.editorTheme === 'aurora' ? 'Sinnatress Connect Aurora' : undefined;
  const iconTheme = values.iconTheme === 'sinnatress'
    ? 'sinnatress-connect-icons'
    : values.iconTheme === 'seti' ? 'vs-seti' : undefined;
  if (editorTheme) await workbench.update('colorTheme', editorTheme, target, false);
  if (iconTheme) await workbench.update('iconTheme', iconTheme, target, false);
  await applyPresetColors(values.preset, target);
  await panel.webview.postMessage({ type: 'saved', target: targetName });
}

async function openSettingsJson(target) {
  const hasWorkspace = Boolean(vscode.workspace.workspaceFolders?.length);
  const openWorkspace = target === 'workspace' && hasWorkspace;
  const command = openWorkspace
    ? 'workbench.action.openWorkspaceSettingsFile'
    : 'workbench.action.openSettingsJson';
  await vscode.commands.executeCommand(command);
}

function openCustomSettings(context) {
  if (settingsPanel) {
    settingsPanel.reveal(vscode.ViewColumn.Active);
    return;
  }
  const panel = vscode.window.createWebviewPanel(
    'sinnatressConnect.settings',
    'Sinnatress Connect Settings',
    vscode.ViewColumn.Active,
    {
      enableScripts: true,
      localResourceRoots: [vscode.Uri.joinPath(context.extensionUri, 'assets')]
    }
  );
  settingsPanel = panel;
  context.subscriptions.push(panel);
  panel.onDidDispose(() => {
    if (settingsPanel === panel) settingsPanel = undefined;
  }, undefined, context.subscriptions);

  const nonce = crypto.randomBytes(18).toString('base64');
  const hasWorkspace = Boolean(vscode.workspace.workspaceFolders?.length);
  const logo = panel.webview.asWebviewUri(
    vscode.Uri.joinPath(context.extensionUri, 'assets', 'sinnatress-connect-logo.png')
  );
  panel.webview.html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${panel.webview.cspSource}; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}';">
  <title>Sinnatress Connect Settings</title>
  <style nonce="${nonce}">
    * { box-sizing: border-box; }
    body { margin: 0; padding: 26px; color: var(--vscode-foreground); background: var(--vscode-editor-background); font-family: var(--vscode-font-family), sans-serif; }
    main { max-width: 860px; margin: 0 auto; }
    header { display: flex; align-items: center; gap: 16px; padding: 4px 0 22px; border-bottom: 1px solid var(--vscode-panel-border); }
    header img { width: 52px; height: 52px; border-radius: 12px; }
    h1 { margin: 0; font-size: 24px; font-weight: 650; }
    .subtitle { margin: 5px 0 0; color: var(--vscode-descriptionForeground); font-size: 13px; }
    .scope { margin: 22px 0; padding: 13px 15px; border: 1px solid var(--vscode-panel-border); border-radius: 8px; background: var(--vscode-sideBar-background); display: flex; align-items: center; justify-content: space-between; gap: 16px; }
    .scope label { font-size: 13px; font-weight: 600; }
    select, textarea { color: var(--vscode-input-foreground); background: var(--vscode-input-background); border: 1px solid var(--vscode-input-border); border-radius: 5px; font: inherit; }
    select { padding: 7px 10px; min-width: 170px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 12px; }
    .toggle, .section { border: 1px solid var(--vscode-panel-border); border-radius: 8px; background: var(--vscode-sideBar-background); }
    .toggle { min-height: 76px; padding: 13px 14px; display: flex; gap: 12px; align-items: center; }
    .toggle input { width: 17px; height: 17px; accent-color: var(--vscode-focusBorder); }
    .toggle strong { display: block; font-size: 13px; }
    .toggle small { display: block; margin-top: 3px; color: var(--vscode-descriptionForeground); line-height: 1.4; }
    .section { margin-top: 18px; padding: 17px; }
    h2 { margin: 0 0 6px; font-size: 15px; }
    .hint { margin: 0 0 12px; color: var(--vscode-descriptionForeground); font-size: 12px; line-height: 1.5; }
    textarea { display: block; width: 100%; min-height: 118px; resize: vertical; padding: 11px; font-family: var(--vscode-editor-font-family), Consolas, monospace; font-size: 12px; line-height: 1.5; }
    .preset-row { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 16px; }
    .preset-row .hint { margin: 0; }
    .actions { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin: 20px 0 8px; }
    button { padding: 9px 14px; border: 1px solid var(--vscode-button-border, transparent); border-radius: 5px; color: var(--vscode-button-foreground); background: var(--vscode-button-background); font: inherit; font-size: 13px; cursor: pointer; }
    button:hover { background: var(--vscode-button-hoverBackground); }
    button.secondary { color: var(--vscode-foreground); border-color: var(--vscode-panel-border); background: transparent; }
    #status { min-height: 18px; color: var(--vscode-descriptionForeground); font-size: 12px; }
    #status.error { color: var(--vscode-errorForeground); }
    @media (max-width: 540px) { body { padding: 16px; } .scope, .actions, .preset-row { align-items: stretch; flex-direction: column; } }
  </style>
</head>
<body>
  <main>
    <header>
      <img src="${logo}" alt="Sinnatress Connect logo">
      <div><h1>Sinnatress Connect Settings</h1><p class="subtitle">Tune file colors and project behavior for your setup.</p></div>
    </header>
    <section class="scope">
      <label for="target">Save settings to</label>
      <select id="target">${hasWorkspace ? '<option value="workspace">This workspace</option>' : ''}<option value="global">User settings</option></select>
    </section>
    <section class="grid" aria-label="Color controls">
      <label class="toggle"><input id="enabled" type="checkbox"><span><strong>Enable Sinnatress Connect</strong><small>Turn all file decorations on or off.</small></span></label>
      <label class="toggle"><input id="filesEnabled" type="checkbox"><span><strong>Color files</strong><small>Show filename colors in the Explorer.</small></span></label>
      <label class="toggle"><input id="foldersEnabled" type="checkbox"><span><strong>Color folders</strong><small>Show colors for recognized folders.</small></span></label>
      <label class="toggle"><input id="splashOnStartup" type="checkbox"><span><strong>Show splash on startup</strong><small>Open the animated welcome screen each time VS Code starts.</small></span></label>
    </section>
    <section class="section">
      <h2>Color preset</h2>
      <div class="preset-row"><p class="hint">Presets are applied to this workspace or your user settings.</p>
        <select id="preset"><option value="base16">Base16 defaults</option><option value="pastel">Soft Pastel</option><option value="oceanic">Oceanic</option><option value="vivid">Vivid</option></select>
      </div>
    </section>
    <section class="section">
      <h2>Editor appearance</h2>
      <div class="grid">
        <label><strong>Color theme</strong><select id="editorTheme"><option value="keep">Keep the current theme</option><option value="midnight">Sinnatress Connect Midnight</option><option value="daylight">Sinnatress Connect Daylight</option><option value="aurora">Sinnatress Connect Aurora</option></select></label>
        <label><strong>File icon theme</strong><select id="iconTheme"><option value="keep">Keep the current icon theme</option><option value="sinnatress">Sinnatress Connect Icons</option><option value="seti">VS Code Default (Seti)</option></select></label>
      </div>
    </section>
    <section class="section">
      <h2>Custom color rules</h2>
      <p class="hint">Use JSON objects. Values must be palette IDs such as <code>lmvs.orange</code>; use an empty string to disable one built-in color.</p>
      <div class="grid">
        <label><strong>Extensions</strong><textarea id="extensions" spellcheck="false" aria-label="Custom extension colors"></textarea></label>
        <label><strong>Exact filenames</strong><textarea id="filenames" spellcheck="false" aria-label="Custom filename colors"></textarea></label>
        <label><strong>Folder names</strong><textarea id="folders" spellcheck="false" aria-label="Custom folder colors"></textarea></label>
      </div>
    </section>
    <div class="actions"><div id="status" role="status" aria-live="polite"></div><div><button id="openJson" class="secondary" type="button">Open settings.json</button> <button id="save" type="button">Save settings</button></div></div>
  </main>
  <script nonce="${nonce}">
    const vscode = acquireVsCodeApi();
    const target = document.getElementById('target');
    const status = document.getElementById('status');
    const setMap = (id, value) => { document.getElementById(id).value = JSON.stringify(value || {}, null, 2); };
    const requestSettings = () => vscode.postMessage({ type: 'load', target: target.value });
    target.addEventListener('change', requestSettings);
    window.addEventListener('message', event => {
      const message = event.data;
      if (message.type === 'settings') {
        const value = message.value;
        for (const id of ['enabled', 'filesEnabled', 'foldersEnabled', 'splashOnStartup']) document.getElementById(id).checked = Boolean(value[id]);
        document.getElementById('preset').value = value.preset;
        document.getElementById('editorTheme').value = value.editorTheme;
        document.getElementById('iconTheme').value = value.iconTheme;
        setMap('extensions', value.extensions); setMap('filenames', value.filenames); setMap('folders', value.folders);
        status.textContent = message.target === 'workspace' ? 'Editing this workspace’s settings.' : 'Editing your user settings.';
        status.classList.remove('error');
      } else if (message.type === 'saved') {
        status.textContent = message.target === 'workspace' ? 'Workspace settings saved.' : 'User settings saved.';
        status.classList.remove('error');
      } else if (message.type === 'error') {
        status.textContent = message.message; status.classList.add('error');
      }
    });
    document.getElementById('openJson').addEventListener('click', () => vscode.postMessage({ type: 'openJson', target: target.value }));
    document.getElementById('save').addEventListener('click', () => {
      try {
        const readMap = id => JSON.parse(document.getElementById(id).value || '{}');
        vscode.postMessage({ type: 'save', target: target.value, values: {
          enabled: document.getElementById('enabled').checked,
          filesEnabled: document.getElementById('filesEnabled').checked,
          foldersEnabled: document.getElementById('foldersEnabled').checked,
          splashOnStartup: document.getElementById('splashOnStartup').checked,
          preset: document.getElementById('preset').value,
          editorTheme: document.getElementById('editorTheme').value,
          iconTheme: document.getElementById('iconTheme').value,
          extensions: readMap('extensions'), filenames: readMap('filenames'), folders: readMap('folders')
        }});
      } catch (error) { status.textContent = 'Check the custom rules JSON: ' + error.message; status.classList.add('error'); }
    });
    requestSettings();
  </script>
</body>
</html>`;
  panel.webview.onDidReceiveMessage(async message => {
    try {
      const target = message.target === 'workspace' && hasWorkspace ? 'workspace' : 'global';
      if (message.type === 'load') {
        await panel.webview.postMessage({ type: 'settings', target, value: customSettingsSnapshot(target) });
      } else if (message.type === 'openJson') {
        await openSettingsJson(target);
      } else if (message.type === 'save') {
        await saveCustomSettings({ ...message, target }, panel);
      }
    } catch (error) {
      await panel.webview.postMessage({ type: 'error', message: error.message || 'Could not save Sinnatress Connect settings.' });
    }
  }, undefined, context.subscriptions);
}

function studioSnapshot() {
  const configuration = vscode.workspace.getConfiguration('sinnatressConnect');
  const workbench = vscode.workspace.getConfiguration('workbench');
  const folders = vscode.workspace.workspaceFolders || [];
  return {
    workspace: folders.length ? folders.map(folder => folder.name).join(', ') : 'No workspace open',
    editorTheme: vscode.window.activeColorTheme.name,
    iconTheme: workbench.get('iconTheme', 'VS Code Default'),
    filesEnabled: configuration.get('enabled', true) && configuration.get('files.enabled', true),
    foldersEnabled: configuration.get('enabled', true) && configuration.get('folders.enabled', true)
  };
}

function openStudio(context) {
  if (studioPanel) {
    studioPanel.reveal(vscode.ViewColumn.Active);
    return;
  }
  const panel = vscode.window.createWebviewPanel(
    'sinnatressConnect.studio',
    'Sinnatress Connect Studio',
    vscode.ViewColumn.Active,
    {
      enableScripts: true,
      localResourceRoots: [vscode.Uri.joinPath(context.extensionUri, 'assets')]
    }
  );
  studioPanel = panel;
  context.subscriptions.push(panel);
  panel.onDidDispose(() => {
    if (studioPanel === panel) studioPanel = undefined;
  }, undefined, context.subscriptions);
  panel.onDidChangeViewState(event => {
    if (event.webviewPanel.visible) {
      void panel.webview.postMessage({ type: 'studioState', value: studioSnapshot() });
    }
  }, undefined, context.subscriptions);

  const nonce = crypto.randomBytes(18).toString('base64');
  const logo = panel.webview.asWebviewUri(
    vscode.Uri.joinPath(context.extensionUri, 'assets', 'sinnatress-connect-logo.png')
  );
  panel.webview.html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src ${panel.webview.cspSource}; style-src 'nonce-${nonce}'; script-src 'nonce-${nonce}';">
  <title>Sinnatress Connect Studio</title>
  <style nonce="${nonce}">
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; color: var(--vscode-foreground); background: var(--vscode-editor-background); font-family: var(--vscode-font-family), sans-serif; }
    .aurora-background { position: fixed; z-index: 0; inset: -35%; pointer-events: none; opacity: .88; filter: blur(48px); background: radial-gradient(ellipse at 14% 20%, #5B75D8 0%, transparent 42%), radial-gradient(ellipse at 83% 24%, #A45BC2 0%, transparent 44%), radial-gradient(ellipse at 72% 82%, #D78561 0%, transparent 43%), radial-gradient(ellipse at 22% 78%, #258F9A 0%, transparent 46%), linear-gradient(125deg, #12182D 8%, #24204A 48%, #153348 100%); background-size: 145% 145%; animation: aurora-drift 12s ease-in-out infinite alternate; }
    .shell { position: relative; z-index: 1; max-width: 1040px; margin: 0 auto; padding: clamp(24px, 5vw, 58px); }
    .topline { display: flex; align-items: center; gap: 16px; }
    .logo { width: 58px; height: 58px; border-radius: 15px; box-shadow: 0 8px 32px color-mix(in srgb, var(--vscode-textLink-foreground) 20%, transparent); }
    .eyebrow { margin: 0 0 5px; color: var(--vscode-textLink-foreground); font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; }
    h1 { margin: 0; font-size: clamp(26px, 4vw, 38px); letter-spacing: -.04em; }
    .intro { max-width: 640px; margin: 22px 0 30px; color: var(--vscode-descriptionForeground); font-size: 15px; line-height: 1.65; }
    .editor-preview { overflow: hidden; margin: 0 0 30px; border: 1px solid var(--vscode-panel-border); border-radius: 9px; background: var(--vscode-editor-background); box-shadow: 0 14px 40px color-mix(in srgb, var(--vscode-editor-foreground) 9%, transparent); }
    .preview-bar { height: 36px; display: flex; align-items: center; gap: 7px; padding: 0 13px; border-bottom: 1px solid var(--vscode-panel-border); background: var(--vscode-sideBar-background); }
    .preview-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--vscode-descriptionForeground); opacity: .48; }
    .preview-tab { align-self: stretch; display: flex; align-items: center; margin-left: 12px; padding: 0 13px; border-bottom: 2px solid var(--vscode-textLink-foreground); color: var(--vscode-foreground); font-size: 11px; }
    .preview-body { display: grid; grid-template-columns: 39px 1fr; min-height: 154px; }
    .preview-rail { display: flex; flex-direction: column; align-items: center; gap: 14px; padding-top: 15px; border-right: 1px solid var(--vscode-panel-border); color: var(--vscode-descriptionForeground); font-size: 12px; }
    .preview-rail span:first-child { color: var(--vscode-textLink-foreground); }
    .preview-code { padding: 14px 16px; overflow: hidden; font-family: var(--vscode-editor-font-family), Consolas, monospace; font-size: 12px; line-height: 1.85; }
    .preview-line { display: flex; gap: 16px; white-space: pre; }
    .preview-line.active { margin-left: -16px; padding-left: 16px; background: color-mix(in srgb, var(--vscode-textLink-foreground) 8%, transparent); animation: line-focus .8s ease-out 1 both; }
    .preview-number { width: 14px; color: var(--vscode-editorLineNumber-foreground); text-align: right; user-select: none; }
    .syntax-keyword { color: var(--vscode-symbolIcon-keywordForeground, #C99BE0); }
    .syntax-name { color: var(--vscode-symbolIcon-classForeground, #7CCFC5); }
    .syntax-string { color: var(--vscode-symbolIcon-stringForeground, #A6CE91); }
    .syntax-function { color: var(--vscode-symbolIcon-functionForeground, #86C8E7); }
    .syntax-cursor { display: inline-block; width: 2px; height: 13px; margin-left: 2px; vertical-align: -2px; background: var(--vscode-editorCursor-foreground); animation: cursor-blink .9s steps(2) 3; }
    .status-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: 30px; }
    .status { padding: 14px 16px; border: 1px solid var(--vscode-panel-border); border-radius: 8px; background: var(--vscode-sideBar-background); }
    .status small { display: block; margin-bottom: 7px; color: var(--vscode-descriptionForeground); font-size: 11px; letter-spacing: .09em; text-transform: uppercase; }
    .status strong { display: block; overflow: hidden; font-size: 13px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
    h2 { margin: 0 0 14px; font-size: 16px; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(245px, 1fr)); gap: 14px; }
    .card { padding: 19px; border: 1px solid var(--vscode-panel-border); border-radius: 9px; background: var(--vscode-sideBar-background); }
    .card .icon { width: 34px; height: 34px; display: grid; place-items: center; margin-bottom: 14px; border: 1px solid color-mix(in srgb, var(--vscode-textLink-foreground) 38%, transparent); border-radius: 9px; color: var(--vscode-textLink-foreground); font-size: 17px; }
    .card h3 { margin: 0 0 7px; font-size: 14px; }
    .card p { min-height: 38px; margin: 0 0 15px; color: var(--vscode-descriptionForeground); font-size: 12px; line-height: 1.55; }
    button { padding: 8px 12px; border: 1px solid var(--vscode-button-border, transparent); border-radius: 5px; color: var(--vscode-button-foreground); background: var(--vscode-button-background); font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; }
    button:hover { background: var(--vscode-button-hoverBackground); }
    .footer { margin-top: 30px; padding-top: 16px; border-top: 1px solid var(--vscode-panel-border); color: var(--vscode-descriptionForeground); font-size: 11px; }
    @media (prefers-reduced-motion: no-preference) { .shell { animation: arrive .45s ease both; } .card { transition: transform .18s ease, border-color .18s ease; } .card:hover { transform: translateY(-2px); border-color: var(--vscode-focusBorder); } }
    @keyframes arrive { from { opacity: 0; transform: translateY(9px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes aurora-drift { 0% { transform: translate3d(-5%, -3%, 0) rotate(-5deg) scale(.96); background-position: 0% 50%; } 50% { transform: translate3d(3%, 2%, 0) rotate(2deg) scale(1.04); background-position: 100% 35%; } 100% { transform: translate3d(5%, 4%, 0) rotate(6deg) scale(1.08); background-position: 20% 100%; } }
    @keyframes line-focus { from { background: transparent; } to { background: color-mix(in srgb, var(--vscode-textLink-foreground) 8%, transparent); } }
    @keyframes cursor-blink { 50% { opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; } }
  </style>
</head>
<body>
    <div class="aurora-background" aria-hidden="true"></div>
    <main class="shell">
    <header class="topline"><img class="logo" src="${logo}" alt="Sinnatress Connect logo"><div><p class="eyebrow">Crafty Productions · Developer workspace</p><h1>Sinnatress Connect Studio</h1></div></header>
    <p class="intro">Your project’s colors, icons, and workspace controls in one place. Make the editor feel like your own studio.</p>
    <section class="editor-preview" aria-label="Animated editor style preview">
      <div class="preview-bar"><i class="preview-dot"></i><i class="preview-dot"></i><i class="preview-dot"></i><span class="preview-tab">studio.ts</span></div>
      <div class="preview-body"><aside class="preview-rail" aria-hidden="true"><span>▣</span><span>⌕</span><span>⑂</span><span>◉</span></aside>
        <div class="preview-code" aria-label="Example code preview">
          <div class="preview-line"><span class="preview-number">1</span><span><span class="syntax-keyword">const</span> <span class="syntax-name">studio</span> = {</span></div>
          <div class="preview-line"><span class="preview-number">2</span><span>  name: <span class="syntax-string">'Sinnatress Connect'</span>,</span></div>
          <div class="preview-line active"><span class="preview-number">3</span><span>  colors: [<span class="syntax-string">'teal'</span>, <span class="syntax-string">'violet'</span>, <span class="syntax-string">'amber'</span>],</span></div>
          <div class="preview-line"><span class="preview-number">4</span><span>  personalize: <span class="syntax-keyword">true</span><span class="syntax-cursor"></span></span></div>
          <div class="preview-line"><span class="preview-number">5</span><span>};</span></div>
        </div>
      </div>
    </section>
    <section class="status-grid" aria-label="Current workspace appearance">
      <article class="status"><small>Workspace</small><strong id="workspace">Loading…</strong></article>
      <article class="status"><small>Editor theme</small><strong id="editorTheme">Loading…</strong></article>
      <article class="status"><small>File icon theme</small><strong id="iconTheme">Loading…</strong></article>
      <article class="status"><small>File colors</small><strong id="fileColors">Loading…</strong></article>
    </section>
    <h2>Studio tools</h2>
    <section class="cards">
      <article class="card"><div class="icon" aria-hidden="true">◈</div><h3>Appearance settings</h3><p>Choose editor and file icon themes, color presets, startup behavior, and custom file rules.</p><button data-action="settings">Open visual settings</button></article>
      <article class="card"><div class="icon" aria-hidden="true">◉</div><h3>Color palette</h3><p>Preview the full color palette and check which colors are assigned to file types.</p><button data-action="palette">Preview palette</button></article>
      <article class="card"><div class="icon" aria-hidden="true">▤</div><h3>File color guide</h3><p>Browse the colors used by languages, file types, and recognized folders.</p><button data-action="legend">Open color guide</button></article>
      <article class="card"><div class="icon" aria-hidden="true">◐</div><h3>VS Code themes</h3><p>Switch between Midnight, Daylight, Aurora Gradient, or another installed theme.</p><button data-action="theme">Choose editor theme</button></article>
      <article class="card"><div class="icon" aria-hidden="true">▦</div><h3>File icons</h3><p>Use Sinnatress Connect icons or choose another installed icon theme.</p><button data-action="icons">Choose icon theme</button></article>
      <article class="card"><div class="icon" aria-hidden="true">{ }</div><h3>Settings JSON</h3><p>Open the current workspace or user settings file for direct editing.</p><button data-action="json">Open settings.json</button></article>
    </section>
    <footer class="footer">Sinnatress Connect · Created by Crafty Productions</footer>
  </main>
  <script nonce="${nonce}">
    const vscode = acquireVsCodeApi();
    window.addEventListener('message', event => {
      if (event.data.type !== 'studioState') return;
      const state = event.data.value;
      document.getElementById('workspace').textContent = state.workspace;
      document.getElementById('editorTheme').textContent = state.editorTheme;
      document.getElementById('iconTheme').textContent = state.iconTheme;
      document.getElementById('fileColors').textContent = 'Files ' + (state.filesEnabled ? 'on' : 'off') + ' · Folders ' + (state.foldersEnabled ? 'on' : 'off');
    });
    document.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => vscode.postMessage({ type: 'action', action: button.dataset.action })));
    vscode.postMessage({ type: 'ready' });
  </script>
</body>
</html>`;
  panel.webview.onDidReceiveMessage(async message => {
    if (message.type !== 'action') {
      if (message.type === 'ready') await panel.webview.postMessage({ type: 'studioState', value: studioSnapshot() });
      return;
    }
    const actions = {
      settings: () => openCustomSettings(context),
      palette: showPalette,
      legend: showLegend,
      theme: () => vscode.commands.executeCommand('workbench.action.selectTheme'),
      icons: () => vscode.commands.executeCommand('workbench.action.selectIconTheme'),
      json: () => openSettingsJson(vscode.workspace.workspaceFolders?.length ? 'workspace' : 'global')
    };
    if (actions[message.action]) await actions[message.action]();
  }, undefined, context.subscriptions);
}

function mixHex(hex, target, amount) {
  const source = hex.replace('#', '');
  const destination = target.replace('#', '');
  const channels = [0, 2, 4].map(index => {
    const a = parseInt(source.slice(index, index + 2), 16);
    const b = parseInt(destination.slice(index, index + 2), 16);
    return Math.round(a + (b - a) * amount).toString(16).padStart(2, '0');
  });
  return `#${channels.join('')}`;
}

function presetColors(presetId) {
  if (presetId === 'base16') return {};
  const anchors = PRESETS[presetId];
  if (!anchors) return {};
  const result = {};
  for (const [family, colorIds] of Object.entries(FAMILY_COLORS)) {
    const base = anchors[family];
    colorIds.forEach((colorId, index) => {
      const shade = colorIds.length === 1 ? base : index === 1
        ? mixHex(base, '#ffffff', 0.26)
        : index === 2
          ? mixHex(base, '#000000', 0.22)
          : base;
      result[colorId] = shade;
    });
  }
  return result;
}

async function applyPresetColors(presetId, target) {
  const workbench = vscode.workspace.getConfiguration('workbench');
  const inspected = workbench.inspect('colorCustomizations');
  const existing = target === vscode.ConfigurationTarget.Workspace
    ? inspected?.workspaceValue
    : inspected?.globalValue;
  const current = { ...(existing || {}) };
  for (const key of Object.keys(current)) {
    if (key.startsWith('lmvs.')) delete current[key];
    if (key.startsWith('[') && current[key] && typeof current[key] === 'object') {
      const themeColors = { ...current[key] };
      for (const themeColorId of Object.keys(themeColors)) {
        if (themeColorId.startsWith('lmvs.')) delete themeColors[themeColorId];
      }
      current[key] = themeColors;
    }
  }
  Object.assign(current, presetColors(presetId));
  await workbench.update('colorCustomizations', current, target);
}

async function applyPreset() {
  if (!vscode.workspace.workspaceFolders?.length) {
    vscode.window.showErrorMessage('Open a workspace before choosing a Sinnatress Connect color preset.');
    return;
  }
  const selection = await vscode.window.showQuickPick(PRESET_MENU, {
    title: 'Choose a workspace color preset',
    placeHolder: 'The preset is saved in this workspace’s settings.'
  });
  if (!selection) return;
  await applyPresetColors(selection.id, vscode.ConfigurationTarget.Workspace);
  await vscode.workspace.getConfiguration('sinnatressConnect').update(
    'preset', selection.id, vscode.ConfigurationTarget.Workspace
  );
  vscode.window.showInformationMessage(`Sinnatress Connect preset set to ${selection.label}.`);
}

function activate(context) {
  const changes = new vscode.EventEmitter();
  const minecraftDecorations = new Map();
  const minecraftDocuments = new Set();
  context.subscriptions.push({
    dispose: () => minecraftDecorations.forEach(type => type.dispose())
  });
  const provider = {
    onDidChangeFileDecorations: changes.event,
    provideFileDecoration: getDecoration
  };

  context.subscriptions.push(
    changes,
    vscode.window.registerFileDecorationProvider(provider),
    vscode.workspace.onDidCreateFiles(event => event.files.forEach(invalidateFileType)),
    vscode.workspace.onDidDeleteFiles(event => event.files.forEach(invalidateFileType)),
    vscode.workspace.onDidRenameFiles(event => event.files.forEach(({ oldUri, newUri }) => {
      invalidateFileType(oldUri);
      invalidateFileType(newUri);
    })),
    vscode.workspace.onDidChangeConfiguration(event => {
      if (event.affectsConfiguration('sinnatressConnect')) {
        changes.fire(undefined);
        updateMinecraftTextPreviews(minecraftDecorations);
      }
    }),
    vscode.window.onDidChangeVisibleTextEditors(editors => {
      updateMinecraftTextPreviews(minecraftDecorations, editors);
      for (const editor of editors) {
        if (editor.document.getText().includes(MINECRAFT_SECTION)) minecraftDocuments.add(editor.document.uri.toString());
      }
    }),
    vscode.workspace.onDidChangeTextDocument(event => {
      const key = event.document.uri.toString();
      const insertedMinecraftCode = event.contentChanges.some(change => change.text.includes(MINECRAFT_SECTION));
      if (!minecraftDocuments.has(key) && !insertedMinecraftCode) return;
      for (const editor of vscode.window.visibleTextEditors) {
        if (editor.document === event.document) {
          applyMinecraftTextPreview(editor, minecraftDecorations);
          if (event.document.getText().includes(MINECRAFT_SECTION)) minecraftDocuments.add(key);
          else minecraftDocuments.delete(key);
        }
      }
    }),
    vscode.commands.registerCommand('sinnatressConnect.showPalette', showPalette),
    vscode.commands.registerCommand('sinnatressConnect.showLegend', showLegend),
    vscode.commands.registerCommand('sinnatressConnect.applyPreset', applyPreset),
    vscode.commands.registerCommand('sinnatressConnect.showSplash', () => showSplashScreen(context)),
    vscode.commands.registerCommand('sinnatressConnect.openCustomSettings', () => openCustomSettings(context)),
    vscode.commands.registerCommand('sinnatressConnect.openStudio', () => openStudio(context)),
    vscode.commands.registerCommand('sinnatressConnect.openSettingsJson', () => openSettingsJson(
      vscode.workspace.workspaceFolders?.length ? 'workspace' : 'global'
    ))
  );

  updateMinecraftTextPreviews(minecraftDecorations);
  for (const editor of vscode.window.visibleTextEditors) {
    if (editor.document.getText().includes(MINECRAFT_SECTION)) minecraftDocuments.add(editor.document.uri.toString());
  }

  const splashVersion = context.globalState.get('sinnatressConnect.splashVersion');
  const splashOnStartup = vscode.workspace.getConfiguration('sinnatressConnect')
    .get('splash.showOnStartup', false);
  if (splashVersion !== PACKAGE.version || splashOnStartup) {
    void context.globalState.update('sinnatressConnect.splashVersion', PACKAGE.version);
    showSplashScreen(context);
  }
}

function deactivate() {}

module.exports = { activate, deactivate };
