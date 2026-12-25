![Sinnatress Connect logo](assets/sinnatress-connect-logo.png)

<h1 align="center">Sinnatress Connect</h1>

<p align="center">
  <strong>A workspace companion by Crafty Productions</strong><br />
  Make your project easier to scan, tailor its colors, and keep each workspace feeling like its own.
</p>

<p align="center">
  <img alt="Version 1.0.0" src="https://img.shields.io/badge/version-1.0.0-526b86?style=flat-square" />
  <img alt="Crafty Productions" src="https://img.shields.io/badge/publisher-Crafty%20Productions-8a6ca8?style=flat-square" />
  <img alt="VS Code 1.80 or newer" src="https://img.shields.io/badge/VS%20Code-1.80%2B-4b9cc7?style=flat-square" />
</p>

---

## What it does

Sinnatress Connect combines a coordinated file icon theme with filename and folder colors. It recognizes common languages, frameworks, assets, configuration files, and project folders in the VS Code Explorer.

## Features

- **150+ file extensions:** JavaScript, TypeScript, React, Vue, Python, C/C++, C#, Java, PHP, Go, Rust, SQL, Markdown, images, media, archives, and more.
- **Special filenames:** dedicated defaults for `Dockerfile`, `package.json`, `tsconfig.json`, `.gitignore`, `.env`, `README.md`, and more.
- **Folder recognition:** built-in colors for `src`, `components`, `pages`, `assets`, `styles`, `api`, `server`, `database`, `tests`, `docs`, `dist`, and more.
- **Workspace controls:** switch file or folder coloring on or off, add custom mappings, or choose a preset for the current project.
- **Palette tools:** open a live palette preview or a quick file and folder color legend from the Command Palette.
- **Animated welcome splash:** introduces Sinnatress Connect on first activation, with its logo, credits, and quick links. Reopen it with **Sinnatress Connect: Show Animated Splash Screen**.
- **Editor themes:** choose **Sinnatress Connect Midnight**, **Sinnatress Connect Daylight**, or **Sinnatress Connect Aurora** from **Preferences: Color Theme** for coordinated syntax, editor, terminal, and workbench colors. Aurora pairs with the animated gradient in Studio.
- **Custom settings window:** adjust decoration switches, presets, and custom color maps in a branded panel, or open the settings JSON directly.
- **Sinnatress Connect Studio:** open a branded editor tab with an animated code preview, workspace status, and quick access to settings, themes, icons, palette, and the color guide.
- **File icons:** select **Sinnatress Connect Icons** from **Preferences: File Icon Theme**. The theme reuses Easy Icons and adds distinctive icons for Minecraft files and other language and config files.
- **Minecraft text formatting preview:** in open text files, legacy `§` color codes (`§0`–`§f`) and style codes (`§l`, `§o`, `§n`, `§m`, `§r`) style the following text until another code changes or resets it. Control it with `sinnatressConnect.minecraftFormatting.enabled`. `§k` obfuscated text is not randomized because VS Code cannot alter displayed glyphs without changing editable content.

## Commands

Open the Command Palette (`Ctrl+Shift+P` on Windows/Linux or `Cmd+Shift+P` on macOS) and search for:

| Command | Purpose |
| --- | --- |
| `Sinnatress Connect: Preview Color Palette` | Preview the palette with the active themeâ€™s colors. |
| `Sinnatress Connect: Show File Color Legend` | Browse color IDs and example extensions and folders. |
| `Sinnatress Connect: Choose Workspace Color Preset` | Apply Base16 defaults, Soft Pastel, Oceanic, or Vivid to this workspace. |
| `Sinnatress Connect: Show Animated Splash Screen` | Reopen the animated welcome screen. |
| `Sinnatress Connect: Open Custom Settings` | Edit color rules and behavior in Sinnatress Connectâ€™s settings panel. |
| `Sinnatress Connect: Open Settings JSON` | Open the current workspace or user `settings.json` file. |
| `Sinnatress Connect: Open Studio` | Open the branded workspace dashboard in the editor area. |

## Settings

Add these to your user or workspace `settings.json` to control decorations and custom mappings:

```json
{
  "sinnatressConnect.enabled": true,
  "sinnatressConnect.files.enabled": true,
  "sinnatressConnect.folders.enabled": true,
  "sinnatressConnect.customColors.extensions": {
    ".astro": "lmvs.orange",
    ".spec": "lmvs.pink"
  },
  "sinnatressConnect.customColors.filenames": {
    "CHANGELOG.md": "lmvs.cyan",
    "Dockerfile.dev": "lmvs.lightBlue"
  },
  "sinnatressConnect.customColors.folders": {
    "experiments": "lmvs.purple",
    "storybook": "lmvs.pink"
  }
}
```

Custom mapping keys are matched without regard to case. Values are palette color IDs. Use an empty string (`""`) to suppress a built-in color for that extension, filename, or folder. Filename mappings take priority over extension mappings.

The palette preview also reflects colors you set in `workbench.colorCustomizations`. For example:

```json
"workbench.colorCustomizations": {
  "lmvs.orange": "#e28b52",
  "lmvs.blue": "#579bc2"
}
```

The preset command saves its palette overrides in the current workspace, so separate projects can use different presets. To keep Git decorations from competing with file colors, you can also set:

```json
"git.decorations.enabled": false
```

## Local installation

Copy the project folder into your VS Code extensions directory and run **Developer: Reload Window** from the Command Palette.

| Platform | Extensions directory |
| --- | --- |
| Windows | `%USERPROFILE%\.vscode\extensions\crafty-productions.sinnatress-connect-1.0.0` |
| macOS / Linux | `~/.vscode/extensions/crafty-productions.sinnatress-connect-1.0.0` |

After reloading, run **Preferences: File Icon Theme** and choose **Sinnatress Connect Icons**. VS Code only uses one file icon theme at a time.

<details>
<summary>Show the full file color and icon reference</summary>

Color swatches show the dark theme default on the left and the light theme default on the right. Icons link to their files.

### File extensions

| Type | Color | Icon |
| --- | --- | --- |
| `.js` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![javascript](icons/javascript.svg) |
| `.mjs` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![generic](icons/generic.svg) |
| `.cjs` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![generic](icons/generic.svg) |
| `.es6` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![javascript](icons/javascript.svg) |
| `.json` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![json](icons/json.svg) |
| `.jsonc` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![json](icons/json.svg) |
| `.json5` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![generic](icons/generic.svg) |
| `.yaml` | ![lmvs.darkYellow](assets/palette/darkYellow.svg) <code>lmvs.darkYellow</code> | ![yml](icons/yml.svg) |
| `.yml` | ![lmvs.darkYellow](assets/palette/darkYellow.svg) <code>lmvs.darkYellow</code> | ![yml](icons/yml.svg) |
| `.txt` | ![lmvs.lightYellow](assets/palette/lightYellow.svg) <code>lmvs.lightYellow</code> | ![txt](icons/txt.svg) |
| `.log` | ![lmvs.lightYellow](assets/palette/lightYellow.svg) <code>lmvs.lightYellow</code> | ![generic](icons/generic.svg) |
| `.rst` | ![lmvs.lightYellow](assets/palette/lightYellow.svg) <code>lmvs.lightYellow</code> | ![generic](icons/generic.svg) |
| `.html` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![html](icons/html.svg) |
| `.htm` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![html](icons/html.svg) |
| `.xhtml` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![generic](icons/generic.svg) |
| `.svelte` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![svelte](icons/svelte.png) |
| `.rs` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![rust](icons/rust.svg) |
| `.swift` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![swift](icons/swift.svg) |
| `.svg` | ![lmvs.lightOrange](assets/palette/lightOrange.svg) <code>lmvs.lightOrange</code> | ![svg](icons/svg.svg) |
| `.ttf` | ![lmvs.lightOrange](assets/palette/lightOrange.svg) <code>lmvs.lightOrange</code> | ![font](icons/font.svg) |
| `.otf` | ![lmvs.lightOrange](assets/palette/lightOrange.svg) <code>lmvs.lightOrange</code> | ![generic](icons/generic.svg) |
| `.woff` | ![lmvs.lightOrange](assets/palette/lightOrange.svg) <code>lmvs.lightOrange</code> | ![font](icons/font.svg) |
| `.woff2` | ![lmvs.lightOrange](assets/palette/lightOrange.svg) <code>lmvs.lightOrange</code> | ![font](icons/font.svg) |
| `.eot` | ![lmvs.lightOrange](assets/palette/lightOrange.svg) <code>lmvs.lightOrange</code> | ![generic](icons/generic.svg) |
| `.xml` | ![lmvs.darkOrange](assets/palette/darkOrange.svg) <code>lmvs.darkOrange</code> | ![xml](icons/xml.svg) |
| `.xsl` | ![lmvs.darkOrange](assets/palette/darkOrange.svg) <code>lmvs.darkOrange</code> | ![xsl](icons/xsl.svg) |
| `.zip` | ![lmvs.darkOrange](assets/palette/darkOrange.svg) <code>lmvs.darkOrange</code> | ![zip](icons/zip.svg) |
| `.rar` | ![lmvs.darkOrange](assets/palette/darkOrange.svg) <code>lmvs.darkOrange</code> | ![zip](icons/zip.svg) |
| `.7z` | ![lmvs.darkOrange](assets/palette/darkOrange.svg) <code>lmvs.darkOrange</code> | ![zip](icons/zip.svg) |
| `.tar` | ![lmvs.darkOrange](assets/palette/darkOrange.svg) <code>lmvs.darkOrange</code> | ![zip](icons/zip.svg) |
| `.gz` | ![lmvs.darkOrange](assets/palette/darkOrange.svg) <code>lmvs.darkOrange</code> | ![zip](icons/zip.svg) |
| `.bz2` | ![lmvs.darkOrange](assets/palette/darkOrange.svg) <code>lmvs.darkOrange</code> | ![generic](icons/generic.svg) |
| `.mcmeta` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![mcmeta](icons/mcmeta.svg) |
| `.mcfunction` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![mcfunction](icons/mcfunction.svg) |
| `.nbt` | ![lmvs.brown](assets/palette/brown.svg) <code>lmvs.brown</code> | ![nbt](icons/nbt.svg) |
| `.mca` | ![lmvs.darkOrange](assets/palette/darkOrange.svg) <code>lmvs.darkOrange</code> | ![mca](icons/mca.svg) |
| `.mcr` | ![lmvs.darkOrange](assets/palette/darkOrange.svg) <code>lmvs.darkOrange</code> | ![mcr](icons/mcr.svg) |
| `.schem` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![schematic](icons/schematic.svg) |
| `.schematic` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![schematic](icons/schematic.svg) |
| `.mcstructure` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![mcstructure](icons/mcstructure.svg) |
| `.mcworld` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![mcworld](icons/mcworld.svg) |
| `.mcpack` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![mcpack](icons/mcpack.svg) |
| `.mcaddon` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![mcaddon](icons/mcaddon.svg) |
| `.mcproject` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![mcproject](icons/mcproject.svg) |
| `.rb` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![ruby](icons/ruby.svg) |
| `.erb` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![generic](icons/generic.svg) |
| `.gemspec` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![generic](icons/generic.svg) |
| `.java` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![java](icons/java.svg) |
| `.jar` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![java](icons/java.svg) |
| `.class` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![generic](icons/generic.svg) |
| `.pdf` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![pdf](icons/pdf.svg) |
| `.gitignore` | ![lmvs.lightRed](assets/palette/lightRed.svg) <code>lmvs.lightRed</code> | ![gitcat](icons/gitcat.svg) |
| `.gitattributes` | ![lmvs.lightRed](assets/palette/lightRed.svg) <code>lmvs.lightRed</code> | ![gitcat](icons/gitcat.svg) |
| `.gitmodules` | ![lmvs.lightRed](assets/palette/lightRed.svg) <code>lmvs.lightRed</code> | ![gitcat](icons/gitcat.svg) |
| `.scala` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![scala](icons/scala.png) |
| `.sc` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![generic](icons/generic.svg) |
| `.pl` | ![lmvs.maroon](assets/palette/maroon.svg) <code>lmvs.maroon</code> | ![perl](icons/perl.svg) |
| `.pm` | ![lmvs.maroon](assets/palette/maroon.svg) <code>lmvs.maroon</code> | ![perl](icons/perl.svg) |
| `.scss` | ![lmvs.pink](assets/palette/pink.svg) <code>lmvs.pink</code> | ![scss](icons/scss.svg) |
| `.sass` | ![lmvs.pink](assets/palette/pink.svg) <code>lmvs.pink</code> | ![scss](icons/scss.svg) |
| `.graphql` | ![lmvs.pink](assets/palette/pink.svg) <code>lmvs.pink</code> | ![graphql](icons/graphql.png) |
| `.gql` | ![lmvs.pink](assets/palette/pink.svg) <code>lmvs.pink</code> | ![generic](icons/generic.svg) |
| `.fig` | ![lmvs.lightPink](assets/palette/lightPink.svg) <code>lmvs.lightPink</code> | ![generic](icons/generic.svg) |
| `.sketch` | ![lmvs.lightPink](assets/palette/lightPink.svg) <code>lmvs.lightPink</code> | ![generic](icons/generic.svg) |
| `.psd` | ![lmvs.lightPink](assets/palette/lightPink.svg) <code>lmvs.lightPink</code> | ![generic](icons/generic.svg) |
| `.ai` | ![lmvs.lightPink](assets/palette/lightPink.svg) <code>lmvs.lightPink</code> | ![generic](icons/generic.svg) |
| `.php` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![php](icons/php.svg) |
| `.phtml` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![generic](icons/generic.svg) |
| `.less` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![less](icons/less.svg) |
| `.kt` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![kotlin](icons/kotlin.png) |
| `.kts` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![generic](icons/generic.svg) |
| `.mp4` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![generic](icons/generic.svg) |
| `.mov` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![generic](icons/generic.svg) |
| `.avi` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![generic](icons/generic.svg) |
| `.mkv` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![generic](icons/generic.svg) |
| `.webm` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![generic](icons/generic.svg) |
| `.mp3` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![generic](icons/generic.svg) |
| `.wav` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![generic](icons/generic.svg) |
| `.ogg` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![generic](icons/generic.svg) |
| `.flac` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![generic](icons/generic.svg) |
| `.lua` | ![lmvs.lightPurple](assets/palette/lightPurple.svg) <code>lmvs.lightPurple</code> | ![lua](icons/lua.svg) |
| `.ex` | ![lmvs.lightPurple](assets/palette/lightPurple.svg) <code>lmvs.lightPurple</code> | ![elixir](icons/elixir.png) |
| `.exs` | ![lmvs.lightPurple](assets/palette/lightPurple.svg) <code>lmvs.lightPurple</code> | ![generic](icons/generic.svg) |
| `.erl` | ![lmvs.lightPurple](assets/palette/lightPurple.svg) <code>lmvs.lightPurple</code> | ![erlang](icons/erlang.png) |
| `.cs` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![csharp](icons/csharp.png) |
| `.csx` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![generic](icons/generic.svg) |
| `.vb` | ![lmvs.darkPurple](assets/palette/darkPurple.svg) <code>lmvs.darkPurple</code> | ![vb](icons/vb.svg) |
| `.fs` | ![lmvs.darkPurple](assets/palette/darkPurple.svg) <code>lmvs.darkPurple</code> | ![fsharp](icons/fsharp.svg) |
| `.sln` | ![lmvs.darkPurple](assets/palette/darkPurple.svg) <code>lmvs.darkPurple</code> | ![generic](icons/generic.svg) |
| `.csproj` | ![lmvs.darkPurple](assets/palette/darkPurple.svg) <code>lmvs.darkPurple</code> | ![generic](icons/generic.svg) |
| `.css` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![css](icons/css.svg) |
| `.jsx` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![react](icons/react.svg) |
| `.c` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![c](icons/c.svg) |
| `.h` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![generic](icons/generic.svg) |
| `.cpp` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![cpp](icons/cpp.svg) |
| `.hpp` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![cpp](icons/cpp.svg) |
| `.cc` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![cpp](icons/cpp.svg) |
| `.cxx` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![cpp](icons/cpp.svg) |
| `.ts` | ![lmvs.darkBlue](assets/palette/darkBlue.svg) <code>lmvs.darkBlue</code> | ![typescript](icons/typescript.svg) |
| `.tsx` | ![lmvs.darkBlue](assets/palette/darkBlue.svg) <code>lmvs.darkBlue</code> | ![react](icons/react.svg) |
| `.ps1` | ![lmvs.darkBlue](assets/palette/darkBlue.svg) <code>lmvs.darkBlue</code> | ![powershell](icons/powershell.svg) |
| `.psm1` | ![lmvs.darkBlue](assets/palette/darkBlue.svg) <code>lmvs.darkBlue</code> | ![generic](icons/generic.svg) |
| `.go` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![go](icons/go.svg) |
| `.mod` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![generic](icons/generic.svg) |
| `.sum` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![generic](icons/generic.svg) |
| `.png` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![image](icons/image.svg) |
| `.jpg` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![image](icons/image.svg) |
| `.jpeg` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![image](icons/image.svg) |
| `.gif` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![generic](icons/generic.svg) |
| `.webp` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![generic](icons/generic.svg) |
| `.ico` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![generic](icons/generic.svg) |
| `.bmp` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![image](icons/image.svg) |
| `.md` | ![lmvs.cyan](assets/palette/cyan.svg) <code>lmvs.cyan</code> | ![markdown](icons/markdown.svg) |
| `.markdown` | ![lmvs.cyan](assets/palette/cyan.svg) <code>lmvs.cyan</code> | ![markdown](icons/markdown.svg) |
| `.mdx` | ![lmvs.cyan](assets/palette/cyan.svg) <code>lmvs.cyan</code> | ![generic](icons/generic.svg) |
| `.dart` | ![lmvs.cyan](assets/palette/cyan.svg) <code>lmvs.cyan</code> | ![dart](icons/dart.png) |
| `.ejs` | ![lmvs.lightCyan](assets/palette/lightCyan.svg) <code>lmvs.lightCyan</code> | ![generic](icons/generic.svg) |
| `.hbs` | ![lmvs.lightCyan](assets/palette/lightCyan.svg) <code>lmvs.lightCyan</code> | ![generic](icons/generic.svg) |
| `.pug` | ![lmvs.lightCyan](assets/palette/lightCyan.svg) <code>lmvs.lightCyan</code> | ![generic](icons/generic.svg) |
| `.jade` | ![lmvs.lightCyan](assets/palette/lightCyan.svg) <code>lmvs.lightCyan</code> | ![jade](icons/jade.svg) |
| `.twig` | ![lmvs.lightCyan](assets/palette/lightCyan.svg) <code>lmvs.lightCyan</code> | ![generic](icons/generic.svg) |
| `.blade.php` | ![lmvs.lightCyan](assets/palette/lightCyan.svg) <code>lmvs.lightCyan</code> | ![generic](icons/generic.svg) |
| `.sql` | ![lmvs.darkCyan](assets/palette/darkCyan.svg) <code>lmvs.darkCyan</code> | ![sql](icons/sql.svg) |
| `.sqlite` | ![lmvs.darkCyan](assets/palette/darkCyan.svg) <code>lmvs.darkCyan</code> | ![generic](icons/generic.svg) |
| `.sqlite3` | ![lmvs.darkCyan](assets/palette/darkCyan.svg) <code>lmvs.darkCyan</code> | ![generic](icons/generic.svg) |
| `.db` | ![lmvs.darkCyan](assets/palette/darkCyan.svg) <code>lmvs.darkCyan</code> | ![generic](icons/generic.svg) |
| `.prisma` | ![lmvs.darkCyan](assets/palette/darkCyan.svg) <code>lmvs.darkCyan</code> | ![generic](icons/generic.svg) |
| `.py` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![python](icons/python.svg) |
| `.pyw` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![python](icons/python.svg) |
| `.ipynb` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![jupyter](icons/jupyter.svg) |
| `.vue` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![vue](icons/vue.png) |
| `.sh` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![shellscript](icons/shellscript.svg) |
| `.bash` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![shellscript](icons/shellscript.svg) |
| `.zsh` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![shellscript](icons/shellscript.svg) |
| `.fish` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![shellscript](icons/shellscript.svg) |
| `.bat` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![batch](icons/batch.svg) |
| `.cmd` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![shellscript](icons/shellscript.svg) |
| `.env` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![generic](icons/generic.svg) |
| `.csv` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![data](icons/data.svg) |
| `.tsv` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![generic](icons/generic.svg) |
| `.xls` | ![lmvs.darkGreen](assets/palette/darkGreen.svg) <code>lmvs.darkGreen</code> | ![excel](icons/excel.svg) |
| `.xlsx` | ![lmvs.darkGreen](assets/palette/darkGreen.svg) <code>lmvs.darkGreen</code> | ![excel](icons/excel.svg) |
| `.ods` | ![lmvs.darkGreen](assets/palette/darkGreen.svg) <code>lmvs.darkGreen</code> | ![generic](icons/generic.svg) |
| `.coffee` | ![lmvs.brown](assets/palette/brown.svg) <code>lmvs.brown</code> | ![coffee](icons/coffee.svg) |
| `.cson` | ![lmvs.brown](assets/palette/brown.svg) <code>lmvs.brown</code> | ![generic](icons/generic.svg) |
| `.cake` | ![lmvs.brown](assets/palette/brown.svg) <code>lmvs.brown</code> | ![generic](icons/generic.svg) |
| `.csvdata` | ![lmvs.lightBrown](assets/palette/lightBrown.svg) <code>lmvs.lightBrown</code> | ![generic](icons/generic.svg) |
| `.patch` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![git](icons/git.svg) |
| `.diff` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![diff](icons/diff.svg) |
| `.lockb` | ![lmvs.darkBrown](assets/palette/darkBrown.svg) <code>lmvs.darkBrown</code> | ![generic](icons/generic.svg) |
| `.tgz` | ![lmvs.darkBrown](assets/palette/darkBrown.svg) <code>lmvs.darkBrown</code> | ![generic](icons/generic.svg) |
| `.xz` | ![lmvs.darkBrown](assets/palette/darkBrown.svg) <code>lmvs.darkBrown</code> | ![generic](icons/generic.svg) |
| `.toml` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![ini](icons/ini.svg) |
| `.ini` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![ini](icons/ini.svg) |
| `.cfg` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![generic](icons/generic.svg) |
| `.conf` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![generic](icons/generic.svg) |
| `.properties` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![generic](icons/generic.svg) |
| `.editorconfig` | ![lmvs.lightGrey](assets/palette/lightGrey.svg) <code>lmvs.lightGrey</code> | ![generic](icons/generic.svg) |
| `.prettierrc` | ![lmvs.lightGrey](assets/palette/lightGrey.svg) <code>lmvs.lightGrey</code> | ![generic](icons/generic.svg) |
| `.eslintrc` | ![lmvs.lightGrey](assets/palette/lightGrey.svg) <code>lmvs.lightGrey</code> | ![generic](icons/generic.svg) |
| `.lock` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![generic](icons/generic.svg) |
| `.exe` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![exe](icons/exe.svg) |
| `.dll` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![generic](icons/generic.svg) |
| `.so` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![generic](icons/generic.svg) |
| `.bin` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![generic](icons/generic.svg) |
| `.o` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![generic](icons/generic.svg) |
| `.adb` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![ada](icons/ada.png) |
| `.asm` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![assembly](icons/assembly.png) |
| `.astro` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![astro](icons/astro.png) |
| `.clj` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![clojure](icons/clojure.svg) |
| `.cljc` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![clojure](icons/clojure.svg) |
| `.cljs` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![clojure](icons/clojure.svg) |
| `.cls` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![apex](icons/apex.svg) |
| `.cob` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![cobol](icons/cobol.png) |
| `.cr` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![crystal](icons/crystal.png) |
| `.d` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![d](icons/d.png) |
| `.doc` | ![lmvs.lightGrey](assets/palette/lightGrey.svg) <code>lmvs.lightGrey</code> | ![word](icons/word.svg) |
| `.docker` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![docker](icons/docker.svg) |
| `.dockerfile` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![docker](icons/docker.svg) |
| `.docx` | ![lmvs.lightGrey](assets/palette/lightGrey.svg) <code>lmvs.lightGrey</code> | ![word](icons/word.svg) |
| `.edn` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![clojure](icons/clojure.svg) |
| `.f90` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![fortran](icons/fortran.png) |
| `.fsi` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![fsharp](icons/fsharp.svg) |
| `.fsx` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![fsharp](icons/fsharp.svg) |
| `.gd` | ![lmvs.cyan](assets/palette/cyan.svg) <code>lmvs.cyan</code> | ![godot](icons/godot.png) |
| `.gemfile` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![ruby](icons/ruby.svg) |
| `.git-commit` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![git](icons/git.svg) |
| `.gitkeep` | ![lmvs.cyan](assets/palette/cyan.svg) <code>lmvs.cyan</code> | ![gitcat](icons/gitcat.svg) |
| `.git-rebase` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![git](icons/git.svg) |
| `.groovy` | ![lmvs.cyan](assets/palette/cyan.svg) <code>lmvs.cyan</code> | ![groovy](icons/groovy.png) |
| `.handlebars` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![handlebars](icons/handlebars.svg) |
| `.hcl` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![hcl](icons/hcl.png) |
| `.hs` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![haskell](icons/haskell.png) |
| `.jl` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![julia](icons/julia.png) |
| `.js.coffee` | ![lmvs.brown](assets/palette/brown.svg) <code>lmvs.brown</code> | ![coffee](icons/coffee.svg) |
| `.m` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![matlab](icons/matlab.svg) |
| `.ml` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![ocaml](icons/ocaml.png) |
| `.nim` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![nim](icons/nim.png) |
| `.nix` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![nix](icons/nix.png) |
| `.out` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![data](icons/data.svg) |
| `.pas` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![pascal](icons/pascal.png) |
| `.perl` | ![lmvs.maroon](assets/palette/maroon.svg) <code>lmvs.maroon</code> | ![perl](icons/perl.svg) |
| `.proto` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![protobuf](icons/protobuf.svg) |
| `.r` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![r](icons/r.svg) |
| `.rkt` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![racket](icons/racket.png) |
| `.skp` | ![lmvs.lightGrey](assets/palette/lightGrey.svg) <code>lmvs.lightGrey</code> | ![sketchup](icons/sketchup.svg) |
| `.sol` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![solidity](icons/solidity.png) |
| `.tcl` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![tcl](icons/tcl.svg) |
| `.tex` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![tex](icons/tex.svg) |
| `.tf` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![terraform](icons/terraform.png) |
| `.tif` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![image](icons/image.svg) |
| `.v` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![vlang](icons/vlang.png) |
| `.vala` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![vala](icons/vala.png) |
| `.wat` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![wasm](icons/wasm.png) |
| `.zig` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![zig](icons/zig.png) |

### Exact filenames

| Type | Color | Icon |
| --- | --- | --- |
| `dockerfile` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![docker](icons/docker.svg) |
| `docker-compose.yml` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![generic](icons/generic.svg) |
| `docker-compose.yaml` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![generic](icons/generic.svg) |
| `makefile` | ![lmvs.red](assets/palette/red.svg) <code>lmvs.red</code> | ![makefile](icons/makefile.png) |
| `cmakelists.txt` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![cmake](icons/cmake.png) |
| `package.json` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![generic](icons/generic.svg) |
| `package-lock.json` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![generic](icons/generic.svg) |
| `yarn.lock` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![generic](icons/generic.svg) |
| `pnpm-lock.yaml` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![generic](icons/generic.svg) |
| `tsconfig.json` | ![lmvs.darkBlue](assets/palette/darkBlue.svg) <code>lmvs.darkBlue</code> | ![generic](icons/generic.svg) |
| `jsconfig.json` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![generic](icons/generic.svg) |
| `.gitignore` | ![lmvs.lightRed](assets/palette/lightRed.svg) <code>lmvs.lightRed</code> | ![generic](icons/generic.svg) |
| `.gitattributes` | ![lmvs.lightRed](assets/palette/lightRed.svg) <code>lmvs.lightRed</code> | ![generic](icons/generic.svg) |
| `.env` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![generic](icons/generic.svg) |
| `.env.local` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![generic](icons/generic.svg) |
| `.env.development` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![generic](icons/generic.svg) |
| `.env.production` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![generic](icons/generic.svg) |
| `readme.md` | ![lmvs.cyan](assets/palette/cyan.svg) <code>lmvs.cyan</code> | ![generic](icons/generic.svg) |
| `license` | ![lmvs.lightYellow](assets/palette/lightYellow.svg) <code>lmvs.lightYellow</code> | ![generic](icons/generic.svg) |
| `license.md` | ![lmvs.lightYellow](assets/palette/lightYellow.svg) <code>lmvs.lightYellow</code> | ![generic](icons/generic.svg) |
| `pack.mcmeta` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![mcmeta](icons/mcmeta.svg) |
| `server.properties` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![mcserver](icons/mcserver.svg) |
| `fabric.mod.json` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![mcpack](icons/mcpack.svg) |
| `paper-global.yml` | ![lmvs.darkGreen](assets/palette/darkGreen.svg) <code>lmvs.darkGreen</code> | ![mcserver](icons/mcserver.svg) |
| `paper-world-defaults.yml` | ![lmvs.darkGreen](assets/palette/darkGreen.svg) <code>lmvs.darkGreen</code> | ![mcserver](icons/mcserver.svg) |

### Folder names

| Type | Color | Icon |
| --- | --- | --- |
| `src` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![folder_closed](icons/folder_closed.svg) |
| `source` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![folder_closed](icons/folder_closed.svg) |
| `app` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![folder_closed](icons/folder_closed.svg) |
| `components` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![folder_closed](icons/folder_closed.svg) |
| `pages` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![folder_closed](icons/folder_closed.svg) |
| `views` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![folder_closed](icons/folder_closed.svg) |
| `public` | ![lmvs.lightOrange](assets/palette/lightOrange.svg) <code>lmvs.lightOrange</code> | ![folder_closed](icons/folder_closed.svg) |
| `assets` | ![lmvs.lightOrange](assets/palette/lightOrange.svg) <code>lmvs.lightOrange</code> | ![folder_closed](icons/folder_closed.svg) |
| `images` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![folder_closed](icons/folder_closed.svg) |
| `img` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![folder_closed](icons/folder_closed.svg) |
| `icons` | ![lmvs.lightOrange](assets/palette/lightOrange.svg) <code>lmvs.lightOrange</code> | ![folder_closed](icons/folder_closed.svg) |
| `fonts` | ![lmvs.lightOrange](assets/palette/lightOrange.svg) <code>lmvs.lightOrange</code> | ![folder_closed](icons/folder_closed.svg) |
| `styles` | ![lmvs.pink](assets/palette/pink.svg) <code>lmvs.pink</code> | ![folder_closed](icons/folder_closed.svg) |
| `css` | ![lmvs.blue](assets/palette/blue.svg) <code>lmvs.blue</code> | ![folder_closed](icons/folder_closed.svg) |
| `scss` | ![lmvs.pink](assets/palette/pink.svg) <code>lmvs.pink</code> | ![folder_closed](icons/folder_closed.svg) |
| `js` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![folder_closed](icons/folder_closed.svg) |
| `scripts` | ![lmvs.yellow](assets/palette/yellow.svg) <code>lmvs.yellow</code> | ![folder_closed](icons/folder_closed.svg) |
| `utils` | ![lmvs.darkYellow](assets/palette/darkYellow.svg) <code>lmvs.darkYellow</code> | ![folder_closed](icons/folder_closed.svg) |
| `helpers` | ![lmvs.darkYellow](assets/palette/darkYellow.svg) <code>lmvs.darkYellow</code> | ![folder_closed](icons/folder_closed.svg) |
| `lib` | ![lmvs.darkYellow](assets/palette/darkYellow.svg) <code>lmvs.darkYellow</code> | ![folder_closed](icons/folder_closed.svg) |
| `api` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![folder_closed](icons/folder_closed.svg) |
| `server` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![folder_closed](icons/folder_closed.svg) |
| `backend` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![folder_closed](icons/folder_closed.svg) |
| `routes` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![folder_closed](icons/folder_closed.svg) |
| `controllers` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![folder_closed](icons/folder_closed.svg) |
| `models` | ![lmvs.darkCyan](assets/palette/darkCyan.svg) <code>lmvs.darkCyan</code> | ![mcstructure](icons/mcstructure.svg) |
| `database` | ![lmvs.darkCyan](assets/palette/darkCyan.svg) <code>lmvs.darkCyan</code> | ![folder_closed](icons/folder_closed.svg) |
| `db` | ![lmvs.darkCyan](assets/palette/darkCyan.svg) <code>lmvs.darkCyan</code> | ![folder_closed](icons/folder_closed.svg) |
| `config` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![folder_closed](icons/folder_closed.svg) |
| `settings` | ![lmvs.grey](assets/palette/grey.svg) <code>lmvs.grey</code> | ![folder_closed](icons/folder_closed.svg) |
| `test` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![folder_closed](icons/folder_closed.svg) |
| `tests` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![folder_closed](icons/folder_closed.svg) |
| `__tests__` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![folder_closed](icons/folder_closed.svg) |
| `docs` | ![lmvs.cyan](assets/palette/cyan.svg) <code>lmvs.cyan</code> | ![folder_closed](icons/folder_closed.svg) |
| `dist` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![folder_closed](icons/folder_closed.svg) |
| `build` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![folder_closed](icons/folder_closed.svg) |
| `datapacks` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![mcpack](icons/mcpack.svg) |
| `data packs` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![folder_closed](icons/folder_closed.svg) |
| `resourcepacks` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![mcpack](icons/mcpack.svg) |
| `resource-packs` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![mcpack](icons/mcpack.svg) |
| `behavior_packs` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![mcaddon](icons/mcaddon.svg) |
| `behaviorpacks` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![mcaddon](icons/mcaddon.svg) |
| `functions` | ![lmvs.green](assets/palette/green.svg) <code>lmvs.green</code> | ![mcfunction](icons/mcfunction.svg) |
| `structures` | ![lmvs.brown](assets/palette/brown.svg) <code>lmvs.brown</code> | ![mcstructure](icons/mcstructure.svg) |
| `loot_tables` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![mcmeta](icons/mcmeta.svg) |
| `recipes` | ![lmvs.orange](assets/palette/orange.svg) <code>lmvs.orange</code> | ![mcmeta](icons/mcmeta.svg) |
| `advancements` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![mcmeta](icons/mcmeta.svg) |
| `textures` | ![lmvs.lightBlue](assets/palette/lightBlue.svg) <code>lmvs.lightBlue</code> | ![mcworld](icons/mcworld.svg) |
| `models` | ![lmvs.purple](assets/palette/purple.svg) <code>lmvs.purple</code> | ![mcstructure](icons/mcstructure.svg) |
| `blockstates` | ![lmvs.lightGreen](assets/palette/lightGreen.svg) <code>lmvs.lightGreen</code> | ![schematic](icons/schematic.svg) |
| `world` | ![lmvs.darkGreen](assets/palette/darkGreen.svg) <code>lmvs.darkGreen</code> | ![mcworld](icons/mcworld.svg) |
| `node_modules` | ![lmvs.darkGrey](assets/palette/darkGrey.svg) <code>lmvs.darkGrey</code> | ![folder_closed](icons/folder_closed.svg) |

</details>

## Project information

| | |
| --- | --- |
| **Product** | Sinnatress Connect |
| **Publisher** | Crafty Productions (`crafty-productions`) |
| **Version** | 1.0.0 |
| **Minimum VS Code** | 1.80.0 |

<p align="center"><sub>Made with care by Crafty Productions</sub></p>
