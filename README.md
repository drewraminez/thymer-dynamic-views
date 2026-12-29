# Dynamic Views for Thymer

Version 1.0.3 · 29 December 2026 · Free to use and share

See many notes inside one note: a collection with its own views, one tag, or all your tags in groups. Your notes stay where they are. A block only shows them.

## Quick reference

| I want to… | Do this |
|---|---|
| Show a collection in a note | Press **Ctrl+P**, choose **Dynamic Views: Insert a collection**, and pick the collection and the view to start with. |
| Show everything with one tag | Press **Ctrl+P** and choose **Dynamic Views: Insert a tag**. |
| Show all my tags | Press **Ctrl+P** and choose **Dynamic Views: Insert all tags**. |
| Switch the view | Click its name in the row on top. On a phone, tap the name of the view and choose another one. |
| Add, copy, rename or remove a view | Click the small arrow after the views. |
| Filter | Click the filter icon, type or pick, and click **Save filter** to keep it. |
| Search for a moment | Click the magnifier. What you type there is not saved. |
| Put things in groups | Click **Group by** in the row. |
| Put tags in groups, with colors and emoji | Click the pencil in the block with all tags. |
| Fold a block | Click the icon before its name. Click again to unfold. |
| Make a block higher or lower | Drag the small bar under it. |
| Open the whole collection, or search for the tag | Click the name of the block. |
| Take the block away | Click the dots and choose **Remove block**. The notes stay. |

On a phone, **Filter**, **Sort**, **Group by** and **New** are behind the dots.

## Installation

Already using Dynamic Views? Follow the [update instructions](#update-it) to avoid installing a second copy.

### Install from GitHub

This option requires a public repository. On a computer, a workspace admin can install Dynamic Views for the whole workspace.

1. Open **Settings → Plugins → Manage Plugins** in Thymer.
2. Under **Global Plugins**, choose **Add plugin → Install from URL**.
3. Paste `https://github.com/drewraminez/thymer-dynamic-views` and click **Load Plugin**.
4. Review the plugin details and click **Install**.
5. Open a note, click where you want the block, press **Ctrl+P** and type **Dynamic Views**.

### Install manually

On GitHub, choose **Code → Download ZIP** and extract it. Open **COPY-AND-PASTE.html** from the extracted folder. To copy the source directly, open [plugin.js](plugin.js) and [plugin.json](plugin.json).

1. In Thymer, open **Settings → Plugins → Manage Plugins**.
2. On the **Global Plugins** tab, choose **Add plugin → Create a plugin**. Not a collection plugin.
3. Open **COPY-AND-PASTE.html** in your browser. It has a copy button for each part.
4. Paste **plugin.json** into **Configuration** and the plugin code into **Custom Code**.
5. Click **Save**.
6. Open a note, click in the line where the block should come, press **Ctrl+P** and type **Dynamic Views**.
7. Pick one. The block comes in, and your cursor goes to an empty line under it, so you can go on typing.

### Update it

**Installed from GitHub?** In **Manage Plugins**, click **Check for updates**. If an update is available, click **Update** to review the changes, then **Update** again to apply them.

**Installed manually?** Download and extract the latest ZIP, then follow these steps.

1. Open **COPY-AND-PASTE.html** and click **Copy the plugin code**.
2. In Thymer, open **Settings → Plugins → Manage Plugins**, then your **Dynamic Views** plugin, and go to **Custom Code**.
3. Press **Ctrl+A** in the editor, then paste.
4. Click **Save**.
5. On your phone, close Thymer completely and open it again.

Always update the one you have. Do not install a second copy next to it. Your blocks, views and groups stay.

## A collection

You see Thymer's own page of the collection, inside your note. Table, List, Board, Gallery and Calendar work as they do there, and so do the views that another plugin draws. You can open notes, change properties and make new ones.

### Every block has its own views

When you insert a collection, the block gets **its own copy** of the view you pick. So a filter, a sort, a name or other columns in the block stay in that block. The collection itself does not change, and neither do your other blocks.

If a collection manages its own views or refuses to create a copy at insertion, the block can show shared views. A message tells you when this happens. When you duplicate an existing block, wait until the copy has its own views. If you see **Try again**, close any open collection settings first.

The notes are the same everywhere. Change a note in the block, and it has changed in the collection too.

### The small arrow after the views

- **New empty view:** a table, list, board, gallery or calendar, only for this block. Thymer starts a new table with only the title. Use the settings icon to add columns.
- **Copy from the collection:** a copy of one of its views, with its columns, sort and settings.
- **Rename view:** only the name in this block.
- **Update view defaults:** shows after you sort or change columns. Thymer keeps such a change only when you say so.
- **Remove view:** takes the view out of this block. The message has an **Undo**. A block always keeps one view.

You can also click a view with the right mouse button for Thymer's own menu.

### Filter

The filter icon opens Thymer's filter box in the block. What you type works at once. **Save filter** keeps it for that view, and the icon turns green. To take it away, open it again, empty the box and save.

### Groups

In a **List** the row has **Group by**. The groups are Thymer's own. You can group by a property with one value. For groups in columns, use a **Board**.

## One tag

A block for a tag shows every line that has the tag, with the lines under it, from all your notes. The newest ones come first. Click one, and that note opens at that line. **Ctrl+click** opens it in a panel next to your note.

| View | What you see |
|---|---|
| Wall | Cards with the whole text, the lines under it and the first picture. |
| List | One row for each line, with the name of its note. |
| Table | The line, its note, the collection and when it was changed. |
| Board | The same cards in columns. |

- **Sort:** newest, oldest, or by the name of the note (its page).
- **Group by:** Page, Collection, or To do and done. The Board uses this for its columns. Click the name of a group to fold it.
- **Notes with the tag in a property** are there too, as a whole note.
- This block only reads. To change a line, click it and change it in its own note.

## All your tags

Every tag you have, as small labels, with how often you use it. If the count reaches the search limit, a plus sign means at least that many uses. An ellipsis means the count is unknown. Open the tag to see its results.

- **Click a tag**, and its lines show right under the tags. Click another tag to switch, or the same one again to close it.
- While a tag is open, the row on top is for its lines: Wall, List, Table, Board, sort, groups and filter. Every tag remembers its own view.
- **Search:** click the magnifier and type a part of the name.

### Make groups

1. Click the pencil. On a phone: tap the dots, then **Groups, colors and emoji**.
2. Click the tags that belong together.
3. Click **Put in a group**, and choose a group or make a new one.
4. Want an emoji on a tag? Choose the tag and click **Emoji**.
5. Click the name of a group for its color, its name and its place, or to remove it. A group without tags goes away by itself.
6. Click **Done**.

Your tags do not change. Groups, colors and emoji are only in the block, and every block has its own. A new block starts without groups. **No group** is the name above the tags that you didn't put in a group yet. Without any groups it is not there.

## Your screen

- **Only the first part.** A long block shows its first part, with a button **Show all**. A block has no scroll bar of its own, so your note scrolls as always.
- **The colors** come from your Thymer theme. Green means in use: a filter, a sort or a group.
- **On a phone** you see the same block with the same views. Insert and set it up on a computer if you can, that is easier.
- **View settings** are only on the computer, because Thymer has them only there.

## Where your data lives

| What | Where |
|---|---|
| Your notes | In Thymer, unchanged. They are never copied. |
| A block | One normal line in your note: a link to the collection, the tag itself, or the word Tags. An invisible label on that line says how you want to see it. |
| The views of a collection block | In the settings of that collection, as hidden views. |
| Groups, colors and emoji | On the line of the block, so they come along to your other devices. |
| Pictures on cards | Only in memory, until you close Thymer. |

Dynamic Views has no separate account, key or analytics. When the banner of a note is a web address, the card requests the image directly from that site.

**If you remove the plugin**, your notes stay as they are. A collection block is a normal link again, and a tag block is a normal tag.

**After Remove block:** the hidden views of that block stay in the collection, so that Undo can bring them back. They do no harm. To delete them for good, press **Ctrl+P** and choose **Dynamic Views: Clean up after removed blocks**. A message shows the list, with **Delete** and **Keep**. Wait for all your devices to sync before cleaning up. The command checks notes for other copies using those views and also finds unlinked copies left by interrupted saves. If it cannot check every note, it stops. (**Remove view** is for one view of a block you keep. That one is gone at once.)

## Good to know

- **Four collections at the same time.** On a computer up to four collection blocks are open at once. Fold one, or scroll on, and the next one opens. Tag blocks have no such limit.
- **Focus Mode:** collection blocks open again when you leave it.
- **Up to 2,000 lines** of one tag are read, and they are drawn 60 at a time.
- **Tasks** show in a tag block when they have that tag. A collection shows notes, not tasks.
- **Subtags:** Thymer has no parent and child tags. So `#home/garden` is just a tag with a slash in its name.
- **Tried in Thymer on Windows and on an Android phone.** Not tried yet on a Mac, an iPhone or a tablet. Start with a note that doesn't matter.
- **A Thymer update can break it.** Thymer has no official way to show a page inside a note, so the plugin uses parts that are not in its documentation. When something stops working, the block says so. Your notes are safe, and the link in the line still works.

## Troubleshooting

| What you see | What to do |
|---|---|
| The commands are not in the list | Check that the plugin is a Global plugin and is switched on. Save the code again and restart Thymer. |
| "Open a note first…" | Click in a line of a note, and then press **Ctrl+P**. |
| The block came at the end of the note | There was no cursor in the note. Next time, click in the line first. |
| There is no line under an old block to type in | Click in the empty space under the block and press **Enter**. A new block gets an empty line by itself. |
| "Only 4 collections can be open at the same time…" | Fold one of the others, or scroll on. |
| "Thymer has 10 pages open…" | Close a panel, or fold another block. |
| "You have an empty panel open…" | Close that panel, or open a note in it. |
| "The settings of this collection are open…" | Save or close the settings of the collection, and try again. |
| "This filter is not finished yet…" | Pick a property, then **Equals**, and then a value. |
| "Thymer's view didn't open here…" | Click **Try again** or restart Thymer. The link still works. |
| "This line has changed or contains extra text…" | Move any extra writing to its own line. The block stays in place until the line only contains the block. |
| "Thymer didn't let me remove this block…" | There are lines nested under it. Move those out first. |
| "This tab is a shortcut to a page…" | Such a view can't show in a block. Click the name to open it. |
| Tags are there without numbers | The numbers come a moment later. With many notes that takes longer. |
| A command is there twice | Two copies are installed. Remove the older one. Line 1 of the code has the version. |

## Version history

| Version | What changed |
|---|---|
| 1.0.3 | Safer copying, cleanup, removal and saving across devices. Custom views remember their source after a restart. Large tag counts and tags named constructor display correctly. |
| 1.0.2 | After you insert a block, your cursor is in an empty line under it, so you can go on typing. Before, it stayed on the name of the block. |
| 1.0.1 | Repaired: after the clean-up command you could not type any more for a while. A group of tags that you removed came back in a new block. Now every block with all tags starts without groups. |
| 1.0.0 | The first finished version, with this guide. All tags are small labels now, and the menus have no doubles any more. |

<details><summary>How it grew</summary>

| Version | What changed |
|---|---|
| 0.12 | The tags stay in sight, and the lines of a tag come under them. |
| 0.11 | All tags in groups, with colors and emoji. Remove view. |
| 0.10 | Group by. Your note stays in its place after a change. |
| 0.9 | One tag, as Wall, List, Table or Board. |
| 0.8 | Collections on the phone. |
| 0.7 | A filter in the block. |
| 0.5 and 0.6 | Views as tabs, copies of a view, no scroll bar in the block, one calm row on top. |
| 0.2 to 0.4 | Every block its own views. Remove block. |
| 0.1 | The first test: a collection inside a note. |

</details>

## Credits

The idea comes from the embeds and tags of **Capacities**, and the look from **Obsidian Bases**. This plugin is not made by or connected to Thymer, Capacities or Obsidian.

Showing Thymer's own page inside a note is based on **Reference Extravaganza 3.5.1** by **Parham Shafti** (github.com/parham-shafti/thymer-reference-extravaganza), used under the MIT License. The full license text is at the top of the plugin code. Keep it there when you share or change the plugin.
