# Dynamic Views for Thymer

Embed a collection as a table, board or gallery right inside a Thymer note. You can also browse tagged lines or organize your tags into groups.

![The Examples collection embedded in a note as a table with Status and Effort columns](screenshots/collection-table.png)

[Compare features](#compare-features) · [Installation](#installation) · [Quick start](#quick-start) · [Collections](#collections) · [One tag](#one-tag) · [All tags](#all-tags) · [Troubleshooting](#troubleshooting)

## How Dynamic Views works

Thymer doesn't currently support embedding collection views directly inside notes. Live Queries show matching results inline as a list, but they don't display a collection's Table, Board, Gallery or Calendar layout.

Dynamic Views bridges that gap by bringing Thymer's own interactive collection views into your notes.

For example, you could show your **Books** collection as a gallery on your reading dashboard. In a weekly note, you could show the same collection in a table filtered to **Currently reading**. Each block normally gets its own copy of the view, so changing the table's filter leaves the gallery alone. Mark a book as finished in either view and the original record updates too.

To get started, pick a collection and a view, or choose a tag. Dynamic Views builds tag searches for you. Collection views use Thymer's own filters and query syntax, so you can start with an existing view and refine it in the block.

## Compare features

| | [Dynamic Collections](https://thymer.com/docs/collections/dynamic-collections) | [Live Queries](https://thymer.com/docs/search-and-navigation/live-queries) | Dynamic Views |
|---|---|---|---|
| **Where it appears** | In its own collection | Inside a note | Inside a note |
| **What it shows** | Pages from one or more collections | Matching lines, tasks or pages | One collection, one tag or all tags per block |
| **Layout** | Table, List, Board, Gallery or Calendar | A list of results | Collection views, or Wall, List, Table or Board for tag results |
| **How you set it up** | Choose source collections and optional filters | Enter a query or drag in a search | Pick a collection and view, or choose a tag option |

Use **Dynamic Collections** to bring pages from several collections together, **Live Queries** for a list of matches in a note, or **Dynamic Views** to work with a collection's layout or browse tags there.

## Installation

Already using Dynamic Views? [Update your existing installation](#updating) to keep your blocks, views and groups.

### Install from GitHub

A workspace admin can install Dynamic Views for everyone in the workspace from a computer. Thymer needs a public GitHub repository to load the plugin by URL.

1. In Thymer, open **Settings → Plugins → Manage Plugins**.
2. Under **Global Plugins**, choose **Add plugin → Install from URL**.
3. Paste `https://github.com/drewraminez/thymer-dynamic-views` and click **Load Plugin**.
4. Review the plugin details and click **Install**.

### Install manually

1. On GitHub, choose **Code → Download ZIP** and extract the ZIP.
2. Open **COPY-AND-PASTE.html** in your browser. It has separate copy buttons for the configuration and code.
3. In Thymer, open **Settings → Plugins → Manage Plugins**.
4. Under **Global Plugins**, choose **Add plugin → Create a plugin**.
5. Paste the contents of [plugin.json](plugin.json) into **Configuration** and [plugin.js](plugin.js) into **Custom Code**.
6. Click **Save**.

### Updating

**Installed from GitHub?** In **Manage Plugins**, click **Check for updates**. If an update is available, click **Update** to review the changes, then **Update** again to apply them.

**Installed manually?** Replace only the **Custom Code** in your existing plugin. Leave **Configuration** unchanged.

1. Download and extract the latest ZIP.
2. Open **COPY-AND-PASTE.html** and click **Copy the plugin code**.
3. In Thymer, open **Settings → Plugins → Manage Plugins → Dynamic Views → Custom Code**.
4. Select all the code in the editor, paste the new code and click **Save**.
5. If you also use Thymer on your phone, close the app completely and reopen it.

## Quick start

Click where you want the block in a note, press **Ctrl+P** and type **Dynamic Views**.

![Thymer command palette showing the three insert commands and the cleanup command](screenshots/commands.png)

| Command | What it adds |
|---|---|
| **Insert a collection** | A collection and the view you choose to start with. |
| **Insert a tag** | Lines from across your notes that use the selected tag. |
| **Insert all tags** | A list of your tags with usage counts. |

After you insert a block, the cursor moves to a blank line below it so you can keep typing.

### Block controls

| Action | How |
|---|---|
| Switch views | Click a view name. On a phone, tap the current view and choose another. |
| Manage collection views | Click the arrow after the view names. |
| Filter results | Click the filter icon. Choose **Save filter** to keep the filter for that view. |
| Search temporarily | Click the magnifying glass. Search text is not saved. |
| Group results | Choose **Group by** where available. |
| Collapse or expand a block | Click the icon before the block name. |
| Resize a block | Drag the bar below it. |
| Open the collection or search for the tag | Click the block name. |
| Remove a block | Open the **…** menu and choose **Remove block**. Your notes stay in Thymer. |

On a phone, open **…** for **Filter**, **Sort**, **Group by** and **New**. View settings are available on desktop.

## Collections

Collection blocks use Thymer's own Table, List, Board, Gallery and Calendar views. They can also display custom views from other plugins.

**Editing a note in a block updates the original note.** You can also create notes and change properties directly in the block.

### How views work

When you insert a collection, Dynamic Views copies the starting view for that block. You can change its name, filters, sorting and columns without changing the original view or another block.

Some collections manage their own views or prevent copying. In that case, a message lets you know the block is using shared views. If you duplicate a block, let the copy finish creating its views before editing them. If you see **Try again**, close any open collection settings and retry.

Click the arrow after the view names to manage views. You can also right-click a view for Thymer's own menu.

| Option | What it does |
|---|---|
| **New empty view** | Creates a view for this block. New tables start with the title column. Use the settings icon to add columns. |
| **Copy from the collection** | Copies a collection view with its columns, sort order and settings. |
| **Rename view** | Changes the view name in this block. |
| **Update view defaults** | Saves changes to sorting or columns for the next time you open the view. |
| **Remove view** | Removes a view from the block. Select **Undo** in the confirmation message to restore it. Each block keeps at least one view. |

### Filters and groups

Click the filter icon to preview results as you type. Choose **Save filter** to keep the filter. To clear it, empty the filter box and save again.

In **List**, choose **Group by** to group notes by a single-value property. Use **Board** to show groups as columns.

![The Examples collection in Board view grouped by status](screenshots/collection-board.png)

## One tag

A tag block shows matching lines across your notes, newest first. It includes nested lines and shows the whole note when the tag appears in a note property.

![Wall view showing a line tagged Demo from the Editor note](screenshots/tag-wall.png)

Tag results are read-only. Click a result to edit it in the original note, or **Ctrl+click** to open it in a side panel.

| View | What you see |
|---|---|
| Wall | Cards with the full text, nested lines and the first image. |
| List | One row per matching line with the note name. |
| Table | The line, note, collection and last modified time. |
| Board | Cards arranged in columns by group. |

Sort by newest, oldest or note name. Under **Group by**, choose **Page**, **Collection** or **To do and done**. Click a group name to collapse it.

## All tags

Browse tags by name and usage count. A **+** after a count means the search reached its limit, so there may be more matches. An **…** means the count is unknown.

![Six tags with their usage counts and the Put them in groups button](screenshots/all-tags.png)

Click a tag to see its results below the list. Click another to switch, or click the same tag again to close it. Each tag remembers its own view.

With a tag open, the toolbar controls its layout, sorting, grouping and filters. To find a tag by name, close the results and click the magnifying glass.

### Organize tags

1. Click the pencil. On a phone, open **… → Groups, colors and emoji**.
2. Select the tags you want to group.
3. Click **Put in a group** and choose an existing group or create one.
4. To add an emoji, select a tag and click **Emoji**.
5. Click a group name to change its color, rename it, move it or remove it.
6. Click **Done**.

Groups, colors and emoji apply only to this block. Each new block starts without groups. Once you create a group, unassigned tags appear under **No group**. Empty groups disappear automatically.

## Where your data lives

| Data | Location |
|---|---|
| Notes | The original notes in Thymer. Dynamic Views doesn't create separate copies. |
| Blocks | A line in your note containing a collection link, a tag or the word Tags. A hidden label stores the display settings. |
| Collection views | Hidden views in the collection settings. |
| Tag groups, colors and emoji | On the block's line, so they sync across devices. |
| Card images | In memory until you close Thymer. |

Dynamic Views requires no separate account or API key and has no analytics. If a note uses a web address for its banner, the card loads that image directly from the hosting site.

### Removing blocks and unused views

**Remove block** leaves the block's hidden views in the collection so you can undo the removal. **Remove view** removes an individual view from a block you keep.

To delete unused views permanently, wait for all your devices to sync. Then press **Ctrl+P** and choose **Dynamic Views: Clean up after removed blocks**. Review the list and choose **Delete** or **Keep**.

The cleanup command checks whether other blocks still use those views. It also finds unused copies left by interrupted saves. If it can't check every note, it stops.

If you uninstall Dynamic Views, your notes remain in Thymer. Collection blocks appear as links again and tag blocks appear as tags.

## Compatibility and limits

Dynamic Views has been tested on Windows and Android. macOS, iPhone and tablet support is untested.

Embedding collections relies on undocumented parts of Thymer's editor. A Thymer update could affect how blocks display. If a collection view fails to load, you can still open the collection through its link.

- On desktop, up to four collection blocks can be open at once. Collapse one or scroll past it to open another. This limit doesn't apply to tag blocks.
- Collection blocks reopen when you leave Focus Mode.
- Long blocks show a **Show all** button and scroll with the note.
- Blocks follow your Thymer theme. Green icons indicate active filters, sorting or grouping.
- Tag blocks read up to 2,000 matching lines per tag and display them in batches of 60.
- Tagged tasks appear in tag results. Collection blocks display notes.
- A slash is part of the tag name. For example, `#home/garden` is a single tag.

## Troubleshooting

| What you see | What to do |
|---|---|
| Commands are missing | Check that Dynamic Views is enabled under **Global Plugins**. For a manual installation, save the code again and restart Thymer. |
| “Open a note first…” | Click a line in a note before pressing **Ctrl+P**. |
| The block appears at the end of the note | Click the line where you want the block before opening the command palette. |
| There's no blank line below an older block | Click the empty space below the block and press **Enter**. |
| “Only 4 collections can be open at the same time…” | Collapse another collection block or scroll past it. |
| “Thymer has 10 pages open…” | Close a panel or collapse another block. |
| “You have an empty panel open…” | Close the empty panel or open a note in it. |
| “The settings of this collection are open…” | Save or close the collection settings and try again. |
| “This filter is not finished yet…” | Choose a property, **Equals** and a value. |
| “Thymer's view didn't open here…” | Click **Try again** or restart Thymer. You can also open the collection link. |
| “This line has changed or contains extra text…” | Move extra text to a separate line so only the block remains. |
| “Thymer didn't let me remove this block…” | Move any nested lines out from under the block first. |
| “This tab is a shortcut to a page…” | Click the tab name to open the page separately. |
| Tags appear without counts | Allow time for the counts to load, especially in large workspaces. |
| Commands appear twice | Check for duplicate installations. Compare the versions on the first line of each plugin's code before removing the older copy. |

## Version history

| Version | What changed |
|---|---|
| 1.0.3 | Improved copying, cleanup, removal and saving across devices. Custom views remember their source after a restart. Fixed large tag counts and the display of tags named `constructor`. |
| 1.0.2 | Inserting a block now places the cursor on a blank line below it. |
| 1.0.1 | Fixed a typing delay after cleanup and prevented deleted tag groups from reappearing in new blocks. |
| 1.0.0 | First stable release. Added compact tag labels and removed duplicate menu entries. |

<details><summary>Earlier versions</summary>

| Version | What changed |
|---|---|
| 0.12 | Tag results open below the tag list. |
| 0.11 | Added tag groups, colors, emoji and **Remove view**. |
| 0.10 | Added grouping and preserved scroll position after changes. |
| 0.9 | Added Wall, List, Table and Board layouts for individual tags. |
| 0.8 | Added mobile support for collections. |
| 0.7 | Added filters inside blocks. |
| 0.5–0.6 | Added view tabs, view copying and a single toolbar. Blocks scroll with the note. |
| 0.2–0.4 | Added independent views and block removal. |
| 0.1 | Introduced embedded collections. |

</details>

## License

Dynamic Views for Thymer is licensed under the [MIT License](LICENSE).

Copyright © 2026 Drew Raminez.

## Credits

I took inspiration from how **Capacities** handles embeds and tags, and from the layout of **Obsidian Bases**.

I adapted the embedding approach from my **Note Blocks** plugin. Thanks to **Parham Shafti**, whose [Reference Extravaganza 3.5.1](https://github.com/parham-shafti/thymer-reference-extravaganza) inspired that approach. His [copyright and MIT license notice](plugin.js#L60-L76) is included in the plugin code.

Dynamic Views is an independent community plugin and is not affiliated with Thymer, Capacities or Obsidian.
