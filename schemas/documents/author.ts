import { defineType, defineField } from "sanity";

export default defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Author Name",
      type: "string",
    }),
    defineField({
      name: "bio",
      title: "Author Bio",
      type: "text",
    }),
  ],
});

