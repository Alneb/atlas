package org.atlas.notepad

import org.json.JSONException
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34])
class SceneMergeTest {
    private fun el(id: String, v: Int = 1) = JSONObject().put("id", id).put("type", "freedraw").put("version", v)
    private fun changes(vararg ids: String, gone: List<String> = emptyList()) = Scene.Changes().also { c -> ids.forEach { c.items[it] = el(it, 2) }; c.gone.addAll(gone) }
    private fun ids(text: String) = JSONObject(text).getJSONArray("elements").let { a -> (0 until a.length()).map { a.getJSONObject(it) }.filter { !it.optBoolean("isDeleted") }.map { it.getString("id") } }
    private val file = JSONObject().put("type", "excalidraw").put("elements", org.json.JSONArray().put(el("a")).put(el("b"))).toString()

    @Test fun `what was there stays`() = assertEquals(listOf("a", "b", "c"), ids(Scene.merge(file, changes("c"))))

    @Test fun `a damaged file is not taken for an empty one`() {
        assertThrows(JSONException::class.java) { Scene.merge(file.dropLast(5), changes("c")) }
    }

    @Test fun `changes kept on the device come back the same`() {
        val back = Scene.Changes.of(changes("c", gone = listOf("a")).text())
        assertEquals(listOf("b", "c"), ids(Scene.merge(file, back)))
    }

    @Test fun `changes that waited go with the later ones`() {
        assertEquals(listOf("b", "d"), ids(Scene.merge(file, changes("c", gone = listOf("a")).then(changes("d", gone = listOf("c"))))))
        assertEquals("drawn, erased, and the eraser taken back", listOf("a", "b"), ids(Scene.merge(file, changes(gone = listOf("a")).then(changes("a")))))
    }
}
