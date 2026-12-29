// Dynamic Views for Thymer, version 1.0.3
//
// WHAT IT DOES
// Shows many notes inside one note: a collection, one tag, or all your tags in groups. On the computer and on the phone.
// A block comes in at the line with your cursor. Under it is always an empty line, and your cursor goes there, so you can go on writing.
//
// A COLLECTION
// Ctrl+P, "Dynamic Views: Insert a collection", pick the collection and the tab. Under that line hangs Thymer's REAL page of the
// collection. We draw nothing of it. Only its bar with buttons goes up, next to the name, in one row: the views as tabs, the number of notes,
// sort, filter, search, settings and New. A click on the icon folds the block, the bar under it makes it higher or lower, and the dots have "Remove block".
// A block never scrolls by itself. When there is more than fits, "Show all" opens it all the way, and your note scrolls as always.
// The filter icon opens Thymer's own search box in the block. What you type there works at once, and "Save filter" keeps it for that tab.
// The look is that of Bases in Obsidian: no box, one flat row, icons without words. Green = in use.
// The block gets its own copy of the tab you pick, and "New empty view" in the block makes a tab for that block only. So what you change there
// (name, filter, sort, columns, settings) stays there. "Copy from" gives it a copy of another tab. The notes themselves are the same ones everywhere.
// "Remove view" (in the menu with the little arrow, and in Thymer's own menu of the right button) takes one of those tabs away again, with an Undo. Never a tab of the collection.
// In a List there is one more button: "Group by". The groups are Thymer's own, we only put the choice within reach.
// On a phone or a tablet it is the same block with the same tabs, but it gets there in another way (see the class Planter).
// Filter, sort and New are behind the dots there. Did it not work? Then the block says so, and the link still does.
//
// A TAG
// Ctrl+P, "Dynamic Views: Insert a tag", pick the tag. Thymer has no page for a tag, so this one we draw (see the class TagPage): every line that has the tag,
// with the lines under it, as Wall, List, Table or Board. The row on top is the same as in a collection. Newest first, and a click opens the note at that line.
// "Group by" puts them together by page, by collection, or by to do and done. A click on the name of a group folds it.
// It only reads your notes. A tag works the same on the computer and on the phone.
//
// ALL TAGS
// Ctrl+P, "Dynamic Views: Insert all tags". Every tag you have, with how often it is used (see the class TagsPage). The pencil in the row is for your own groups:
// click the tags that belong together, and put them in a group or give them an emoji. A click on the name of a group is for its name, color and place.
// The tags are small labels and work like tabs: a click on one shows its lines right under the tags, another one switches, and the same one again closes it.
// While one is open, the row on top is for its lines, and the views are there too (Wall, List, Table, Board).
// Your tags never change: groups, colors and emoji are only in the block.
//
// WHAT IS SAVED FOR A TAG (format 1)
// One line in your note with only the tag, for example #feelings/happy, so without this plugin you still have the tag there. The label dyn_view on that line:
//      {"v":1,"from":"tag","tag":"feelings/happy","view":"wall","sort":"-Modified","h":560,"fold":0,"q":"journal"}
//      view = wall, list, table or board, sort = Modified or Page (with - in front: the other way around), h and fold as below, q = your saved filter (only when there is one).
//      Only when you use groups: "by" = page, collection or done, "shut" = the groups that are folded, ["todo", "<page>", ...].
// The nice name ("Happy") is made from the tag and not saved.
//
// WHAT IS SAVED FOR ALL TAGS (format 1)
// One line in your note with the icon ti-tags and the word Tags. The label dyn_view on that line:
//      {"v":1,"from":"tags","view":"wall","sort":"Name","h":560,"fold":0,
//       "groups":[{"name":"Feelings","color":"yellow","tags":["feelings/happy","calm"]}], "emoji":{"calm":"\ud83c\udf3f"}, "in":{"calm":{"view":"list"}}}
//      view is always wall. groups = yours, in your order, with the tags in small letters. sort = Name or Used (with - in front: the other way around). q and shut as with a tag ("" = the tags without a group).
//      in = how you left the page of a tag that you opened here: view, sort, q, by and shut, as with a tag.
// Nothing of this is kept outside the block: every block has its own groups, and a new one starts without.
//
// WHAT IS SAVED FOR A COLLECTION (format 2)
// 1. One line in your note. It is a normal Thymer link to the tab you picked, so it still works without this plugin.
//    dyn_view, an invisible label on that line:
//      {"v":2,"from":"collection","id":"<collection>","view":"<tab>","h":560,"top":"tabs","fold":0,"tabs":["<tab>", ...]}
//      v = the number of this format, h = how much of it you see at first, fold = 1 when it is folded, tabs = the tabs of this block, view = the one you see.
// 2. In the settings of that collection: the tabs of the block, as normal Thymer tabs that are hidden ("shown": false), with the
//    line they belong to in "opts": {"dyn_view": "<line>"}. Nothing else in the settings of a collection is ever changed.
//    A filter is in "query" of such a tab, where Thymer keeps the filter of every view, and the groups of a List are in "group_by_field_id".
//    Is the block deleted? Then they stay, so you can get it back. "Dynamic Views: Clean up after removed blocks" takes them away, after asking. ("Remove view" does that at once, for one view of a block that is still there.)
// Format 1 is the same line without "tabs": that block shows the tabs of the collection itself. It keeps working.
//
// CREDIT
// Showing Thymer's own page inside a note (the class Lender) comes from Note Blocks 1.0.0, and is based on
// Reference Extravaganza 3.5.1 by Parham Shafti, https://github.com/parham-shafti/thymer-reference-extravaganza, used under this license:
//
//   MIT License. Copyright (c) 2026 Parham Shafti
//   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
//   documentation files (the "Software"), to deal in the Software without restriction, including without limitation
//   the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and
//   to permit persons to whom the Software is furnished to do so, subject to the following conditions:
//   The above copyright notice and this permission notice shall be included in all copies or substantial portions of
//   the Software.
//   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
//   THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
//   AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
//   CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
//   IN THE SOFTWARE.

const DV = {
	LABEL: 'dyn_view',		// the label on the line, and the mark in a tab of a block
	MARK: 'dynViews',		// our mark in the place of a borrowed page, so after a restart we know it is ours
	LIVE: 4,				// so many collections at once show the real page
	SPARE: 1,				// so many pages stay ready for the next one
	PANELS: 10,				// more pages than this Thymer does not open, and borrowed ones count
	H: 560, MIN: 160, MAX: 1600,		// so much of the notes you see at first. With only a few notes it is lower by itself
	BIT: 90,				// is there no more than this left under it? Then it just shows, without "Show all"
	OLD: 430,				// until 0.2.0 every new block got this height. The cards don't fit in it, so a block that still has it gets H
	CARD: 215,				// cards are at most this wide, and together they fill the row. (Thymer's own page: 200, with empty room next to them)
	SLIM: 400,				// narrower than this we don't even try to put everything in one row
	HITS: 2000,				// of one tag, so many lines at most. (Thymer gives them in no order, so to know the newest ones we need them all)
	PART: 60,				// so many of them are drawn at a time. At the end there is a button for more
	COUNT: 10000,			// with all tags: so many lines are counted at most
	DEEP: 30,				// so many of the lines under a line with the tag, on one card
	PICS: 60,				// so many pictures stay ready in memory
	ICONS: { table: 'ti-table', list: 'ti-list', board: 'ti-layout-kanban', gallery: 'ti-layout-grid', calendar: 'ti-calendar', custom: 'ti-puzzle' },		// for tabs without an icon of their own
	END: "It's at the end of the note. Next time, click in the line it should come under first.",
	FAIL: "Thymer didn't make the block. Please look whether there is a line too many in your note.",
	WHY: {
		full: "Thymer has 10 pages open, and it can't open more. Close a panel or fold another block, and this one opens.",
		focus: 'This opens when you leave Focus Mode.',
		empty: 'You have an empty panel open. Close it, or open a note in it, and this one opens.',
		many: 'Only 4 collections can be open at the same time. Fold one of them, or scroll on, and this one opens.',
		page: "This tab is a shortcut to a page, so it can't show here. Click the name above to open it.",
		gone: "This collection isn't there anymore.",
		none: 'This block has no tabs of its own anymore.',
		copy: "I couldn't save separate views for this copy. Close any open collection settings and try again.",
		slow: "This collection didn't open.",
		view: "Thymer's view didn't open here. The link above still works.",
		search: "Thymer's search didn't answer."
	}
};

const dvSleep = (ms) => new Promise((r) => setTimeout(r, ms));
const dvEl = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
// The name of an icon, read the way Thymer reads it: "movie", "ti-movie" and "ti ti-movie" are all the same one.
const dvIcon = (icon, other = 'ti-layout-grid') => { const s = String(icon || '').replace(/^ti /, ''); return !s || /[^a-z0-9_-]/.test(s) ? other : /^ti-/.test(s) ? s : 'ti-' + s; };
// A phone or a tablet, in Thymer's own words.
const dvPhone = () => { const html = document.documentElement; return html.getAttribute('data-device') === 'mobile' || /phone|tablet/.test(html.getAttribute('data-mobile-type') || ''); };
const dvHigh = (h) => Math.round(Math.min(DV.MAX, Math.max(DV.MIN, Number(h) || DV.H)));

// What the label says, or null when it is not one of ours (or comes from a newer version: then we leave it alone).
const dvConf = (raw) => {
	if (typeof raw !== 'string') return null;
	try {
		const c = JSON.parse(raw); if (c?.from === 'tags') return c.v === 1 ? c : null; if (c?.from === 'tag') return c.v === 1 && typeof c.tag === 'string' && /^[^\s#"()]+$/.test(c.tag) ? c : null;
		return c && (c.v === 1 || (c.v === 2 && Array.isArray(c.tabs))) && c.from === 'collection' && typeof c.id === 'string' && c.id ? (c.h === DV.OLD ? { ...c, h: DV.H } : c) : null;
	} catch (e) { return null; }
};
const dvOwner = (tab) => tab.opts?.[DV.LABEL] || null;		// the line that a tab belongs to, when it is a tab of a block

// Puts a function of ours over one of Thymer's, and gives back how to take it off. Is an older version of this plugin still on it? That one makes place.
const dvOver = (on, name, make) => {
	const now = on?.[name]; if (typeof now !== 'function') return () => {};
	const was = now.dvWas || { real: now, own: Object.hasOwn(on, name) ? now : null }, mine = make(was.real);
	mine.dvWas = was; on[name] = mine;
	// Not when something else came on top of it: after an update of this plugin the new version has done the same already, and that has to stay.
	return () => { if (on[name] !== mine) return; if (was.own) on[name] = was.own; else delete on[name]; };
};
const dvHome = (x, name) => { while (x && !Object.hasOwn(x, name)) x = Object.getPrototypeOf(x); return x; };		// where a function of Thymer really stands, so it counts for all pages at once

// How wide the cards are in a block. Thymer lays them out itself, it only gets other numbers. Cards with a preview of the page fill the row already.
const dvCards = (view, box, was, small) => {
	const n = box?.offsetWidth; if (!n || view.previewMode === 'page-preview') return was;
	const gap = view.overlayContent ? 14 : 0;		// most cards have 10px of empty edge of their own. Only those with the name on the picture don't
	const columns = Math.max(Math.ceil((n + gap) / (DV.CARD + gap)), (n + gap) / (small + gap) >= 2 ? 2 : 1);
	return { ...was, columns, gap, width: Math.floor((n - gap * (columns - 1)) / columns), ...(was.offsetX ? { offsetX: 0 } : {}) };		// (on a phone Thymer puts them in the middle)
};

// Our mark never goes along to a panel of yours, or after the next start we would take that one away.
const dvPlace = (nav) => {
	if (!nav?.state?.[DV.MARK]) return nav;
	const { [DV.MARK]: mark, ...state } = nav.state;
	return { ...nav, state };
};

// The colors for a group: those that Thymer has for the choices of a property, so they fit in every theme.
const DV_COLORS = ['yellow', 'orange', 'red', 'pink', 'purple', 'blue', 'teal', 'green', 'stone'];

const DV_CSS = `
/* All colors come from your theme. A block has no box and no background of its own: the row on top is what sets it apart. */
.dv-tools, .dv-frame, .dv-mark { --dv-ink: var(--ed-text-color, currentColor); --dv-line: color-mix(in srgb, var(--dv-ink) 22%, transparent); --dv-hover: color-mix(in srgb, var(--dv-ink) 10%, transparent); --dv-green: var(--color-primary-600, #397f75); }

/* ── the top row, all flat. On the left what you see: the icon, Thymer's own link, the views and the number of notes. On the right what you can do. Everything is as high as on Thymer's own page ── */
.listitem[data-dv] { flex-wrap: wrap; align-items: center; margin-block: 16px; padding-block: 3px; } .listitem[data-dv="fold"] { margin-block: 6px; }
.listitem[data-dv] > .line-div { flex: 0 1 auto; min-width: 0; max-width: 38%; padding: 2px 0 2px 28px; } .listitem[data-dv="fold"] > .line-div { max-width: 70%; }
.listitem[data-dv] > .line-div > .lineitem-ref { display: inline-block; box-sizing: border-box; max-width: 100%; padding: 0; overflow: hidden; vertical-align: top; text-overflow: ellipsis; white-space: nowrap; font-size: 1.1em; font-weight: 700; line-height: 28px; color: var(--ed-text-color, inherit); background: none; text-decoration: none; }
.listitem[data-dv] > .line-div > .lineitem-ref:hover { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
.listitem[data-dv] > .line-div > .lineitem-ref > .lineitem-ref-icon { display: none; }		/* the icon stands there already */
/* The icon stands on the edge of your text, like the cards under it. With the mouse on this row it is the arrow that folds the block. (No room for an arrow next to it: the handle to drag a line is there.) */
.dv-mark { all: unset; position: absolute; z-index: 1; display: grid; width: 20px; height: 28px; border-radius: 6px; cursor: pointer; color: var(--dv-ink); user-select: none; -webkit-user-select: none; }
.dv-mark i { grid-area: 1 / 1; place-self: center; width: 1em; overflow: hidden; text-align: center; font-size: 17px; line-height: 1; transition: opacity .12s, transform .12s; }
.dv-mark .dv-arrow, .listitem[data-dv]:hover:not(:has(> .dv-frame:hover)) > .dv-mark .dv-icon, .dv-mark:focus-visible .dv-icon { opacity: 0; }
.listitem[data-dv]:hover:not(:has(> .dv-frame:hover)) > .dv-mark .dv-arrow, .dv-mark:focus-visible .dv-arrow { opacity: 1; }
.dv-mark:focus-visible { outline: 2px solid var(--dv-green); }
.listitem[data-dv="fold"] > .dv-mark .dv-arrow { transform: rotate(-90deg); }
.listitem[data-dv="fold"] > .dv-frame { display: none; }

/* ── the buttons, only icons. All but the search button, the little arrow after the tabs and the dots are Thymer's own, and with the mouse on them they say what they do.
   (.listitem and .dv-tools twice: Thymer has strong rules for the color of its buttons.) ── */
.dv-tools, .dv-tools > .records-view-toolbar-inner, .dv-tools .records-view-toolbar-actions.records-view-toolbar-actions { display: contents; }
.dv-tools { font-family: var(--font-sans, system-ui, sans-serif); font-size: 14px; user-select: none; -webkit-user-select: none; cursor: default; }
.dv-tools .records-view-toolbar-row.records-view-toolbar-row { order: 1; flex: 1 1 auto; display: flex; align-items: center; gap: 0; box-sizing: border-box; min-width: 0; min-height: 0; height: 28px; margin: 0; padding: 0; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools button { display: inline-flex; flex: none; align-items: center; justify-content: center; gap: 5px; box-sizing: border-box; width: auto; min-width: 28px; height: 26px; min-height: 0; margin: 0; padding: 0 6px; border: 0; border-radius: 6px; background: none; box-shadow: none; color: color-mix(in srgb, var(--dv-ink) 78%, transparent); font: 500 14px/1 var(--font-sans, system-ui, sans-serif); letter-spacing: normal; white-space: nowrap; cursor: pointer; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools button:is(:hover, .dv-on) { color: var(--dv-ink); background: var(--dv-hover); }
.listitem.listitem[data-dv] > .dv-tools.dv-tools button:focus-visible { outline: 2px solid var(--dv-green); }
.listitem.listitem[data-dv] > .dv-tools.dv-tools button .ti { font-size: 16px; color: inherit !important; opacity: 1; }		/* (Thymer writes a gray on some of them) */
/* The views. When there is room they stand there as tabs (data-dv-tabs), and one click takes you there. The little arrow after them has the rest: a new one, a copy, the name, removing it. (The settings are the button in the row.)
   Not enough room, or only one: just the one that you see has a button, and that opens our menu. "Add view" stays in its place without being seen: Thymer opens its list there. */
.dv-tools .records-view-toolbar-views.records-view-toolbar-views { position: relative; order: -1; flex: 0 1 auto; display: flex; align-items: center; gap: 0; min-width: 0; overflow: visible; }
.dv-tools .records-view-switcher.records-view-switcher { gap: 2px; overflow: visible; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools .records-view-switcher-button { padding: 0 9px; } .listitem.listitem[data-dv] > .dv-tools.dv-tools .records-view-switcher-button.is-active { color: var(--dv-ink); }
.listitem.listitem[data-dv-tabs] > .dv-tools.dv-tools .records-view-switcher-button.is-active { background: color-mix(in srgb, var(--dv-ink) 13%, transparent); }
.dv-tools .records-view-switcher-button > span:not(.ti, .records-view-ephemeral-dot) { overflow: hidden; max-width: 150px; text-overflow: ellipsis; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools button > .records-view-mobile-chevron { display: inline-block; margin: 0 -2px; font-size: 13px; } .listitem.listitem[data-dv-tabs] > .dv-tools.dv-tools button > .records-view-mobile-chevron { display: none; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-more { min-width: 22px; padding: 0 4px; opacity: .7; } .listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-more:is(:hover, .dv-on, :focus-visible) { opacity: 1; } .dv-tools .dv-more .ti { font-size: 13px !important; }
.listitem[data-dv-tabs] > .dv-tools .records-view-switcher-button { display: inline-flex !important; }
.listitem:not([data-dv-tabs]) > .dv-tools :is(.records-view-switcher-button:not(.is-active), .dv-more), .dv-tools :is(.id--view-overflow-button, .id--create-divider, .id--mobile-options-button, .records-view-active-filter-dot, .id--new-lbl) { display: none !important; }
.listitem:not([data-dv-tabs]) > .dv-tools .records-view-switcher:not(:has(.is-active)) > .records-view-switcher-button:first-child { display: inline-flex !important; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools .id--add-view-button { position: absolute; left: 0; bottom: 0; visibility: hidden; } .listitem.listitem[data-dv][data-dv-tabs] > .dv-tools.dv-tools .id--add-view-button { left: auto; right: 0; }
/* the number of notes */
.dv-num { order: 1; margin-right: auto; padding: 0 8px 0 6px; font-size: 13px; white-space: nowrap; color: color-mix(in srgb, var(--dv-ink) 70%, transparent); pointer-events: none; } .records-view-toolbar-actions > .dv-num { order: 0; }
.dv-num:empty, .dv-tools[data-tight] .dv-num { width: 0; padding: 0; overflow: hidden; }		/* it still pushes the buttons to the right */
/* sort, groups, filter, search, settings, New, dots. The filter button is always there, but not in a tab that a plugin draws. Shelf shows all its titles, whatever the filter of the view is, and has buttons of its own for that */
.dv-tools .id--sort-field-label { display: none; }		/* it is in the list that opens */
.listitem.listitem[data-dv] > .dv-tools.dv-tools :is(.id--sort-direction-button, .id--sort-field-button) { order: 1; min-width: 24px; padding: 0 4px; }
.dv-tools .dv-by { order: 1; } .dv-tools .id--active-filter-button { order: 2; display: inline-flex !important; } .dv-tools[data-drawn] .id--active-filter-button { display: none !important; } .dv-tools .dv-find { order: 3; } .dv-tools .id--configure-button { order: 4; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools :is(.id--sort-direction-button:not([style*="none"]), .id--sort-direction-button:not([style*="none"]) ~ .id--sort-field-button, .id--active-filter-button:not([style*="none"])) { color: color-mix(in srgb, var(--dv-green) 82%, var(--dv-ink)); }
.dv-tools .is-search-hidden .dv-find { display: none !important; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools .id--create-button { order: 2; } .listitem.listitem[data-dv] > .dv-tools.dv-tools .id--create-button .ti { display: inline-block; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools > .dv-dots { order: 3; margin-right: 4px; opacity: .7; } .listitem.listitem[data-dv] > .dv-tools.dv-tools > .dv-dots:is(:hover, .dv-on, :focus-visible) { opacity: 1; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools:not([data-bar]) > .dv-dots { margin-left: auto; }
/* searching, and the filter: the same box, with a button to keep it */
.dv-tools .records-view-search-row.records-view-search-row { order: 4; flex: 1 1 100%; box-sizing: border-box; width: auto; min-width: 0; margin: 6px 10px 2px var(--dv-x, 0px); }
.dv-tools:not([data-seek], [data-drawn]) .records-view-search-row.records-view-search-row { display: none !important; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-keep { height: 32px; margin-left: 8px; padding: 0 12px; border: 1px solid var(--dv-line); color: color-mix(in srgb, var(--dv-green) 82%, var(--dv-ink)); } .dv-tools:not([data-seek="filter"]) .dv-keep, .dv-tools[data-seek="filter"] .query-input--warning-icon { display: none !important; }
/* Closed, in a tab that a plugin draws. Not with "display: none": Shelf looks for this box, and makes one of its own when it can't find it. */
.dv-tools[data-drawn]:not([data-seek]) .records-view-search-row.records-view-search-row { position: absolute; left: 0; top: 0; width: 200px; height: 0; min-height: 0; margin: 0; padding: 0; border: 0; overflow: hidden; visibility: hidden !important; pointer-events: none; }
/* not enough room for one row: the buttons come under the name */
.listitem.listitem[data-dv="open"][data-dv-slim] > .line-div { flex: 1 1 calc(100% - 10px); max-width: none; } .listitem[data-dv="open"][data-dv-slim] > .dv-tools > .records-view-toolbar-inner > .records-view-toolbar-row { margin-left: calc(var(--dv-x, 0px) - 6px); }

/* ── the page under it. The letters are those of a normal page, not those of your note ── */
.dv-frame { order: 5; position: relative; flex: 1 1 100%; box-sizing: border-box; min-width: 0; margin: 6px -6px 0 -16px; font-family: var(--font-sans, system-ui, sans-serif); font-size: var(--text-size-normal, 14px); font-weight: 400; line-height: normal; letter-spacing: normal; font-variant-numeric: normal; white-space: normal; word-break: normal; text-align: start; cursor: default; }
/* The page in it is always as high as all its notes (--dv-need), so it has nothing to scroll: the mouse wheel moves your note. You see the first part of it (--dv-high), until "Show all". */
.dv-body { position: relative; overflow: clip; }
.dv-frame[data-part="some"] :is(.panel-scroller-y, .dv-plant) { -webkit-mask-image: linear-gradient(#000 calc(var(--dv-high) - 64px), transparent var(--dv-high)); }
.dv-foot { display: none; justify-content: center; padding: 6px 0 0 10px; } .dv-frame[data-part] > .dv-foot { display: flex; } .dv-frame > .dv-body:not([data-state="live"]) ~ .dv-foot { visibility: hidden; }
.dv-all, .dv-60 { all: unset; box-sizing: border-box; display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 11px; border: 1px solid var(--dv-line); border-radius: 8px; font-size: 13px; line-height: 1; color: color-mix(in srgb, var(--dv-ink) 80%, transparent); cursor: pointer; user-select: none; -webkit-user-select: none; }
.dv-all:hover, .dv-60:hover { color: var(--dv-ink); background: var(--dv-hover); } .dv-all:focus-visible, .dv-60:focus-visible { outline: 2px solid var(--dv-green); } .dv-all i { font-size: 13px; } .dv-frame[data-part="all"] .dv-all i { transform: rotate(180deg); }
.dv-say { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 10px 16px 12px; font-size: 14px; line-height: 1.5; color: var(--dv-ink); opacity: .75; }
.dv-say button { all: unset; box-sizing: border-box; padding: 4px 12px; border: 1px solid var(--dv-line); border-radius: 8px; cursor: pointer; }
.dv-say button:hover { background: var(--dv-hover); } .dv-say small { flex: 1 1 100%; font-size: 12px; overflow-wrap: anywhere; }
.dv-body[data-state="opening"] .dv-say { opacity: 0; animation: dv-late .2s .7s forwards; }
@keyframes dv-late { to { opacity: .55; } }
.dv-grip { display: flex; align-items: center; justify-content: center; height: 12px; cursor: ns-resize; touch-action: none; }
.dv-frame[data-part="all"] > .dv-grip { visibility: hidden; }		/* everything is there: nothing to drag */
.dv-grip::before { content: ''; width: 46px; height: 4px; border-radius: 2px; background: var(--dv-ink); opacity: 0; transition: opacity .12s; }
.dv-frame:hover > .dv-grip::before { opacity: .22; } .dv-grip:is(:hover, :focus-visible, .dv-on)::before { opacity: .55; } .dv-grip:focus { outline: none; }

/* ── our own menu: the views, and the dots ── */
.dv-menu { position: fixed; z-index: 6500; box-sizing: border-box; min-width: 200px; max-width: 320px; overflow-y: auto; overscroll-behavior: contain; scroll-margin: var(--mobile-visible-safe-area-top, 0px) 0 var(--mobile-visible-safe-area-bottom, 0px); padding: 5px; border-radius: 11px; font: 14px/1.3 var(--font-sans, system-ui, sans-serif); color: var(--cmdpal-fg-color, var(--color-text-100, inherit)); background: var(--cmdpal-bg-color, #fff); border: 1px solid color-mix(in srgb, currentColor 18%, transparent); box-shadow: 0 8px 26px #0003; user-select: none; -webkit-user-select: none; }
.dv-item { display: flex; align-items: center; gap: 10px; height: 34px; padding: 0 10px; border-radius: 7px; cursor: pointer; }
.dv-item > i { flex: none; width: 17px; text-align: center; font-size: 16px; opacity: .8; } .dv-item > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dv-item > .ti-check:last-child { margin-left: auto; opacity: 1; }
.dv-item.dv-at { background: var(--cmdpal-selected-bg-color, #8883); color: var(--cmdpal-selected-fg-color, inherit); }
.dv-head { padding: 7px 10px 4px; font-size: 12px; opacity: .65; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dv-line { height: 1px; margin: 5px 4px; background: color-mix(in srgb, currentColor 14%, transparent); }
/* ── the borrowed page ── */
.dv-park { position: fixed; left: 0; top: 0; width: 801.3px; height: 600px; clip-path: inset(100%); pointer-events: none; z-index: -1; }
.dv-park > .panel { position: relative !important; width: 100% !important; height: 100% !important; }
.panels-grid.dv-hold > .panel:not([data-dv-keep]) { position: absolute !important; left: -100000px !important; top: 0 !important; width: 900px !important; height: 600px !important; opacity: 0 !important; pointer-events: none !important; }
/* (the class three times, because some of Thymer's playful themes set the size of a panel with a strong rule. The bar is hidden, so what sticks to it goes to the top.) */
.panel.dv-live.dv-live.dv-live { --panel-bar-height: 1px; --layout-margin-size: 0px; --layout-large-margin-size: 0px; position: relative !important; display: block !important; flex: none !important; grid-column: auto !important; box-sizing: border-box !important; width: 100% !important; min-width: 0 !important; max-width: none !important; height: var(--dv-need, 100%) !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; background: transparent !important; }
.panel.dv-live.dv-live.dv-live::before, .panel.dv-live.dv-live.dv-live::after { display: none !important; }
.panel.dv-live .panel-scroller-y > :not(.panel-body) { display: none !important; }
.panel.dv-live .panel-scroller-y { padding: 0 !important; }
.panel.dv-live .layout-margin { margin: 0 !important; padding: 0 !important; }
/* a bit of room on top, or Thymer thinks that the top row of a table has scrolled away already */
.panel.dv-live .overview-panel { margin: 0 !important; padding: 4px 16px 2px !important; }
/* the pictures on the cards line up with the text of your note: Thymer's cards have an edge of 5 + 10px, or of 5 when the name is on the picture */
:is(.panel.dv-live, .dv-plant) .gallery-view-cards { margin-top: 0 !important; } :is(.panel.dv-live, .dv-plant) .gallery-view-cards:has(> .gallery-view-card-cover-image) { margin: -5px 5px 0 -5px !important; } :is(.panel.dv-live, .dv-plant) .gallery-view-cards:has(> .gallery-view-card-cover-image.gallery-view-card-stacked) { margin: -10px -5px 0 -15px !important; }
:is(.panel.dv-live, .dv-plant) .collection-list-items.is-empty { min-height: 90px !important; }
/* No scroll bar of its own next to that of your note. Only a wide table keeps the one for going sideways, at the bottom of what you see: thin, as wide as the table, and there when the mouse is on the block. */
.panel.dv-live .vscrollbar { display: none !important; }
.panel.dv-live .hscrollbar.hscrollbar { left: 16px !important; right: 16px !important; bottom: calc(100% - var(--dv-high, 100%)) !important; height: 12px !important; border: 0; background: none; opacity: 0; transition: opacity .15s; }
.dv-frame:hover .panel.dv-live .hscrollbar.hscrollbar, .panel.dv-live .hscrollbar.hscrollbar.dragging { opacity: 1; } @media (hover: none) { .panel.dv-live .hscrollbar.hscrollbar { opacity: 1; } }
.panel.dv-live .hscrollbar .hscrollbar-thumb { background: none; -webkit-mask-image: none; mask-image: none; }		/* you can grab all 12px of it */
.panel.dv-live .hscrollbar .hscrollbar-thumb::after { content: ''; position: absolute; inset: 5px 0 auto; width: auto; height: 5px; border-radius: 3px; outline: none; filter: none; background: var(--dv-ink); opacity: .25; transition: opacity .12s; }
.panel.dv-live .hscrollbar .hscrollbar-thumb:hover::after, .panel.dv-live .hscrollbar.dragging .hscrollbar-thumb::after { opacity: .5; }
.panel.dv-live .table-view-header-row.is-sticky-mode { margin-top: -30px !important; }		/* Thymer puts it 30px down, under the bar */

/* ── a tag. In the line is only the tag itself. You see its nice name, and a click on that opens Thymer's search ── */
.listitem[data-dv-tag] > .line-div { cursor: pointer; }
.listitem[data-dv-tag] > .line-div::before { content: var(--dv-name); display: inline-block; box-sizing: border-box; max-width: 100%; overflow: hidden; vertical-align: top; text-overflow: ellipsis; white-space: nowrap; font-size: 1.1em; font-weight: 700; line-height: 28px; color: var(--ed-text-color, inherit); }
.listitem[data-dv-tag] > .line-div:hover::before { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
.listitem[data-dv-tag] > .line-div > .lineitem-hashtag { position: absolute; width: 1px; height: 1em; overflow: hidden; opacity: 0; white-space: nowrap; pointer-events: none; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-used { color: color-mix(in srgb, var(--dv-green) 82%, var(--dv-ink)); }
.dv-tools .records-view-search-row:has(> .dv-box) { position: relative; display: flex; align-items: center; } .dv-tools .records-view-search-row > .dv-box ~ .dv-keep { flex: none; }
.dv-tools .records-view-search-row:has(> .dv-box) > .records-view-search-icon { position: absolute; left: 10px; font-size: 15px; opacity: .6; pointer-events: none; }
.dv-box.dv-box { flex: 1; box-sizing: border-box; min-width: 0; height: 36px; margin: 0; padding: 0 12px 0 34px; border: 1px solid var(--dv-line); border-radius: 6px; outline: none; background: none; box-shadow: none; color: var(--dv-ink); font: 400 14px/1.3 var(--font-sans, system-ui, sans-serif); }
.dv-box:focus { border-color: var(--dv-green); } .dv-box::placeholder { color: var(--dv-ink); opacity: .5; }
/* what we draw under it. When it is wider than the block, it goes sideways: with a thin bar at the bottom of what you see, when the mouse is on the block */
.dv-own.dv-own { height: 100%; overflow-x: auto; overflow-y: hidden; scrollbar-width: thin; scrollbar-color: transparent transparent; color: var(--text-default, var(--dv-ink)); user-select: none; -webkit-user-select: none; } .dv-frame:hover .dv-own { scrollbar-color: color-mix(in srgb, var(--dv-ink) 28%, transparent) transparent; }
.dv-frame[data-part="some"] .dv-own { -webkit-mask-image: none; mask-image: none; } .dv-frame[data-part="some"] > .dv-body .dv-in { -webkit-mask-image: linear-gradient(#000 calc(var(--dv-high) - 64px), transparent var(--dv-high)); }
.dv-in { display: flow-root; padding: 4px 16px 2px; font-size: 14px; line-height: 1.5; overflow-wrap: anywhere; }
.dv-hit { cursor: pointer; } .dv-hit:focus { outline: none; } .dv-hit:focus-visible { outline: 2px solid var(--dv-green); outline-offset: -1px; }
.dv-words { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 14; overflow: hidden; } .dv-words .ti { font-size: 1.1em; line-height: 1; vertical-align: -.14em; } .dv-words > .ti:first-child { display: inline-block; margin-right: 6px; opacity: .75; }
.dv-done { opacity: .6; text-decoration: line-through; } .dv-done.dv-done > .ti:first-child { opacity: 1; }		/* like Thymer: the words, the date and the tag are crossed out, the checkbox is not (a line does not go through an inline-block) */
.dv-title { font-size: 1.07em; font-weight: 650; line-height: 1.35; color: var(--text-brighter, inherit); }
.dv-side { font-size: 13px; color: color-mix(in srgb, currentColor 65%, transparent); }
.dv-tag { -webkit-box-decoration-break: clone; box-decoration-break: clone; padding: 1px 7px 2px; border-radius: 6px; font-size: .94em; color: var(--ed-hashtag-color, inherit); background: var(--ed-hashtag-bg, #8882); } .dv-ref { text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: 2px; } .dv-date { -webkit-box-decoration-break: clone; box-decoration-break: clone; padding: 1px 6px 2px; border-radius: 6px; color: var(--ed-datetime-color, inherit); background: color-mix(in srgb, var(--ed-datetime-bg, #8883) 50%, transparent); } .dv-words code { font-size: .92em; }
.dv-pic { overflow: hidden; aspect-ratio: 3 / 2; border-radius: 6px; background: color-mix(in srgb, currentColor 6%, transparent); } .dv-pic img { display: block; width: 100%; height: 100%; object-fit: cover; }
.dv-none { padding: 14px 0 12px; opacity: .7; } .dv-next { display: flex; justify-content: center; padding: 6px 0 4px; }
.dv-wall { display: flex; align-items: flex-start; gap: 12px; } .dv-wall > div { flex: 1 1 0; min-width: 0; }
.dv-card { box-sizing: border-box; margin-bottom: 12px; padding: 0 13px 12px; border: 1px solid color-mix(in srgb, var(--dv-ink) 15%, transparent); border-radius: 9px; background: var(--cards-bg, transparent); transition: border-color .12s; } .dv-card:hover { border-color: color-mix(in srgb, var(--dv-ink) 36%, transparent); }
.dv-card > :not(.dv-from) + * { margin-top: 5px; } .dv-card > .dv-pic + *, .dv-card > * + .dv-pic { margin-top: 9px; }
.dv-card .dv-words[style*="--at"] { margin-left: calc(var(--at) * 14px); } .dv-card .dv-words[data-dot] { padding-left: 15px; } .dv-card .dv-words[data-dot]::before { content: attr(data-dot); display: inline-block; min-width: 15px; margin-left: -15px; opacity: .6; }
.dv-from { display: flex; align-items: center; gap: 7px; height: 34px; margin-bottom: 9px; border-bottom: 1px solid color-mix(in srgb, var(--dv-ink) 12%, transparent); font-size: 13px; color: color-mix(in srgb, currentColor 68%, transparent); } .dv-from .ti { font-size: 15px; } .dv-from span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dv-row { display: flex; align-items: center; gap: 10px; min-height: 38px; margin: 0 -8px; padding: 0 8px; border-radius: 7px; } .dv-row:hover { background: var(--dv-hover); }
.dv-row > .dv-words { flex: 1; min-width: 0; -webkit-line-clamp: 1; font-weight: 600; } .dv-row > .dv-side { flex: 0 0 auto; max-width: 36%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dv-table.dv-table { width: 100%; margin: 0; border: 0; border-collapse: collapse; table-layout: fixed; font-size: 14px; background: none; } .dv-table :is(th, td) { box-sizing: border-box; padding: 8px 12px 8px 0; border: 0; border-bottom: 1px solid color-mix(in srgb, var(--dv-ink) 11%, transparent); text-align: start; vertical-align: top; background: none; }
.dv-table th { padding-block: 5px 7px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; font-weight: 500; color: color-mix(in srgb, currentColor 65%, transparent); } .dv-table th .ti { margin-right: 6px; font-size: 15px; vertical-align: -2px; }
.dv-table th:nth-child(1) { width: 46%; } .dv-table th:nth-child(2) { width: 22%; } .dv-table th:nth-child(3) { width: 17%; } .dv-table td:nth-child(n + 2) { color: color-mix(in srgb, currentColor 78%, transparent); } .dv-table .dv-words { -webkit-line-clamp: 3; } .dv-table tbody tr:hover { background: var(--dv-hover); }
.dv-board { display: flex; align-items: flex-start; gap: 14px; } .dv-board > section { flex: 1 0 200px; min-width: 0; max-width: 340px; } .dv-board header { display: flex; align-items: center; gap: 7px; height: 32px; margin-bottom: 6px; } .dv-board header b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; } .dv-board header span { opacity: .6; } .dv-board header .ti { font-size: 16px; opacity: .7; }
.dv-board .dv-card { margin-bottom: 8px; padding: 10px 12px; } .dv-board .dv-words { -webkit-line-clamp: 6; }
/* the name above a group, small and gray like in a List of Thymer itself */
.dv-group { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 6px; width: 100%; height: 30px; margin-top: 10px; border-radius: 6px; font-size: 13px; font-weight: 600; line-height: 1; color: color-mix(in srgb, currentColor 70%, transparent); cursor: pointer; } .dv-in > .dv-group:first-child { margin-top: 0; } .dv-group:hover { color: inherit; } .dv-group:focus-visible { outline: 2px solid var(--dv-green); outline-offset: -1px; }
.dv-group .ti { flex: none; width: 13px; text-align: center; font-size: 13px; transition: transform .12s; } .dv-group[aria-expanded="false"] .ti { transform: rotate(-90deg); } .dv-group b { overflow: hidden; line-height: 1.4; text-overflow: ellipsis; white-space: nowrap; font-weight: inherit; } .dv-group span { line-height: 1.4; font-weight: 400; opacity: .8; }
.dv-group + .dv-wall { margin-top: 4px; } .dv-card:not(:has(> .dv-from)) { padding-top: 11px; } .dv-rest { padding: 6px 0 4px; }
.dv-table.dv-table td[colspan] { padding: 0; } .dv-table .dv-group { height: 36px; margin: 0; } .dv-table.dv-table tbody tr:is(.dv-band, .dv-over):hover { background: none; } .dv-table .dv-over .dv-rest { padding: 8px 0; }

/* ── all tags. Every tag is a small label in the color of its group ── */
${DV_COLORS.map((c) => `.dv-c-${c} { --c: var(--enum-${c}-fg); --b: var(--enum-${c}-bg); }`).join(' ')}
.listitem[data-dv-tags] > .line-div > * { position: absolute; width: 1px; height: 1em; overflow: hidden; opacity: 0; white-space: nowrap; pointer-events: none; }
.listitem[data-dv-tags] > .line-div { cursor: default; } .listitem.listitem[data-dv-tags] > .line-div::before { text-decoration: none; }
/* a tag is open: all tags stay on top, then a thin line, and then its lines */
.dv-top > .dv-own.dv-own { height: auto; } .dv-top:not(:empty)::after { content: ''; display: block; height: 1px; margin: 2px 16px 10px; background: color-mix(in srgb, var(--dv-ink) 13%, transparent); }
.dv-top[data-part="some"] .dv-in { -webkit-mask-image: linear-gradient(#000 calc(var(--dv-top) - 64px), transparent var(--dv-top)); mask-image: linear-gradient(#000 calc(var(--dv-top) - 64px), transparent var(--dv-top)); }
.dv-top > .dv-foot { padding: 2px 0 8px; } .dv-top[data-part] > .dv-foot { display: flex; } .dv-top[data-part="all"] .dv-all i { transform: rotate(180deg); }
.dv-top .dv-chip.dv-chip[aria-pressed="true"] { box-shadow: inset 0 0 0 1.5px currentColor; }
.dv-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 4px 0 10px; }
.dv-chip { display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box; min-width: 0; max-width: 100%; height: 28px; padding: 0 10px; border-radius: 7px; color: var(--c, inherit); background: var(--b, color-mix(in srgb, var(--dv-ink) 8%, transparent)); font-size: 14px; line-height: 1.3; }
.dv-chip b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 500; } .dv-chip span { flex: none; } .dv-chip .dv-used-n { font-size: 13px; opacity: .9; } html[data-theme=thymer-dark-paper] .dv-chip[class*="dv-c-"] { background: color-mix(in srgb, var(--b) 50%, transparent); }		/* the only theme where these colors are too strong to read on */
.dv-chip.dv-hit { position: relative; transition: box-shadow .12s; } .dv-chip.dv-hit:hover { box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 45%, transparent); } .dv-chip[aria-pressed="true"], .dv-chip[aria-pressed="true"]:hover { box-shadow: 0 0 0 2px var(--dv-green); } .dv-chip[aria-busy] { opacity: .6; }
.dv-table td { overflow-wrap: anywhere; }
.dv-group.dv-own-group { width: auto; padding-right: 8px; } .dv-group .dv-dot { flex: none; } .dv-group .ti-dots { transform: none !important; }
.dv-dot { display: inline-block; box-sizing: border-box; width: 12px; height: 12px; border-radius: 50%; border: 1.5px solid var(--c, color-mix(in srgb, currentColor 55%, transparent)); background: color-mix(in srgb, var(--c) 32%, var(--b)); }
/* the row for making groups. It stays in sight while you go through a long list */
.listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-edit { order: 4; }
.dv-desk { order: 4; position: sticky; top: calc(var(--panel-bar-height, 0px) + 4px); z-index: 3; display: flex; flex: 1 1 100%; flex-wrap: wrap; align-items: center; gap: 4px; box-sizing: border-box; min-width: 0; margin: 6px 10px 2px var(--dv-x, 0px); padding: 5px 8px; border: 1px solid var(--dv-line); border-radius: 8px; color: var(--dv-ink); background: var(--cmdpal-bg-color, Canvas); } .dv-desk[hidden] { display: none; }
.dv-desk .dv-tip { padding: 0 4px; line-height: 1.4; } .listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-desk .dv-end { margin-left: auto; } .dv-desk .dv-box.dv-box { flex: 0 1 220px; height: 30px; padding: 0 10px; }
.listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-desk button { padding: 0 9px; } .listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-desk button.dv-strong { border: 1px solid var(--dv-line); color: color-mix(in srgb, var(--dv-green) 82%, var(--dv-ink)); }
.dv-emoji { display: flex; flex: 1 1 100%; flex-wrap: wrap; gap: 2px; } .listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-desk .dv-emoji button { min-width: 34px; height: 32px; padding: 0; font-size: 19px; color: var(--dv-ink); }
.dv-grid { display: flex; flex-wrap: wrap; gap: 2px; padding: 3px 5px 5px; } .dv-swatch { display: grid; place-items: center; width: 27px; height: 30px; border-radius: 7px; cursor: pointer; } .dv-swatch .dv-dot { display: grid; place-items: center; width: 19px; height: 19px; font-size: 12px; } .dv-swatch.dv-at { background: var(--cmdpal-selected-bg-color, #8883); }

/* ── on a phone. In the row: the icon, the name, the view, the number of notes, search and the dots. Everything is as high as a finger (44px), and the rest is behind the dots ── */
.dv-plant { position: relative; }
html[data-device=mobile] .dv-plant.dv-plant > .overview-panel { display: flow-root; margin: 0 !important; padding: 4px 16px 2px !important; }
.dv-plant > .dv-new { position: absolute; left: 0; right: 0; top: 0; visibility: hidden; pointer-events: none; }		/* the next tab, until its notes are there */
html[data-device=mobile] .listitem[data-dv] { margin-block: 8px; padding-block: 0; }
html[data-device=mobile] .listitem.listitem[data-dv] > .line-div { max-width: 40%; padding-block: 8px; } html[data-device=mobile] .listitem.listitem[data-dv="fold"] > .line-div { max-width: calc(100% - 100px); }
html[data-device=mobile] .listitem.listitem[data-dv]:has(> .dv-tools[data-tight]) > .line-div { max-width: 31%; }		/* a long name and a long view: both get a fair part */
html[data-device=mobile] .dv-mark { width: 28px; height: 44px; margin-left: -4px; }
html[data-device=mobile] .listitem.listitem[data-dv="open"] > .dv-mark.dv-mark.dv-mark .dv-icon, html[data-device=mobile] .listitem.listitem[data-dv="fold"] > .dv-mark.dv-mark.dv-mark .dv-arrow { opacity: 1; } html[data-device=mobile] .listitem.listitem[data-dv="open"] > .dv-mark.dv-mark.dv-mark .dv-arrow, html[data-device=mobile] .listitem.listitem[data-dv="fold"] > .dv-mark.dv-mark.dv-mark .dv-icon { opacity: 0; }		/* no mouse here: folded = the arrow. (After a tap the phone acts as if there is still a mouse on it.) */
html[data-device=mobile] .dv-tools .records-view-toolbar-row.records-view-toolbar-row { flex: 1 1 0; height: 44px; }
html[data-device=mobile] .listitem.listitem[data-dv] > .dv-tools.dv-tools button { min-width: 44px; height: 44px; min-height: 0; border-radius: 10px; } html[data-device=mobile] .listitem.listitem[data-dv] > .dv-tools.dv-tools > .dv-dots { margin-right: -8px; } html[data-device=mobile] .listitem.listitem[data-dv] > .dv-tools.dv-tools button:is(.dv-find, .dv-dots) .ti { font-size: 19px; }
html[data-device=mobile] .dv-tools .records-view-switcher.records-view-switcher { min-width: 0; } html[data-device=mobile] .listitem.listitem[data-dv] > .dv-tools.dv-tools .records-view-switcher-button { flex: 0 1 auto; min-width: 0; padding: 0 6px; background: none; }
html[data-device=mobile] .dv-tools .records-view-mobile-chevron { flex: none; } html[data-device=mobile] .dv-tools:not([data-tight]) .dv-num:not(:empty) { padding: 0 4px 0 2px; } html[data-device=mobile] .dv-tools[data-tight] .records-view-switcher-button > .ti:first-child { display: none; }
html[data-device=mobile] .listitem.listitem[data-dv] > .dv-tools.dv-tools :is(.id--sort-direction-button, .id--configure-button, .id--active-filter-button, .id--create-button, .id--mobile-options-button) { display: none !important; }
html[data-device=mobile] .listitem.listitem[data-dv] > .dv-tools.dv-tools .id--sort-field-button { display: inline-flex !important; position: absolute; right: 0; bottom: 0; visibility: hidden; }		/* Thymer opens its list at this button */
html[data-device=mobile] .listitem.listitem[data-dv] > .dv-tools.dv-tools:has(.id--active-filter-button:not([style*="none"])) > .dv-dots { color: color-mix(in srgb, var(--dv-green) 82%, var(--dv-ink)); opacity: 1; }
html[data-device=mobile] .dv-tools .records-view-search-row.records-view-search-row { margin: 2px 0 6px var(--dv-x, 0px); }
html[data-device=mobile] .dv-frame { margin: 0 -16px; -webkit-touch-callout: none; user-select: none; -webkit-user-select: none; } html[data-device=mobile] .dv-frame :is(input, textarea, [contenteditable="true"]) { user-select: text; -webkit-user-select: text; }
html[data-device=mobile] .dv-grip { display: none; }		/* a finger that scrolls would drag it. The height comes from your computer */
html[data-device=mobile] .dv-frame > .dv-foot { padding: 2px 0 0; } html[data-device=mobile] :is(.dv-all, .dv-60) { height: 44px; padding: 0 16px; font-size: 14px; } html[data-device=mobile] .dv-say button { min-height: 44px; padding-inline: 16px; }
html[data-device=mobile] .dv-item { height: 44px; font-size: 15px; }
html[data-device=mobile] .dv-box { height: 44px; font-size: 16px; } html[data-device=mobile] .dv-tools .records-view-search-row > .dv-box ~ .dv-keep { height: 44px; }		/* smaller letters than 16px, and an iPhone zooms in */
html[data-device=mobile] .dv-tools .dv-by.dv-by { display: none !important; } html[data-device=mobile] .dv-in .dv-group { height: 44px; margin-top: 2px; font-size: 14px; } html[data-device=mobile] .dv-in { font-size: 15px; } html[data-device=mobile] .dv-own { scrollbar-width: none; }
html[data-device=mobile] .dv-tools .dv-edit.dv-edit { display: none !important; } html[data-device=mobile] .dv-chip.dv-hit { height: 36px; font-size: 15px; } html[data-device=mobile] .dv-chip.dv-hit::after { content: ''; position: absolute; inset: -4px; } html[data-device=mobile] .dv-swatch { width: 44px; height: 44px; } html[data-device=mobile] .dv-swatch .dv-dot { width: 26px; height: 26px; font-size: 16px; }
html[data-device=mobile] .dv-desk { margin-right: 0; } html[data-device=mobile] .listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-desk button { height: 44px; } html[data-device=mobile] .listitem.listitem[data-dv] > .dv-tools.dv-tools .dv-desk .dv-emoji button { min-width: 44px; height: 44px; font-size: 24px; } html[data-device=mobile] .dv-desk .dv-box.dv-box { flex: 1 1 140px; height: 44px; }
html[data-device=mobile] .dv-row { min-height: 48px; } html[data-device=mobile] .dv-row > .dv-side { max-width: 32%; } html[data-device=mobile] .dv-table { width: 640px; } html[data-device=mobile] .dv-table td { padding-block: 11px; } html[data-device=mobile] .dv-board > section { flex: 0 0 74%; }
html[data-device=mobile] .dv-plant .records-view-filter-edit::after { content: none; }		/* Thymer says "(desktop)" there. In a block it works here too */
`;

// ───────────── borrowing a page from Thymer (see CREDIT) ─────────────
//
// A plugin cannot draw Thymer's page of a collection, but it can open a panel. So we open a panel, take it out of the row of
// panels at once, let it load out of sight (the "park"), and hang it in the block. To Thymer it is just an open page, so
// every tab, setting and other plugin works in it as always.
class Lender {
	constructor(plugin) {
		this.plugin = plugin;
		this.ui = plugin.ui;
		this.loans = new Set();			// { id, view, tabs, panel, slot, ready, block }: the pages that are in a block now
		this.spare = [];				// pages that are out of sight, ready for the next block
		this.turn = Promise.resolve();	// they open one at a time: two at once were handed the same panel
		this.before = null;				// while a panel is being made: the panels that were there already
		this.off = false;
	}

	claims() { return (window.__thymerPanelClaims = window.__thymerPanelClaims || new Set()); }		// shared with Note Blocks and Parham's plugins: these panels are taken
	id(panel) { try { return panel.getId(); } catch (e) { return null; } }
	inner(panel) { try { return panel._getPanel(); } catch (e) { return null; } }
	panels() { try { return this.ui.getPanels() || []; } catch (e) { return []; } }
	alive(panel) { const id = this.id(panel); return !!id && this.panels().some((p) => this.id(p) === id); }
	nav(panel) { try { return panel.getNavigation(); } catch (e) { return null; } }
	grid() { return document.querySelector('.panels-grid'); }
	workspace() { return (window.g_universe && window.g_universe.workspaceGuid) || null; }
	focusMode() { return document.body.classList.contains('focusmode'); }
	activePanel() { try { return this.ui.getActivePanel(); } catch (e) { return null; } }
	slotOf(panel) { try { return panel.getElement()?.closest('.panel') || null; } catch (e) { return null; } }

	// Never on a phone or tablet: there "make a panel" gives back the page you are on, and would replace it.
	can() {
		return !this.off && !dvPhone() && typeof this.ui.createPanel === 'function' && !!this.grid() && !!this.workspace();
	}
	room() { return this.loans.size < DV.LIVE; }

	// Taking a page goes one at a time. Loading the collection in it does not: a slow one never holds up the others.
	// Gives back the loan. Not ready? Then why says what was wrong. null = nobody wants it any more.
	// tabs = the tabs of the block, or null when it shows those of the collection itself.
	async lend(id, view, wanted, tabs = null) {
		const run = this.turn.catch(() => {}).then(() => this.take(id, view, wanted, tabs));
		this.turn = run.catch(() => {});
		const loan = await run;
		return loan?.panel ? this.load(loan, wanted) : loan;
	}

	async take(id, view, wanted, tabs) {
		if (!wanted() || !this.can()) return null;
		const loan = { id, view, tabs, before: null, panel: null, slot: null, ready: false, block: null, strays: 0, sent: 0, why: '', bar: null, bars: null, tried: null };
		if (!this.room()) { loan.why = 'many'; return loan; }
		this.loans.add(loan);
		const same = this.spare.findIndex((x) => { const n = this.nav(x.panel); return n?.rootId === id && n.subId === view; });		// still on this tab (you unfold it again): that one first
		if (same > 0) this.spare.unshift(...this.spare.splice(same, 1));
		while (!loan.panel && this.spare.length) {
			const old = this.spare.shift();
			if (this.alive(old.panel)) { this.wake(old); loan.panel = old.panel; loan.slot = old.slot; } else this.close(old);
		}
		if (!loan.panel && !(await this.borrow(loan, wanted))) { this.loans.delete(loan); loan.panel = null; return loan; }
		if (this.off) { if (!this.inner(loan.panel)?.dvClosing) this.close(loan); return null; }		// the plugin stopped while Thymer was making the panel
		this.lead(loan.panel); this.watch();
		return loan;
	}

	// Ask for the collection ONCE and wait. Asking again while Thymer is loading it makes it start all over. Only when the page
	// is on something else (a new panel can show its own start page first) we ask again, each time after a longer wait.
	async load(loan, wanted) {
		const at = () => { const n = this.nav(loan.panel); return !!n && this.stays(n, loan) && (!loan.view || n.subId === loan.view); };
		const shows = () => at() && !!loan.slot.querySelector('.records-view-toolbar-inner, .overview-view > *');
		let ok = shows(), next = 0;
		for (let i = 0; i < 400 && !ok; i++) {
			if (i === next) { next = i * 2 + 20; if (!at() || i > 250) this.go(loan); }
			await dvSleep(50);
			if (this.off) { if (!this.inner(loan.panel)?.dvClosing) this.close(loan); return null; }		// the plugin stopped while this page was opening
			if (!wanted()) { this.giveBack(loan); return null; }
			if (loan.why) break;		// it is a tab that only opens a page
			ok = shows();
		}
		if (!ok) { loan.why = loan.why || 'slow'; this.loans.delete(loan); this.close(loan); return loan; }
		this.fixWidths(); loan.bars = loan.slot.getElementsByClassName('records-view-toolbar-inner'); this.drawBar(loan); loan.ready = true;
		return loan;
	}

	go(loan) {
		loan.sent = Date.now();
		try { Promise.resolve(loan.panel.navigateTo({ type: 'overview', rootId: loan.id, subId: loan.view || null, workspaceGuid: this.workspace(), state: { focusCollectionResults: false, [DV.MARK]: 1 } })).catch(() => {}); } catch (e) {}
	}

	// Note Blocks borrows pages too, also one at a time. Never at the same moment.
	async others() {
		for (let i = 0; i < 50; i++) {
			try { await window.__noteBlocks?.lender?.turn; } catch (e) {}
			if (!this.grid()?.classList.contains('nb-hold')) return;
			await dvSleep(100);
		}
	}

	async borrow(loan, wanted) {
		await this.others();
		if (this.off || !wanted()) return false;
		// Not in Focus Mode (a new panel ends it), not when Thymer has no room, and not while you have an empty panel open (Thymer would hand us that one).
		const no = (why) => { loan.why = why; return false; }, now = this.panels();
		if (this.focusMode()) return no('focus');
		if (now.length >= DV.PANELS) return no('full');
		if (now.some((p) => { try { return p.getType() === 'empty' && !this.claims().has(this.id(p)); } catch (e) { return false; } })) return no('empty');
		this.tune();
		this.before = new Map(now.map((p) => [this.inner(p), this.nav(p)]));
		const active = this.activePanel(), widths = this.widths(), release = this.hold(widths);
		try {
			for (let i = 0; i < 5 && !loan.panel; i++) {
				let got = null;
				try { got = await this.ui.createPanel(); } catch (e) {}
				if (!got) return no('slow');
				const inner = this.inner(got);
				if (this.claims().has(this.id(got))) { await dvSleep(220); continue; }
				if (inner && this.before.has(inner)) {		// a panel of yours after all: put it back on its page and stay away from it
					const nav = this.before.get(inner);
					try { if (nav) got.navigateTo(nav); } catch (e) {}
					return no('empty');
				}
				loan.panel = got;
			}
			if (!loan.panel) return no('slow');
			this.claims().add(this.id(loan.panel));
			this.stamp(this.inner(loan.panel));
			for (let i = 0; i < 40 && !loan.slot; i++) { loan.slot = this.slotOf(loan.panel); if (!loan.slot) await dvSleep(25); }
			if (!loan.slot) { this.close(loan); return no('slow'); }
			loan.slot.classList.add('dv-live');
			this.park(loan);
			const nowActive = this.activePanel();
			if (active && nowActive && this.id(nowActive) === this.id(loan.panel)) { try { this.ui.setActivePanel(active); } catch (e) {} }
			return true;
		} finally { this.before = null; release(); this.setWidths(widths); this.guardWidths(true); }
	}
	stamp(inner) { if (inner) inner.srEmbedded = inner.dvEmbedded = true; }		// srEmbedded is the mark that Note Blocks and Parham's plugins know

	// Out of sight, but still laid out and still in the document.
	park(loan) {
		if (!loan || !loan.slot) return;
		let box = document.querySelector('.dv-park');
		if (!box) { box = dvEl('div', 'dv-park'); document.body.append(box); }
		if (loan.slot.parentNode !== box) box.append(loan.slot);
	}
	// A page that waits for the next block goes to sleep. panel-offscreen is Thymer's own mark for a panel that is out of sight: it is not drawn.
	rest({ panel, slot }) {
		const x = { panel, slot, nap: setTimeout(() => slot.classList.add('panel-offscreen'), 1000) };
		this.park(x); this.spare.push(x);
	}
	wake(x) { clearTimeout(x.nap); x.slot?.classList.remove('panel-offscreen'); }

	// The block does not need its page any more. Keep it ready, because closing a panel makes Thymer redraw the row of panels.
	giveBack(loan) {
		this.loans.delete(loan); loan.ready = false; loan.block = null;
		const keep = !this.off && this.alive(loan.panel) && (this.focusMode() || this.spare.length < DV.SPARE);
		if (keep) this.rest(loan); else this.close(loan);
	}

	close({ panel, slot, nap }) {
		clearTimeout(nap);
		if (slot) { slot.style.setProperty('display', 'none', 'important'); slot.classList.remove('dv-live'); document.body.append(slot); }
		if (panel) {
			this.claims().delete(this.id(panel));
			const inner = this.inner(panel); if (inner) { inner.dvClosing = true; inner.dvLead?.(); }
			const widths = this.widths(), release = this.hold(widths);
			try { if (this.alive(panel)) this.ui.closePanel(panel); } catch (e) {}
			this.setWidths(widths);
			setTimeout(() => { release(); this.fixWidths(); }, 700);
		}
		if (slot) setTimeout(() => { if (slot.parentNode === document.body) slot.remove(); if (this.off) this.tidy(); }, 700);
	}

	// Pages that were still open when Thymer closed: Thymer opens them again as normal panels. Take them back.
	adopt() {
		const mine = (p) => !!this.nav(p)?.state?.[DV.MARK];
		if (this.panels().every((p) => this.inner(p)?.srEmbedded || mine(p))) return;		// never the only panel you have
		for (const p of this.panels()) {
			const id = this.id(p), inner = this.inner(p);
			if (!mine(p) || inner?.dvClosing || [...this.loans, ...this.spare].some((x) => x.panel && this.id(x.panel) === id)) continue;
			const loan = { panel: p, slot: this.slotOf(p) };
			if (!loan.slot) continue;
			this.tune();
			this.claims().add(id); this.stamp(inner);
			if (this.can() && this.spare.length < DV.SPARE) { loan.slot.classList.add('dv-live'); this.rest(loan); } else this.close(loan);
		}
		if (this.spare.length || this.loans.size) this.guardWidths(true);
	}

	// ── the widths of your own panels ──
	widths() { return this.grid()?.style.gridTemplateColumns ?? null; }
	setWidths(widths) { const g = this.grid(); if (g && widths != null && g.style.gridTemplateColumns !== widths) g.style.gridTemplateColumns = widths; this.fixWidths(); }

	// There must be one column for every panel that is really in the row. Only a wrong number is corrected, so widths you dragged stay.
	fixWidths() {
		const g = this.grid();
		if (!g || ['dv-hold', 'nb-hold', 'panel-switcher'].some((c) => g.classList.contains(c)) || this.focusMode()) return;
		const n = [...g.children].filter((c) => { if (!c.classList.contains('panel')) return false; const s = getComputedStyle(c); return s.display !== 'none' && !/absolute|fixed/.test(s.position); }).length;
		const now = g.style.gridTemplateColumns || '';
		if (n && now && now.split('var(--panel-sizer-width)').length !== n) g.style.gridTemplateColumns = Array(n).fill('1fr').join(' var(--panel-sizer-width) ');
	}

	// While a panel is made or closed: nothing in the row moves. Gives back the function that lets go.
	hold(widths) {
		const g = this.grid(); if (!g) return () => {};
		for (const p of g.querySelectorAll(':scope > .panel')) p.dataset.dvKeep = '1';
		g.classList.add('dv-hold'); this.holding = (this.holding || 0) + 1;
		const lock = new MutationObserver(() => { if (widths != null && g.style.gridTemplateColumns !== widths) g.style.gridTemplateColumns = widths; });
		lock.observe(g, { attributes: true, attributeFilter: ['style'] });
		let done = false;
		return () => {
			if (done) return; done = true; lock.disconnect();
			if (--this.holding) return;
			g.classList.remove('dv-hold');
			for (const p of g.querySelectorAll('[data-dv-keep]')) delete p.dataset.dvKeep;
		};
	}
	guardWidths(on) {
		const g = on && !this.off ? this.grid() : null;
		if (this.guarded === g) return;
		this.guard?.disconnect(); this.guard = null; this.guarded = g;
		if (!g) return;
		this.guard = new MutationObserver(() => this.fixWidths());
		this.guard.observe(g, { attributes: true, attributeFilter: ['style', 'class'], childList: true });
		this.fixWidths();
	}

	// Thymer counts a borrowed page as one of your panels, and it stands inside your note, so every panel after that note would get a wrong number.
	// With that number Thymer decides which panels fit, and what a click does: in the first panel that doesn't fit, it opens the overview of all panels
	// and the click goes no further (0.6.0: the settings next to your note could not be saved or closed any more). So in its row and in its count Thymer
	// never sees ours. And when it looks for a place for a page (the settings, "+ New", "open in the other panel"), it counts from the page around the block.
	tune() {
		const layout = this.panels().map((p) => { try { return this.inner(p).getParentLayout(); } catch (e) { return null; } }).find(Boolean);
		if (!layout || this.tuned === layout) return;
		this.untune(); this.tuned = layout; this.saved = [];
		try { this.tuneNow(layout); } catch (e) { console.warn('[Dynamic Views]', e); }
	}
	tuneNow(layout) {
		const lender = this;
		const set = (name, make) => this.saved.push(dvOver(layout, name, make));
		const ours = (p) => !!p && (p.srEmbedded || (lender.before && !lender.before.has(p)));
		const outer = (p) => { if (!p?.dvEmbedded) return p; const slot = p.node?.parentElement?.closest('.panel'); return (slot && layout.getPanels().find((x) => x.node === slot && !x.srEmbedded)) || p; };
		set('getPanelsInDOMOrder', (real) => function () { return real.call(this).filter((p) => !ours(p)); });
		set('getNrPanels', () => function () { return this.getPanels().filter((p) => !ours(p)).length; });
		set('ensurePanelWithinMaxVisible', (real) => function (p) {
			if (!p?.srEmbedded) return real.call(this, p);
			const slot = p.node?.parentElement?.closest('.panel'), home = slot && this.getPanels().find((x) => x.node === slot && !x.srEmbedded);
			if (home) real.call(this, home);
		});
		set('isExcludedFromTargeting', (real) => function (p) { return !!p?.srEmbedded || real.call(this, p); });
		set('getPanelsInShortcutOrder', (real) => function (...args) { return real.apply(this, args).filter((p) => !ours(p)); });		// the keys for "next panel"
		set('getOtherPanel', (real) => function (p, ...rest) { return real.call(this, outer(p || this.getPanelWithFocusState?.() || null), ...rest); });
		set('getOrCreatePanelToTheRight', (real) => function (p, ...rest) { return real.call(this, outer(p), ...rest); });
		set('getOrCreateTargetPanel', (real) => function (...args) {
			const at = this.getPanelWithFocusState?.(), home = outer(at);
			if (home !== at) this.lastTargetablePanel = home;
			return real.apply(this, args);
		});
		set('addPanel', (real) => function (p, ...rest) { return real.call(this, outer(p), ...rest); });
		set('enableFocusMode', (real) => function (p, ...rest) { return real.call(this, outer(p), ...rest); });		// Focus Mode from inside a block: for the page around it
	}
	untune() { for (const off of this.saved || []) off(); this.tuned = null; this.saved = null; }

	// The bar with the views and the buttons: Thymer makes a new one for every tab. In a block with tabs of its own it shows only those,
	// and what "New view" makes there is for that block (see born). When it is in a block, it goes up to the name (see raise).
	drawBar(loan) {
		loan.tried = loan.bars?.[0] || null; const bar = this.barOf(loan, loan.tried); if (!bar) return;
		loan.bar = bar; this.tuneBar(bar);
		try { bar.renderViewSwitcher(); } catch (e) {}
		if (loan.block) this.plugin.raise(loan.block);
	}
	barOf(loan, node) {
		const find = (x, deep) => { if (typeof x?._getSwitcherViews === 'function' && (!node || x.node === node)) return x; if (deep < 6) for (const kid of x?.children || []) { const hit = find(kid, deep + 1); if (hit) return hit; } return null; };
		try { return find(this.inner(loan.panel).body, 0); } catch (e) { return null; }
	}
	// Is this bar, or this page under it, one of a block?
	loanOf(x) { const slot = x.node?.closest?.('.dv-live'); return [...this.loans].find((l) => l.bar === x || l.bar?.recordsView === x || (slot && l.slot === slot)) || null; }
	tuneBar(bar) {
		const lender = this, { plugin } = this, own = (x) => { const l = lender.loanOf(x); return l?.tabs ? l : null; }, up = (x) => { const b = lender.loanOf(x)?.block; return b?.bar === x ? b : null; };
		const over = (x, name, make) => { const home = dvHome(x, name); if (!home || home[name].dvBy === this) return false; plugin.undo.push(dvOver(home, name, make)); home[name].dvBy = this; return true; };
		over(bar, '_getSwitcherViews', (real) => function () { const l = own(this); return l ? plugin.views(l.id).filter((v) => l.tabs.has(v.id)) : real.call(this); });
		over(bar, 'renderViewSwitcher', (real) => function (...args) { const was = real.apply(this, args), b = up(this); if (b) plugin.wide(b); return was; });		// a tab more or less, or another name: does it still fit?
		over(bar, '_showCollectionHome', (real) => function () { const l = lender.loanOf(this); return !(l?.tabs || l?.planted) && real.call(this); });
		over(bar, 'onClickAddView', (real) => function (...args) { const l = own(this); if (l) l.before = new Set(plugin.views(l.id).map((v) => v.id)); return real.apply(this, args); });
		// A click on the view you are on: our menu with all of them. With the right button you still get Thymer's own.
		over(bar, 'onClickViewSwitch', (real) => function (ev, ...rest) {
			const b = up(this), at = ev?.target?.closest?.('.records-view-switcher-button');
			if (!b || !at || at.dataset.view !== this.getViewId() || ev.button === 1 || ev.ctrlKey || ev.metaKey) return real.call(this, ev, ...rest);
			plugin.viewMenu(b, at);
		});
		// Thymer's own menu, on a view of a block: with "Remove view" under it. (Its menu can take more lines after it is made. Is that not so any more? Then it stays as it was.)
		over(bar, 'showViewMenu', (real) => function (...args) {
			const was = real.apply(this, args), b = up(this), id = args[1]?.id ?? args[1], menu = this.viewContextDropdown;
			try {
				if (!b || !menu?.options || typeof menu.addStaticOptions !== 'function' || typeof menu.setAllResults !== 'function' || !plugin.mayDrop(b, id)) return was;
				const pick = menu.options.onOptionSelected; if (typeof pick !== 'function') return was;
				menu.options.onOptionSelected = (x, ...rest) => { pick(x, ...rest); if (x?.value === 'dv.remove_view') plugin.dropView(b, id); };
				menu.addStaticOptions([{ label: 'Remove view', value: 'dv.remove_view', icon: 'ti-trash' }]); menu.setAllResults();
			} catch (e) { console.warn('[Dynamic Views]', e); }
			return was;
		});
		over(bar, 'onClickEditActiveFilter', (real) => function (...args) { const b = up(this); return b && plugin.mayFilter(b) ? plugin.filter(b) : real.apply(this, args); });
		over(bar, 'focusSearch', (real) => function (...args) { const b = up(this); if (b && b.was === null) plugin.seek(b, true); return real.apply(this, args); });		// also with the key "/"
		const view = bar.recordsView; if (!view) return;
		over(view, 'onEditViewFilter', (real) => function (...args) { const b = lender.loanOf(this)?.block; if (!b || !plugin.mayFilter(b)) return real.apply(this, args); if (b.was === null) plugin.filter(b); b.tools.scrollIntoView?.({ block: 'nearest' }); b.row?.scrollIntoView({ block: 'nearest' }); });		// "Edit filter" under the notes
		over(view, 'updateStatusBarNumberOfItems', (real) => function (...args) { const was = real.apply(this, args), b = lender.loanOf(this)?.block; if (b) plugin.count(b); return was; });
		over(view, 'ensureFocusInView', (real) => function (el, ...rest) { const was = real.call(this, el, ...rest), b = lender.loanOf(this)?.block; if (b && Date.now() - plugin.keyed < 500) plugin.reveal(b, el instanceof Element ? el : this.node.querySelector('.table-view-cell.is-focused')); return was; });
		if (over(view, 'getCardLayoutMetrics', (real) => function (box, ...rest) { const was = real.call(this, box, ...rest); const l = lender.loanOf(this); return l ? dvCards(this, box, was, l.planted ? 130 : 150) : was; })) { try { view.refresh(); } catch (e) {} }
	}
	// The page around a block, as a panel.
	around(loan) { const slot = loan.slot?.parentElement?.closest('.panel'); return (slot && this.panels().find((p) => this.slotOf(p) === slot)) || null; }
	// Another tab of the same collection stays in the block. When the block has tabs of its own: only those.
	stays(nav, loan) { return nav.type === 'overview' && nav.rootId === loan.id && (!loan.tabs || loan.tabs.has(nav.subId)); }

	// A note that you click opens in the page around the block, and so does everything else that is not a tab of this collection.
	// The borrowed page passes it on at once. "Back", "Peek" and "open aside" count from the page around it too.
	lead(panel) {
		const inner = this.inner(panel), id = this.id(panel), undo = []; if (!inner || inner.dvLead) return;
		const set = (name, out) => {
			const real = inner[name], own = Object.hasOwn(inner, name); if (typeof real !== 'function') return;
			inner[name] = (...args) => {
				const loan = [...this.loans].find((x) => x.panel && this.id(x.panel) === id), nav = args[0];
				if (!loan) return real.apply(inner, args);
				if (name === 'navigateTo') this.plugin.born(loan, nav);
				// This tab is a shortcut to a page, and Thymer goes there by itself. The page around the block stays where it is.
				if (name === 'navigateTo' && args[1] === true && nav?.state?.fromView && !this.stays(nav, loan)) { loan.why = 'page'; if (loan.ready) this.plugin.toPage(loan); return Promise.resolve(); }
				const home = out(args, loan) && this.around(loan), to = home && this.inner(home);
				if (!to || to === inner || typeof to[name] !== 'function') return real.apply(inner, nav && typeof nav === 'object' && this.stays(nav, loan) ? [{ ...nav, state: { ...nav.state, [DV.MARK]: 1 } }, ...args.slice(1)] : args);
				try { this.ui.setActivePanel(home); } catch (e) {}
				return to[name](...args.map(dvPlace));
			};
			undo.push(() => { if (own) inner[name] = real; else delete inner[name]; });
		};
		const other = (nav, loan) => !!nav && !/^(empty|custom)$/.test(nav.type) && !this.stays(nav, loan);
		set('navigateTo', ([nav, , aside], loan) => !!aside || other(nav, loan));
		set('navigateToIntent', ([nav, how], loan) => (!!how && how !== 'open') || other(nav, loan));
		for (const name of ['openGuidOtherPanel', 'previewNavigation', 'navigateHistory', 'splitPanelRight']) set(name, () => true);
		inner.dvLead = () => { undo.forEach((fn) => fn()); delete inner.dvLead; };
	}

	// ── looking after the pages that are in a block ──
	watch() { if (!this.timer && !this.off) this.timer = setInterval(() => this.look(), 1000); }
	unwatch() { clearInterval(this.timer); this.timer = 0; }
	look() {
		if (!this.loans.size) return this.unwatch();
		this.guardWidths(true);
		const open = new Set(this.panels().map((p) => this.id(p)));
		for (const loan of [...this.loans]) {
			if (!loan.ready) continue;
			if (!open.has(this.id(loan.panel))) { this.loans.delete(loan); this.claims().delete(this.id(loan.panel)); loan.slot.remove(); this.plugin.lost(loan); continue; }
			this.checkPlace(loan); loan.tried = null; if (loan.block) { this.plugin.keepBar(loan.block); this.plugin.count(loan.block, true); if (!loan.block.need) this.plugin.refit(loan.block); }		// (not measured yet, on a very busy computer: again)
		}
	}
	// Which tab is it on now? And did it go somewhere else after all (see lead)? Then that opens in the page around it, and the block goes back to its collection.
	checkPlace(loan) {
		const nav = this.nav(loan.panel); if (!nav || !nav.rootId) return;
		if (this.stays(nav, loan)) { loan.strays = 0; this.plugin.onTab(loan, nav.subId); return; }
		if (Date.now() - loan.sent < 1500) return;		// it is on its way back already
		const outer = loan.slot.parentElement?.closest('.panel');
		if (++loan.strays > 3) { this.loans.delete(loan); this.close(loan); this.plugin.lost(loan); return; }
		this.go(loan);
		if (outer) this.plugin.openIn(outer, { type: nav.type, rootId: nav.rootId, subId: nav.subId || null, workspaceGuid: nav.workspaceGuid || this.workspace(), ...(nav.state ? { state: dvPlace(nav).state } : {}) });
	}

	stop() {
		this.off = true; this.unwatch();
		for (const x of [...this.loans, ...this.spare]) this.close(x);
		this.loans.clear(); this.spare = [];
		this.guardWidths(false);
		setTimeout(() => this.tidy(), 800);
	}
	tidy() { this.untune(); document.querySelectorAll('.dv-park').forEach((n) => { if (!n.children.length) n.remove(); }); }
}

// ───────────── on a phone: only the view itself ─────────────
//
// A phone has one panel, the page you are on, so there is nothing to borrow. But the parts that Thymer draws a collection with (table, gallery, list, board)
// don't need a panel of their own. Thymer's page of a collection makes one with new View({ parent, appendToNode }, { plugin, collectionRoot, viewConfig }), and we do
// the same with a place in the block. From then on the view looks after itself: new notes, changes, sorting, searching. It thinks that it is on the page of the
// collection (see place), so it leaves the page of your note alone. None of this is in Thymer's documentation. When it doesn't work, the block says so.
class Planter extends Lender {
	constructor(plugin) { super(plugin); this.kinds = new Map(); this.here = null; }
	can() { return !this.off; }
	workspace() { return super.workspace() || this.ws || null; }
	adopt() {} park() {} tune() {} guardWidths() {}		// all about borrowed panels
	news() { this.look(); }

	async lend(id, view, wanted, tabs, b) {
		if (this.off || !wanted()) return null;
		const loan = { id, view, tabs, planted: true, panel: null, slot: dvEl('div', 'dv-live dv-plant'), ready: false, block: null, why: '', said: '', bar: null, bars: null, tried: null, before: null, turn: 0, next: null, cleared: false, top: null, page: null, on: null, from: null, saw: '', at: null };
		if (!this.room()) { loan.why = 'many'; return loan; }
		this.loans.add(loan); loan.bars = loan.slot.getElementsByClassName('records-view-toolbar-inner');
		b.body.append(loan.slot);		// in your note from the start: a view looks for the page that it scrolls with
		for (let i = 0; ; i++) {
			for (let n = 0; n < 60 && wanted() && !(loan.at = this.scroller(loan)); n++) await dvSleep(50);
			if (await this.plant(loan, view, wanted)) break;
			if (!loan.cleared || i > 4 || !wanted()) { this.giveBack(loan); return loan.why ? loan : null; }		// cleared: Thymer drew your page again while this one was loading. Then once more
		}
		loan.ready = true; this.drawBar(loan); this.watch();
		return loan;
	}
	scroller(loan) { return loan.slot.closest('.panel-scroller-y'); }

	// Makes the view of a tab out of sight, and puts it in the place of the one before when its notes are in it. So nothing blinks. false: it didn't work, or it isn't needed any more.
	async plant(loan, id, wanted = () => loan.ready) {
		const turn = ++loan.turn, here = () => !this.off && loan.turn === turn && this.loans.has(loan) && wanted(), page = dvEl('div', 'overview-panel dv-new'), box = dvEl('div', 'overview-view');
		let view = null, from = null, conf = null, saw = '';
		const made = !!loan.block?.fresh.has(id);		// you made this tab just now. Thymer asks for its name at once, at its button. So that one doesn't wait for its notes
		loan.why = loan.said = ''; loan.next = id; loan.cleared = false;
		try {
			from = this.plugin.collection(loan.id)._getPlugin(); conf = from.getViewById(id); saw = this.sign(loan, id); this.ws = from.workspaceGuid || this.ws;
			page.append(box); loan.slot.append(page);
			view = this.make(loan, this.inner(this.around(loan)), from, conf, from.getViewTypeClass(conf.type), box);
			for (let i = 0; !made && i < 160 && here() && !view.isDestroyed() && (conf.type === 'custom' ? i < 2 : !view.cachedAllItems); i++) await dvSleep(50);		// a tab that a plugin draws doesn't tell when it is ready
			if (!made) await dvSleep(30);
			if (view.isDestroyed()) loan.cleared = true; else if (!made && conf.type !== 'custom' && !view.cachedAllItems) loan.why = 'slow';
		} catch (e) { console.warn('[Dynamic Views]', e); loan.why = 'view'; loan.said = String(e?.message || e).slice(0, 200); }
		if (loan.turn === turn) loan.next = null; else loan.why = '';
		if (loan.why || loan.cleared || !here()) { this.end(view, page); return false; }
		const { top, page: old } = loan, inTop = (x) => { for (; x; x = x.parent) if (x === top) return true; return false; }, side = loan.on === id && old?.querySelector('.table-view')?.scrollLeft;
		Object.assign(loan, { top: view, page, on: id, from, saw });
		old?.remove(); page.classList.remove('dv-new'); if (side) { const t = page.querySelector('.table-view'); if (t) t.scrollLeft = side; }
		if (loan.ready) this.drawBar(loan);
		if (top && inTop(window.g_focusedComponent)) view.node.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));		// you were in that one. Now you are in this one, and not back in your text with the keyboard open
		this.end(top);
		return true;
	}
	make(loan, inner, from, conf, Kind, box) {
		// While it is being made, it hangs on nothing. When Thymer's cursor is on the page itself, every new part of that page takes it, down to the search box, and that opens the keyboard.
		const nest = Object.create(inner, { children: { value: [], writable: true }, parent: { value: null, writable: true }, closest: { value: (x) => inner.closest(x) } });
		this.here = this.place(loan, inner, conf.id);
		try {
			const view = new (this.kind(Kind))({ parent: nest, appendToNode: box }, { plugin: from, collectionRoot: from.collectionRoot, viewConfig: conf });
			view.parent = inner; inner.children.push(view);		// and now it is a part of your page: Thymer looks there for what you tap, and clears it away with the page
			return view;
		} catch (e) { for (const x of nest.children.slice()) this.end(x); throw e; } finally { this.here = null; }
	}
	// Thymer's class of a view, with one difference: when it asks for its page, it gets ours. (That function has a short name that changes with every Thymer, so we look for the words in it.)
	kind(Kind) {
		if (this.kinds.has(Kind)) return this.kinds.get(Kind);
		const planter = this; let name = null;
		for (let p = Kind.prototype; p && p !== Object.prototype && !name; p = Object.getPrototypeOf(p)) name = Object.getOwnPropertyNames(p).find((n) => { const fn = Object.getOwnPropertyDescriptor(p, n).value; return n !== 'constructor' && typeof fn === 'function' && /before calling getPanel\(\)/.test(fn); });
		if (!name) throw new Error('Thymer has changed (getPanel)');
		const Mine = class extends Kind {
			applyHeaderStickiness() { const s = this.node.querySelector('.table-view-header-row'); if (s) { s.classList.remove('is-sticky-mode'); Object.assign(s.style, { position: 'relative', top: 'auto', left: '0px', width: 'auto' }); } }		// the names of the columns stay on top of the table, like on the computer
		};
		Mine.prototype[name] = function () { return this.isDestroyed() ? null : (this.dvHere = this.dvHere || planter.here); };
		this.kinds.set(Kind, Mine); return Mine;
	}
	// What a view sees as its page: the page of your note, but it says that it is on this tab of the collection. How your page looks, and its title, are out of reach.
	place(loan, inner, id) {
		const at = () => ({ type: 'overview', rootId: loan.id, subId: id, workspaceGuid: this.workspace(), state: {} }), mine = { node: loan.slot, getNavigation: at, getNavigationCopy: at, getRootId: () => loan.id, getSubId: () => id, getBars: () => null };
		for (const name of ['updateNavigationExtraState', 'setAllowFullWidth', 'removePanelLayoutModifiers', 'removePanelLayoutModifierWide', 'addPanelLayoutModifierWide', 'addPanelLayoutModifierOverview']) mine[name] = () => {};
		// Another tab of this block stays in the block. A note, or anything else, opens in the page of your note.
		for (const name of ['navigateTo', 'navigateToIntent']) mine[name] = (nav, ...more) => { this.plugin.born(loan, nav); if (!nav || !this.stays(nav, loan)) return inner[name](dvPlace(nav), ...more); this.turnTo(loan, nav.subId); return Promise.resolve(); };
		return new Proxy(inner, { get: (x, name) => { if (Object.hasOwn(mine, name)) return mine[name]; const was = x[name]; return typeof was === 'function' ? was.bind(x) : was; } });
	}
	barOf(loan) { return loan.top?.children.find((x) => typeof x._getSwitcherViews === 'function') || null; }

	// You tapped another tab.
	async turnTo(loan, id) {
		if (id === loan.on) { loan.turn++; loan.next = null; return; }
		if (await this.plant(loan, id)) this.plugin.onTab(loan, id); else this.sorry(loan);
	}
	async go(loan) { if (loan.view !== (loan.next || loan.on) && !(await this.plant(loan, loan.view))) this.sorry(loan); }
	sorry(loan) { if (loan.why && this.loans.has(loan)) this.plugin.toast(DV.WHY.view + (loan.said ? '\n' + loan.said : '')); }		// the one you were on is still there

	end(view, page) { try { if (view && !view.isDestroyed()) view.destroy(); } catch (e) { console.warn('[Dynamic Views]', e); } page?.remove(); }
	giveBack(loan) { this.loans.delete(loan); loan.turn++; loan.ready = false; loan.block = null; this.end(loan.top, loan.page); loan.top = loan.page = null; loan.slot.remove(); }
	close(loan) { this.giveBack(loan); }

	// Thymer cleared the page, or your note stands in another one now.
	dead(loan) { const at = this.scroller(loan); return !loan.top || loan.top.isDestroyed() || (!!at && at !== loan.at); }
	look() {
		if (!this.loans.size) return this.unwatch();
		for (const loan of [...this.loans]) {
			const b = loan.block; if (!loan.ready || !b || !loan.slot.isConnected) continue;
			if (this.dead(loan)) { this.plugin.drop(b); this.plugin.settle(); continue; }
			this.fresh(loan); this.plugin.count(b, true); if (!b.need) this.plugin.refit(b);
		}
	}
	// What a tab says in the settings, with the properties of its collection.
	sign(loan, id) { const { views = [], fields } = this.plugin.setup(this.plugin.collection(loan.id)), view = views.find((v) => v.id === id); return view ? JSON.stringify([view, fields]) : ''; }
	// The settings were saved, here or on your computer: then the view is made again, like Thymer does that with its own pages. Not while you are typing in it.
	fresh(loan) {
		if (loan.next) return;		// another one is on its way
		const col = this.plugin.collection(loan.id), saw = this.sign(loan, loan.on), { top, bar, block: b } = loan; if (!col) return;
		if (!saw) return this.plugin.onTab(loan, loan.on);		// this tab is gone
		const from = col._getPlugin(); if (saw === loan.saw && from === loan.from) return;
		if (b.was !== null || bar?.hasQuery?.() || top.focusState?.isEditing || top.editingCardFieldId || this.plugin.naming()) return;
		loan.saw = saw; loan.from = from; this.plant(loan, loan.on);
	}
}

// ───────────── a tag: these views are ours ─────────────
//
// Thymer has no page for a tag, so here we do the drawing: every line that has the tag, and every page that has it in a property, as Wall, List, Table or Board.
// Which ones that are, Thymer's own search says (data.searchByQuery). We only read, and a click opens the note at that line. To the rest of the plugin
// this looks like the page of a collection: a place in the block (slot), and a bar with the same buttons in it. No panel is borrowed, so there is no limit to how many.
const DV_VIEWS = { wall: ['Wall', 'ti-layout-board'], list: ['List', 'ti-list'], table: ['Table', 'ti-table'], board: ['Board', 'ti-layout-kanban'] };
const DV_SORTS = { '-Modified': ['Newest first', 'ti-arrow-down'], Modified: ['Oldest first', 'ti-arrow-up'], Page: ['Page, A to Z', 'ti-sort-a-z'], '-Page': ['Page, Z to A', 'ti-sort-descending'] };
const DV_BYS = { '': ['No groups', 'ti-list'], page: ['Page', 'ti-file-text'], collection: ['Collection', 'ti-folder'], done: ['To do and done', 'ti-square-check'] };		// what they can be grouped by
const DV_STATES = { todo: ['todo', 'To do', 'ti-square'], done: ['done', 'Done', 'ti-square-check'], none: ['none', 'Not a task', 'ti-align-left'] };
const DV_TAGSORTS = { Name: ['Name, A to Z', 'ti-sort-a-z'], '-Name': ['Name, Z to A', 'ti-sort-descending'], '-Used': ['Most used first', 'ti-arrow-down'], Used: ['Least used first', 'ti-arrow-up'] };		// the same for all tags
const DV_EMOJI = '😊 😂 😍 🥳 😌 😢 😡 😴 🤔 😷 ❤️ 👍 🙏 💪 👀 👋 👶 👪 🐶 🐱 🌱 🌸 🌳 ☀️ 🌙 ⭐ 🔥 💧 🌊 ❄️ 🍎 🍳 ☕ 🍰 🏠 🚗 ✈️ 🗺️ 🎉 🎁 🎵 🎮 📚 ✏️ 💡 💼 💰 📅 ✅ ❗ 🔧 📷 ⚽ 🏃'.split(' ');
// The first emoji in a text, or ''. (A heart, a flag or a family is more than one letter to the computer. The browser knows which ones belong together.)
const dvEmoji = (text) => [...new Intl.Segmenter().segment(String(text || ''))].map((x) => x.segment).find((x) => /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(x)) || '';
// Your groups and emoji as a label says it, without what can't be right: a tag is in one group, every group has a name of its own, and a group without tags is not a group.
const dvSets = (conf) => {
	const used = new Set(), names = new Set(), text = (x) => typeof x === 'string' && x.trim() !== '', sets = [], faces = Object.create(null);
	for (const g of Array.isArray(conf.groups) ? conf.groups : []) {
		if (!text(g?.name) || names.has(g.name.toLowerCase())) continue;
		const tags = (Array.isArray(g.tags) ? g.tags : []).filter((t) => text(t) && !used.has(t) && used.add(t)); if (!tags.length) continue;
		names.add(g.name.toLowerCase()); sets.push({ name: g.name, color: DV_COLORS.includes(g.color) ? g.color : '', tags });
	}
	for (const [tag, face] of Object.entries(conf.emoji || {})) if (text(face)) faces[tag] = face;
	return { sets, faces };
};
const dvBare = (tag) => String(tag || '').replace(/^[#\uff03]/, '');
// "feelings/not-feeling-well" is Not Feeling Well
const dvTagName = (tag) => dvBare(tag).split('/').filter(Boolean).pop()?.split(/[-_]+/).filter(Boolean).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || dvBare(tag);
const dvYear = (d) => (d.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {});		// only when it is not this year
const dvDay = (d) => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', ...dvYear(d) });
const dvAgo = (ms) => {
	if (!ms) return '';
	const min = Math.floor((Date.now() - ms) / 60000), d = new Date(ms);
	if (min < 60) return min < 1 ? 'just now' : min + 'm ago';
	if (min < 43200) return min < 1440 ? Math.floor(min / 60) + 'h ago' : Math.floor(min / 1440) + 'd ago';
	return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', ...dvYear(d) });
};
// A date in a line, in short words. (From Note Blocks.)
const dvDate = (d) => {
	const at = d.toDate(), parts = d.getParts(), end = d.getRangeEnd?.(), out = [];
	if (parts.day != null) out.push(dvDay(at));
	if (parts.hours != null) out.push(at.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }));
	return out.join(' ') + (end ? ' \u2013 ' + dvDate(end) : '');
};
// A big photo takes a lot of memory, and a card is small. So big ones are made smaller, only in memory. (From Note Blocks.)
const dvSmaller = async (blob) => {
	if (blob.size < 400000 || /svg|gif/.test(blob.type)) return blob;
	try {
		const pic = await createImageBitmap(blob), by = 900 / Math.max(pic.width, pic.height); if (by >= 1) return blob;
		const c = dvEl('canvas'); c.width = Math.round(pic.width * by); c.height = Math.round(pic.height * by);
		c.getContext('2d').drawImage(pic, 0, 0, c.width, c.height); pic.close();
		return (await new Promise((r) => c.toBlob(r, 'image/webp', 0.86))) || blob;
	} catch (e) { return blob; }
};

class TagPage {
	constructor(plugin, b, conf = plugin.confNow(b)) {
		this.plugin = plugin; this.block = b; this.tag = conf.tag || ''; this.low = this.tag.toLowerCase();
		this.ours = this.planted = true; this.ready = this.off = false; this.panel = null; this.bars = [];
		this.bar = this.recordsView = this;		// one thing here: the bar, and what is under it
		this.all = [];					// what Thymer's search found
		this.kept = new Map();			// line with the tag -> the lines under it, so they are read once
		this.home = new Map();			// every line and page that you see something of -> the line with the tag. Does one of these change, then we look again
		this.places = new Map();		// the collections
		this.shown = new Map();			// what is on the screen now
		this.words = ''; this.part = DV.PART; this.cachedAllItems = null; this.pagination = { nrAvailablePages: 1 };
		this.turn = this.drawn = 0; this.stale = false; this.timer = this.wait = this.cost = 0; this.sign = ''; this.columns = 0;
		this.slot = dvEl('div', 'dv-live dv-plant dv-own'); this.page = dvEl('div', 'dv-in'); this.slot.append(this.page);
		this.arr = false; this.chosen = new Set(); this.ask = ''; this.which = ''; this.counts = null; this.on = ''; this.full = false; this.savedViewQuery = '';		// (the first ones only for all tags. on = the tag that is open under them, full = all tags are in sight then)
		this.set(conf); this.makeBar(); this.listen();
	}
	get looks() { return DV_VIEWS; }
	get sorts() { return DV_SORTS; }		// the first one is what you get without choosing
	get hint() { return 'Words or a page'; }
	set(conf) { this.view = this.plugin.viewFor(conf); this.sort = Object.hasOwn(this.sorts, conf.sort) ? conf.sort : Object.keys(this.sorts)[0]; this.by = Object.hasOwn(DV_BYS, conf.by) ? conf.by : ''; this.shut = new Set(Array.isArray(conf.shut) ? conf.shut : []); if (this.block.was === null) this.savedViewQuery = typeof conf.q === 'string' ? conf.q : ''; }
	// The block says something else now: another view, sorting, filter or groups.
	take(conf) {
		const now = () => [this.view, this.sort, this.by, this.savedViewQuery].join('\n'), folds = () => [...this.shut].join('\n'), was = now(), shut = folds(), { view } = this; this.set(conf);
		if (was !== now()) this.part = DV.PART; else if (shut === folds()) return;
		if (view !== this.view) this.slot.scrollLeft = 0;
		this.draw();
	}

	// ── the bar: the same parts, with the same names, as in the bar of a collection. So it looks and behaves the same ──
	makeBar() {
		const { plugin, block: b } = this, button = this.button, node = this.node = dvEl('div', 'records-view-toolbar-inner'), row = dvEl('div', 'records-view-toolbar-row'), views = dvEl('div', 'records-view-toolbar-views'), tabs = dvEl('div', 'records-view-switcher'), acts = dvEl('div', 'records-view-toolbar-actions'), search = dvEl('div', 'records-view-search-row'), box = this.box = dvEl('input', 'dv-box');
		this.tabs = Object.entries(this.looks).map(([id, [name, icon]]) => { const x = button('records-view-switcher-button', icon, '', () => this.toView(id, x)); x.dataset.view = id; x.append(dvEl('span', '', name), dvEl('i', 'records-view-mobile-chevron ti ti-chevron-down')); return x; });
		tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Views'); tabs.append(...this.tabs); views.append(tabs);
		this.funnel = button('id--active-filter-button', 'ti-filter', 'Filter', () => plugin.filter(b)); this.sorter = button('id--sort-field-button', 'ti-selector', 'Sort', (x) => plugin.sortMenu(b, x));
		acts.append(this.funnel, this.sorter); row.append(views, acts); if (this.tag && b.tags) this.sorter.after(button('dv-edit', 'ti-pencil', 'Groups, colors and emoji', () => plugin.arrange(b)));
		box.type = 'text'; box.placeholder = this.hint; box.autocomplete = 'off'; box.spellcheck = false; box.setAttribute('aria-label', 'Search in these results');
		box.addEventListener('input', () => { clearTimeout(this.wait); this.wait = plugin.later(() => { this.words = box.value; this.part = DV.PART; this.draw(); }, 120); });
		for (const n of ['keyup', 'keypress', 'beforeinput', 'input', 'paste', 'copy', 'cut']) search.addEventListener(n, (ev) => ev.stopPropagation());		// what you do in this box is not for the text of your note
		search.append(dvEl('i', 'records-view-search-icon ti ti-search'), box); node.append(row, search);
		this.queryInput = { getValue: () => box.value, setValue: (v) => { box.value = v; } };
	}
	button(cls, icon, title, act) { const x = dvEl('button', cls); x.type = 'button'; if (title) { x.title = title; x.setAttribute('aria-label', title); } x.append(dvEl('i', 'ti ' + icon)); x.addEventListener('click', (ev) => { ev.stopPropagation(); act(x); }); return x; }
	toView(id, x) { const { plugin, block: b } = this; if (id !== this.view) plugin.saveView(b, { view: id }, 800); else if (!b.row.hasAttribute('data-dv-tabs')) plugin.viewMenu(b, x); }
	getViewId() { return this.view; }
	hasQuery() { return !!this.words.trim(); }
	setQuery(q) { clearTimeout(this.wait); this.box.value = q; this.words = q; this.part = DV.PART; this.draw(); }
	focusSearch() { const { box } = this; box.focus({ preventScroll: true }); box.setSelectionRange(box.value.length, box.value.length); }

	// ── looking up what has the tag ──
	async read() {
		const { plugin } = this, turn = ++this.turn, began = performance.now(); this.stale = false; let got = null;
		try { got = await plugin.data.searchByQuery('#' + this.tag, DV.HITS); } catch (e) { got = { error: String(e?.message || e) }; }
		if (this.off || turn !== this.turn) return true;
		if (!got || got.error) { this.said = String(got?.error || '').slice(0, 200); return false; }
		this.places.clear(); this.cost = performance.now() - began;
		const lines = (got.lines || []).filter((li) => dvConf(li.props?.[DV.LABEL])?.from !== 'tag');		// a block like this one has the tag in its own line. That is not a hit
		this.all = [...lines.map((li) => this.hit(li, li.getRecord())), ...(got.records || []).map((rec) => this.hit(null, rec))].filter(Boolean);
		if (!this.all.length && Date.now() - plugin.began < 25000) this.soon(2000);		// right after the start, Thymer may not have read your notes yet
		return true;
	}
	hit(li, rec) {
		if (!rec) return null;
		let day = null; try { day = rec.getJournalDetails()?.date || null; } catch (e) {}
		const page = day ? dvDay(day) : rec.getName() || 'Untitled', from = li || rec, say = li ? this.pieces(li.segments) : [], two = (n) => String(n).padStart(2, '0');
		return {
			id: from.guid, li, rec, page, key: day ? `${day.getFullYear()}-${two(day.getMonth() + 1)}-${two(day.getDate())}` : page, icon: dvIcon(rec.getIcon(true), 'ti-file-text'), where: this.where(rec), at: +(from.getUpdatedAt() || from.getCreatedAt() || 0),
			say, words: say.filter((x) => x[0] !== 'tag').map((x) => x[1]).join('').trim(), under: li ? this.kept.get(li.guid) || null : [], find: ''
		};
	}
	// The collection of a page. (Not in the documentation. Note Blocks does it like this too.)
	where(rec) {
		let from = null, id = ''; try { from = rec._getPlugin(); id = from.collectionRoot.guid; } catch (e) {}
		if (!this.places.has(id)) { let set = {}; try { set = from.getConfiguration(); } catch (e) {} this.places.set(id, { id, name: set.name || 'Other', icon: dvIcon(set.icon, 'ti-folder') }); }
		return this.places.get(id);
	}
	// The parts of a line: [what it is, its words, the tag or the icon itself]
	pieces(segments) {
		const { data } = this.plugin, out = [], name = (v) => { const guid = v?.guid || v; return v?.title || data.getRecord(guid)?.getName() || this.plugin.collection(guid)?.getName() || '(link)'; };
		for (const { type, text: v } of segments || []) {
			try {
				if (type === 'hashtag') out.push(['tag', dvTagName(v), dvBare(v).toLowerCase()]);
				else if (type === 'ref') out.push(['ref', name(v)]);
				else if (type === 'linkobj') out.push(['ref', v.title || v.link || '']);
				else if (type === 'link') out.push(['ref', v.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '')]);
				else if (type === 'datetime') out.push(['date', dvDate(new DateTime(v))]);
				else if (type === 'mention') { const u = data.getActiveUsers().find((x) => x.guid === v); if (u) out.push(['date', '@' + u.getDisplayName()]); }
				else if (type === 'icon') out.push(['icon', '', v]);
				else if (typeof v === 'string') out.push([type, v]);
			} catch (e) {}
		}
		return out;
	}
	// The lines under a line with the tag belong to it, as in Capacities. The search doesn't give those, so we ask for them, once for every line, and only for what is drawn.
	async deepen(list) {
		await Promise.all(list.filter((h) => !h.under).map(async (h) => {
			let down = []; try { down = (await h.li.getTreeContext()).descendants || []; } catch (e) {}
			const deep = new Map([[h.id, 0]]), count = new Map(), out = [];
			for (const x of down) {
				const at = (deep.get(x.parent_guid) || 0) + 1; deep.set(x.guid, at); if (dvConf(x.props?.[DV.LABEL])) continue;
				const say = this.pieces(x.segments), n = x.type === 'olist' ? (count.get(x.parent_guid) || 0) + 1 : 0; count.set(x.parent_guid, n);
				if (say.length || this.isPicture(x)) out.push({ li: x, say, at, n });
			}
			h.under = out; this.kept.set(h.id, out);
		}));
	}
	isPicture(x) { return x.type === 'image' && !!x.props?.fileguid; }
	alone(h) { return !h.li || (!h.words && !h.under?.length && !this.isPicture(h.li)); }		// only the tag, and nothing under it: then it says something about the whole page
	findable(h) { return h.find || (h.find = [h.words, h.page, h.where.name, ...[h, ...(h.under || [])].flatMap((x) => [x.say.map((y) => y[1]).join(''), ...x.say.filter((y) => y[0] === 'tag').map((y) => '#' + y[2])])].join('\n').toLowerCase()); }
	asked() { return (this.savedViewQuery + ' ' + this.words).toLowerCase().split(/\s+/).filter(Boolean); }
	pick() {
		const words = this.asked(), list = this.all.filter((h) => words.every((w) => this.findable(h).includes(w))), names = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
		return list.sort(this.order(this.sort[0] === '-' ? -1 : 1, names.compare));
	}
	order(way, names) { return /Page/.test(this.sort) ? (x, y) => names(x.key, y.key) * way || y.at - x.at : (x, y) => (x.at - y.at) * way; }

	// Which group something belongs to: [what we save, its name, its icon]. A board always has columns: without a choice of yours, those are the collections.
	kind() { return this.by || (this.view === 'board' ? 'collection' : ''); }
	group(h, by = this.kind()) {
		if (by === 'page') return [h.rec.guid, h.page, h.icon];
		if (by === 'collection') return [h.where.id, h.where.name, h.where.icon];
		const s = by && (h.li?.getTaskStatus?.() ?? 'none task'); return !by ? ['', null] : DV_STATES[s === 'none task' ? 'none' : this.closed(s) ? 'done' : 'todo'];
	}
	closed(s) { return s === 'done' || s === 'canceled'; }
	// The list in its groups, and what is drawn of each. Together that is not more than this.part, and every open group gets a fair part of it. rest = what waits for "Show 60 more".
	cut(list) {
		const by = this.kind(), all = new Map(), names = (x, y) => x.name.localeCompare(y.name), order = Object.keys(DV_STATES);
		for (const h of list) { const [key, name, icon] = this.group(h, by); if (!all.has(key)) all.set(key, { key, name, icon, all: [], n: 0, shut: this.view !== 'board' && this.shut.has(key) }); all.get(key).all.push(h); }
		const groups = [...all.values()], open = groups.filter((g) => !g.shut); if (by === 'collection') groups.sort(names); else if (by === 'done') groups.sort((x, y) => order.indexOf(x.key) - order.indexOf(y.key));		// pages: in the order of the list, so the one with the newest line is on top
		let left = this.part;
		for (const most of [Math.max(5, Math.ceil(left / (open.length || 1))), Infinity]) for (const g of groups) { if (g.shut) continue; const n = Math.min(g.all.length, most, g.n + left); left -= n - g.n; g.n = n; }
		for (const g of groups) g.some = g.all.slice(0, g.n);
		const end = groups.findIndex((g) => !g.shut && !g.n), rest = open.reduce((sum, g) => sum + g.all.length - g.n, 0);
		return { groups: end < 0 ? groups : groups.slice(0, end), rest };
	}
	// A click on the name of a group. That is saved in the block, so it is folded on your phone too. Groups that are not there any more are forgotten.
	turnGroup(key) {
		const shut = new Set(this.shut), there = new Set(this.all.map((h) => this.group(h)[0])); if (!shut.delete(key)) shut.add(key);
		const now = [...shut].filter((k) => there.has(k)); this.keep({ shut: now.length ? now : undefined });
	}

	keep(part) { this.plugin.saveView(this.block, part, 800); }

	// Something changed in a line or a page. Is it one that you see here, or did it just get this tag? Then we look again, a moment after the last change.
	news(name, e, segments) {
		const mine = [e.lineItemGuid || e.recordGuid, e.parentGuid].filter((x) => x && this.home.has(x));
		for (const x of mine) this.kept.delete(this.home.get(x));
		if (mine.length || name === 'undeleted' || e.trashed === false || segments?.some((s) => s.type === 'hashtag' && dvBare(s.text).toLowerCase() === this.low) || (!e.lineItemGuid && e.properties && JSON.stringify(e.properties).toLowerCase().includes(this.low))) this.soon();
	}
	soon(ms = Math.max(600, this.cost * 4)) { this.stale = true; clearTimeout(this.timer); this.timer = this.plugin.later(() => this.wake(), ms); }
	async wake() { if (this.stale && !this.off && this.block.near && this.plugin.pagesOf(this.block).includes(this) && (await this.read())) this.draw(); }		// out of sight? Then when it comes into sight (see settleNow)

	// ── drawing ──
	async prepare() { await this.deepen(this.asked().length ? this.all : this.cut(this.pick()).groups.flatMap((g) => g.some)); return this.pick(); }
	async draw() {
		const turn = ++this.drawn, list = await this.prepare();
		if (!this.off && this.ready && turn === this.drawn) this.paint(list);
	}
	paint(list) {
		const { plugin, block: b, slot } = this, { groups, rest } = this.cut(list), some = groups.flatMap((g) => g.some);
		if (some.some((h) => !h.under)) return void this.draw();		// changed while we were reading: then first what is under these lines
		for (const x of this.tabs) { const on = x.dataset.view === this.view; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', String(on)); }
		this.funnel.style.display = this.savedViewQuery ? '' : 'none'; this.sorter.classList.toggle('dv-used', this.sort !== Object.keys(this.sorts)[0]); this.sorter.title = 'Sort: ' + this.sorts[this.sort][0].toLowerCase();
		this.cachedAllItems = { size: list.length }; this.pagination.nrAvailablePages = rest ? 2 : 1;
		this.track();
		// Nothing new? Then what is on the screen stays as it is.
		const sign = JSON.stringify([this.view, this.arr, this.by, rest, this.all.length > 0, this.cols(), groups.map((g) => [g.key, g.name, g.icon, g.color, g.shut, g.all.length]), some.map((h) => this.print(h))]);
		if (sign === this.sign) return plugin.count(b);
		this.sign = sign; this.shown = new Map(some.map((h) => [h.id, h])); this.walls = []; this.columns = this.cols();
		const now = slot.contains(document.activeElement) ? document.activeElement.dataset : {}, at = ['hit', 'group'].find((x) => now[x] !== undefined), out = [];
		out.push(...(groups.length ? this[this.view](groups) : [dvEl('div', 'dv-none', this.all.length ? 'Nothing matches.' : this.none())]));
		if (rest) { const x = dvEl('button', 'dv-60', 'Show ' + Math.min(rest, DV.PART) + ' more'), row = dvEl('div', 'dv-next'); x.type = 'button'; plugin.shield(x, () => { this.part += DV.PART; this.draw(); }); row.append(x); out.push(row); }
		this.page.replaceChildren(...out, ...this.tail()); this.level();
		if (at) slot.querySelector(`[data-${at}="${CSS.escape(now[at])}"]`)?.focus({ preventScroll: true });
		plugin.count(b); plugin.wide(b);
	}
	none() { return 'Nothing has #' + this.tag + ' yet.'; }
	tail() { return []; }
	track() { this.home.clear(); for (const h of this.all) { this.home.set(h.rec.guid, h.id); for (const x of [h, ...(h.under || [])]) if (x.li) this.home.set(x.li.guid, h.id); } }
	print(h) { return [h.at, h.page, h.icon, h.where.name, [h, ...(h.under || [])].map(({ li, say, at }) => [li?.guid, li?.type, li?.props?.done, li?.props?.fileguid, at, say])]; }		// everything you see of one: is this the same, then nothing is drawn again
	cols() { const w = this.slot.clientWidth - 32; return this.view !== 'wall' ? 1 : w > 0 ? Math.max(1, Math.min(6, Math.floor((w + 12) / (DV.CARD + 12)))) : this.columns || 1; }
	fit() { if (this.ready && this.cols() !== this.columns) this.draw(); }		// the block got another width

	// The groups under each other, with their names. No groups? Then there is one, without a name.
	stack(groups, draw) { return groups.flatMap((g) => [...(g.name === null ? [] : [this.head(g)]), ...(g.shut && !g.some.length ? [] : [draw(g.some)]), ...this.more(g)]); }
	head(g) {
		const x = dvEl('button', 'dv-group'); x.type = 'button'; x.dataset.group = g.key; x.title = g.shut ? 'Unfold' : 'Fold'; x.setAttribute('aria-expanded', String(!g.shut));
		x.append(dvEl('i', 'ti ti-chevron-down'), dvEl('b', '', g.name), dvEl('span', '', g.all.length)); this.plugin.shield(x, () => this.turnGroup(g.key, x)); return x;
	}
	more(g) { return g.name === null || g.shut || g.n === g.all.length ? [] : [dvEl('div', 'dv-side dv-rest', `+ ${g.all.length - g.n} more`)]; }
	// Where it is from: the page, or the collection of a whole page. Not when that is the name of the group already.
	from(h) { const alone = this.alone(h); return this.by === (alone ? 'collection' : 'page') ? '' : alone ? h.where.name : h.page; }

	wall(groups) {
		return this.stack(groups, (list) => { const box = dvEl('div', 'dv-wall'), cols = Array.from({ length: this.columns }, () => dvEl('div')); box.append(...cols); cols[0].append(...list.map((h) => this.card(h))); this.walls.push(cols); return box; });
	}
	// Every card goes to the column with the most room. So from left to right you still see the first ones on top. (First we look how high they all are, and then they move: that is faster.)
	level() {
		for (const [cols, cards, high] of this.walls.map((cols) => { const cards = [...cols[0].children]; return [cols, cards, cards.map((x) => x.offsetHeight + 12)]; })) { const used = Array(cols.length).fill(0); cards.forEach((x, i) => { const c = used.indexOf(Math.min(...used)); used[c] += high[i]; if (c) cols[c].append(x); }); }
	}
	card(h) {
		const x = this.link('div', 'dv-card', h), alone = this.alone(h), from = this.from(h);
		if (from) { const head = dvEl('div', 'dv-from'); head.append(dvEl('i', 'ti ' + (alone ? h.where.icon : h.icon)), dvEl('span', '', from)); x.append(head); }
		if (!alone) x.append(...this.text(h)); else { x.append(dvEl('div', 'dv-title', h.page)); const pic = this.banner(h.rec); if (pic) x.append(pic); if (h.say.length) x.append(this.line(h.li, h.say)); }
		return x;
	}
	// No icon of the page here: next to a checkbox that is one too many, and the name of the page is on the right.
	list(groups) {
		return this.stack(groups, (list) => { const box = dvEl('div', 'dv-list'); for (const h of list) { const x = this.link('div', 'dv-row', h); x.append(...this.row(h)); box.append(x); } return box; });
	}
	row(h) { const from = this.from(h); return [this.short(h), ...(from ? [dvEl('span', 'dv-side', from)] : [])]; }
	// One table, also with groups, so the columns stay in line.
	table(groups) {
		const box = dvEl('table', 'dv-table'), top = dvEl('thead'), head = dvEl('tr'), wide = (cls, x) => { const tr = dvEl('tr', cls), td = dvEl('td'); td.colSpan = this.titles.length; td.append(x); tr.append(td); return tr; };
		for (const [name, icon] of this.titles) { const th = dvEl('th'); if (name) th.append(dvEl('i', 'ti ' + icon), name); else th.setAttribute('aria-label', 'Line'); head.append(th); }		// the first column is the line itself: you can see that, so it has no title
		top.append(head); box.append(top);
		for (const g of groups) {
			const body = dvEl('tbody'); if (g.name !== null) body.append(wide('dv-band', this.head(g)));
			for (const h of g.some) { const tr = this.link('tr', '', h); for (const x of this.cells(h)) { const td = dvEl('td'); td.append(x); tr.append(td); } body.append(tr); }
			body.append(...this.more(g).map((x) => wide('dv-over', x))); box.append(body);
		}
		return [box];
	}
	get titles() { return [[], ['Page', 'ti-file-text'], ['Collection', 'ti-folder'], ['Modified', 'ti-clock']]; }
	cells(h) { return [this.short(h), h.page, h.where.name, dvAgo(h.at)]; }
	board(groups) {
		const box = dvEl('div', 'dv-board');
		for (const g of groups) {
			const col = dvEl('section'), head = dvEl('header'); head.append(dvEl('i', 'ti ' + g.icon), dvEl('b', '', g.name), dvEl('span', '', g.all.length)); col.append(head);
			for (const h of g.some) { const x = this.link('div', 'dv-card', h), from = this.from(h), alone = this.alone(h); x.append(alone ? dvEl('div', 'dv-title', h.page) : this.short(h)); if (from && !(alone && this.kind() === 'collection')) x.append(dvEl('div', 'dv-side', from)); col.append(x); }
			col.append(...this.more(g)); box.append(col);
		}
		return [box];
	}
	link(tag, cls, h) { const x = dvEl(tag, (cls + ' dv-hit').trim()); x.dataset.hit = h.id; x.tabIndex = 0; if (tag !== 'tr') x.setAttribute('role', 'link'); return x; }
	// In one or a few lines: the words, without this tag because you know that already. No words? Then what stands under it, or the name of the page.
	short(h) {
		const x = dvEl('div', 'dv-words'), alone = this.alone(h), from = h.words || alone ? h : h.under.find((y) => y.say.length) || h;
		if (!alone) { this.mark(x, from.li); x.append(this.say(from.say, true)); }
		if (!x.textContent.trim()) x.append(alone ? h.page : 'Picture');
		return x;
	}
	// On the wall: the whole text, the lines under it, and the first picture.
	text(h) {
		const out = [], more = h.under.length - DV.DEEP; let pic = null;
		const add = ({ li, say, at, n }) => { if (say.length) out.push(this.line(li, say, at, n)); if (!pic && this.isPicture(li)) out.push(pic = this.picture({ key: li.props.fileguid, get: () => li.getBlob() })); };
		add({ li: h.li, say: h.say }); h.under.slice(0, DV.DEEP).forEach(add);
		if (more > 0) out.push(dvEl('div', 'dv-side', `+ ${more} more`));
		return out;
	}
	line(li, say, at = 0, n = 0) {
		const x = dvEl('div', 'dv-words'); if (li.type === 'heading') x.classList.add('dv-title');
		if (at) { x.style.setProperty('--at', at - 1); if (/list$/.test(li.type)) x.dataset.dot = n ? n + '.' : '\u2022'; }
		this.mark(x, li); x.append(this.say(say)); return x;
	}
	mark(x, li) { if (li?.type !== 'task') return; const s = li.getTaskStatus?.(), done = this.closed(s); x.classList.toggle('dv-done', done); x.append(dvEl('i', 'ti ' + (!done ? 'ti-square' : s === 'done' ? 'ti-square-check' : 'ti-x'))); }
	say(list, short) {
		const box = document.createDocumentFragment();
		for (const [kind, words, raw] of list) {
			if (kind === 'text') box.append(words);
			else if (kind === 'icon') box.append(dvEl('i', 'ti ' + dvIcon(raw)));
			else if (kind === 'date') box.append(dvEl('span', 'dv-date', words.replace(/(?<!\u2013) /g, '\u00a0')));		// a date stays in one piece ("from \u2013 to" may go to the next line after the dash)
			else if (kind !== 'tag') box.append(dvEl({ bold: 'b', italic: 'em', code: 'code' }[kind] || 'span', 'dv-' + kind, words));
			else if (!short || raw !== this.low) { const x = dvEl('span', 'dv-tag', words); x.title = '#' + raw; box.append(x); }
		}
		return box;
	}
	picture({ key, get, url }) {
		const box = dvEl('div', 'dv-pic'), img = dvEl('img'); img.alt = ''; img.draggable = false; img.decoding = 'async'; img.onerror = () => box.remove(); box.append(img);
		if (url) { img.referrerPolicy = 'no-referrer'; img.src = url; } else this.plugin.picture(key, get).then((x) => { if (x) img.src = x; else box.remove(); });
		return box;
	}
	// The picture on top of a page. (Not page.getBanner(): without one of its own, that gives the one of the whole collection.)
	banner(rec) {
		try {
			const p = rec.prop('banner'), f = p?.file(); if (!f || f.error) return null;
			if (f.imgUrl) return /^(https?:\/\/|data:image\/)/i.test(f.imgUrl) ? this.picture({ url: f.imgUrl }) : null;
			return f.guid ? this.picture({ key: f.guid, get: () => p.fileBlob() }) : null;
		} catch (e) { return null; }
	}

	listen() {
		const { slot, plugin } = this, open = (ev, aside) => { const h = this.shown.get(ev.target.closest?.('[data-hit]')?.dataset.hit); if (!h) return; ev.preventDefault(); ev.stopPropagation(); this.go(h, aside); };
		slot.addEventListener('click', (ev) => open(ev, ev.ctrlKey || ev.metaKey));
		slot.addEventListener('mousedown', (ev) => { if (ev.button === 1) ev.preventDefault(); }); slot.addEventListener('auxclick', (ev) => { if (ev.button === 1) open(ev, true); });
		slot.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') open(ev, ev.ctrlKey || ev.metaKey); });
		slot.addEventListener('scroll', () => { if (slot.scrollTop) slot.scrollTop = 0; });		// only sideways
	}
	go(h, aside) { this.plugin.openHit(this.block, h, aside); }
	giveBack() { this.off = true; this.ready = false; clearTimeout(this.timer); clearTimeout(this.wait); this.slot.remove(); }
}

// ───────────── all tags, in groups that you make ─────────────
//
// The same page as for one tag, only with tags in it instead of lines. The list of tags comes from Thymer. How often each one is used comes from one search for all of them
// together ("#a || #b || ..."), because then Thymer goes through your notes once and not once for every tag. The tags are there at once, the numbers a moment later.
// The tags are always small labels (the wall), so there are no views to choose from. Is a tag open? Then this page stands above its lines, and that tag has a line around it (on).
// The pencil opens a row of buttons (the desk) to put tags in groups. Every click there is saved in the block right away, there is nothing to lose.
class TagsPage extends TagPage {
	get looks() { return {}; }
	get sorts() { return DV_TAGSORTS; }
	get hint() { return 'A tag or a group'; }
	set(conf) { super.set(conf); this.by = ''; Object.assign(this, dvSets(conf)); }
	take(conf) { this.set(conf); this.draw(); }

	// ── reading ──
	async read() {
		const { plugin } = this, turn = ++this.turn; this.stale = false;
		const all = await plugin.tags(plugin.data.getRecord(this.block.page?.note)); if (this.off || turn !== this.turn) return true;
		this.all = all.map((tag) => ({ id: tag.toLowerCase(), tag, name: dvTagName(tag), n: null, color: '', under: [] })); this.number();
		if (all.length) this.tally(turn); else if (Date.now() - plugin.began < 25000) this.soon(2000);
		return true;
	}
	number() { if (this.counts) for (const t of this.all) t.n = this.counts.get(t.id) || 0; }
	// How often is each one used? The same as what you see when you open it: the lines that have it, and the pages that have it in a property. Lines of our own blocks don't count.
	async tally(turn) {
		const { plugin } = this, began = performance.now(), n = new Map(), add = (tags) => { for (const t of tags) n.set(t, (n.get(t) || 0) + 1); }; let got = null;
		try { got = await plugin.data.searchByQuery(this.all.map((t) => '#' + t.tag).join(' || '), DV.COUNT); } catch (e) { console.warn('[Dynamic Views]', e); }
		if (this.off || turn !== this.turn) return; this.cost = performance.now() - began;
		if (!got || got.error) { if (Date.now() - plugin.began < 25000) this.soon(2000); return; }		// then without numbers
		this.home.clear();
		for (const li of got.lines || []) { const tags = this.inLine(li.segments); this.home.set(li.guid, tags.join()); if (dvConf(li.props?.[DV.LABEL])?.from !== 'tag') add(tags); }
		const props = new Map();
		for (const rec of got.records || []) { const tags = this.onPage(rec, props); this.home.set(rec.guid, tags.join()); add(tags); }
		// A truncated search gives lower bounds, never proof that a tag is unused.
		this.partial = (got.lines?.length || 0) + (got.records?.length || 0) >= DV.COUNT || !!(got.hasMore || got.truncated);
		this.counts = n; this.number(); this.draw();
	}
	inLine(segments) { return [...new Set((segments || []).filter((s) => s.type === 'hashtag').map((s) => dvBare(s.text).toLowerCase()))].sort(); }
	onPage(rec, props) {
		try {
			const from = rec._getPlugin(); if (!props.has(from)) props.set(from, (from.getConfiguration().fields || []).filter((f) => f.type === 'hashtag').map((f) => f.id));
			return [...new Set(props.get(from).flatMap((id) => rec.prop(id)?.texts() || []).map((x) => dvBare(x).toLowerCase()))];
		} catch (e) { return []; }
	}
	track() {}		// (tally does that)
	// Did a line get a tag, or lose one? Or did something change on a page? Then we count again, a moment after the last change.
	news(name, e, segments) {
		const had = this.home.get(e.lineItemGuid) || '';
		if (e.lineItemGuid ? name === 'undeleted' || (name === 'deleted' ? !!had : !!segments && this.inLine(segments).join() !== had) : e.trashed != null || e.properties) this.soon();
	}

	// ── what goes where ──
	kind() { return null; }		// no "Group by": the groups are yours
	group(t) { const g = this.sets.find((x) => x.tags.includes(t.id)); return g ? [g.name, g.name] : ['', 'No group']; }
	findable(t) { return [t.name, '#' + t.tag, this.group(t)[1]].join('\n').toLowerCase(); }
	order(way, names) { return /Used/.test(this.sort) ? (x, y) => (x.n - y.n) * way || names(x.name, y.name) : (x, y) => names(x.name, y.name) * way || names(x.tag, y.tag); }
	async prepare() { return this.pick(); }
	cut(list) {
		const all = this.sets.map((g) => ({ key: g.name, name: g.name, color: g.color, all: [] })), by = new Map(this.sets.flatMap((g, i) => g.tags.map((t) => [t, all[i]])));
		all.push({ key: '', name: (this.arr ? all.length : this.all.some((t) => by.has(t.id))) ? 'No group' : null, color: '', all: [] });		// none of your tags is in a group? Then there are no names above them
		for (const t of list) { const g = by.get(t.id) || all[all.length - 1]; t.color = g.color; g.all.push(t); }
		for (const g of all) { g.n = g.all.length; g.shut = !this.arr && g.name !== null && this.shut.has(g.key); g.some = g.shut ? g.all.filter((t) => t.id === this.on) : g.all; }		// the tag that is open you see in a folded group too
		return { groups: all.filter((g) => g.n || (this.arr && g.key && !this.asked().length)), rest: 0 };		// a group with only tags that you don't use any more: you see it only while you make groups
	}

	// ── drawing ──
	none() { return 'You have no tags yet. Type one in a note, for example #ideas.'; }
	print(t) { return [t.id, t.tag, t.n, this.partial, t.color, this.faces[t.id], this.arr ? this.chosen.has(t.id) : t.id === this.on]; }
	cols() { return 1; }
	// Nothing in groups yet? Then you see what you can do.
	tail() {
		if (this.arr || this.on || !this.all.length || this.sets.length || Object.keys(this.faces).length) return [];
		const x = dvEl('button', 'dv-60', 'Put them in groups'), row = dvEl('div', 'dv-next'); x.type = 'button'; x.prepend(dvEl('i', 'ti ti-pencil')); this.plugin.shield(x, () => this.arrange(true)); row.append(x); return [row];
	}
	chip(t) {
		const x = this.link('div', 'dv-chip', t), face = this.faces[t.id], n = t.n === null ? '' : this.partial ? (t.n ? t.n + '+' : '…') : String(t.n); if (t.color) x.classList.add('dv-c-' + t.color); x.title = '#' + t.tag + (this.partial ? ' — Partial count. Open this tag to see its results.' : '');
		x.setAttribute('role', 'button'); x.setAttribute('aria-pressed', String(this.arr ? this.chosen.has(t.id) : t.id === this.on));
		x.append(...(face ? [dvEl('span', '', face)] : []), dvEl('b', '', t.name), ...(n ? [dvEl('span', 'dv-used-n', n)] : [])); return x;
	}
	wall(groups) {
		return this.stack(groups, (list) => {
			const box = dvEl('div', 'dv-chips'); if (!list.length) box.append(dvEl('span', 'dv-side', 'You don\'t use these tags any more.'));
			box.append(...list.map((t) => this.chip(t))); return box;
		});
	}
	// While you make groups, the name of a group opens what you can do with it.
	head(g) {
		const x = super.head(g); if (!this.arr) return x;
		x.replaceChildren(dvEl('i', 'dv-dot' + (g.color ? ' dv-c-' + g.color : '')), dvEl('b', '', g.name), dvEl('span', '', g.all.length), ...(g.key ? [dvEl('i', 'ti ti-dots')] : [])); x.classList.add('dv-own-group');
		x.removeAttribute('aria-expanded'); x.title = g.key ? 'Name, color and place of this group' : ''; if (!g.key) x.disabled = true; return x;
	}
	keep(part) { this.plugin.save(this.block.guid, part, 800); }		// (not in the page of the tag that is open)
	paint(list) { super.paint(list); if (this.block.top === this && !this.all.some((t) => t.id === this.on)) this.plugin.goTag(this.block, null); }		// that tag doesn't exist any more
	turnGroup(key, x) { if (!this.arr) super.turnGroup(key); else if (key) this.groupTools(key, x); }

	// ── making groups ──
	makeBar() {
		super.makeBar(); const desk = this.desk = dvEl('div', 'dv-desk'); desk.hidden = true; desk.setAttribute('role', 'group'); desk.setAttribute('aria-label', 'Groups, colors and emoji');
		this.pencil = this.button('dv-edit', 'ti-pencil', 'Groups, colors and emoji', () => this.arrange(!this.arr)); this.sorter.after(this.pencil); this.node.append(desk);
		for (const n of ['keyup', 'keypress', 'beforeinput', 'input', 'paste', 'copy', 'cut']) desk.addEventListener(n, (ev) => ev.stopPropagation());		// (see the search box)
	}
	go(t) { if (!this.arr) return this.plugin.goTag(this.block, t); if (!this.chosen.delete(t.id)) this.chosen.add(t.id); this.step(''); this.draw(); }
	arrange(on) {
		this.arr = on; this.chosen.clear(); this.pencil.classList.toggle('dv-on', on); this.pencil.setAttribute('aria-pressed', String(on)); this.step('');
		this.draw().then(() => { if (!this.off) this.plugin.setHigh(this.block); });
	}
	step(ask, which = '') { this.ask = ask; this.which = which; this.drawDesk(); }
	// The row of buttons. ask = what you are doing: '' (choosing tags), group, new, rename or emoji.
	drawDesk() {
		const { desk, plugin, ask, sets, chosen } = this, n = chosen.size, out = []; desk.hidden = !this.arr; if (!this.arr) return void desk.replaceChildren();
		const tip = (text) => out.push(dvEl('span', 'dv-tip', text)), button = (text, icon, act, cls = '', to = out) => { const x = dvEl('button', cls); x.type = 'button'; if (icon) x.append(icon.startsWith('ti-') ? dvEl('i', 'ti ' + icon) : dvEl('span', 'dv-dot dv-c-' + icon)); x.append(text); plugin.shield(x, act); to.push(x); return x; };
		const back = () => button('Back', 'ti-arrow-left', () => this.step(''), 'dv-end'), field = (hint, value, save) => { const x = dvEl('input', 'dv-box'); x.type = 'text'; x.placeholder = hint; x.value = value; x.autocomplete = 'off'; x.spellcheck = false; x.setAttribute('aria-label', hint); x.addEventListener('keydown', (ev) => { if (ev.isComposing || !/^(Enter|Escape)$/.test(ev.key)) return; ev.preventDefault(); ev.stopPropagation(); if (ev.key === 'Enter') save(x.value); else this.step(''); }); out.push(x); return x; };
		let box = null;
		if (ask === 'group') {
			tip('Put in:'); for (const g of sets) button(g.name, g.color || 'ti-folder', () => this.put(g.name));
			if ([...chosen].some((t) => this.group({ id: t })[0])) button('No group', 'ti-x', () => this.put(''));
			button('New group', 'ti-plus', () => this.step('new')); back();
		} else if (ask === 'new' || ask === 'rename') {
			const save = (text) => (ask === 'new' ? this.put(text, true) : this.rename(this.which, text)); box = field('Name of the group', this.which, save); button('Save', 'ti-check', () => save(box.value), 'dv-strong'); back();
		} else if (ask === 'emoji') {
			const grid = dvEl('div', 'dv-emoji'), all = []; for (const e of DV_EMOJI) button(e, '', () => this.face(e), '', all).setAttribute('aria-label', 'Emoji ' + e); grid.append(...all); out.push(grid);
			const own = field('Or type one here', '', (text) => this.face(dvEmoji(text), true)); own.addEventListener('input', (ev) => { const e = !ev.isComposing && dvEmoji(own.value); if (e) this.face(e); });
			if ([...chosen].some((t) => this.faces[t])) button('No emoji', 'ti-x', () => this.face('')); back();
		} else {
			tip(n ? n + ' chosen' : 'Click the tags that belong together.' + (sets.length ? ' Click the name of a group for its color.' : ''));
			if (n) { button('Put in a group', 'ti-folder', () => this.step(sets.length ? 'group' : 'new')); button('Emoji', 'ti-mood-happy', () => this.step('emoji')); button('None', 'ti-x', () => { chosen.clear(); this.step(''); this.draw(); }).title = 'Choose none of them'; }
			button('Done', 'ti-check', () => this.arrange(false), 'dv-strong dv-end');
		}
		desk.replaceChildren(...out); if (box) { box.focus({ preventScroll: true }); box.select(); }
	}
	// Every change goes through here: on the screen at once, and saved in the block. said = a change that you may want to take back.
	edit(fn, said, undo) {
		const { plugin, block: b } = this, conf = [...plugin.blocks.values()].find((x) => x.guid === b.guid)?.conf || b.conf, { sets, faces } = dvSets(conf), now = structuredClone({ groups: sets, emoji: faces, shut: Array.isArray(conf.shut) ? conf.shut : [] }), some = (x) => (Object.keys(x).length ? x : undefined); fn(now); this.chosen.clear();
		const groups = now.groups.filter((g) => g.tags.length), shut = now.shut.filter((k) => groups.some((g) => !k || g.name === k));		// the last tag out of a group: then the group goes too
		plugin.save(b.guid, { groups: some(groups), emoji: some(now.emoji), shut: some(shut) }, 300); this.step(''); this.draw();
		if (said) { const t = plugin.toast(said, { autoDestroyTime: 9000, primaryLabel: 'Undo', onPrimary: () => { try { t?.destroy(); } catch (e) {} this.edit(undo); } }); }
	}
	named(text) { return String(text || '').trim().replace(/\s+/g, ' ').slice(0, 60); }
	// The tags you chose go to this group. '' = to no group. A new group gets a color that you don't use yet.
	put(text, made) {
		const name = this.named(text), tags = [...this.chosen]; if (made && !name) return void this.desk.querySelector('input')?.focus({ preventScroll: true });
		this.edit((now) => {
			for (const g of now.groups) g.tags = g.tags.filter((t) => !tags.includes(t)); if (!name) return;
			let g = now.groups.find((x) => x.name.toLowerCase() === name.toLowerCase());		// a new one with the name of an old one is the old one
			if (!g) now.groups.push(g = { name, color: DV_COLORS.find((c) => !now.groups.some((x) => x.color === c)) || DV_COLORS[now.groups.length % DV_COLORS.length], tags: [] });
			g.tags.push(...tags);
		});
	}
	face(e, typed) { const tags = [...this.chosen]; if (typed && !e) return void this.plugin.toast('That is not an emoji. On Windows, the keys Windows and . open a list of them.'); this.edit((now) => { for (const t of tags) if (e) Object.defineProperty(now.emoji, t, { value: e, enumerable: true, configurable: true, writable: true }); else delete now.emoji[t]; }); }
	rename(old, text) {
		const name = this.named(text); if (!name) return void this.desk.querySelector('input')?.focus({ preventScroll: true });
		if (this.sets.some((g) => g.name !== old && g.name.toLowerCase() === name.toLowerCase())) return void this.plugin.toast(`You already have a group "${name}".`);
		this.edit((now) => { const g = now.groups.find((x) => x.name === old); if (g) g.name = name; now.shut = now.shut.map((k) => (k === old ? name : k)); });
	}
	groupTools(key, x) {
		const { sets, plugin } = this, i = sets.findIndex((g) => g.name === key), g = sets[i]; if (!g) return;
		const color = (c) => { const dot = dvEl('span', 'dv-dot' + (c ? ' dv-c-' + c : '')); if (c === g.color) dot.append(dvEl('i', 'ti ti-check')); return [dot, c || 'no color', () => this.edit((now) => { now.groups[i].color = c; }), c === g.color]; };
		const move = (by) => () => this.edit((now) => { now.groups.splice(i + by, 0, ...now.groups.splice(i, 1)); });
		plugin.menu(x, [g.name, { grid: [...DV_COLORS, ''].map(color) }, null, ['Rename', 'ti-pencil', () => this.step('rename', key)], i > 0 && ['Move up', 'ti-arrow-up', move(-1)], i < sets.length - 1 && ['Move down', 'ti-arrow-down', move(1)], null,
			['Remove group', 'ti-trash', () => this.edit((now) => { now.groups.splice(i, 1); }, `The group "${key}" is gone. Its tags are still there.`,
				(now) => { if (!now.groups.some((x) => x.name.toLowerCase() === key.toLowerCase())) now.groups.splice(i, 0, { ...g, tags: g.tags.filter((t) => !now.groups.some((x) => x.tags.includes(t))) }); })]]);
	}
}

// ───────────── the plugin ─────────────
class Plugin extends AppPlugin {
	onLoad() {
		try { if (window.__dynamicViews && window.__dynamicViews !== this) window.__dynamicViews.stop(); } catch (e) {}
		window.__dynamicViews = this;
		this.started = true; this.off = false;
		this.undo = [];					// what to take back when the plugin stops
		this.pages = new Map();			// panel -> { id, slot, note, lines: line -> what its label says }
		this.known = new Map();			// note -> its lines with a block, so they are back at once when you open it again
		this.blocks = new Map();		// line + panel -> the block that is on screen there
		this.toSave = new Map(); this.saving = Promise.resolve();
		this.wrote = new Map();			// only the exact pre-write snapshot may be stale while a write is in flight
		this.soon = new Map();
		this.lineRevision = 0;
		this.links = new Map();			// line -> the tab that its link goes to: the one the block was made from
		this.same = new Map();			// a copied tab -> the one it was made from
		this.changing = Promise.resolve(); this.tending = new Map(); this.tried = new Map();
		this.caret = null;				// the line your cursor was in last
		this.pop = null;				// our menu, when it is open
		this.needs = new Map();			// line -> how high its notes were, so a block doesn't jump when it opens again
		this.holds = new Map();			// panel -> the place in its note where you are, while Thymer draws that note again (see stay)
		this.last = '';					// the block you pressed on last
		this.full = new Set();			// lines that you opened all the way with "Show all". Only for now: after a restart they are short again
		this.keyed = 0;					// when you last pressed a key
		this.did = 0;					// when you last pressed a key or clicked
		this.pics = new Map();			// pictures that are saved in Thymer, as an address in memory
		this.went = new Map();			// a block with all tags -> the tag you opened in it. Only for now, so you find it back when you were in another note
		this.began = Date.now();
		this.pickLender();

		this.ui.injectCSS(DV_CSS);
		this.carets = document.getElementsByClassName('listitem-with-caret');
		const listen = (on, names, fn, how) => { for (const n of names.split(' ')) { on.addEventListener(n, fn, how); this.undo.push(() => on.removeEventListener(n, fn, how)); } };
		listen(window, 'keydown pointerdown pointerup', (e) => { if (e.type !== 'pointerup') this.did = performance.now(); this.remember(); }, true);
		listen(window, 'keydown', (e) => { this.keyed = Date.now(); this.menuKey(e); }, true);
		listen(window, 'wheel touchmove keydown pointerdown', (e) => { const b = e.target.closest?.('.dv-frame, .dv-tools, .dv-mark')?.parentNode?.dvBlock; if (b) this.last = b.guid; this.letGo(); }, { capture: true, passive: true });
		// The name of a tag. Thymer would put your cursor in the line, but here it opens something, like the name of a collection does.
		listen(window, 'pointerdown mousedown touchstart touchend click', (e) => { const line = e.target; if (!line.matches?.('.listitem[data-dv-tag] > .line-div')) return; e.stopPropagation(); if (e.type === 'mousedown' || e.type === 'click') e.preventDefault(); const b = e.type === 'click' && [...this.blocks.values()].find((x) => x.row === line.parentNode); if (b?.tag && !b.tags) this.openSearch(b); }, true);
		listen(window, 'pointerdown scroll resize', (e) => { const p = this.pop; if (p && this.phone && e.type === 'resize') return this.placeMenu(p.at, p.box); if (p && !this.copying && (e.type === 'resize' || (e.type === 'scroll' ? e.target.contains?.(p.at) : !p.box.contains(e.target) && !p.at.contains(e.target)))) this.closeMenu(); }, true);

		const on = (name, fn) => { try { const id = this.events.on(name, fn); this.undo.push(() => this.events.off(id)); } catch (e) {} };
		on('panel.navigated', (e) => {
			const id = this.lender.id(e.panel), loan = [...this.lender.loans].find((x) => x.panel && this.lender.id(x.panel) === id);
			if (loan) { if (loan.ready) this.lender.checkPlace(loan); return; }
			this.lookAtPages(); this.later(() => { this.lookAtPages(); this.again(); }, 400);
		});
		on('panel.closed', () => this.later(() => { this.lender.look(); this.lookAtPages(); this.again(); }, 60));
		for (const name of ['created', 'updated', 'moved', 'deleted', 'undeleted']) on('lineitem.' + name, (e) => this.lineChanged(name, e));
		for (const name of ['created', 'updated', 'moved']) on('record.' + name, (e) => this.tagNews(name, e));
		on('reload', () => this.stay());
		on('reload', () => { for (const b of this.blocks.values()) for (const page of this.pagesOf(b)) { page.kept.clear(); page.soon(); } });
		for (const name of ['collection.created', 'collection.updated']) on(name, () => this.later(() => { for (const b of this.blocks.values()) this.drawIcon(b); this.again(true); }, 200));

		for (const [label, icon, onSelected] of [['Insert a collection', 'ti-layout-grid', () => this.insert()], ['Insert a tag', 'ti-tag', () => this.insertTag()], ['Insert all tags', 'ti-tags', () => this.insertTags()], ['Clean up after removed blocks', 'ti-eraser', () => this.cleanUp()]]) {
			const command = this.ui.addCommandPaletteCommand({ label: 'Dynamic Views: ' + label, icon, onSelected });
			this.undo.push(() => command.remove());
		}

		// Thymer draws lines again whenever it likes. This runs before the screen is painted, so a block never flickers.
		const eyes = new MutationObserver(() => this.sweep());
		eyes.observe(document.body, { childList: true, subtree: true });
		this.undo.push(() => eyes.disconnect());
		// Focus Mode is a class on the page.
		let focus = this.lender.focusMode();
		const mode = new MutationObserver(() => { const now = this.lender.focusMode(); if (now === focus) return; focus = now; this.lender.look(); if (!now) this.later(() => this.again(), 300); });
		mode.observe(document.body, { attributes: true, attributeFilter: ['class'] });
		this.undo.push(() => mode.disconnect());
		// Only a block that is on the screen, or almost, needs its page.
		this.near = new IntersectionObserver((list) => { for (const x of list) { const b = x.target.dvBlock; if (b) b.near = x.isIntersecting; } this.settle(); }, { rootMargin: '400px 0px', scrollMargin: '400px 0px' });
		this.undo.push(() => this.near.disconnect());
		// A size changed: in the next frame we look again. (Changing sizes right here gives an error in the browser: "ResizeObserver loop".)
		this.sizes = new ResizeObserver((list) => requestAnimationFrame(() => {
			if (this.off) return;
			const moved = new Set();
			for (const { target } of list) { const b = target.dvBlock; if (!b || this.blocks.get(b.key) !== b) continue; if (target === b.frame) this.wide(b); else if (target === b.sized) this.refit(b); moved.add(b); }
			for (const b of moved) this.follow(b);
		}));
		this.undo.push(() => this.sizes.disconnect());

		this.lender.adopt();
		for (const ms of [0, 700, 2500]) this.later(() => { this.pickLender(); this.lender.adopt(); this.lookAtPages('*'); this.collections(); }, ms);
	}

	onUnload() { this.stop(); }
	stop() {
		if (!this.started || this.off) return;		// Thymer can stop a plugin before it has started
		for (const guid of [...this.toSave.keys()]) this.saveNow(guid);
		this.off = true; this.holds.clear();
		for (const fn of this.undo.splice(0).reverse()) { try { fn(); } catch (e) {} }
		this.closeList(); this.closeMenu();
		for (const b of this.blocks.values()) this.lower(b);
		this.lender.stop();
		for (const b of this.blocks.values()) this.unhang(b);
		this.blocks.clear(); this.pages.clear();
		for (const x of this.pics.values()) if (x.url) URL.revokeObjectURL(x.url); this.pics.clear();
		if (window.__dynamicViews === this) window.__dynamicViews = null;
	}

	// A borrowed page on the computer, the view itself on a phone. (Right after the start, Thymer may not know yet what it runs on.)
	pickLender() { const phone = dvPhone(); if (this.lender && phone === this.phone) return; for (const b of this.blocks.values()) this.drop(b); this.lender?.stop(); this.phone = phone; this.lender = phone ? new Planter(this) : new Lender(this); }
	later(fn, ms) { return setTimeout(() => { if (!this.off) fn(); }, ms); }
	toast(message, more) { try { return this.ui.addToaster({ title: 'Dynamic Views', message, dismissible: true, autoDestroyTime: 6000, ...more }); } catch (e) {} }
	collection(guid) { try { const c = this.data.getPluginByGuid(guid); if (!c || c.getGuid?.() !== guid) return null; this.tuneLists(c); return c; } catch (e) { return null; } }
	async collections() {
		const all = [];
		for (const get of ['getAllCollections', 'getAllDynamicCollections']) { try { all.push(...((await this.data[get]?.()) || [])); } catch (e) {} }
		if (!this.off) for (const c of all) this.tuneLists(c);
		return all;
	}
	setup(col) { try { return col.getConfiguration() || {}; } catch (e) { return {}; } }
	views(id) { return (this.setup(this.collection(id)).views || []).filter((v) => v && v.id); }		// all of them, also the hidden ones
	// The tabs that can show in a block. A tab can also be a shortcut to one page: that is not a list of notes.
	tabs(col) { return (this.setup(col).views || []).filter((v) => v && v.id && v.shown !== false && !v.single_record_guid); }

	// ───────────── which lines have a block ─────────────

	// Look at the notes that are open. which: nothing = only notes that were not open before, '*' = read them all again, or one note.
	lookAtPages(which = null) {
		if (this.off) return;
		this.able = this.lender.can();		// is there a way to show a collection here? A tag needs nothing
		const open = new Set();
		for (const panel of this.lender.panels()) {
			const id = this.lender.id(panel); if (!id || this.lender.inner(panel)?.srEmbedded) continue;		// in a page that is borrowed itself: only the link
			let note = null; try { note = panel.getActiveRecord(); } catch (e) {}
			const slot = note && this.lender.slotOf(panel); if (!slot) continue;
			open.add(id);
			let page = this.pages.get(id); const same = page?.note === note.guid;
			if (!same) this.pages.set(id, page = { id, slot, note: note.guid, lines: this.known.get(note.guid) || new Map(), turn: 0 });
			page.slot = slot;
			if (!same || which === '*' || which === note.guid) this.readPage(page, note);
		}
		for (const id of [...this.pages.keys()]) if (!open.has(id)) this.pages.delete(id);
		this.sweep();
	}
	async readPage(page, note) {
		const turn = ++page.turn, lines = new Map(); let all = null;
		try { all = await note.getLineItems(false); } catch (e) {}
		if (!all || this.off || page.turn !== turn || this.pages.get(page.id) !== page) return;
		for (const li of all) { const conf = this.confOf(li); if (conf) lines.set(li.guid, conf); }
		page.lines = lines; if (lines.size) this.known.set(page.note, lines); else this.known.delete(page.note);
		this.sweep();
		for (const b of this.blocks.values()) if (!b.gone && b.page === page) this.indent(b);
		// A folded or off-screen duplicate must not depend on the original until its first opening.
		for (const [guid, conf] of lines) if (conf.v === 2 && this.foreign(guid, conf)) this.tend({ guid, conf, own: true });
	}
	// A line is one of ours when it has the label, and the link or the tag is still in it.
	confOf(li, fresh = false) {
		const has = li.props?.[DV.LABEL], mine = this.wrote.get(li.guid);
		if (mine && has !== mine.before) this.wrote.delete(li.guid);
		const conf = dvConf(!fresh && mine && has === mine.before ? mine.raw : has);
		if (!conf) return null;
		if (conf.from === 'tag') {
			const tag = (li.segments || []).find((s) => s.type === 'hashtag');
			if (!tag) return null;
			conf.tag = dvBare(tag.text);
		} else if (conf.from === 'tags') {
			if (!(li.segments || []).some((s) => s.type === 'icon' && /ti-tags$/.test(s.text))) return null;
		} else {
			const link = (li.segments || []).find((s) => s.type === 'ref' && (s.text?.guid || s.text) === conf.id);
			if (!link) return null;
			if (link.text.viewId) this.links.set(li.guid, link.text.viewId);
		}
		const pending = this.toSave.get(li.guid);
		if (!pending) return conf;
		const merged = { ...conf, ...pending.part };
		// Per-tag choices share one object on the line. Preserve changes to other tags and other fields.
		if (pending.tags) {
			merged.in = { ...conf.in };
			for (const [key, edit] of pending.tags) merged.in[key] = { ...conf.in?.[key], ...edit };
		}
		return merged;
	}
	// Something changed in a line. With everything you type we only look whether it is one of ours.
	lineChanged(name, e) {
		if (name !== 'updated' || (e.metaProperties && DV.LABEL in e.metaProperties)) this.lineRevision++;
		this.tagNews(name, e);
		const note = e.recordGuid; if (!note) return;
		const ours = this.known.get(note)?.has(e.lineItemGuid) || !!(e.metaProperties && DV.LABEL in e.metaProperties) || name === 'undeleted' || (name === 'moved' && this.known.size > 0);
		if (!ours || this.soon.has(note)) return;
		this.soon.set(note, this.later(() => { this.soon.delete(note); this.lookAtPages(note); }, 80));
	}

	// A line or a page changed: the blocks with a tag see for themselves whether that is something for them.
	tagNews(name, e) {
		const all = [...this.blocks.values()].flatMap((b) => this.pagesOf(b)); if (!all.length) return;
		let segments = null; try { segments = e.hasSegments?.() ? e.getSegments() : null; } catch (x) {}
		for (const page of all) page.news(name, e, segments);
	}
	pagesOf(b) { return [b.loan, b.top].filter((x) => x?.ours); }
	// What the page with the row has to show. In a block with all tags that can be the page of one tag (see goTag).
	confNow(b, tag = b.tag) { return b.tags && tag ? { ...b.conf.in?.[tag.toLowerCase()], v: 1, from: 'tag', tag } : b.conf; }
	// And where a change of it is saved.
	saveView(b, part, wait) {
		if (!b.tags || !b.tag) return this.save(b.guid, part, wait);
		const low = b.tag.toLowerCase(), one = JSON.parse(JSON.stringify({ ...b.conf.in?.[low], ...part })); this.save(b.guid, { in: { ...b.conf.in, [low]: one } }, wait);
		const pending = this.toSave.get(b.guid), edits = pending.tags ||= new Map();
		edits.set(low, { ...edits.get(low), ...part });
	}

	// ───────────── the blocks on screen ─────────────

	rowOf(page, guid) {
		for (const row of page.slot.querySelectorAll(`.listitem[data-guid="${CSS.escape(guid)}"]`)) if (row.closest('.panel') === page.slot && !row.closest('.transclusion-container-div, .backrefs-footer')) return row;
		return null;
	}
	// Every line of ours that is on screen gets its block, and the block of a line that is gone is put away.
	sweep() {
		if (this.off || (!this.pages.size && !this.blocks.size)) return;
		const seen = new Set(); let news = false;
		for (const page of this.pages.values()) for (const [guid, conf] of page.lines) {
			if (!this.able && conf.from === 'collection') continue;
			const key = guid + '@' + page.id; let b = this.blocks.get(key);
			const row = b?.row?.isConnected && b.row.getAttribute('data-guid') === guid && page.slot.contains(b.row) ? b.row : this.rowOf(page, guid);
			if (!row) continue;		// folded away under another line, or not drawn yet
			seen.add(key);
			if (!b) { this.blocks.set(key, b = this.makeBlock(key, guid, conf)); news = true; }
			if (b.gone) { b.gone = 0; news = true; }
			b.page = page;
			if (b.conf !== conf) this.setConf(b, conf);
			if ([b.frame, b.tools, b.mark].some((x) => x.parentNode !== row)) this.hang(b, row);
			if (b.loan?.planted && !b.loan.ours && this.lender.dead(b.loan)) { this.drop(b); news = true; }
			if (b.loan?.ready && b.loan.slot.parentNode !== b.body) { b.body.replaceChildren(b.loan.slot); this.backInPlace(b); }
			this.keepBar(b);
		}
		for (const [key, b] of this.blocks) {
			if (seen.has(key)) continue;
			if (b.loan && !b.loan.ours) this.lender.park(b.loan);
			this.unhang(b);
			if (!b.gone) { b.gone = Date.now(); this.later(() => this.forget(key), 1500); }
		}
		if (news) this.settle();
		if (this.holds.size) this.keepPlace();
	}

	// ───────────── your note stays where you are ─────────────

	// When a plugin saves the settings of a collection, Thymer draws all open notes again, and scrolls to the line with your cursor. That can be
	// far from the block you just used, often it is the first line. So right before that we remember which line you see, and how far it is from the top.
	// all = every open note, because we are the ones who save. Otherwise (another device, another plugin) only the notes with a block.
	stay(all = false) {
		if (this.off) return;
		const idle = !this.holds.size, end = performance.now() + 5000;
		for (const panel of this.lender.panels()) {
			const id = this.lender.id(panel); if (!id || this.lender.inner(panel)?.srEmbedded) continue;
			const was = this.holds.get(id); if (!all && !was && !this.pages.get(id)?.lines.size) continue;
			let note = null; try { note = panel.getActiveRecord()?.guid; } catch (e) {}
			const slot = note && this.lender.slotOf(panel), page = slot && slot.querySelector('.panel-scroller-y'); if (!page) continue;
			if (was?.note === note && !was.free) { const row = was.line && this.rowOf(was, was.line); Object.assign(was, { row: row || was.row, drawn: 0, end }); continue; }		// still busy with the one before: the place stays the same
			const { top, bottom } = page.getBoundingClientRect(), sees = (x) => { const r = x.getBoundingClientRect(); return r.height > 0 && r.bottom > top + 1 && r.top < bottom; };
			let row = this.last && this.rowOf({ slot }, this.last);		// the block you just used, or else the first line that you see
			if (!row || !sees(row)) row = [...page.querySelectorAll('.listitem[data-guid]')].find((x) => x.closest('.panel') === slot && !x.closest('.transclusion-container-div, .backrefs-footer') && sees(x)) || null;
			this.holds.set(id, { panel, slot, page, note, row, line: row?.getAttribute('data-guid') || '', at: row ? row.getBoundingClientRect().top - top : 0, top: page.scrollTop, drawn: 0, free: false, end });
		}
		if (idle && this.holds.size) { const next = () => { if (this.off || !this.holds.size) return; this.keepPlace(); requestAnimationFrame(next); }; requestAnimationFrame(next); }
	}
	// Runs before every picture on the screen, so you don't see it move. It takes a moment: Thymer scrolls a few times, and blocks above can still get their height.
	keepPlace() {
		const now = performance.now();
		for (const [id, h] of this.holds) {
			let note = null; try { note = h.panel.getActiveRecord()?.guid; } catch (e) {}
			if (now > h.end || !h.page.isConnected || (note && note !== h.note)) { this.holds.delete(id); continue; }
			const row = h.line ? this.rowOf(h, h.line) : null, off = row ? row.getBoundingClientRect().top - h.page.getBoundingClientRect().top - h.at : h.top - h.page.scrollTop;
			if (row && row === h.row && !h.drawn && h.free) { h.at += off; h.top = h.page.scrollTop; continue; }		// not drawn yet, and you scroll: then that is the place
			if (row && row !== h.row && !h.drawn) { h.drawn = now; h.end = now + (h.free ? 150 : 1500); }
			if (Math.abs(off) >= 1) h.page.scrollTop += row ? off : h.top - h.page.scrollTop;
		}
	}
	// You scroll, type or press somewhere: from now on your note is yours again. Only what Thymer does right after drawing is still put back.
	letGo() { for (const h of this.holds.values()) if (!h.free) { h.free = true; if (h.drawn) h.end = Math.min(h.end, h.drawn + 150); } }

	forget(key) {
		const b = this.blocks.get(key); if (!b || !b.gone) return;
		if (Date.now() - b.gone < 1400) { this.later(() => this.forget(key), 600); return; }
		this.blocks.delete(key); this.near.unobserve(b.frame); this.sizes.unobserve(b.frame); this.drop(b); this.settle();
	}

	tagOf(guid, conf) { return conf.from === 'tag' ? conf.tag : (conf.from === 'tags' && !conf.fold && this.went.get(guid)) || ''; }
	makeBlock(key, guid, conf) {
		const ours = conf.from !== 'collection', tag = this.tagOf(guid, conf), mark = dvEl('button', 'dv-mark'), icon = dvEl('i', 'dv-icon'), frame = dvEl('div', 'dv-frame'), body = dvEl('div', 'dv-body'), grip = dvEl('div', 'dv-grip');
		const tools = dvEl('div', 'dv-tools'), num = dvEl('span', 'dv-num'), find = dvEl('button', 'dv-find'), dots = dvEl('button', 'dv-dots'), more = dvEl('button', 'dv-more'), by = dvEl('button', 'dv-by'), foot = dvEl('div', 'dv-foot'), all = dvEl('button', 'dv-all'), keep = dvEl('button', 'dv-keep', 'Save filter');
		mark.type = find.type = dots.type = more.type = by.type = all.type = keep.type = 'button'; mark.append(dvEl('i', 'dv-arrow ti ti-chevron-down'), icon);
		find.append(dvEl('i', 'ti ti-search'));
		dots.append(dvEl('i', 'ti ti-dots')); dots.title = 'More'; dots.setAttribute('aria-label', 'More: remove block'); dots.setAttribute('aria-haspopup', 'menu');
		more.append(dvEl('i', 'ti ti-chevron-down')); more.title = 'New view, copy, rename, remove'; more.setAttribute('aria-label', 'Views: ' + more.title); more.setAttribute('aria-haspopup', 'menu');
		by.append(dvEl('i', 'ti ti-layout-list')); by.setAttribute('aria-haspopup', 'menu');
		tools.append(num, dots); foot.append(all); const topBox = dvEl('div', 'dv-top'); frame.append(topBox, body, foot, grip);
		const b = { key, guid, conf, ours, tags: conf.from === 'tags', tag, top: null, topBox, going: null, mark, icon, tools, num, find, dots, more, by, all, keep, was: null, hint: '', bar: null, barNode: null, barHome: null, n: null, need: this.needs.get(guid) || 0, sized: null, fitting: 0, frame, body, grip, page: null, row: null, view: conf.view, loan: null, near: false, opening: false, stuck: '', turn: 0, tries: 0, looks: 0, gone: 0, dragging: false, nap: 0, scrolls: new Map(), at: null, own: conf.v === 2 ? new Set(conf.tabs) : null, fresh: new Set(), growing: false };
		this.shield(mark, () => this.fold(b));
		this.makeGrip(b);
		// The editor of your note takes a press on anything inside one of its lines for a press on its text: the cursor would jump to this
		// line with every click in the collection. So it gets to see a press next to all notes instead, which is what it sees on a normal page
		// of a collection. Only this one event: Thymer's buttons listen to the others.
		const press = (ev) => {
			ev.stopPropagation();
			const { pointerId, pointerType, isPrimary, button, buttons, clientX, clientY, ctrlKey, shiftKey, altKey, metaKey } = ev;
			this.copying = true; try { document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerId, pointerType, isPrimary, button, buttons, clientX, clientY, ctrlKey, shiftKey, altKey, metaKey })); } finally { this.copying = false; }
		};
		for (const part of [frame, dots, tools]) part.addEventListener('pointerdown', press);
		if (this.phone) for (const part of [frame, tools, mark]) { part.contentEditable = 'false'; for (const n of ['touchstart', 'touchend']) part.addEventListener(n, (ev) => ev.stopPropagation(), { passive: true }); }		// the same that Agenda does with its cards
		this.shield(dots, () => this.dotsMenu(b)); this.shield(keep, () => this.keepFilter(b)); this.shield(more, () => this.viewMenu(b, more)); this.shield(by, () => this.groupMenu(b, by)); this.shield(all, () => this.unroll(b, frame.dataset.part === 'some'));
		find.addEventListener('click', (ev) => { ev.stopPropagation(); this.seek(b, tools.dataset.seek !== '', true); });		// ('filter' = the same box, but for the filter)
		if (ours) tools.addEventListener('keydown', (ev) => { if (ev.target.matches('.dv-box') && !ev.defaultPrevented && (!(ev.ctrlKey || ev.metaKey) || /^[acvxzy]$/i.test(ev.key))) ev.stopPropagation(); });		// typing in our box is not typing in your note
		tools.addEventListener('keydown', (ev) => {
			const on = b.was !== null; if (!(ev.key === 'Escape' || (ev.key === 'Enter' && on && ev.target !== keep)) || ev.defaultPrevented || b.bar?.queryInput?.autocomplete || !ev.target.closest?.('.records-view-search-row')) return;
			ev.preventDefault(); ev.stopPropagation(); if (ev.key === 'Enter') return this.keepFilter(b);
			this.seek(b, false); (on ? this.funnel(b) : find)?.focus({ preventScroll: true });
		});
		// Thymer can draw the line again while you are in the page. Then it comes back at the same height, and with your cursor in the same box.
		frame.addEventListener('scroll', (ev) => { const el = ev.target; if (el instanceof Element && el.isConnected) b.scrolls.set(el, [el.scrollTop, el.scrollLeft]); }, true);
		for (const part of [frame, tools]) { part.addEventListener('focusin', (ev) => { b.at = ev.target; if (Date.now() - this.keyed < 500) this.reveal(b, ev.target); }); part.addEventListener('focusout', (ev) => { if (ev.target.isConnected && ev.relatedTarget) b.at = null; }); }
		frame.dvBlock = b; this.near.observe(frame); this.sizes.observe(frame);
		this.setHigh(b);
		this.drawIcon(b); this.drawFold(b);
		return b;
	}
	hang(b, row) {
		if (b.row && b.row !== row) this.clear(b.row);
		b.row = row; row.append(b.mark, b.tools, b.frame); row.dvBlock = b; this.sizes.observe(row);		// (also when only the search box opens, the lines under it move)
		this.drawIcon(b); this.drawFold(b); this.indent(b); this.wide(b); this.backInPlace(b);
		// Is it on the screen? The browser tells us that later as well (see near), but a new block doesn't have to wait for it.
		if (!b.hung) { b.hung = true; const r = b.frame.getBoundingClientRect(); b.near = r.height > 0 && r.top < innerHeight + 400 && r.bottom > -400; }
	}
	unhang(b) { if (this.pop && b.tools.contains(this.pop.at)) this.closeMenu(); for (const x of [b.mark, b.tools, b.frame]) x.remove(); this.clear(b.row); b.row = null; }
	clear(row) { if (row) { this.sizes.unobserve(row); delete row.dvBlock; } if (row?.hasAttribute('data-dv-tag')) row.querySelector(':scope > .line-div')?.removeAttribute('title'); for (const x of ['data-dv', 'data-dv-slim', 'data-dv-tabs', 'data-dv-tag', 'data-dv-tags']) row?.removeAttribute(x); row?.style.removeProperty('--dv-name'); }
	// A line under another line stands more to the right. Our parts follow.
	indent(b) {
		const line = b.row?.querySelector(':scope > .line-div'); if (!line) return;
		const x = line.offsetLeft, y = line.offsetTop;
		b.mark.style.left = x + 'px'; b.mark.style.top = y + (this.phone ? 0 : 2) + 'px'; b.frame.style.marginLeft = x - 16 + 'px'; b.tools.style.setProperty('--dv-x', x + 'px');
	}
	// Is there room for everything in one row? No: first the tabs become one button, and then the buttons come under the name.
	wide(b) {
		const w = b.frame.offsetWidth, { row } = b; if (!row || !w) return;
		if (b.loan?.ours) b.loan.fit(); this.topHigh(b);
		if (this.phone) {		// always one row, with the view as a button. A long name there? Then without the number and the icon
			b.tools.removeAttribute('data-tight'); const name = b.tools.querySelector('.records-view-switcher-button.is-active > span:not(.ti)'); if (name && name.scrollWidth > name.clientWidth) b.tools.setAttribute('data-tight', '');
			return;
		}
		const set = (name, on) => { if (row.hasAttribute(name) !== !!on) row.toggleAttribute(name, !!on); };
		const line = row.querySelector(':scope > .line-div'), views = b.tools.querySelector('.records-view-toolbar-row'), many = b.bar && b.tools.querySelectorAll('.records-view-switcher-button').length > 1;
		const ends = (x, all) => x && [...b.tools.querySelectorAll(all)].some((y) => y.offsetWidth && y.offsetTop >= x.offsetTop + x.offsetHeight - 6);		// did something go to the next row?
		b.tools.removeAttribute('data-tight');
		for (const [tabs, slim] of [[1, 0], [0, 0], [1, 1], [0, 1]]) {
			if ((tabs && !many) || (w < DV.SLIM && !slim)) continue;
			set('data-dv-tabs', tabs); set('data-dv-slim', slim);
			if (slim ? !ends(views, '.dv-dots, .id--create-button') : !ends(line, '.records-view-toolbar-row, .dv-dots, .id--create-button')) return;
		}
		b.tools.setAttribute('data-tight', '');		// very narrow: without the number
	}
	// Thymer has one small button in your note: the handle to drag a line, or a plus when the line is empty. It gets its place when the mouse or your cursor goes to a line, but not when a block above that line gets another height. Then we bring it along.
	follow(b) {
		const note = b.row?.closest('listview-editor'), x = note?.querySelector('.listview-overlaybuttons > .item-drag-handle'), at = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(x?.style.transform || ''); if (!at || x.closest('listview-editor') !== note) return;
		const rows = note.querySelectorAll(`.listitem[data-guid="${CSS.escape(x.dataset.guid || '')}"]`), line = rows.length === 1 && (rows[0].querySelector(':scope > .line-check-div') || rows[0].querySelector(':scope > .line-div')); if (!line) return;
		const r = line.getBoundingClientRect(), off = r.top + (r.height - x.offsetHeight) / 2 - x.getBoundingClientRect().top;
		if (r.height && r.height <= 44 && Math.abs(off) > 3) x.style.transform = `translate(${at[1]}px, ${(+at[2] + off).toFixed(1)}px)`;		// (higher than 44px is more than one line of text: there Thymer looks for the first one)
	}
	backInPlace(b) {
		for (const [el, [top, left]] of b.scrolls) { if (!b.frame.contains(el)) b.scrolls.delete(el); else { if (el.scrollTop !== top) el.scrollTop = top; if (el.scrollLeft !== left) el.scrollLeft = left; } }
		if (b.at?.isConnected && document.activeElement === document.body) b.at.focus?.({ preventScroll: true });
	}
	drawIcon(b) {
		b.icon.className = 'dv-icon ti ' + (b.tags ? 'ti-tags' : b.tag ? 'ti-tag' : dvIcon(this.setup(this.collection(b.conf.id)).icon));
		b.find.title = 'Search in ' + (b.tag ? 'these results' : b.tags ? 'your tags' : 'these notes'); b.find.setAttribute('aria-label', b.find.title);
		if (!b.ours || !b.row) return;		// and the nice name of a tag (see the css)
		const name = b.tags ? '' : b.tag; b.row.setAttribute('data-dv-tag', ''); b.row.toggleAttribute('data-dv-tags', b.tags); b.row.style.setProperty('--dv-name', JSON.stringify(name ? dvTagName(name) : 'Tags')); const line = b.row.querySelector(':scope > .line-div'); if (line) line.title = name && '#' + name;
	}
	drawFold(b) {
		const shut = !!b.conf.fold; b.row?.setAttribute('data-dv', shut ? 'fold' : 'open');
		b.mark.title = shut ? 'Unfold' : 'Fold'; b.mark.setAttribute('aria-label', b.mark.title + ' this block'); b.mark.setAttribute('aria-expanded', String(!shut)); this.count(b); this.wide(b);
	}

	// Its label says something else now: you changed it here, in another panel, or on another device.
	setConf(b, conf) {
		const was = b.conf; b.conf = conf;
		if (!b.dragging) this.setHigh(b);
		if (conf.from !== was.from || conf.id !== was.id || conf.v !== was.v || conf.tag !== was.tag) { this.drop(b); b.tag = this.tagOf(b.guid, conf); b.tags = conf.from === 'tags'; b.ours = conf.from !== 'collection'; this.drawIcon(b); b.tries = b.looks = 0; b.stuck = ''; b.fresh.clear(); b.own = conf.v === 2 ? new Set(conf.tabs) : null; }
		else if (String(conf.tabs) !== String(was.tabs)) {
			if (b.loan && this.foreign(b.guid, conf)) this.drop(b);
			this.ownTabs(b); if (b.stuck === 'none' || b.stuck === 'copy') b.stuck = '';
		}
		if (!!conf.fold !== !!was.fold) {
			if (b.tags && b.tag) { const n = b.top?.cachedAllItems?.size; this.went.delete(b.guid); this.drop(b); b.tag = ''; if (n) b.n = n; this.drawIcon(b); }		// folded: then it opens with only the tags again
			this.drawFold(b);
			if (conf.fold) this.drop(b); else { b.stuck = ''; b.near = true; }		// its page goes back, so another block can have it
		}
		if (b.ours) { const now = this.confNow(b); b.view = this.viewFor(now); if (b.tags) this.drawIcon(b); b.top?.take(conf); if (b.loan?.ours) b.loan.take(now); } else if (b.loan?.ready && ((conf.view !== was.view && conf.view !== b.view) || (b.own && b.view && !b.own.has(b.view) && String(conf.tabs) !== String(was.tabs)))) {
			const view = this.viewFor(conf); if (view && view !== b.view) { b.view = b.loan.view = view; b.scrolls.clear(); this.lender.go(b.loan); }
		}
		this.settle();
	}
	fold(b) { this.save(b.guid, { fold: b.conf.fold ? 0 : 1 }); }
	// The tab that was saved. Is it gone, or is it a shortcut to a page? Then the first one that can show.
	viewFor({ v, from, id, view, tabs }) {
		if (from !== 'collection') return from === 'tag' && Object.hasOwn(DV_VIEWS, view) ? view : 'wall';		// (all tags are always small labels. Until 0.12.0 they had views too)
		const all = v === 2 ? this.views(id).filter((x) => tabs.includes(x.id) && !x.single_record_guid) : this.tabs(this.collection(id));
		return (all.find((x) => x.id === view) || all[0])?.id || null;
	}

	// ───────────── opening and closing the page of a block ─────────────

	settle() { if (!this.settling) this.settling = this.later(() => { this.settling = 0; this.settleNow(); }, 0); }
	// The blocks that you see get a page first, up to DV.LIVE. One that is out of sight goes to sleep, and gives its page away when another block needs it.
	settleNow() {
		const all = [...this.blocks.values()], mid = innerHeight / 2, shown = all.filter((b) => !b.gone && !b.conf.fold);
		for (const b of shown) this.doze(b, !b.near);
		const far = (b) => { const r = b.frame.getBoundingClientRect(); return Math.max(r.top - mid, mid - r.bottom, 0); };
		for (const b of shown) if (b.ours && b.near) { for (const page of this.pagesOf(b)) if (page.stale) page.wake(); if (!b.loan && !b.opening && !b.stuck) this.open(b); }		// those borrow nothing
		const want = shown.filter((b) => b.near && !b.stuck && !b.ours).map((b) => [far(b), b]).sort((x, y) => x[0] - y[0]).map((x) => x[1]), first = want.slice(0, DV.LIVE);
		for (const b of first) {
			if (b.loan || b.opening) continue;
			const free = this.lender.room() ? [] : all.filter((x) => x.loan && !x.ours && !first.includes(x)), idle = free.find((x) => x.was === null) || free[0]; if (idle) this.drop(idle);
			this.open(b);
		}
		for (const b of want.slice(DV.LIVE)) if (!b.loan && !b.opening) this.say(b, 'many');
	}
	// On a phone the block starts again when Thymer draws your page again, and it does that when you have just named a new tab, before that tab is saved in the block.
	viewNow(b) { return !b.ours && this.phone && b.fresh.has(b.view) && this.views(b.conf.id).some((v) => v.id === b.view) ? b.view : this.viewFor(this.confNow(b)); }
	doze(b, yes) {
		clearTimeout(b.nap); if (!b.loan || b.loan.planted) return;
		if (yes) b.nap = this.later(() => b.loan?.slot.classList.add('panel-offscreen'), 1000); else b.loan.slot.classList.remove('panel-offscreen');
	}
	drop(b) {
		b.turn++; clearTimeout(b.nap); b.scrolls.clear(); b.at = null;
		this.lower(b); b.top?.giveBack(); b.top = b.going = null; b.topBox.replaceChildren(); delete b.topBox.dataset.part;
		if (!b.loan) return;
		const loan = b.loan, active = this.lender.activePanel(); b.loan = null;
		if (loan.ours) { loan.giveBack(); b.body.replaceChildren(); b.body.dataset.state = ''; return; }
		// Were you in that page? Then you are in the page around it now, not in one that you can't see.
		if (active && this.lender.id(active) === this.lender.id(loan.panel)) { const home = this.lender.around(loan); if (home) { try { this.ui.setActivePanel(home); } catch (e) {} } }
		this.lender.giveBack(loan); b.body.replaceChildren(); b.body.dataset.state = '';
	}

	async open(b) {
		const turn = b.turn, here = () => !this.off && this.blocks.get(b.key) === b && !b.gone && !b.conf.fold && b.turn === turn;
		b.opening = true; this.say(b, 'opening');
		let loan = null, top = null;
		try {
			// Right after Thymer starts, a collection may not be loaded yet. Look again a few times.
			while (!b.ours && here() && !this.collection(b.conf.id) && b.looks++ < 8) await dvSleep(250 * b.looks);
			if (here()) {
				if (b.ours) {
					const make = async (page) => { let ok = await page.read(); for (let i = 1; !ok && i < 5 && here(); i++) { await dvSleep(300 * i); ok = await page.read(); } if (ok && here()) await page.prepare(); page.ready = ok; return ok; };
					b.view = this.viewNow(b); const page = new (b.tag ? TagPage : TagsPage)(this, b); top = b.tags && b.tag ? new TagsPage(this, b, b.conf) : null; if (top) top.on = b.tag.toLowerCase();		// you were in another note, and a tag was open: both again
					const [ok] = await Promise.all([make(page), top && make(top)]); loan = ok ? page : { why: 'search', said: page.said };
					if (!ok && top && here()) { this.went.delete(b.guid); b.tag = top.on = ''; loan = top; top = null; this.drawIcon(b); }		// only the tags then
				}
				else if (!this.collection(b.conf.id)) loan = { why: 'gone' };
				else {
					await this.tend(b);
					const view = this.viewNow(b);
					if (b.own && this.foreign(b.guid, b.conf)) loan = { why: 'copy' };
					else if (!view && b.own) loan = { why: 'none' }; else if (here()) { b.view = view; loan = await this.lender.lend(b.conf.id, view, here, b.own, b); }
				}
			}
		} catch (e) { console.warn('[Dynamic Views]', e); loan = { why: 'slow' }; }
		b.opening = false;
		if (loan?.ready && !here()) { (loan.ours ? loan : this.lender).giveBack(loan); loan = null; } if (top && !loan?.ready) top.giveBack();
		if (!loan?.ready) { if (here()) { if (loan?.why && loan.why !== 'many') b.stuck = loan.why; this.say(b, loan?.why || 'slow', loan?.said); } else this.settle(); return; }
		if (top) this.stack(b, top); this.seat(b, loan); top?.paint(top.pick());
		if (!b.ours && b.conf.view !== b.view) { const view = this.viewNow(b); if (view && view !== b.view) { b.view = loan.view = view; this.lender.go(loan); } }		// changed while it was opening
		this.settle();
	}
	seat(b, loan) {
		b.loan = loan; loan.block = b; b.tries = b.looks = 0;
		b.body.dataset.state = 'live'; b.body.replaceChildren(loan.slot); this.setHigh(b);
		if (loan.ours) { loan.set(this.confNow(b)); b.view = loan.view; loan.paint(loan.pick()); }		// in the note first: it has to know how wide it is
		this.raise(b); if (loan.planted) this.refit(b);
	}
	// The tags go above the lines of the one that is open.
	stack(b, top) {
		b.top = top; if (top.slot.parentNode === b.topBox) return; top.most = dvHigh(b.conf.h);		// from now on the grip is for the lines only
		const foot = dvEl('div', 'dv-foot'), all = dvEl('button', 'dv-all'); all.type = 'button'; foot.append(all); b.topBox.replaceChildren(top.slot, foot);
		this.shield(all, () => { const page = b.row?.closest('.panel-scroller-y'), at = all.getBoundingClientRect().top; top.full = !top.full; this.topHigh(b); if (!top.full && page) page.scrollTop += all.getBoundingClientRect().top - at; });
	}
	// They stay as high as they were, so a long list of tags doesn't push the lines away. Are there more? Then they have a button "Show all" of their own.
	topHigh(b) {
		const { top, topBox } = b; if (!top) return;
		const { height, top: y } = top.page.getBoundingClientRect(), { most } = top, more = height > most + DV.BIT, on = more && !top.full && top.slot.querySelector('[data-hit][aria-pressed="true"]');
		if (on && on.getBoundingClientRect().bottom - y > most - 40) top.full = true;		// the one that is open has to be in sight
		const part = !more ? '' : top.full ? 'all' : 'some', text = part === 'all' ? 'Show less' : `Show all ${top.all.length} tags`, all = topBox.querySelector('.dv-all');
		top.slot.style.height = part === 'some' ? most + 'px' : ''; topBox.style.setProperty('--dv-top', most + 'px'); if (part) topBox.dataset.part = part; else delete topBox.dataset.part;
		if (all.textContent !== text) all.replaceChildren(text, dvEl('i', 'ti ti-chevron-down')); all.setAttribute('aria-expanded', String(part === 'all'));
	}
	// In a block with all tags: a click on a tag shows its lines under the tags. The same one again, or hit = null: only the tags. What you see stays until the lines are there, so nothing blinks,
	// and the tag you clicked stays under your mouse.
	async goTag(b, hit) {
		const old = b.loan, top = b.top || old, was = b.tag, tag = hit && hit.id !== was.toLowerCase() ? hit.tag : ''; if (!(top instanceof TagsPage)) return;
		const turn = b.going = {}, id = (tag || was).toLowerCase(), chip = () => top.slot.querySelector(`[data-hit="${CSS.escape(id)}"]`), here = () => !this.off && this.blocks.get(b.key) === b && !b.gone && b.going === turn && b.loan === old; let page = top;
		for (const x of top.slot.querySelectorAll('[aria-busy]')) x.removeAttribute('aria-busy');		// you clicked another one before this one was there
		if (tag) {
			chip()?.setAttribute('aria-busy', 'true'); page = new TagPage(this, b, this.confNow(b, tag));
			let ok = await page.read(); if (!ok && here()) { await dvSleep(400); ok = await page.read(); } if (ok && here()) await page.prepare();
			if (!here()) return page.giveBack();
			chip()?.removeAttribute('aria-busy'); if (!ok) { page.giveBack(); return this.toast(DV.WHY.search + ' Please try again.'); } page.ready = true;
		}
		const sc = b.row.closest('.panel-scroller-y'), y = (x) => x.getBoundingClientRect().top - sc.getBoundingClientRect().top, from = chip(), at = sc && from ? y(from) : null, focus = !!from && from === document.activeElement;
		this.closeMenu(); this.lower(b); b.scrolls.clear(); b.need = 0; if (tag) this.went.set(b.guid, tag); else this.went.delete(b.guid);
		if (!b.top) { top.full = this.full.has(b.guid); clearTimeout(top.wait); top.words = top.box.value = ''; }		// what you typed to find this tag is done
		if (!tag && top.full) this.full.add(b.guid); else this.full.delete(b.guid);
		b.tag = tag; top.on = tag ? id : ''; if (old !== top) old.giveBack();
		if (tag) this.stack(b, top); else { b.top = null; top.slot.style.height = ''; b.topBox.replaceChildren(); delete b.topBox.dataset.part; }
		this.drawIcon(b); this.drawFold(b); this.seat(b, page); if (tag) { top.paint(top.pick()); this.topHigh(b); }
		const now = chip();
		if (sc) { if (now && at !== null) sc.scrollTop += y(now) - at; else if (y(b.row) < 40) sc.scrollTop += y(b.row) - 50; }
		if (sc && tag) {		// are its lines under the edge of the screen? Then your note goes up a bit, but not so far that the tag is gone
			const room = sc.clientHeight - y(b.body), over = Math.min(180, b.body.offsetHeight + 12) - room, may = now ? Math.max(0, y(now) - 60) : 0; if (over > 0) sc.scrollTop += room + may < 90 ? over : Math.min(over, may);
		}
		if (focus) now?.focus({ preventScroll: true }); if (page.stale) page.wake();
	}
	// The pencil: groups are made with only the tags in sight.
	async arrange(b) { if (b.tag) await this.goTag(b, null); if (b.loan instanceof TagsPage) b.loan.arrange(true); }
	say(b, why, said) {
		if (b.body.dataset.state === why) return;
		const box = dvEl('div', 'dv-say'), open = why === 'opening'; b.body.dataset.state = why;
		box.append(dvEl('span', '', open ? (b.tag ? 'Looking for #' + b.tag + '\u2026' : b.tags ? 'Looking for your tags\u2026' : 'Opening the collection\u2026') : DV.WHY[why] + (why === 'view' && this.others(b).length ? ' Your other views are behind the dots.' : '')));
		if (/^(slow|gone|none|view|search|copy)$/.test(why)) { const go = dvEl('button', '', why === 'none' ? 'Make a new one' : 'Try again'); go.type = 'button'; this.shield(go, () => { if (why === 'none') return this.renew(b); if (why === 'copy') this.tried.delete('copy ' + b.guid); b.tries = b.looks = 0; b.stuck = ''; this.settle(); }); box.append(go); }
		if (said) box.append(dvEl('small', '', said));		// what went wrong, in the words of the browser: on a phone there is no other way to see that
		b.body.replaceChildren(box); this.setHigh(b);
	}
	// Something changed (a panel closed, Focus Mode ended): blocks that had to wait can try again.
	again(gone) {
		this.lender.news?.();
		for (const b of this.blocks.values()) { if (/^(full|focus|empty|copy)$/.test(b.stuck) || (gone && /^(gone|none)$/.test(b.stuck))) { b.stuck = ''; b.looks = 0; } if (b.loan && !b.ours) this.tend(b); }
		this.settle();
	}

	// Its panel was closed from outside (for example with the keys that close a panel): open it again, a few times at most.
	lost(loan) {
		const b = loan.block; if (!b || b.loan !== loan) return;
		this.lower(b); b.loan = null; b.turn++; b.tries++; b.body.replaceChildren(); b.body.dataset.state = '';
		if (b.tries > 2) { b.stuck = 'slow'; this.say(b, 'slow'); } else this.settle();
	}
	// The tab you were on was changed into a shortcut to a page.
	toPage(loan) { const b = loan.block; if (!b) return; this.drop(b); b.stuck = 'page'; this.say(b, 'page'); }
	// You clicked another tab in the block. That one is saved, when you stay on it for a moment.
	onTab(loan, view) {
		const b = loan.block; if (!b || !view) return;
		// You deleted this tab in the settings, and Thymer shows the first tab of the collection now. The next tab of this block comes instead.
		if (b.own && !b.fresh.has(view) && this.collection(loan.id) && !this.views(loan.id).some((v) => v.id === view)) {
			const next = this.viewFor(b.conf);
			if (next) { b.view = loan.view = next; b.scrolls.clear(); this.lender.go(loan); this.save(b.guid, { view: next }, 1200); } else { this.drop(b); b.stuck = 'none'; this.say(b, 'none'); }
			return;
		}
		if (view === b.view) return;
		b.view = loan.view = view; b.scrolls.clear();
		if (!b.fresh.has(view)) this.save(b.guid, { view }, 1200);
	}
	openIn(slot, nav) {
		const panel = this.lender.panels().find((p) => this.lender.slotOf(p) === slot);
		if (panel) { try { Promise.resolve(panel.navigateTo(nav)).catch(() => {}); } catch (e) {} }
	}

	// ───────────── the buttons next to the name ─────────────

	// Thymer's own bar goes up, into the row with the name. Its buttons keep working there: Thymer looks up what you click by the number on
	// the bar, not by where it stands. We only put the search button and the number of notes in it. Is it not the bar that we know? Then it stays where it was.
	raise(b) {
		const bar = b.loan?.bar, node = bar?.node; if (!node || (b.bar === bar && node.parentNode === b.tools)) return;
		const row = node.querySelector('.records-view-toolbar-row'), set = node.querySelector('.id--configure-button'), add = node.querySelector('.id--create-button'); if (!row || !(set || b.ours)) return;
		if (b.barNode !== node) b.barNode?.remove(); if (b.bar !== bar) b.was = null;
		b.bar = bar; b.barNode = node; b.barHome = node.parentNode;
		(row.querySelector('.records-view-toolbar-actions') || row).prepend(b.num); if (set) set.before(b.by, b.find); else row.querySelector('.records-view-toolbar-actions').append(b.by, b.find); if (!b.ours) row.querySelector('.records-view-toolbar-views')?.append(b.more);
		if (add) node.append(add);
		node.querySelector('.records-view-search-row')?.append(b.keep); this.funnel(b)?.setAttribute('data-tooltip', 'Filter');
		const page = bar.recordsView, drawn = page?.options?.viewConfig?.type === 'custom';		// does a plugin draw this tab, like Shelf?
		b.tools.prepend(node); b.tools.dataset.bar = ''; b.tools.toggleAttribute('data-drawn', drawn);
		if (drawn) this.later(() => { if (b.bar === bar) page.viewHooks?.onPanelResize?.({ viewClass: page }); }, 300);		// Thymer says this to it when a panel gets another size. Then it looks again where the search box is
		this.seek(b, !!bar.hasQuery?.()); this.count(b); this.wide(b); this.watchHigh(b);
	}
	// And back to its page, before that goes to another block.
	lower(b) {
		this.unfilter(b); clearTimeout(b.fitting); if (b.sized) this.sizes.unobserve(b.sized); b.sized = null;
		const { bar, barNode: node, barHome: home } = b; if (!node) return;
		b.tools.prepend(b.num); b.by.remove(); b.find.remove(); b.more.remove(); b.keep.remove(); delete b.tools.dataset.bar; delete b.tools.dataset.seek; b.tools.removeAttribute('data-drawn'); b.find.classList.remove('dv-on');
		node.inert = false; if (bar.node === node && home?.isConnected) home.append(node); else node.remove();
		b.bar = b.barNode = b.barHome = null; this.count(b);
	}
	// Another tab, or settings that were saved: Thymer makes a new bar. Until that is there, the old one stays in sight, so nothing blinks.
	keepBar(b) {
		const loan = b.loan; if (!loan?.ready) return;
		if (loan.bars.length) { if (loan.bars[0] !== loan.tried) this.lender.drawBar(loan); } else if (b.barNode && !b.barNode.isConnected && b.tools.isConnected) { b.barNode.inert = true; b.tools.prepend(b.barNode); }
	}
	// How many notes you see, after your filter and search. sure = it has had the time to load: no number means that this tab has none (a tab that a plugin draws).
	count(b, sure) {
		const n = b.loan?.bar?.recordsView?.cachedAllItems?.size;
		if (Number.isInteger(n)) b.n = n; else if (sure) b.n = null;
		const text = b.n === null ? '' : b.n + (this.phone ? '' : (b.tag ? ' result' : b.tags ? ' tag' : ' note') + (b.n === 1 ? '' : 's'));
		if (this.drawBy(b) | (b.num.textContent !== text)) { b.num.textContent = text; this.wide(b); }
		this.sayAll(b);
	}
	// The search box of Thymer, under the name. It opens when you need it. When it closes, the search is over.
	seek(b, open, focus) {
		const bar = b.bar; if (!bar) return;
		this.unfilter(b);
		b.find.classList.toggle('dv-on', open); b.find.setAttribute('aria-pressed', String(open));
		if (open) { b.tools.dataset.seek = ''; if (focus) bar.focusSearch?.(); return; }
		delete b.tools.dataset.seek; clearTimeout(bar.queryRefreshTimeout); if (!bar.hasQuery?.() && !bar.queryInput?.getValue?.()) return;		// (Thymer waits a moment after your last letter)
		bar.setQuery(''); if (b.tools.hasAttribute('data-drawn')) b.tools.querySelector('.records-view-search-row input')?.dispatchEvent(new Event('input', { bubbles: true }));		// a plugin that draws the tab itself (Shelf) looks in the box, and has to hear that it is empty
	}

	// ───────────── the filter of a tab ─────────────
	// The same box of Thymer, with its lists of properties and values. The difference: this stays. Every tab of a block is a view of its own, and Thymer keeps a filter
	// with a view (query), so the collection and the other blocks don't notice. While the box is open the filter works like a search, and you see at once what is left.
	// "Save filter" writes it in the view. Without that, everything goes back to how it was. b.was: the filter before you opened the box (null: it is not open).
	funnel(b) { return b.barNode?.querySelector('.id--active-filter-button'); }
	mayFilter(b) { const { bar } = b; return b.ours ? !!bar : !!b.own && typeof bar?.queryInput?.setValue === 'function' && typeof bar.recordsView?.savedViewQuery === 'string' && bar.getPlugin().getConfiguration().managed?.views !== true; }
	filter(b) {
		if (b.was !== null) return this.seek(b, false);		// a second click
		if (this.settingsOpen(b.conf.id)) return this.toast('The settings of this collection are open. Save or close them first.');
		this.seek(b, false);
		const { bar } = b, box = bar.queryInput, page = bar.recordsView; b.was = page.savedViewQuery; page.savedViewQuery = '';
		b.hint = box.getMagicKeywordSuggestions?.('')?.find((x) => x.category === 'collection')?.value || '';		// "@Apps.": after that point Thymer opens its list of properties
		b.tools.dataset.seek = 'filter'; this.funnelOn(b, true);
		if (b.was) bar.setQuery(b.was); else box.setValue(b.hint);
		bar.focusSearch?.();
	}
	funnelOn(b, on) { const x = this.funnel(b), i = b.barNode?.querySelector('.records-view-search-icon'); x?.classList.toggle('dv-on', on); x?.setAttribute('aria-pressed', String(on)); i?.classList.toggle('ti-filter', on); i?.classList.toggle('ti-search', !on); }
	unfilter(b) {
		if (b.was === null) return; const { bar, was } = b; b.was = null; this.funnelOn(b, false);
		clearTimeout(bar.queryRefreshTimeout); try { bar.recordsView.savedViewQuery = was; bar.setQuery(''); } catch (e) {}
	}
	async keepFilter(b) {
		const { bar, was } = b, box = bar?.queryInput, page = bar?.recordsView, sort = {}; if (was === null) return;
		const text = box.getValue().trim(), now = text === b.hint.trim() ? '' : text, id = bar.getViewId();
		if (now && box.isValid?.() === false) { this.toast('This filter is not finished yet. Pick a property, then Equals, and then a value.'); bar.focusSearch?.(); return; }
		b.was = now; this.seek(b, false); if (now === was) return;		// what you see stays the same
		if (b.ours) return this.saveView(b, { q: now || undefined });
		if (page.hasEphemeralChanges?.()) page.applyEphemeralChangesToView?.(sort);		// after saving, Thymer draws the page again from what is saved. Did you sort it just now? Then that has to stay too
		const ok = await this.change(b.conf.id, (conf) => { const v = conf.views.find((x) => x.id === id); if (!v || dvOwner(v) !== b.guid) return false; Object.assign(v, sort); if (now) v.query = now; else delete v.query; delete v.invalid_query; });
		if (ok || this.off) return;
		if (b.bar === bar && b.was === null) { bar.recordsView.savedViewQuery = was; bar.setQuery(''); }
		this.toast("Thymer didn't save your filter. Do you have the settings of this collection open? Close them first.");
	}
	viewMenu(b, at) {
		if (b.ours) return this.menu(at, Object.entries(DV_VIEWS).map(([id, [name, icon]]) => [name, icon, () => this.saveView(b, { view: id }, 800), id === b.view]));
		const { bar } = b, now = bar.getViewId(), may = bar.getPlugin().getConfiguration().managed?.views !== true, col = this.collection(b.conf.id), icon = (v) => dvIcon(v.icon, v.single_record_guid ? 'ti-file-text' : DV.ICONS[v.type]);
		const list = b.row.hasAttribute('data-dv-tabs') ? [] : [...bar._getSwitcherViews().map((v) => [v.label || 'Untitled', icon(v), (ev) => bar._navigateToView(v.id, ev.ctrlKey || ev.metaKey), v.id === now]), null];		// the tabs are in sight already
		const copies = may && b.own && col ? this.tabs(col).map((v) => [v.label || 'Untitled', icon(v), () => this.copyTab(b, v.id)]) : [];
		this.menu(at, [
			...list,
			may && ['New empty view', 'ti-plus', () => bar.onClickAddView()], ...(copies.length ? ['Copy from ' + (col.getName() || 'the collection'), ...copies] : []), may && null,
			may && ['Rename view', 'ti-pencil', () => bar.renameView(b.tools.querySelector('.records-view-switcher-button.is-active') || at, now)],
			!!bar.recordsView?.hasEphemeralChanges?.() && ['Update view defaults', 'ti-check', () => bar.recordsView.saveEphemeralChangesAsDefault()],		// you sorted, or changed the columns: Thymer keeps that only when you say so
			...(this.mayDrop(b, now) ? [null, ['Remove view', 'ti-trash', () => this.dropView(b, now)]] : [])
		]);
	}
	// Can this view go? Only one that was made for this block (its line is written in the view), so never a view of the collection itself. And one view has to stay.
	mayDrop(b, id) {
		if (!b?.own || !b.bar || b.bar.getPlugin().getConfiguration().managed?.views === true) return false;
		const all = this.views(b.conf.id).filter((v) => b.own.has(v.id)); return all.some((v) => v.id === id && dvOwner(v) === b.guid) && all.some((v) => v.id !== id && !v.single_record_guid);
	}
	// Takes one view out of the block, and out of the settings of the collection, where it was hidden. The notes, the properties and all other views stay as they are.
	async dropView(b, id) {
		const { guid, conf: { id: col } } = b, no = () => this.toast("Thymer didn't let me remove this view. Do you have the settings of this collection open? Close them first."); if (!this.mayDrop(b, id)) return; if (this.settingsOpen(col)) return no();
		const mine = this.views(col).filter((v) => b.own.has(v.id)), at = mine.findIndex((v) => v.id === id), can = (v) => !v.single_record_guid, next = mine.slice(at + 1).find(can) || mine.slice(0, at).reverse().find(can), on = b.view === id;
		let old = null, place = 0; if (on) b.bar._navigateToView(next.id);		// you go to the view next to it first, so you never look at one that is gone
		b.own.delete(id); if (b.loan?.ready) this.lender.drawBar(b.loan);
		const ok = await this.change(col, (conf) => { place = conf.views.findIndex((v) => v.id === id && dvOwner(v) === guid); if (place < 0) return false; [old] = conf.views.splice(place, 1); });
		if (this.off) return; if (!ok) { this.ownTabs(b); return no(); }
		const order = [...b.conf.tabs]; b.fresh.delete(id); this.save(guid, { tabs: order.filter((x) => x !== id), view: b.view && b.view !== id ? b.view : next.id });
		const t = this.toast(`The view "${old.label || 'Untitled'}" is out of this block. Your notes, their properties and the collection are as they were.`, { autoDestroyTime: 9000, primaryLabel: 'Undo', onPrimary: () => { try { t?.destroy(); } catch (e) {} this.viewBack(guid, col, old, place, order, on); } });
	}
	async viewBack(guid, col, view, place, order, on) {
		const li = await this.data.getLineItem(guid).catch(() => null), conf = li && this.confOf(li); if (conf?.v !== 2 || conf.id !== col) return this.toast("That block isn't in your note any more, so I couldn't put the view back.");
		const ok = await this.change(col, (all) => { if (all.views.some((v) => v.id === view.id)) return false; all.views.splice(Math.min(place, all.views.length), 0, view); }); if (this.off) return;
		if (!ok) return this.toast("Thymer didn't let me put the view back. Do you have the settings of this collection open? Close them first.");
		const tabs = [...conf.tabs.filter((x) => x !== view.id)], i = order.slice(0, order.indexOf(view.id)).reverse().find((x) => tabs.includes(x)); tabs.splice(i ? tabs.indexOf(i) + 1 : 0, 0, view.id); this.save(guid, { tabs, ...(on ? { view: view.id } : {}) });
	}
	sortMenu(b, at) { this.menu(at, Object.entries(b.loan.sorts).map(([id, [name, icon]]) => [name, icon, () => this.saveView(b, { sort: id }, 800), id === b.loan.sort])); }

	// ───────────── groups ─────────────
	// What this tab is grouped by: '' = no groups, null = it can't have any. In a collection the groups are Thymer's own. It has those in a List, and only when that List is sorted.
	// (The columns of a Board are in Thymer's settings.) Tabs that belong to the collection itself we leave alone.
	grouped(b) {
		const page = b.bar?.recordsView, view = page?.options?.viewConfig; if (b.ours) return page ? page.kind() : null;
		return !b.own || view?.type !== 'list' || b.bar.getPlugin().getConfiguration().managed?.views === true ? null : (page.sortColumn?.fieldId && view.group_by_field_id) || '';
	}
	// And what it can be grouped by: [what is saved, the name, the icon]. A property that can have more than one value is not in the list, because Thymer can't make groups of that.
	groupings(b) {
		if (b.ours) return Object.entries(DV_BYS).filter(([id]) => id || b.loan.view !== 'board').map(([id, [name, icon]]) => [id, name, icon]);
		const from = b.bar.getPlugin(), fits = (f) => f.active !== false && !f.many && /^(choice|user|hashtag|datetime|record)$/.test(f.type) && f.id !== 'parent_page' && (f.id !== 'collection' || from.isDynamicCollection?.());
		return [['', ...DV_BYS['']], ...[...(from.fieldsById?.values() || [])].filter(fits).map((f) => [f.id, f.label || 'Untitled', dvIcon(f.icon, 'ti-align-left')])];
	}
	groupName(b) { const now = this.grouped(b); return (now && this.groupings(b).find(([id]) => id === now)?.[1]) || ''; }
	// The button in the row. Gives back whether it came or went, because then the row gets another width.
	drawBy(b) {
		const { by } = b, now = this.grouped(b), name = this.groupName(b), show = now === null ? 'none' : '', came = by.style.display !== show;
		by.style.display = show; by.title = 'Group by' + (name ? ': ' + name : ''); by.setAttribute('aria-label', by.title); by.classList.toggle('dv-used', b.ours ? !!b.loan?.by : !!now); return came;
	}
	groupMenu(b, at) { const now = this.grouped(b); if (now !== null) this.menu(at, [b.tags ? `Group the lines of ${dvTagName(b.tag)} by` : 'Group by', ...this.groupings(b).map(([id, name, icon]) => [name, icon, () => this.groupBy(b, id), id === now])]); }
	async groupBy(b, id) {
		if (b.ours) return this.saveView(b, { by: id || undefined, shut: undefined }, 800);
		const { bar } = b, page = bar?.recordsView, view = bar?.getViewId(), sort = {}, no = () => this.toast("Thymer didn't save the groups. Do you have the settings of this collection open? Close them first.");
		if (!bar || id === this.grouped(b)) return; if (this.settingsOpen(b.conf.id)) return no();
		this.seek(b, false); if (page.hasEphemeralChanges?.()) page.applyEphemeralChangesToView?.(sort);		// (see keepFilter)
		const ok = await this.change(b.conf.id, (conf) => { const v = conf.views.find((x) => x.id === view); if (!v || dvOwner(v) !== b.guid) return false; Object.assign(v, sort, { group_by_field_id: id || null }); if (id && !v.sort_field_id) Object.assign(v, { sort_field_id: 'updated_at', sort_dir: 'desc' }); });		// no groups without sorting: then newest first, as in a new List of Thymer
		if (!ok && !this.off) no();
	}
	// This view didn't open on your phone. Maybe another one does.
	others(b) {
		const col = this.phone && b.stuck === 'view' && this.collection(b.conf.id), all = !col ? [] : b.own ? this.views(b.conf.id).filter((v) => b.own.has(v.id) && !v.single_record_guid) : this.tabs(col);
		return all.length < 2 ? [] : [...all.map((v) => [v.label || 'Untitled', dvIcon(v.icon, DV.ICONS[v.type]), () => { b.view = v.id; b.stuck = ''; b.tries = b.looks = 0; this.save(b.guid, { view: v.id }); this.settle(); }, v.id === b.view]), null];
	}
	// What is in sight already is not in here: the name opens the collection, or Thymer's search for a tag.
	dotsMenu(b) {
		if (b.ours) return this.menu(b.dots, [
			...(this.phone && b.bar ? [
				b.tags && ['Groups, colors and emoji', 'ti-pencil', () => this.arrange(b)], ['Filter', 'ti-filter', () => this.filter(b)], ['Sort: ' + b.loan.sorts[b.loan.sort][0].toLowerCase(), 'ti-selector', () => this.sortMenu(b, b.dots)],
				!!b.tag && ['Group by' + (this.groupName(b) ? ': ' + this.groupName(b).toLowerCase() : ''), 'ti-layout-list', () => this.groupMenu(b, b.dots)], null] : []),
			...(b.tags && b.tag ? [["Open in Thymer's search", 'ti-arrow-up-right', () => this.openSearch(b)], null] : []), ['Remove block', 'ti-x', () => this.remove(b)]
		]);
		const { bar } = b, page = bar?.recordsView, from = bar?.getPlugin(), sort = page?.sortColumn?.fieldId && from.fieldsById?.get(page.sortColumn.fieldId), up = page?.sortColumn?.dir === 'desc';
		// On a phone there is no room for these in the row. They are Thymer's own.
		const more = this.phone && bar ? [
			bar.canCreateItem?.() !== false && ['New ' + (from.getItemName?.() || 'note'), 'ti-plus', () => { this.keyed = Date.now(); bar.onClickCreateCard(null); }],
			this.mayFilter(b) && !b.tools.hasAttribute('data-drawn') && ['Filter', 'ti-filter', () => this.filter(b)],
			bar.options?.disableSort !== true && [sort ? 'Sort by ' + sort.label : 'Sort by', 'ti-sort-ascending', (ev) => bar.onClickSortField(ev)],
			!!sort && [up ? 'Sort ascending' : 'Sort descending', up ? 'ti-arrow-up' : 'ti-arrow-down', () => bar.onClickSortDirection()],
			this.grouped(b) !== null && ['Group by' + (this.groupName(b) ? ' ' + this.groupName(b) : ''), 'ti-layout-list', () => this.groupMenu(b, b.dots)], null] : [];
		this.menu(b.dots, [...more, ...this.others(b),
			['Remove block', 'ti-x', () => this.remove(b)]
		]);
	}
	openSearch(b) { if (b.page) this.openIn(b.page.slot, { type: 'search_panel', rootId: null, subId: null, workspaceGuid: this.lender.workspace(), state: { searchQuery: '#' + b.tag } }); }
	// The note opens at the line you clicked, in the panel that this block is in. aside (Ctrl): in a new panel next to it.
	async openHit(b, h, aside) {
		const slot = b.page?.slot; let panel = this.lender.panels().find((p) => this.lender.slotOf(p) === slot), ok = true; if (!panel) return;
		try {
			if (aside && !this.phone) { panel = await this.ui.createPanel({ afterPanel: panel }); if (!panel) return this.toast('Thymer has no room for one more panel.'); }
			ok = await panel.navigateTo(h.li ? { itemGuid: h.id, highlight: true } : { type: 'edit_panel', rootId: h.id, subId: null, workspaceGuid: this.lender.workspace() });
		} catch (e) { console.warn('[Dynamic Views]', e); ok = false; }
		if (ok === false) { this.toast("I couldn't open that line. Maybe it was deleted."); b.loan?.soon?.(0); }
	}
	// A picture that is saved in Thymer: an address in memory, or ''. (From Note Blocks.)
	picture(key, get) {
		const known = this.pics.get(key); if (known) return known.ready;
		const p = { url: '', ready: null }; this.pics.set(key, p);
		p.ready = (async () => {
			try { const blob = await get(), bytes = blob && await blob.download(); if (!bytes) throw new Error('no picture'); p.url = URL.createObjectURL(await dvSmaller(new Blob([bytes], { type: blob.contentType || 'image/jpeg' }))); } catch (e) { this.pics.delete(key); return ''; }
			if (this.off) { URL.revokeObjectURL(p.url); return ''; }
			for (const [k, old] of this.pics) { if (this.pics.size <= DV.PICS) break; if (k !== key && old.url) { this.pics.delete(k); setTimeout(() => URL.revokeObjectURL(old.url), 5000); } }		// what is on the screen already stays there
			return p.url;
		})();
		return p.ready;
	}
	// items: [text, icon, what it does, is it the one you are on], a text to put above some of them, null for a line between them, or { grid } for small ones next to each other: [what you see, its name, what it does, is it on].
	menu(at, items) {
		if (this.pop?.at === at) return this.closeMenu();		// a second click on the button
		this.closeMenu();
		const box = dvEl('div', 'dv-menu'), list = []; box.setAttribute('role', 'menu');
		const live = (item, act, to) => { item.addEventListener('click', (ev) => { this.closeMenu(); this.later(() => act(ev), 0); }); item.addEventListener('pointermove', () => this.pickItem(list.indexOf(item))); list.push(item); to.append(item); };
		for (const x of items) {
			if (x === false) continue;
			if (x?.grid) { const row = dvEl('div', 'dv-grid'); for (const [what, name, act, on] of x.grid) { const item = dvEl('div', 'dv-swatch'); item.title = name; item.setAttribute('role', 'menuitemradio'); item.setAttribute('aria-label', name); item.setAttribute('aria-checked', String(!!on)); item.append(what); live(item, act, row); } box.append(row); continue; }
			if (!x) { box.append(dvEl('div', 'dv-line')); continue; }
			if (typeof x === 'string') { box.append(dvEl('div', 'dv-head', x)); continue; }
			const [text, icon, act, on] = x, item = dvEl('div', 'dv-item'); item.setAttribute('role', on === undefined ? 'menuitem' : 'menuitemradio');
			item.append(dvEl('i', 'ti ' + icon), dvEl('span', '', text)); if (on !== undefined) item.setAttribute('aria-checked', String(on)); if (on) item.append(dvEl('i', 'ti ti-check'));
			live(item, act, box);
		}
		this.shield(box); document.body.append(box);
		this.placeMenu(at, box);
		at.classList.add('dv-on'); at.setAttribute('aria-expanded', 'true'); this.pop = { at, box, list, on: -1 };
	}
	// Under the button, or above it when there is no room, and always in sight. Never with vh in the css: in Thymer's app for Android that is 0, and then a menu is 12 pixels high.
	placeMenu(at, box) {
		const v = window.visualViewport, safe = getComputedStyle(box), wide = Math.min(innerWidth, v?.width || innerWidth), up = v?.offsetTop || 0;
		const top = up + 8 + (parseFloat(safe.scrollMarginTop) || 0), end = up + Math.min(innerHeight, v?.height || innerHeight) - 8 - (parseFloat(safe.scrollMarginBottom) || 0);		// without the clock and the buttons of the phone. (The browser only tells those through a style that is in use, and this one does nothing here.)
		box.style.maxWidth = Math.min(320, wide - 16) + 'px'; box.style.maxHeight = Math.max(100, end - top) + 'px';
		const r = at.getBoundingClientRect(), h = box.offsetHeight, low = r.bottom + 5, high = Math.min(r.top - 5, end) - h;
		box.style.left = Math.max(8, Math.min(r.left, wide - box.offsetWidth - 8)) + 'px'; box.style.top = (low + h <= end ? low : high >= top ? high : Math.max(top, end - h)) + 'px';
	}
	closeMenu() { const p = this.pop; this.pop = null; if (!p) return; p.box.remove(); p.at.classList.remove('dv-on'); p.at.setAttribute('aria-expanded', 'false'); }
	pickItem(i) { const p = this.pop; if (p) { p.on = i; p.list.forEach((x, n) => x.classList.toggle('dv-at', n === i)); } }
	menuKey(ev) {
		const p = this.pop, k = ev.key; if (!p || /^(Shift|Control|Alt|Meta)$/.test(k)) return;
		const n = p.list.length;
		const grid = !!p.box.querySelector('.dv-grid'); if (k === 'ArrowDown' || (grid && k === 'ArrowRight') || (k === 'Tab' && !ev.shiftKey)) this.pickItem((p.on + 1) % n); else if (k === 'ArrowUp' || (grid && k === 'ArrowLeft') || k === 'Tab') this.pickItem((p.on + n - (p.on < 0 ? 0 : 1)) % n);
		else if ((k === 'Enter' || k === ' ') && p.on >= 0) p.list[p.on].click(); else { this.closeMenu(); if (k !== 'Escape' && k !== 'Enter' && k !== ' ') return; }
		ev.preventDefault(); ev.stopImmediatePropagation();
	}

	// ───────────── removing a block ─────────────

	// Takes the line out of your note. The collection, its notes and the tabs of the block stay. A line that a plugin deletes is not in Thymer's own Ctrl+Z, so the message has an Undo.
	async remove(b) {
		const no = () => this.toast("Thymer didn't let me remove this block. If there are lines nested under it, move them out first.");
		try {
			const li = await this.data.getLineItem(b.guid); if (!li) return this.toast("I couldn't find that line. Please try again in a moment.");
			const { conf } = b, note = li.getRecord(), lines = (await note.getLineItems(false)) || [], i = lines.findIndex((x) => x.guid === li.guid), parent = lines.find((x) => x.guid === li.parent_guid) || null, before = lines.slice(0, Math.max(i, 0)).filter((x) => x.parent_guid === li.parent_guid).pop() || null;
			if (i < 0 || lines.some((x) => x.parent_guid === li.guid)) return no();
			// Never remove a line that has become ordinary writing or gained extra content.
			const current = lines[i], actual = dvConf(current.props?.[DV.LABEL]), parts = current.segments || [];
			const meaningful = parts.filter((s) => !(s.type === 'text' && typeof s.text === 'string' && !s.text.trim()));
			const first = meaningful[0], bare = meaningful.length === 1;
			const safe = current.type === 'text' && actual?.from === conf.from && actual.v === conf.v && (
				conf.from === 'collection' ? bare && first.type === 'ref' && (first.text?.guid || first.text) === conf.id && actual.id === conf.id :
				conf.from === 'tag' ? bare && first.type === 'hashtag' && dvBare(first.text) === conf.tag :
				meaningful.length === 2 && first.type === 'icon' && first.text === 'ti-tags' && meaningful[1].type === 'text' && String(meaningful[1].text).trim() === 'Tags');
			if (!safe) return this.toast("This line has changed or contains extra text. Move any extra text to another line before removing the block.");
			// Were you in its page? Then you are in your note now.
			const active = this.lender.activePanel(), home = b.loan && active && this.lender.id(active) === this.lender.id(b.loan.panel) && this.lender.around(b.loan); if (home) { try { this.ui.setActivePanel(home); } catch (e) {} }
			const undoConf = this.confOf(current, true) || conf;
			if (!(await current.delete())) return no();
			this.lookAtPages(note.guid); const what = conf.from === 'tag' ? 'The lines with this tag' : b.tags ? 'Your tags' : 'The collection and its notes';
			const t = this.toast('The block is out of your note. ' + what + ' are still there.', { autoDestroyTime: 9000, primaryLabel: 'Undo', onPrimary: () => { try { t?.destroy(); } catch (e) {} this.putBack(note, current, undoConf, parent, before); } });
		} catch (e) { console.warn('[Dynamic Views]', e); no(); }
	}
	// Undo: a new line in the same place, and the tabs of the block belong to that one now.
	async putBack(note, li, conf, parent, before) {
		try {
			const line = await note.createLineItem(parent, before, li.type, (li.segments || []).map(({ type, text }) => ({ type, text }))); if (!line) throw new Error('no line');
			if (conf.v === 2) await this.change(conf.id, ({ views }) => { for (const v of views) if (dvOwner(v) === li.guid) v.opts = { ...v.opts, [DV.LABEL]: line.guid }; });
			if (!(await this.label(line.guid, conf))) throw new Error('not saved');
			this.lookAtPages(note.guid);
		} catch (e) { console.warn('[Dynamic Views]', e); this.toast("I couldn't put the block back. You can insert it again with Ctrl+P." + (conf.v === 2 ? ' Its old tabs are still hidden in the collection.' : '')); }
	}

	// ───────────── tabs of its own (format 2) ─────────────
	ownTabs(b) {
		if (!b.own) return;
		b.own.clear(); for (const id of [...b.conf.tabs, ...b.fresh]) b.own.add(id);
		if (b.loan?.ready) this.lender.drawBar(b.loan);
	}
	naming() { return !!document.querySelector('.inline-view-editor-popover'); }		// Thymer's little box where you name a new tab
	settingsOpen(id) { return this.lender.panels().some((p) => { const nav = this.lender.nav(p); return nav?.type === 'collection_settings' && nav.rootId === id; }); }

	// Changes the settings of a collection: one change at a time, always in the newest version of them. false = that didn't work.
	// Not while you have them open, because then Thymer would put yours over ours, or ours over yours. And not while you name a tab: the box would close.
	change(id, fn) {
		const run = this.changing.then(async () => {
			for (let i = 0; i < 300 && this.naming(); i++) await dvSleep(100);
			const col = this.collection(id); if (this.off || !col?.saveConfiguration || this.settingsOpen(id)) return false;
			const original = col.getConfiguration(), conf = structuredClone(original); conf.views = conf.views || [];
			if (fn(conf) === false) return false;
			// Offline writes may remain pending. Verify the affected views against a *new* local
			// collection handle. A timer alone is never proof that a save took effect.
			const prior = new Map((original.views || []).map((v) => [v.id, v])), wanted = new Map(conf.views.map((v) => [v.id, v]));
			const changed = [...wanted.values()].filter((v) => JSON.stringify(prior.get(v.id)) !== JSON.stringify(v));
			const removed = [...prior.keys()].filter((key) => !wanted.has(key));
			const applied = () => {
				const actual = this.collection(id)?.getConfiguration()?.views;
				if (!Array.isArray(actual)) return false;
				const by = new Map(actual.map((v) => [v.id, v]));
				return removed.every((key) => !by.has(key)) && changed.every((v) => {
					const seen = by.get(v.id), old = prior.get(v.id);
					if (!seen) return false;
					if (!old) return dvOwner(seen) === dvOwner(v) && seen.type === v.type && seen.shown === v.shown &&
						(!v.opts?.dyn_view_source || v.opts.dyn_view_source === seen.opts?.dyn_view_source);
					return [...new Set([...Object.keys(old), ...Object.keys(v)])].every((key) =>
						JSON.stringify(old[key]) === JSON.stringify(v[key]) || JSON.stringify(seen[key]) === JSON.stringify(v[key]));
				});
			};
			this.stay(true);
			const pending = Promise.resolve(col.saveConfiguration(conf)).then((value) => value !== false, () => false);
			const reply = await Promise.race([pending, dvSleep(4000).then(() => null)]);
			const ok = reply !== false && applied();
			if (reply === null) pending.then((saved) => {
				if (this.off || saved === ok) return;
				this.lookAtPages('*'); this.again(true);
				this.toast(saved ? 'A delayed view change finished. Please check the views of this block.' : "Thymer couldn't confirm the view change. Check this block before using it on another device.");
			});
			if (!ok) this.holds.clear();
			return ok;
		}).catch((e) => { console.warn('[Dynamic Views]', e); return false; });
		this.changing = run; return run;
	}
	// Copies of these tabs, for this line. They come last, so the first tab of the collection stays the first. Gives back old tab -> new tab, or null.
	async give(id, tabs, line) {
		const got = new Map();
		const ok = await this.change(id, (conf) => {
			for (const tab of tabs) {
				const v = conf.views.find((x) => x.id === tab); if (!v) continue;
				got.set(tab, 'V' + crypto.randomUUID().replace(/-/g, '').toUpperCase());
				const names = new Set(conf.views.filter((x) => dvOwner(x) === line).map((x) => x.label)), name = v.label || 'Untitled'; let label = name; for (let i = 2; names.has(label); i++) label = name + ' ' + i;		// two with the same name in one block: "Table" and "Table 2"
				const opts = { ...structuredClone(v.opts || {}), [DV.LABEL]: line };
				if (v.type === 'custom') opts.dyn_view_source = v.opts?.dyn_view_source || this.same.get(tab) || tab;
				conf.views.push({ ...structuredClone(v), id: got.get(tab), label, shown: false, opts });
			}
			return got.size > 0;
		});
		if (!ok) return null;
		// Thymer keeps these on your computer and not in the tab: fixed columns, and columns that don't wrap.
		for (const [from, to] of got) for (const k of ['tbl-frozen-cols-', 'tbl-nowrap-cols-']) { try { const inner = this.collection(id)._getPlugin(), has = inner.getLocalStorage(k + from); if (has) inner.setLocalStorage(k + to, has); } catch (e) {} }
		return got;
	}

	// "Copy from": one more tab for this block, with everything that is saved in that tab of the collection. You go there at once.
	async copyTab(b, tab) {
		const id = (await this.give(b.conf.id, [tab], b.guid))?.get(tab); if (this.off) return;
		if (!id) return this.toast("Thymer didn't let me copy that view. Do you have the settings of this collection open? Close them first.");
		this.same.set(id, tab); await this.saveCopies(b.guid, b.conf.id, { tabs: [...b.conf.tabs, id], view: id }, [id]);
	}

	// A copy is a two-part write. Only newly created, unlinked hidden views can be rolled back.
	async saveCopies(line, col, patch, created) {
		this.save(line, patch);
		await this.saveNow(line);
		let li;
		try { li = await this.data.getLineItem(line); } catch (e) { return false; }
		const saved = dvConf(li?.props?.[DV.LABEL]);
		if (saved?.v === 2 && saved.id === col && created.every((id) => saved.tabs.includes(id))) return true;
		if (li && saved?.v === 2 && saved.id === col && !this.toSave.has(line) && !this.off) {
			const unused = new Set(created.filter((id) => !saved.tabs.includes(id)));
			const revision = this.lineRevision;
			try { await this.protectReferences(new Map([[col, unused]])); } catch (e) { unused.clear(); }
			if (unused.size) await this.change(col, (conf) => {
				if (revision !== this.lineRevision || this.toSave.has(line)) return false;
				const before = conf.views.length;
				conf.views = conf.views.filter((v) => !(unused.has(v.id) && dvOwner(v) === line && v.shown === false));
				return before !== conf.views.length;
			});
		}
		if (!this.off) this.lookAtPages('*');
		return false;
	}
	foreign(line, conf) {
		return conf.v === 2 && this.views(conf.id).some((v) => conf.tabs.includes(v.id) && dvOwner(v) && dvOwner(v) !== line);
	}

	// Looks after the tabs of a block. Is the line a copy of another block? Then it gets tabs of its own. And a tab you made in the block gets hidden in the collection.
	tend(b) {
		if (!b.own || !this.collection(b.conf.id)) return Promise.resolve();
		const line = b.guid, now = this.tending.get(line) || this.tendNow(line, b.conf).catch((e) => console.warn('[Dynamic Views]', e)).then(() => { this.tending.delete(line); });
		this.tending.set(line, now); return now;
	}
	async tendNow(line, conf) {
		const views = this.views(conf.id), link = this.links.get(line);
		for (const v of views) if (conf.tabs.includes(v.id)) {
			const source = v.opts?.dyn_view_source;
			if (source) this.same.set(v.id, source);
			else if (v.id === conf.tabs[0] && link && !this.same.has(v.id)) {
				// Legacy copies have only the original link. Prefer an unambiguous label match for custom views.
				const matched = v.type === 'custom' && views.find((x) => x.type === 'custom' && !dvOwner(x) && x.label === v.label);
				this.same.set(v.id, matched?.id || link);
			}
		}
		if (this.settingsOpen(conf.id)) return;		// when you close them we look again
		const may = (what) => { const n = this.tried.get(what) || 0; this.tried.set(what, n + 1); return n < 3; };		// never on and on
		const all = this.views(conf.id).filter((v) => conf.tabs.includes(v.id)), theirs = all.filter((v) => dvOwner(v) && dvOwner(v) !== line).map((v) => v.id), loose = all.filter((v) => !dvOwner(v)).map((v) => v.id);
		if (loose.length && may('hide ' + loose)) await this.change(conf.id, ({ views }) => { for (const v of views) if (loose.includes(v.id) && !dvOwner(v)) { v.shown = false; v.opts = { ...v.opts, [DV.LABEL]: line }; } });
		const got = theirs.length && may('copy ' + line) ? await this.give(conf.id, theirs, line) : null; if (!got) return;
		const swap = (id) => got.get(id) || id, tabs = conf.tabs.map(swap);
		for (const [from, to] of got) this.same.set(to, this.same.get(from) || from);
		await this.saveCopies(line, conf.id, { tabs, view: swap(conf.view) }, [...got.values()]);
	}

	// "+" makes a tab and goes there. It was not there when you clicked "+", so it is a tab of this block.
	born(loan, nav) {
		const b = loan.block, id = nav?.state?.fromView && (nav.state.fromViewId || nav.subId);
		if (!b?.own || !loan.before || !id || loan.before.has(id) || b.own.has(id) || !this.views(loan.id).some((v) => v.id === id)) return;
		loan.before.add(id); b.fresh.add(id); this.ownTabs(b); this.grow(b);
	}
	// When you have named it, the block saves that it has it. Did you cancel? Then Thymer has taken it away already.
	async grow(b) {
		if (b.growing) return; b.growing = true;
		for (let i = 0; i < 20 && !this.naming(); i++) await dvSleep(100);
		while (this.naming() && !this.off) await dvSleep(150);
		b.growing = false; if (this.off) return;
		const there = new Set(this.views(b.conf.id).map((v) => v.id)), got = [...b.fresh].filter((id) => there.has(id)); b.fresh.clear();
		if (got.length) this.save(b.guid, { tabs: [...b.conf.tabs, ...got], ...(got.includes(b.view) ? { view: b.view } : {}) });
		this.ownTabs(b); this.tend(b);
	}
	// All tabs of the block are gone: a new copy of the tab it was made from, or else of the first tab of the collection.
	async renew(b) {
		const all = this.tabs(this.collection(b.conf.id)), from = all.find((v) => v.id === this.links.get(b.guid)) || all[0], there = this.views(b.conf.id).map((v) => v.id);
		const id = from && (await this.give(b.conf.id, [from.id], b.guid))?.get(from.id);
		if (!id) return this.toast("Thymer didn't let me make a tab for this block. Do you have the settings of this collection open? Close them first.");
		this.same.set(id, from.id); await this.saveCopies(b.guid, b.conf.id, { tabs: [id, ...b.conf.tabs.filter((x) => there.includes(x))], view: id }, [id]);
	}

	// Thymer's lists with tabs (Ctrl+P, the box for links, the bar of a page) take all tabs of a collection, also the hidden ones. Those of our blocks stay out.
	// And a tab that a plugin draws (Shelf): the plugin only knows the original, so our copy is drawn with the same functions.
	tuneLists(col) {
		let inner = null; try { inner = col._getPlugin(); } catch (e) {}
		const dv = this, over = (name, make) => { const home = dvHome(inner, name); if (!home || home[name].dvBy === this) return; this.undo.push(dvOver(home, name, make)); home[name].dvBy = this; };
		const ours = (v) => v.shown === false && dvOwner(v);
		over('getEnabledViews', (real) => function () { const all = real.call(this); return all.some(ours) ? all.filter((v) => !ours(v)) : all; });
		over('getViewById', (real) => function (id) { return real.call(this, id) || (this.getConfiguration().views || []).find((v) => v.id === id) || null; });
		over('getViewTypeClass', (real) => function (...args) {
			// Which one was it a copy of? After a restart we may not know that any more. Then: the tab of the collection that a plugin draws, with the same name when there are more.
			const { views = [] } = this.getConfiguration(), drawn = views.filter((v) => v.type === 'custom' && !dvOwner(v) && this.customViewHooks?.has?.(v.id));
			for (const v of views) if (v.type === 'custom' && dvOwner(v)) {
				if (v.opts.dyn_view_source) dv.same.set(v.id, v.opts.dyn_view_source);
				else if (drawn.length && !dv.same.has(v.id)) dv.same.set(v.id, (drawn.find((x) => x.label === v.label) || drawn[0]).id);
			}
			for (const [copy, from] of dv.same) for (const n of ['customViewHooks', 'boardCardRenderFunctions', 'boardColumnRenderFunctions', 'galleryCardRenderFunctions', 'tableCellRenderFunctions', 'calendarEventRenderFunctions']) { const fns = this[n]; if (fns instanceof Map && fns.has(from) && !fns.has(copy)) fns.set(copy, fns.get(from)); }
			return real.apply(this, args);
		});
	}

	// The owning line alone is not enough. A duplicate in an unopened note may still
	// use the same IDs. Scan only on explicit cleanup or recovery, in bounded batches.
	async protectReferences(candidates) {
		const records = await this.data.getAllRecords();
		if (!Array.isArray(records) || !records.length) throw new Error('Could not enumerate notes');
		for (let i = 0; i < records.length; i += 12) {
			if (this.off) throw new Error('Plugin stopped');
			await Promise.all(records.slice(i, i + 12).map(async (record) => {
				const lines = await record.getLineItems(false);
				if (!Array.isArray(lines)) throw new Error('Incomplete note');
				for (const li of lines) {
					const raw = li.props?.[DV.LABEL]; if (!raw) continue;
					const conf = dvConf(raw);
					if (!conf) {
						for (const ids of candidates.values()) if ([...ids].some((id) => String(raw).includes(id))) throw new Error('Unknown view format');
						continue;
					}
					const ids = candidates.get(conf.id); if (!ids) continue;
					for (const id of conf.tabs || []) ids.delete(id);
					ids.delete(conf.view);
				}
			}));
		}
		for (const ids of candidates.values()) for (const pending of this.toSave.values()) for (const id of pending.part.tabs || []) ids.delete(id);
		for (const b of this.blocks.values()) if (!b.gone) for (const id of b.own || []) candidates.get(b.conf.id)?.delete(id);
	}
	async leftover() {
		const owners = new Map(), left = [], candidates = new Map(), revision = this.lineRevision;
		for (const c of await this.collections()) {
			const tabs = [], id = c.getGuid();
			for (const v of this.setup(c).views || []) {
				const line = dvOwner(v); if (!line || v.shown !== false || this.tending.has(line) || this.toSave.has(line) || this.wrote.has(line)) continue;
				if (!owners.has(line)) {
					try { owners.set(line, await this.data.getLineItem(line)); } catch (e) { owners.set(line, undefined); }
				}
				const li = owners.get(line), current = dvConf(li?.props?.[DV.LABEL]);
				// A rejected line write can leave an unlinked copy under an existing owner.
				if (li === null || (current?.v === 2 && current.id === id && !current.tabs.includes(v.id)))
					tabs.push({ id: v.id, label: v.label || 'Untitled', line });
			}
			if (!tabs.length) continue;
			candidates.set(id, new Set(tabs.map((v) => v.id)));
			left.push({ id, name: c.getName() || 'Untitled', tabs });
		}
		if (!left.length) return left;
		try { await this.protectReferences(candidates); }
		catch (e) { return Object.assign([], { incomplete: true }); }
		if (revision !== this.lineRevision) return Object.assign([], { incomplete: true });
		return left.map((c) => ({ ...c, tabs: c.tabs.filter((v) => candidates.get(c.id).has(v.id)) })).filter((c) => c.tabs.length);
	}
	// They stay until you ask, because Undo can bring a block back.
	// The question is a message of Thymer with two buttons. Never window.confirm: after that you can't type in the desktop app until you switch to another window (a bug of Electron on Windows).
	async cleanUp() {
		const left = await this.leftover(), n = this.countTabs(left), some = (list, max, name) => list.slice(0, max).map(name).join(max > 5 ? '\n' : ', ') + (list.length > max ? (max > 5 ? '\n' : ' ') + `+ ${list.length - max} more` : '');
		this.asking?.(); if (this.off) return;
		if (left.incomplete) return this.toast("I couldn't check every note. Nothing was deleted. Wait for sync and try again.");
		if (!n) return this.toast('Nothing to clean up. Every separate view still has its block.');
		let t = null; const close = () => { if (this.asking === close) this.asking = null; try { t?.destroy(); } catch (e) {} }; this.asking = close;
		t = this.toast(`Delete ${this.howMany(n)} that are no longer linked to a block?\n${some(left, 6, (c) => c.name + ': ' + some(c.tabs, 4, (v) => v.label))}\nYou can't undo this. Your notes and the normal views of your collections stay. Did you just make a block on another device? Then wait until you see it here.`,
			{ autoDestroyTime: 0, primaryLabel: 'Delete', secondaryLabel: 'Keep', onSecondary: close, onPrimary: () => { if (this.asking !== close) return; close(); this.cleanNow(left); } });
	}
	countTabs(left) { return left.reduce((sum, c) => sum + c.tabs.length, 0); }
	howMany(n) { return n + (n === 1 ? ' view' : ' views'); }
	// You said yes to these. Is one of those blocks back since you were asked? Then its views stay.
	async cleanNow(asked) {
		const revision = this.lineRevision, key = (c, v) => JSON.stringify([c.id, v.line, v.id]);
		const ok = new Set(asked.flatMap((c) => c.tabs.map((x) => key(c, x)))), scan = await this.leftover();
		if (scan.incomplete) return this.toast("I couldn't check every note. Nothing was deleted. Wait for sync and try again.");
		const left = scan.map((c) => ({ ...c, tabs: c.tabs.filter((x) => ok.has(key(c, x))) })).filter((c) => c.tabs.length), n = this.countTabs(left);
		if (!n) return this.toast('Nothing to clean up. Every separate view still has its block.');
		let done = 0;
		for (const c of left) {
			let count = 0;
			const had = (v) => v.shown === false && c.tabs.some((x) => x.id === v.id && x.line === dvOwner(v));
			if (await this.change(c.id, (conf) => {
				if (revision !== this.lineRevision) return false;
				const before = conf.views.length;
				conf.views = conf.views.filter((v) => !had(v));
				count = before - conf.views.length;
				return count > 0;
			})) done += count;
		}
		this.toast(done === n ? `Deleted ${this.howMany(n)}.` : `Deleted ${this.howMany(done)} of ${n}. Close the settings of your collections and try again.`);
	}

	// ───────────── how high, and folding ─────────────

	// Our own buttons: a press must not move Thymer's cursor.
	shield(el, act) {
		for (const n of ['pointerdown', 'pointerup', 'mousedown', 'mouseup']) el.addEventListener(n, (e) => { e.stopPropagation(); if (/down$/.test(n)) e.preventDefault(); });
		el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); act?.(e); });
	}
	makeGrip(b) {
		const g = b.grip; let from = null;
		g.setAttribute('role', 'separator'); g.setAttribute('aria-orientation', 'horizontal'); g.setAttribute('aria-label', 'How high this block is'); g.title = 'Drag to make it higher or lower'; g.tabIndex = 0;
		this.shield(g);
		const now = () => b.body.getBoundingClientRect().height, put = (h) => this.show(b, Math.min(dvHigh(h), b.need || Infinity));
		// Made it so high that all notes fit? Then that means "as high as it needs", also when there are more notes later.
		const keep = (wait) => { const h = Math.round(now()); this.save(b.guid, { h: b.need && h >= b.need ? Math.max(h, dvHigh(b.conf.h), DV.H) : dvHigh(h === DV.OLD ? h + 1 : h) }, wait); };
		const end = (ev) => {
			if (!from || (ev && ev.pointerId !== from.id)) return;
			const moved = Math.abs(now() - from.h) > 1; from = null; b.dragging = false; g.classList.remove('dv-on');
			if (moved) keep(); else this.setHigh(b);
		};
		g.addEventListener('pointerdown', (ev) => { if (ev.button) return; from = { id: ev.pointerId, y: ev.clientY, h: now() }; b.dragging = true; g.classList.add('dv-on'); try { g.setPointerCapture(ev.pointerId); } catch (e) {} });
		g.addEventListener('pointermove', (ev) => { if (from && ev.pointerId === from.id) { ev.stopPropagation(); put(from.h + ev.clientY - from.y); } });
		for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) g.addEventListener(n, end);
		g.addEventListener('keydown', (ev) => { const by = { ArrowDown: 40, ArrowUp: -40 }[ev.key]; if (!by) return; ev.preventDefault(); ev.stopPropagation(); put(now() + by); keep(400); });
	}

	// A block shows all its notes, or the first part of them: never more than you dragged it to, until you click "Show all".
	// b.need = how high all the notes are. 0 = not known yet, Infinity = this page takes all the room it gets.
	fits(b) { const top = dvHigh(b.conf.h); return !!b.loan?.arr || b.need <= top + (top === DV.H ? DV.BIT : 40); }		// just a bit more than fits? Then it all shows. (Did you drag it yourself? Then only when the button would be as high as what is left.)
	tall(b) { const all = b.need || Infinity; return all !== Infinity && (this.full.has(b.guid) || this.fits(b)) ? all : dvHigh(b.conf.h); }
	setHigh(b) {
		if (!/^(live|opening|many|)$/.test(b.body.dataset.state || '')) { b.body.style.height = 'auto'; delete b.frame.dataset.part; return; }
		this.show(b, this.tall(b));
	}
	show(b, h) {
		const { body, frame } = b, all = b.need > 0 && b.need !== Infinity ? b.need : 0, part = !all ? '' : h < all ? 'some' : this.full.has(b.guid) && !this.fits(b) ? 'all' : '';
		body.style.height = h + 'px'; body.style.setProperty('--dv-high', h + 'px'); body.style.setProperty('--dv-need', all ? Math.max(all, h) + 'px' : '100%');
		if ((frame.dataset.part || '') !== part) { if (part) frame.dataset.part = part; else delete frame.dataset.part; }
		this.sayAll(b);
	}
	// "Show all 20". A long collection has pages of its own (Thymer shows 50 or 75 notes at a time): then it is not all of them.
	sayAll(b) {
		const { part } = b.frame.dataset; if (!part) return;
		const pages = b.loan?.bar?.recordsView?.pagination?.nrAvailablePages > 1, text = part === 'all' ? 'Show less' : pages ? 'Show more' : 'Show all' + (b.n ? ' ' + b.n : '');
		if (b.all.textContent !== text) b.all.replaceChildren(text, dvEl('i', 'ti ti-chevron-down'));
		b.all.setAttribute('aria-expanded', String(part === 'all'));
	}
	unroll(b, all) {
		const page = b.row?.closest('.panel-scroller-y'), at = b.all.getBoundingClientRect().top;
		if (all) this.full.add(b.guid); else this.full.delete(b.guid);
		for (const x of this.blocks.values()) if (x.guid === b.guid) this.setHigh(x);
		if (!all && page) page.scrollTop += b.all.getBoundingClientRect().top - at;		// "Show less" stays under your mouse, so you don't end up far down in your note
	}
	// With the keyboard you can get to a note that is under the edge. Then the block opens all the way, and your note scrolls to it.
	reveal(b, el) {
		const tags = !!b.top && b.topBox.contains(el); if (!el?.isConnected || !(tags || b.body.contains(el))) return;
		const page = b.row?.closest('.panel-scroller-y'), half = () => { const r = el.getBoundingClientRect(); return r.top + Math.min(r.height, 120); };
		if (tags) { if (b.topBox.dataset.part === 'some' && half() > b.top.slot.getBoundingClientRect().bottom) { b.top.full = true; this.topHigh(b); } } else if (b.frame.dataset.part === 'some' && half() > b.body.getBoundingClientRect().bottom) this.unroll(b, true);
		if (!page) return;
		const r = el.getBoundingClientRect(), p = page.getBoundingClientRect(), over = r.top - p.top - 60, under = r.bottom - p.bottom + 30;
		if (over < 0) page.scrollTop += over; else if (under > 0) page.scrollTop += Math.min(under, over);
	}
	watchHigh(b) {
		const page = b.loan.page || b.loan.slot.querySelector('.overview-panel'); if (page === b.sized) return;
		if (b.sized) this.sizes.unobserve(b.sized);
		b.sized = page; if (page) { page.dvBlock = b; this.sizes.observe(page); }
	}
	// How high would the page be by itself? For a moment, before anything is drawn, it gets hardly any room. A page that takes all the room it gets (a calendar can do that) says so then.
	measure(b) {
		const { loan, sized: page } = b, slot = loan?.ready && loan.slot, sc = slot && slot.querySelector('.panel-scroller-y');
		if (loan?.planted) return loan.ready && page?.isConnected && page.offsetWidth && !b.conf.fold ? Math.max(48, Math.ceil(page.getBoundingClientRect().height)) : 0;		// it stands in your note by itself, as high as it is
		if (!sc || !page?.isConnected || b.dragging || b.conf.fold || !sc.clientHeight || slot.classList.contains('panel-offscreen')) return 0;
		const low = (h) => { slot.style.setProperty('height', h + 'px', 'important'); return Math.ceil(page.getBoundingClientRect().bottom - sc.getBoundingClientRect().top + sc.scrollTop); };
		let need = low(60);
		need = need < 64 && low(300) > 290 ? Infinity : Math.max(48, need + Math.min(80, Math.max(0, sc.scrollHeight - Math.max(need, sc.clientHeight))));		// and what stands under the notes
		slot.style.removeProperty('height');
		return need;
	}
	// Higher at once, lower a moment later: while a page loads, it is almost empty for a bit.
	refit(b) {
		clearTimeout(b.fitting); const need = this.measure(b); if (!need || need === b.need) return;
		const set = (n) => { for (let i = 0; i < 2 && n; i++) { b.need = n; this.setHigh(b); const now = this.measure(b); n = now > n ? now : 0; } this.needs.set(b.guid, b.need); };		// twice: is there still something under the notes?
		if (b.need ? need > b.need : b.loan.planted) set(need); else b.fitting = this.later(() => { const n = this.measure(b); if (n && n !== b.need) set(n); }, 250);
	}
	// ───────────── saving ─────────────

	// On the screen at once, in every panel that has this note, and then on the line.
	save(guid, part, wait = 0) {
		for (const lines of new Set([...this.known.values(), ...[...this.pages.values()].map((p) => p.lines)])) if (lines.has(guid)) lines.set(guid, { ...lines.get(guid), ...part });
		this.sweep();
		const now = this.toSave.get(guid) || { part: {}, timer: 0 }; Object.assign(now.part, part); this.toSave.set(guid, now);
		clearTimeout(now.timer); now.timer = setTimeout(() => this.saveNow(guid), wait);
	}
	saveNow(guid) {
		clearTimeout(this.toSave.get(guid)?.timer);
		this.saving = this.saving.then(async () => {
			if (!this.toSave.has(guid)) return;
			const li = await this.data.getLineItem(guid), now = this.toSave.get(guid);
			const conf = li && this.confOf(li, true);
			this.toSave.delete(guid); clearTimeout(now?.timer);
			if (!conf || !now) return;
			const raw = JSON.stringify(conf), before = li.props[DV.LABEL];
			if (raw === before) return;
			this.wrote.set(guid, { raw, before });
			try {
				if ((await li.setMetaProperties({ [DV.LABEL]: raw })) === false) throw new Error('not saved');
				let seen = await this.data.getLineItem(guid);
				for (let i = 0; i < 3 && seen?.props?.[DV.LABEL] === before; i++) {
					await dvSleep(50 * (i + 1)); seen = await this.data.getLineItem(guid);
				}
				if (seen?.props?.[DV.LABEL] !== raw) throw new Error('changed before confirmation');
				if (now.part.view && conf.v === 1 && conf.id) await this.relink(li, conf.id, now.part.view);
			} finally { this.wrote.delete(guid); }
		}).catch((e) => {
			console.warn('[Dynamic Views]', e);
			if (!this.off) { this.lookAtPages('*'); this.toast("Thymer didn't save the change to this block."); }
		});
		return this.saving;
	}
	// The link in the line goes to the tab that you see. Only when the line has nothing that we could spoil.
	async relink(li, id, view) {
		const all = li.segments || []; if (!all.every((s) => /^(text|bold|italic|code|ref)$/.test(s.type))) return;
		let hit = false;
		const next = all.map((s) => { if (s.type !== 'ref' || typeof s.text !== 'object' || s.text?.guid !== id || s.text.viewId === view) return { type: s.type, text: s.text }; hit = true; return { type: 'ref', text: { ...s.text, viewId: view } }; });
		if (hit) await li.setSegments(next);
	}

	// ───────────── inserting one ─────────────

	// Remember the line with the cursor: once the list of commands is open, Thymer does not say it any more.
	remember() {
		for (let row of this.carets) {
			if (row.closest('.dv-frame')) continue;
			for (let box; (box = row.parentElement?.closest('.transclusion-container-div, .nb-frame')) && box.closest('.listitem'); ) row = box.closest('.listitem');		// in an embed: the line that the embed is
			this.caret = { slot: row.closest('.panel'), line: row.getAttribute('data-guid') }; return;
		}
	}
	// The note you are in, and your line in it.
	place() {
		const all = this.lender.panels(), byId = (p) => all.find((x) => this.lender.id(x) === this.lender.id(p)), active = this.lender.activePanel();
		let slot = active && this.lender.slotOf(active), panel = active && byId(active);
		while (panel && this.lender.inner(panel)?.srEmbedded) { slot = slot?.parentElement?.closest('.panel'); panel = slot && all.find((p) => this.lender.slotOf(p) === slot); }
		let note = null; try { note = panel?.getActiveRecord() || null; } catch (e) {}
		return note && slot ? { note, slot, line: this.caret?.slot === slot ? this.caret.line : null } : null;
	}

	async insert() {
		const at = this.place(); if (!at) return this.toast('Open a note first, and put your cursor where the collection should come.');
		const list = (await this.collections()).map((c) => ({ guid: c.getGuid(), name: c.getName() || 'Untitled', icon: this.setup(c).icon, managed: this.setup(c).managed?.views === true, tabs: this.tabs(c) })).sort((a, b) => a.name.localeCompare(b.name));
		if (!list.length) return this.toast("I can't find any collections.");
		this.pick(at, 'Which collection?', list.map((c) => ({ label: c.name, icon: dvIcon(c.icon), onSelected: () => {
			if (c.tabs.length < 2) return this.put(at, c, c.tabs[0]);
			this.later(() => this.pick(at, 'Which tab first?', c.tabs.map((v) => ({ label: v.label || 'Untitled', icon: dvIcon(v.icon, DV.ICONS[v.type]), onSelected: () => this.put(at, c, v) }))), 0);
		} })));
	}
	async insertTag() {
		const at = this.place(); if (!at) return this.toast('Open a note first, and put your cursor where the tag should come.');
		const list = await this.tags(at.note); if (!list.length) return this.toast("I can't find any tags. Type one in a note first, for example #ideas.");
		this.pick(at, 'Which tag?', list.map((tag) => ({ label: '#' + tag, icon: 'ti-tag', onSelected: () => this.putTag(at, tag) })));
	}
	// The icon in the line is how we know it: when you press Enter in it, the new line doesn't have one, so that is just a line.
	async insertTags() {
		const at = this.place(); if (!at) return this.toast('Open a note first, and put your cursor where your tags should come.');
		await this.putLine(at, [{ type: 'icon', text: 'ti-tags' }, { type: 'text', text: ' Tags' }], { v: 1, from: 'tags', view: 'wall', sort: 'Name', h: DV.H, fold: 0 });
	}
	// All tags you have. (Thymer has this list, but it is not in the documentation. Is it gone one day? Then only the tags in the note you are in.)
	async tags(note) {
		let all = null;
		for (const c of await this.collections()) { try { all = c._getPlugin().getTagsInWorkspace(); } catch (e) {} if (Array.isArray(all)) break; }
		if (!Array.isArray(all) || !all.length) { try { all = ((await note.getLineItems(false)) || []).flatMap((li) => (li.segments || []).filter((s) => s.type === 'hashtag').map((s) => s.text)); } catch (e) { all = []; } }
		const by = new Map(all.map((x) => [dvBare(x).toLowerCase(), dvBare(x)])); return [...by.values()].filter((x) => dvConf(JSON.stringify({ v: 1, from: 'tag', tag: x }))).sort((x, y) => x.localeCompare(y));
	}
	// Thymer's own list, under the line with your cursor.
	pick(at, inputPlaceholder, options) {
		this.closeList();
		const row = at.line && at.slot.querySelector(`.listitem[data-guid="${CSS.escape(at.line)}"]`), page = at.slot.getBoundingClientRect(), r = row?.getBoundingClientRect(), seen = r && r.bottom > page.top + 40 && r.bottom < innerHeight - 120;
		const spot = dvEl('div'); spot.style.cssText = `position:fixed;width:1px;height:1px;pointer-events:none;left:${Math.max(8, Math.min(innerWidth - 320, seen ? r.left : page.left + page.width / 2 - 150))}px;top:${seen ? r.bottom : page.top + 90}px`;
		document.body.append(spot);
		this.list = { spot, box: this.ui.createDropdown({ attachedTo: spot, inputPlaceholder, options, width: 300 }) };
	}
	closeList() { const l = this.list; this.list = null; if (!l) return; try { l.box?.destroy(); } catch (e) {} l.spot.remove(); }

	// Puts our label on a line, and looks whether it is really there.
	async label(guid, conf) {
		const raw = JSON.stringify(conf); let now = null;
		for (let i = 0; i < 2 && now?.props?.[DV.LABEL] !== raw; i++) { await (await this.data.getLineItem(guid))?.setMetaProperties({ [DV.LABEL]: raw }); now = await this.data.getLineItem(guid); }
		if (now?.props?.[DV.LABEL] !== raw || !this.confOf(now)) return false;
		this.wrote.delete(guid); return true;
	}
	async put(at, col, tab) {
		this.later(() => this.closeList(), 0);
		if (this.settingsOpen(col.guid)) return this.toast('The settings of this collection are open. Save or close them first, and then insert it again.');
		try {
			const { li, here, goOn } = await this.line(at, [{ type: 'ref', text: { guid: col.guid, ...(tab ? { viewId: tab.id } : {}), title: col.name } }]);
			// Its own copy of the tab. If that can't be, the block shows the tabs of the collection itself (format 1).
			const own = tab && !col.managed ? (await this.give(col.guid, [tab.id], li.guid))?.get(tab.id) : null;
			const ok = await this.label(li.guid, { v: own ? 2 : 1, from: 'collection', id: col.guid, view: own || tab?.id || '', h: DV.H, top: 'tabs', fold: 0, ...(own ? { tabs: [own] } : {}) });
			if (!ok) { if (own) await this.change(col.guid, (conf) => { conf.views = conf.views.filter((v) => v.id !== own); }); throw new Error('not saved'); }
			this.lookAtPages(at.note.guid); goOn();		// (Thymer drew your note again for the new tab)
			if (tab && !own) this.toast("Thymer didn't let me make separate tabs in this collection. So this block shows the same tabs as the collection itself, and what you change there changes in both.");
			else if (!this.lender.can()) this.toast('Done. On this device you see the link. The collection itself shows on the computer.');
			else if (!here) this.toast(DV.END);
		} catch (e) { console.warn('[Dynamic Views]', e); this.toast(DV.FAIL); }
	}
	putTag(at, tag) { this.later(() => this.closeList(), 0); return this.putLine(at, [{ type: 'hashtag', text: '#' + tag }, { type: 'text', text: ' ' }], { v: 1, from: 'tag', tag, view: 'wall', sort: '-Modified', h: DV.H, fold: 0 }); }
	async putLine(at, segments, conf) {
		try {
			const { li, here } = await this.line(at, segments);
			if (!(await this.label(li.guid, conf))) throw new Error('not saved');
			this.lookAtPages(at.note.guid); if (!here) this.toast(DV.END);
		} catch (e) { console.warn('[Dynamic Views]', e); this.toast(DV.FAIL); }
	}
	// The line for a new block, in the note you are in, at your cursor. Under it is always an empty line, and that is where your cursor goes, so you can go on writing.
	async line(at, segments) {
		const began = performance.now(), lines = (await at.note.getLineItems(false)) || [], by = new Map(lines.map((x) => [x.guid, x])); let here = by.get(at.line) || null;
		for (let x = here; x; x = by.get(x.parent_guid)) if (x.type === 'table') here = x;		// your cursor is in a table: it comes under the table
		const parent = by.get(here?.parent_guid) || null, all = lines.filter((x) => (by.get(x.parent_guid) || null) === parent);
		const blank = (x) => !!x && /^(text|br)$/.test(x.type) && !lines.some((y) => y.parent_guid === x.guid) && !(x.segments || []).some((s) => typeof s.text !== 'string' || s.text.trim());
		// In an empty line: the block comes above it, so your cursor is under the block already. In another line: the block comes under that one. No cursor: at the end of the note.
		let i = here ? all.indexOf(here) : all.length - 1; if (!blank(all[i])) i++;
		const li = await at.note.createLineItem(parent, all[i - 1] || null, 'text', segments); if (!li) throw new Error('no line');
		const next = blank(all[i]) ? all[i] : await at.note.createLineItem(parent, li, 'text', null), goOn = () => this.goOn(at.slot, next?.guid, began);
		await goOn();
		return { li, here: here || !lines.length, goOn };
	}
	// Your cursor goes to this line, as soon as Thymer has drawn it. Not when you pressed a key or clicked since then: then it stays where you are.
	async goOn(slot, guid, since) { for (let i = 0; guid && i < 25 && !this.off && this.did <= since && !this.putCaret(slot, guid); i++) await dvSleep(20); }
	// (After Note Blocks. How to move the cursor is not in Thymer's documentation. Does it change one day? Then your cursor stays where it was, and all the rest works.)
	putCaret(slot, guid) {
		try {
			const views = window.g_universe.listviews, Pos = views.map((v) => v.selection?._caret?.pos?.constructor).find(Boolean);
			for (const view of views) {
				if (view.$container?.closest('.panel') !== slot) continue;
				const item = view.containers.map((c) => c?.items_by_guid?.[guid]).find((x) => x?.$node?.isConnected), part = item?.linespans?.[0]; if (!item || !Pos) continue;
				if (view.selection._caret.pos?.list_item !== item || !view.hasFocus()) {
					const panel = this.lender.panels().find((p) => this.lender.slotOf(p) === slot); if (panel) this.ui.setActivePanel(panel);
					view.selection.collapse(part ? new Pos(item, part, 0, 'L') : new Pos(item, null, 0, 'B'), true);
				}
				if (!this.phone) window.g_virtual_input.$textarea.focus({ preventScroll: true });		// on a phone that would open the keyboard
				return true;
			}
		} catch (e) {}
		return false;
	}
}
