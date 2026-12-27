// Drawing a block from code that a block may itself contain: rendered Markdown holds ```view blocks, and Home's blocks
// hold rendered Markdown. The registry (lib/blocks.ts) gives the functions as it loads; this module imports types only.
import type { PaneSpec } from "./panes";

/** Where a block is drawn: inside a note, on a page, alone in a tab, or in the sidebar. */
export type BlockHost = "note" | "page" | "tab" | "side";

export interface BlockMounter {
  mountBlock(el: HTMLElement, doc: string, src: string, host?: BlockHost): () => void;
  hydrateBlocks(root: HTMLElement, doc: string): () => void;
  blockTab(src: string, doc: string, title?: string): PaneSpec;
}

let mounter: BlockMounter | undefined;
export function setBlockMounter(m: BlockMounter): void { mounter = m; }
const to = (): BlockMounter => { if (!mounter) throw new Error("lib/block-mount.ts: the block registry is not loaded yet"); return mounter; };

export const mountBlock: BlockMounter["mountBlock"] = (el, doc, src, host) => to().mountBlock(el, doc, src, host);
export const hydrateBlocks: BlockMounter["hydrateBlocks"] = (root, doc) => to().hydrateBlocks(root, doc);
export const blockTab: BlockMounter["blockTab"] = (src, doc, title) => to().blockTab(src, doc, title);
