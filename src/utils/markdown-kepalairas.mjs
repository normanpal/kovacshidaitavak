// @ts-check
// Image caption: a paragraph holding nothing but one image with a title becomes a figure,
// the title its caption. A Sätteri `hastPlugins` entry (Astro's Markdown processor).
//
// The Keystatic text editor (fields.markdoc) saves an image with its "Képaláírás" field as
// the Markdown title: ![Halak a hálóból](halak.jpg "Halak a hálóból a vízbe, a stég mellett.")
//
//   <p><img src alt title></p>  →  <figure><img src alt><figcaption>title</figcaption></figure>
//
// User plugins run before Astro's own image marker, so the title can still be read here;
// the image node itself is kept (wrapped, not rebuilt), so Astro still optimizes it.

/** @param {any} node */
const csakKep = (node) => {
  const tartalom = (node.children ?? []).filter(
    (/** @type {any} */ c) => !(c.type === "text" && !c.value.trim()),
  );
  const kep = tartalom.length === 1 ? tartalom[0] : undefined;
  return kep?.type === "element" && kep.tagName === "img" ? kep : undefined;
};

export default {
  name: "markdown-kepalairas",
  element: {
    filter: ["p"],
    /** @type {(node: any, ctx: any) => void} */
    visit(node, ctx) {
      const kep = csakKep(node);
      const felirat = typeof kep?.properties?.title === "string" ? kep.properties.title.trim() : "";
      if (!kep || !felirat) return;
      // The caption moves to the figcaption (Astro's image step still writes an empty
      // title="" back: harmless, no tooltip).
      ctx.setProperty(kep, "title", null);
      ctx.insertAfter(node, {
        type: "element",
        tagName: "figure",
        properties: {},
        children: [
          kep,
          { type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: felirat }] },
        ],
      });
      ctx.removeNode(node);
    },
  },
};
