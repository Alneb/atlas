//! Two versions of a drawing (`.excalidraw`) made one, element by element: what a page does with a room's elements, for
//! files that changed on two devices apart. The base (the last version both had) tells "erased on one side" from "new on
//! the other", as Atlas's pages leave erased elements out of the file. The rules are those Folium merges by.
use serde_json::{Map, Value};
use std::collections::HashMap;

type Json = Map<String, Value>;

fn drawing(text: &str) -> Option<(Json, Vec<Value>)> {
    let Value::Object(mut all) = serde_json::from_str(text).ok()? else { return None };
    let Value::Array(elements) = all.remove("elements")? else { return None };
    elements.iter().all(|e| id(e).is_some()).then_some((all, elements))
}

fn id(e: &Value) -> Option<&str> {
    e.get("id")?.as_str()
}
fn number(e: &Value, key: &str) -> i64 {
    e.get(key).and_then(Value::as_i64).unwrap_or(0)
}
fn erased(e: &Value) -> bool {
    e.get("isDeleted") == Some(&Value::Bool(true))
}

/// The one of two versions of an element that holds: the higher version, on a tie the lower nonce (Excalidraw's rule),
/// then one version up, as a page passes over a tie.
fn winner(o: &Value, t: &Value) -> Value {
    use std::cmp::Ordering::*;
    match number(o, "version").cmp(&number(t, "version")) {
        Greater => o.clone(),
        Less => t.clone(),
        Equal if o == t => o.clone(),
        Equal => {
            let mut won = if number(o, "versionNonce") <= number(t, "versionNonce") { o.clone() } else { t.clone() };
            won["version"] = (number(o, "version") + 1).into();
            won
        }
    }
}

/// The merged file; `None` when one of them is no whole drawing, or a side is empty where there was something (a file
/// that came to nothing is not one whose elements were all erased). Without a base nothing counts as erased by missing.
pub fn merge(base: Option<&str>, ours: &str, theirs: &str) -> Option<String> {
    let ((mut all, o), (other, t)) = (drawing(ours)?, drawing(theirs)?);
    let was: HashMap<String, i64> = match base {
        Some(b) => drawing(b)?.1.iter().filter_map(|e| Some((id(e)?.to_string(), number(e, "version")))).collect(),
        None => HashMap::new(),
    };
    if !was.is_empty() && (o.is_empty() || t.is_empty()) {
        return None;
    }
    // on one side only: new or changed there since the base, or erased on the other
    let lives = |e: &Value| erased(e) || id(e).and_then(|i| was.get(i)).is_none_or(|v| number(e, "version") > *v);
    let by: HashMap<&str, &Value> = t.iter().filter_map(|e| Some((id(e)?, e))).collect();
    let mine: std::collections::HashSet<&str> = o.iter().filter_map(id).collect();
    let mut out: Vec<Value> = o
        .iter()
        .filter_map(|e| match by.get(id(e)?) {
            Some(theirs) => Some(winner(e, theirs)),
            None => lives(e).then(|| e.clone()),
        })
        .collect();
    out.extend(t.iter().filter(|e| id(e).is_some_and(|i| !mine.contains(i)) && lives(e)).cloned());
    // pictures by their names, those of both; the rest of the file (the view, the grid) stays ours
    if let Some(Value::Object(theirs)) = other.get("files") {
        if let Value::Object(files) = all.entry("files").or_insert_with(|| Json::new().into()) {
            for (k, v) in theirs {
                files.entry(k.clone()).or_insert_with(|| v.clone());
            }
        }
    }
    all.insert("elements".into(), Value::Array(out));
    serde_json::to_string(&Value::Object(all)).ok().map(|s| s + "\n")
}

#[cfg(test)]
mod tests {
    use super::*;

    fn file(elements: &[(&str, i64)]) -> String {
        let all: Vec<Value> = elements.iter().map(|(i, v)| serde_json::json!({"id": i, "type": "freedraw", "version": v, "versionNonce": 5})).collect();
        serde_json::json!({"type": "excalidraw", "elements": all, "appState": {}, "files": {}}).to_string()
    }
    fn got(text: &str) -> Vec<(String, i64)> {
        let mut v: Vec<_> = drawing(text).unwrap().1.iter().map(|e| (id(e).unwrap().to_string(), number(e, "version"))).collect();
        v.sort();
        v
    }
    fn are(want: &[(&str, i64)]) -> Vec<(String, i64)> {
        want.iter().map(|(i, v)| (i.to_string(), *v)).collect()
    }

    #[test]
    fn written_and_erased_on_both_sides_nothing_is_lost_or_comes_back() {
        let base = file(&[("a", 1), ("b", 1), ("c", 1), ("d", 1)]);
        let ours = file(&[("a", 1), ("c", 2), ("d", 1), ("new here", 1)]); // b erased, c changed
        let theirs = file(&[("a", 3), ("b", 1), ("d", 1), ("new there", 1)]); // c erased, a changed
        let want = are(&[("a", 3), ("c", 2), ("d", 1), ("new here", 1), ("new there", 1)]);
        assert_eq!(got(&merge(Some(&base), &ours, &theirs).unwrap()), want);
        assert_eq!(got(&merge(Some(&base), &theirs, &ours).unwrap()), want, "the same whichever is the file");
    }

    #[test]
    fn without_a_base_both_sides_are_kept_whole() {
        assert_eq!(got(&merge(None, &file(&[("a", 1)]), &file(&[("b", 1)])).unwrap()), are(&[("a", 1), ("b", 1)]));
    }

    #[test]
    fn a_tie_has_one_winner_from_both_sides() {
        let e = |nonce: i64, x: i64| serde_json::json!({"elements": [{"id": "a", "version": 4, "versionNonce": nonce, "x": x}]}).to_string();
        let (one, two) = (merge(None, &e(1, 10), &e(2, 20)).unwrap(), merge(None, &e(2, 20), &e(1, 10)).unwrap());
        assert_eq!(one, two);
        let won = drawing(&one).unwrap().1.remove(0);
        assert_eq!((number(&won, "x"), number(&won, "version")), (10, 5));
    }

    #[test]
    fn a_side_that_is_empty_or_broken_is_left_for_the_user() {
        let some = file(&[("a", 1)]);
        assert_eq!(merge(Some(&some), &some, &file(&[])), None);
        assert_eq!(merge(Some(&some), &some, "{\"elements\": [{\"id\": \"a\""), None);
        assert_eq!(merge(Some("not a drawing"), &some, &some), None);
    }

    #[test]
    fn pictures_of_both_sides_stay() {
        let with = |f: &str| format!("{{\"elements\": [], \"files\": {{\"{f}\": {{\"id\": \"{f}\"}}}}}}");
        let m: Value = serde_json::from_str(&merge(None, &with("p"), &with("q")).unwrap()).unwrap();
        assert_eq!(m["files"].as_object().unwrap().len(), 2);
    }
}
