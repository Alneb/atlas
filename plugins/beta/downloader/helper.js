// Built from helper/helper.ts by scripts/dev/plugin-ui.mjs: edit the sources, not this file.
(function(exports) {
	Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
	// plugins/beta/downloader/helper/helper.ts
	const PRESETS = [
		"MeTube",
		"TubeArchivist",
		"tubekeep"
	];
	/** `{name}` in a template replaced by each value, put through `quote` (JSON-escaped in a body, URL-escaped in an address). */
	function fill(template, values, quote) {
		return Object.entries(values).reduce((out, [k, v]) => out.replaceAll(`{${k}}`, quote(String(v ?? ""))), template);
	}
	/** A value inside a JSON string: its escapes, without the quotes. */
	const jsonInner = (v) => JSON.stringify(v).slice(1, -1);
	/** Every reserved character escaped (an address's query part). */
	const urlPart = (v) => atlas.url.quote(v, "");
	const JSON_HEADERS = {
		"Content-Type": "application/json",
		Accept: "application/json"
	};
	function presetOf(s) {
		return PRESETS.find((p) => p === s.preset) ?? "custom";
	}
	/** The note property the answer goes in: the setting, else the preset's own. */
	function answerOf(s) {
		return String(s.answer ?? "").trim() || {
			TubeArchivist: "tubearchivist",
			tubekeep: "tubekeep"
		}[presetOf(s)] || "downloaded";
	}
	const baseOf = (v) => String(v ?? "").trim().replace(/\/+$/, "");
	/** tubekeep's answer to `POST /api/v1/queue`: null when the video is queued or already kept, else why not. */
	function tubekeepRefusal(text) {
		const a = JSON.parse(text || "{}");
		if ((a.queued ?? []).length) return null;
		const reason = a.skipped?.[0]?.reason ?? "nothing queued";
		return reason === "already in the library" ? null : reason;
	}
	/** The requests a preset makes for `t`, in the order to try them (the next one only when the first is unreachable). */
	async function requestsFor(s, t) {
		const address = String(s.address ?? "").trim(), base = baseOf(address);
		const hasToken = Boolean(await atlas.secret("token"));
		switch (presetOf(s)) {
			case "tubekeep": {
				if (!t.youtube) return { skipped: "tubekeep takes only YouTube videos" };
				const headers = {
					...JSON_HEADERS,
					...hasToken ? { Authorization: {
						secret: "token",
						prefix: "Bearer "
					} } : {}
				};
				const body = JSON.stringify({
					targets: [t.youtube],
					keep: s.keep === "Watch later" ? "watch-later" : "archive"
				});
				const page = `${base || baseOf(s.internal)}/watch/${t.youtube}`;
				const at = (b) => ({
					req: {
						url: `${b}/api/v1/queue`,
						method: "POST",
						headers,
						body
					},
					value: page,
					check: tubekeepRefusal
				});
				return [baseOf(s.internal), base].filter(Boolean).map(at);
			}
			case "TubeArchivist": {
				if (!t.youtube) return { skipped: "TubeArchivist takes only YouTube videos" };
				const headers = {
					...JSON_HEADERS,
					...hasToken ? { Authorization: {
						secret: "token",
						prefix: "Token "
					} } : {}
				};
				const body = JSON.stringify({ data: [{
					youtube_id: t.youtube,
					status: "pending"
				}] });
				return [{
					req: {
						url: `${base}/api/download/`,
						method: "POST",
						headers,
						body
					},
					value: `${base}/video/${t.youtube}/`
				}];
			}
			case "MeTube": {
				const body = JSON.stringify({
					url: t.url,
					quality: "best",
					format: t.kind === "song" ? "mp3" : "any"
				});
				return [{
					req: {
						url: `${base}/add`,
						method: "POST",
						headers: { ...JSON_HEADERS },
						body
					},
					value: "requested"
				}];
			}
			case "custom": {
				const values = {
					url: t.url,
					kind: t.kind,
					title: t.title,
					artist: t.artist,
					id: t.youtube
				};
				const method = String(s.method || "POST").toUpperCase();
				const headers = { ...JSON_HEADERS };
				const header = String(s.header ?? "").trim();
				if (header && hasToken) headers[header] = { secret: "token" };
				const req = {
					url: fill(address, values, urlPart),
					method,
					headers
				};
				if (method !== "GET") {
					req.body = fill(String(s.body || "{\"url\": \"{url}\"}"), values, jsonInner);
					JSON.parse(req.body);
				}
				return [{
					req,
					value: "requested"
				}];
			}
		}
	}
	async function send(params) {
		const s = params.settings ?? {};
		const kind = String(params.kind ?? "");
		const answer = answerOf(s);
		const note = params.note ?? {};
		if (String(note[answer] ?? "").trim()) return {};
		if (!(s.kinds ?? ["song"]).includes(kind)) return {
			fields: {},
			skipped: `${kind} is not sent (Settings → Downloader → Kinds to send)`
		};
		const options = params.options ?? {};
		if (s.auto === false && !options.send && !options.archive) return {
			fields: {},
			skipped: "sending is switched off (Settings → Downloader)"
		};
		const ids = params.ids ?? {}, props = params.props ?? {};
		const url = ids.url || props.source;
		const where = String(s.address ?? "").trim() || (presetOf(s) === "tubekeep" ? String(s.internal ?? "").trim() : "");
		if (!url || !where) return {
			fields: {},
			skipped: "no address to send, or no download service set"
		};
		const made = await requestsFor(s, {
			url,
			kind,
			title: props.title,
			artist: props.artist,
			youtube: ids.youtube ?? ""
		});
		if ("skipped" in made) return {
			fields: {},
			skipped: made.skipped
		};
		for (const [i, t] of made.entries()) {
			const last = i === made.length - 1;
			let res;
			try {
				res = await atlas.fetchResponse(last ? t.req : {
					...t.req,
					timeout_secs: 5
				});
			} catch (e) {
				if (last) throw e;
				continue;
			}
			if (res.signin) return { signin: res.signin };
			if (!res.ok) throw new Error(`the download service answered ${res.status}: ${String(res.text ?? "").slice(0, 200)}`);
			const refused = t.check?.(String(res.text ?? ""));
			if (refused) return {
				fields: {},
				skipped: refused
			};
			return { fields: { [answer]: t.value } };
		}
		return {
			fields: {},
			skipped: "no address to send to"
		};
	}
	atlas.methods({ send });
	exports.answerOf = answerOf;
	exports.presetOf = presetOf;
	exports.tubekeepRefusal = tubekeepRefusal;
	return exports;
})({});
