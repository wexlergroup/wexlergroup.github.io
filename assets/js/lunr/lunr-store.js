---
layout: none
---
{%- comment -%}
Overrides the theme's search index, which covers only news posts.
Adds the About page, every paper, software package, course, research topic, and group member.
Page sections are found by their headings, so new entries on those pages are indexed automatically.
{%- endcomment -%}

var store = [
  {%- for post in site.posts -%}
  {
    "title": {{ post.title | jsonify }},
    "excerpt": {{ post.content | strip_html | normalize_whitespace | truncatewords: 80 | jsonify }},
    "url": {{ post.url | relative_url | jsonify }}
  },
  {%- endfor -%}

  {%- assign sources = "/papers/ h3,/software/ h3,/teaching/ h2,/research/ h2" | split: "," -%}
  {%- for source in sources -%}
    {%- assign source_parts = source | split: " " -%}
    {%- assign open_tag = source_parts[1] | prepend: "<" -%}
    {%- assign close_tag = source_parts[1] | prepend: "</" | append: ">" -%}
    {%- assign source_page = site.pages | where: "url", source_parts[0] | first -%}
    {%- assign sections = source_page.content | markdownify | split: open_tag -%}
    {%- for section in sections offset: 1 -%}
      {%- assign section_parts = section | split: close_tag -%}
      {%- assign anchor = section_parts[0] | split: 'id="' | last | split: '"' | first -%}
      {%- assign text = section_parts[1] | split: '<div class="publication-links"' | first | split: "<h2" | first -%}
  {
    "title": {{ section_parts[0] | prepend: open_tag | strip_html | normalize_whitespace | jsonify }},
    "excerpt": {{ text | strip_html | normalize_whitespace | truncatewords: 80 | jsonify }},
    "url": {{ source_parts[0] | append: "#" | append: anchor | relative_url | jsonify }}
  },
    {%- endfor -%}
  {%- endfor -%}

  {%- assign members = site.data.people.current_members | concat: site.data.people.former_members | unshift: site.data.people.principal_investigator -%}
  {%- for person in members -%}
    {%- assign role = person.role | default: person.former_role -%}
    {%- assign details = person.background | join: "; " -%}
    {%- if details == "" -%}{%- assign details = person.current_position -%}{%- endif -%}
    {%- capture summary -%}{{ role }}{% if details %}; {{ details }}{% endif %}{%- endcapture -%}
  {
    "title": {{ person.name | jsonify }},
    "excerpt": {{ summary | jsonify }},
    "url": {{ person.name | slugify | prepend: "/people/#" | relative_url | jsonify }}
  },
  {%- endfor -%}

  {%- assign about = site.pages | where: "url", "/about/" | first -%}
  {
    "title": "About the Wexler Group",
    "excerpt": {{ about.excerpt | strip_html | normalize_whitespace | jsonify }},
    "url": {{ "/about/" | relative_url | jsonify }}
  }
]

// The theme splits text only at spaces and hyphens. This extra field, which is searched but not shown,
// also separates words joined by dashes, slashes, and other punctuation, and drops accents.
store.forEach(function (entry) {
  entry.tags = (entry.title + " " + entry.excerpt)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u2013\u2014\/().,;:\u201c\u201d]/g, " ");
});
