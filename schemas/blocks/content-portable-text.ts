import { defineType } from "sanity";

export default defineType({
  name: "contentPortableText",
  title: "Portable Text",
  type: "object",
  fields: [
    {
      name: "body",
      title: "Body",
      type: "blogBodyContent",
      description:
        "Rich body content (headings, images, code, callouts, internal links)",
    },
  ],
});

