// Unit tests for workspace path arithmetic (ui/src/lib/paths.ts): resolving note-relative links, the shown-name rule
// (a text note loses its extension outside the file explorers, everything else keeps it), and slugs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { basename, dirOf, IMAGE_RE, isNote, keepExt, resolveInVault, resolveRel, shownName, shownPath, slug, wikilinkFor } from "../src/lib/paths.ts";

test("resolveRel joins a relative path onto a note's folder, clamping at the root", () => {
  assert.equal(resolveRel("../a.md", "n/d"), "n/a.md");
  assert.equal(resolveRel("./x.md", "n"), "n/x.md");
  assert.equal(resolveRel("../../../a.md", "n"), "a.md"); // clamps, does not climb out
});

test("resolveInVault returns null when a `..` climbs out of the vault", () => {
  assert.equal(resolveInVault("../../x.md", "a"), null);
  assert.equal(resolveInVault("sub/x.md", "a"), "a/sub/x.md");
  assert.equal(resolveInVault("/x/../y.md"), "y.md"); // a leading slash is vault-root
});

test("dirOf and basename", () => {
  assert.equal(dirOf("a/b/c.md"), "a/b");
  assert.equal(dirOf("top.md"), "");
  assert.equal(basename("a/b/c.md"), "c.md");
  assert.equal(basename("notes/"), "notes");
});

test("isNote / shownName drop a text note's extension but keep every other file's", () => {
  assert.equal(isNote("a/hub.md"), true);
  assert.equal(isNote("a/pic.png"), false);
  assert.equal(isNote("a/draw.excalidraw.md"), false); // a drawing is not a text note
  assert.equal(shownName("notes/hubbard.md"), "hubbard");
  assert.equal(shownName("a/paper.pdf"), "paper.pdf");
  assert.equal(shownPath("notes/hubbard.md"), "notes/hubbard");
  assert.equal(shownPath("a/paper.pdf"), "a/paper.pdf");
});

test("keepExt restores the extension a shown-without-it name lost, unless retyped", () => {
  assert.equal(keepExt("hubbard.md", "new"), "new.md");
  assert.equal(keepExt("hubbard.md", "new.md"), "new.md");
  assert.equal(keepExt("paper.pdf", "other"), "other"); // shown with its ext: nothing re-added
});

test("wikilinkFor writes Obsidian's link; a picture embeds", () => {
  assert.equal(wikilinkFor("a/note.md"), "[[note]]");
  assert.equal(wikilinkFor("a/pic.png", { embed: true }), "![[pic.png]]");
  assert.equal(wikilinkFor("a/pic.png"), "[[pic.png]]"); // no embed: a plain link
  assert.equal(IMAGE_RE.test("x.JXL"), true);
});

test("slug folds accents and runs of punctuation", () => {
  assert.equal(slug("Éric Café!!"), "eric-cafe");
  assert.equal(slug("  --Hello, World--  "), "hello-world");
  assert.equal(slug("日本語"), ""); // nothing ASCII left
});
