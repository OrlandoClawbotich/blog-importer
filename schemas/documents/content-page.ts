import { defineField, defineType } from "sanity";

export default defineType({
  name: "contentPage",
  title: "Content Page",
  type: "document",
  groups: [
    { name: "seo", title: "SEO" },
    { name: "content", title: "Content" },
    { name: "settings", title: "Settings" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "seo",
      title: "SEO Metadata",
      type: "seoMetadata",
      group: "seo",
      options: { collapsible: true, collapsed: false },
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
      group: "content",
    }),
    defineField({
      name: "language",
      title: "Language",
      type: "string",
      options: {
        list: [
          { title: "German (DE)", value: "de" },
          { title: "English (EN)", value: "en" },
        ],
      },
      group: "settings",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "translationRef",
      title: "Translation Reference",
      type: "reference",
      to: [{ type: "contentPage" }],
      group: "settings",
      weak: true,
    }),
    defineField({
      name: "parent",
      title: "Parent Page",
      type: "reference",
      to: [{ type: "contentPage" }],
      group: "settings",
      weak: true,
    }),
    defineField({
      name: "mainContent",
      title: "Main Content",
      type: "contentPageContentBuilder",
      group: "content",
    }),
    defineField({
      name: "isDraft",
      title: "Draft",
      type: "boolean",
      group: "settings",
      initialValue: false,
    }),
  ],
});

