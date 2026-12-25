---
layout: none
---
{%- comment -%}
Overrides the theme's search index, which covers only news posts.
Adds every paper, software package, course, research topic, and group member, the About and Join the
Group pages, and the photo descriptions in the gallery. Page sections are found by their headings, so
new entries on those pages are indexed automatically. The Related Work lists on the Research page are
left out, because each of those papers has its own entry.
{%- endcomment -%}

var store = [
  {%- for post in site.posts -%}
  {
    "title": {{ post.title | jsonify }},
    "excerpt": {{ post.content | strip_html | normalize_whitespace | jsonify }},
    "url": {{ post.url | relative_url | jsonify }}
  },
  {%- endfor -%}

  {%- assign sources = "/about/ h2,/papers/ h3,/software/ h3,/teaching/ h2,/research/ h2,/join/ h2" | split: "," -%}
  {%- for source in sources -%}
    {%- assign source_parts = source | split: " " -%}
    {%- assign open_tag = source_parts[1] | prepend: "<" -%}
    {%- assign close_tag = source_parts[1] | prepend: "</" | append: ">" -%}
    {%- assign source_page = site.pages | where: "url", source_parts[0] | first -%}
    {%- assign sections = source_page.content | markdownify | split: open_tag -%}
    {%- assign intro = sections | first | split: "</h1>" | last | split: "<nav" | first | split: "<h2" | first -%}
    {%- assign intro = intro | prepend: " " | prepend: source_page.excerpt | strip_html | normalize_whitespace -%}
    {%- if intro != "" and source_page.url != "/join/" %}
  {
    "title": {{ source_page.title | jsonify }},
    "excerpt": {{ intro | jsonify }},
    "url": {{ source_page.url | relative_url | jsonify }}
  },
    {%- endif -%}
    {%- for section in sections offset: 1 -%}
      {%- assign section_parts = section | split: close_tag -%}
      {%- assign anchor = section_parts[0] | split: 'id="' | last | split: '"' | first -%}
      {%- comment -%} This About section holds only buttons to other pages. {%- endcomment -%}
      {%- if anchor == "explore-our-work" -%}{%- continue -%}{%- endif -%}
      {%- assign section_url = source_parts[0] | append: "#" | append: anchor -%}
      {%- comment -%}
      This short About section repeats the introduction of the Join the Group page. Its entry opens that page,
      and the introduction has no entry of its own, so that the results do not list the same text twice.
      {%- endcomment -%}
      {%- if section_url == "/about/#join-the-group" -%}{%- assign section_url = "/join/" -%}{%- endif -%}
      {%- assign text = section_parts[1] | split: '<div class="publication-links"' | first | split: '<h3 id="related-work' | first | split: "<h2" | first -%}
  {
    "title": {{ section_parts[0] | prepend: open_tag | strip_html | normalize_whitespace | jsonify }},
    "excerpt": {{ text | strip_html | normalize_whitespace | jsonify }},
    "url": {{ section_url | relative_url | jsonify }}
  },
    {%- endfor -%}
  {%- endfor -%}

  {%- assign members = site.data.people.current_members | concat: site.data.people.former_members | unshift: site.data.people.principal_investigator -%}
  {%- for person in members -%}
    {%- assign role = person.role | default: person.former_role -%}
    {%- assign details = person.background | join: "; " -%}
    {%- if details == "" -%}{%- assign details = person.current_position -%}{%- endif -%}
    {%- capture summary -%}{{ role }}{% if person.research %}. {{ person.research | markdownify | strip_html | normalize_whitespace }} {{ details }}{% elsif details %}; {{ details }}{% endif %}{%- endcapture -%}
  {
    "title": {{ person.name | jsonify }},
    "excerpt": {{ summary | jsonify }},
    "url": {{ person.name | slugify | prepend: "/people/#" | relative_url | jsonify }}
  },
  {%- endfor -%}

  {%- assign gallery = site.pages | where: "url", "/gallery/" | first -%}
  {%- capture photos -%}
    {%- for image in site.static_files -%}
      {%- if image.path contains "assets/photos" and site.data.photo_alts[image.path] -%}
        {{ site.data.photo_alts[image.path] }}.{{ " " }}
      {%- endif -%}
    {%- endfor -%}
  {%- endcapture -%}
  {
    "title": {{ gallery.title | jsonify }},
    "excerpt": {{ photos | normalize_whitespace | jsonify }},
    "url": {{ gallery.url | relative_url | jsonify }}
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
