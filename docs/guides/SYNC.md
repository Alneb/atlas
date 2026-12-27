# Atlas's own sync

Keeps a vault the same on every device through your Atlas server (docs/guides/SERVER.md), with no other sync program.
It carries every file of the vault, whatever program changed it, of any size. Off until you switch it on, per vault
and per device.

## What it does
- **When**: a round starts when the vault opens, then every 5 minutes while a window shows it, every 30 when none does.
  **Sync now** in Settings → Vaults starts one at once. What you save in Atlas reaches the server at once, as before.
- **Two devices changed one file**: the lines are merged when they differ in different places. Otherwise both versions
  stay, the second as `name.sync-conflict-…`, listed under Sync conflicts.
- **Deletions** go to `.atlas/trash/` on every copy. When a round would delete a quarter of the files or more (and at least 20), it does
  the rest and waits for your answer about those.
- **Cut off** (no network, a restart): it goes on where it stopped.
- **Programs** (a plugin's helper) stay runnable on every copy.
- **Never sent**: passwords and private keys (`.env`, key files), `.git` folders, `.atlas/cache`, `.atlas/trash`, and
  the versions set aside; nor symbolic links and empty folders. A repository inside a vault travels by its own push and pull.

## Switching a vault from Syncthing
Two programs moving one file make conflict copies, so Atlas refuses to start while the folder has a `.stfolder`.
1. Let Syncthing finish, with nothing left to send on any device.
2. Copy the whole vault somewhere outside it. This is the way back.
3. The server runs the same version of Atlas or a newer one, and has the vault.
4. In Syncthing, remove the folder on every device (its files stay), then delete the `.stfolder` left in it.
5. On one device: Settings → Vaults → the switch under the vault. Wait for its first round, which compares every file
   and copies nothing that is equal. Look under Sync conflicts.
6. Only then the next device.

**Going back**: switch it off on every device, and share the folder in Syncthing again.

## Where it lives
`sync_rounds.rs` (when), `sync_round.rs` (one round), `sync_plan.rs` (what to do with each file: a pure function),
`sync_disk.rs` (the folder), `sync_net.rs` (the network, `/api/lease/{list,piece,part,put,drop}`). Its notes are in
`.atlas/cache/sync/`: deleted, the next round compares everything again and loses nothing, but a deletion not yet
carried comes back. End to end: `crates/atlas-core/tests/own_sync.rs`.
