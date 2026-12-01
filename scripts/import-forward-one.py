#!/usr/bin/env python3
"""
Import the content of the current Webflow site (www.forward.one) into
src/content/archive/*.json, so the new site can publish the same articles,
company pages and team pages at addresses that keep the old links working
(owner, 2026-12-01: "Make the change and add your suggestions", A0049).

Usage:
  1. Save the pages, one file per address, '/' in the path replaced by '__':
       curl -s https://www.forward.one/sitemap.xml | grep -o '<loc>[^<]*' | sed 's/<loc>//' \
         | while read u; do p=${u#https://www.forward.one/}; \
             curl -sL -o "pages/$(echo "$p" | sed 's|/|__|g').html" "$u"; done
  2. python3 -I scripts/import-forward-one.py pages/

Only text is taken over: titles, dates, facts, paragraphs and headings.
Images, embedded media and links inside the text are not (see
PLACEHOLDERS.md, "Imported from the current site").
"""
import html
import json
import os
import re
import sys
from html.parser import HTMLParser

SRC = sys.argv[1] if len(sys.argv) > 1 else 'pages'
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'content', 'archive')


def clean(t):
    t = html.unescape(t).replace('‍', '').replace('\xa0', ' ')
    return re.sub(r'\s+', ' ', t).strip()


class Rich(HTMLParser):
    """Turns one Webflow rich-text block into [{t: 'p'|'h'|'li'|'quote', x: text}]."""

    BLOCK = {'p': 'p', 'h1': 'h', 'h2': 'h', 'h3': 'h', 'h4': 'h', 'h5': 'h', 'h6': 'h', 'li': 'li', 'blockquote': 'quote'}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.depth = 0
        self.done = False
        self.blocks = []
        self.cur = None
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if self.done:
            return
        if tag == 'div':
            self.depth += 1
        if tag in ('figure', 'script', 'style', 'figcaption'):
            self.skip += 1
        if tag in self.BLOCK and not self.skip:
            if self.cur and self.cur[1].strip():
                self.blocks.append(self.cur)
            self.cur = [self.BLOCK[tag], '']
        if tag == 'br' and self.cur:
            self.cur[1] += ' '

    def handle_endtag(self, tag):
        if self.done:
            return
        if tag in ('figure', 'script', 'style', 'figcaption') and self.skip:
            self.skip -= 1
        if tag in self.BLOCK and self.cur:
            if self.cur[1].strip():
                self.blocks.append(self.cur)
            self.cur = None
        if tag == 'div':
            self.depth -= 1
            if self.depth == 0:
                self.done = True

    def handle_data(self, data):
        if self.done or self.skip:
            return
        if self.cur is None:
            if data.strip():
                self.cur = ['p', '']
            else:
                return
        self.cur[1] += data


def rich_blocks(src, start):
    """Parse the rich-text <div> that starts at index `start`."""
    p = Rich()
    p.feed(src[start:])
    out = []
    for t, x in p.blocks:
        x = clean(x)
        if x:
            out.append({'t': t, 'x': x})
    return out


def richtexts(src):
    # Empty CMS bindings ("w-dyn-bind-empty") hold nothing.
    return [(m.start(), m.group(1)) for m in re.finditer(r'<div[^>]*class="([^"]*w-richtext[^"]*)"', src)
            if 'w-dyn-bind-empty' not in m.group(1)]


def first(rx, src, flags=re.S):
    m = re.search(rx, src, flags)
    return clean(re.sub(r'<[^>]+>', ' ', m.group(1))) if m else ''


def meta_description(src):
    m = re.search(r'<meta content="([^"]*)" name="description"', src) or re.search(r'name="description" content="([^"]*)"', src)
    return clean(m.group(1)) if m else ''


def read(name):
    with open(os.path.join(SRC, name), encoding='utf-8') as f:
        return re.sub(r'<script.*?</script>|<style.*?</style>', '', f.read(), flags=re.S)


def files(prefix):
    return sorted(f for f in os.listdir(SRC) if f.startswith(prefix) and f.endswith('.html'))


# Old categories from /view-all/<category>: which article is in which.
categories = {}
for c in ('featured', 'investment', 'portfolio', 'team'):
    name = f'view-all__{c}.html'
    if os.path.exists(os.path.join(SRC, name)):
        for slug in set(re.findall(r'href="(?:https://www\.forward\.one)?/news/([^"#?]+)"', read(name))):
            categories.setdefault(slug, []).append(c)

articles = []
for f in files('news__'):
    s = read(f)
    slug = f[len('news__'):-5]
    blocks = []
    for pos, cls in richtexts(s):
        if 'blog-text-styling' in cls:
            blocks = rich_blocks(s, pos)
            break
    cats = categories.get(slug, [])
    articles.append({
        'slug': slug,
        'title': first(r'<h1[^>]*>(.*?)</h1>', s),
        'date': first(r'<div class="article-details">\s*([A-Z][a-z]+ \d{1,2}, \d{4})\s*</div>', s),
        'excerpt': meta_description(s),
        'category': next((c for c in cats if c != 'featured'), ''),
        'featured': 'featured' in cats,
        'body': blocks,
    })

companies = []
for f in files('portfolio-companies__'):
    s = read(f)
    slug = f[len('portfolio-companies__'):-5]
    facts = [
        {'label': clean(a).rstrip(':'), 'value': clean(b)}
        for a, b in re.findall(r'<div class="card-title[^"]*">(.*?)</div>\s*<div class="card-subject[^"]*">(.*?)</div>', s, re.S)
        if clean(b)
    ]
    website = re.search(r'href="([^"]+)"[^>]*>(?:(?!</a>).)*?Go to website', s, re.S)
    sections = []
    heads = [(m.start(), clean(re.sub(r'<[^>]+>', ' ', m.group(1)))) for m in re.finditer(r'<h3[^>]*>(.*?)</h3>', s, re.S)]
    for pos, cls in richtexts(s):
        before = [h for h in heads if h[0] < pos]
        heading = before[-1][1] if before else ''
        blocks = rich_blocks(s, pos)
        if blocks and heading:
            # A heading can hold more than one text block: one section.
            if sections and sections[-1]['heading'] == heading:
                sections[-1]['body'] += blocks
            else:
                sections.append({'heading': heading, 'body': blocks})
    companies.append({
        'slug': slug,
        'name': first(r'<title>(.*?)</title>', s),
        'line': first(r'<h1[^>]*>(.*?)</h1>', s),
        'facts': facts,
        # The stealth company's page links to its real website: left out.
        'website': website.group(1) if website and slug != 'https-www-forward-one-portfolio' else '',
        'sections': sections,
    })

people = []
for prefix, group in (('team-member__', 'Investment team'), ('venture-partners__', 'Venture partners')):
    for f in files(prefix):
        s = read(f)
        slug = f[len(prefix):-5]
        bio = []
        for pos, cls in richtexts(s):
            if 'blog-text-styling' in cls:
                bio = [b['x'] for b in rich_blocks(s, pos) if b['t'] in ('p', 'li')]
                break
        if not bio:  # Venture partners: some have only a "Focus & Thesis" text.
            for pos, cls in richtexts(s):
                if 'rich-text-block-17' in cls:
                    bio = [b['x'] for b in rich_blocks(s, pos) if b['t'] in ('p', 'li')]
        quote = ''
        for pos, cls in richtexts(s):
            if 'rich-text-block-16' in cls:
                q = rich_blocks(s, pos)
                quote = q[0]['x'] if q else ''
        linkedin = re.search(r'href="(https://www\.linkedin\.com/in/[^"]+)"', s)
        people.append({
            'slug': slug,
            'group': group,
            # Team members and venture partners use different class names.
            'name': first(r'<h1 class="heading-(?:54|68)">(.*?)</h1>', s) or first(r'<h1[^>]*>(.*?)</h1>', s),
            'role': first(r'<div class="text-block-(?:44|64)">(.*?)</div>', s),
            'intro': first(r'<p class="paragraph-(?:28|37)[^"]*">(.*?)</p>', s),
            'focus': [x for x in (clean(y) for y in re.findall(r'<div class="text-block-(?:46|66)[^"]*">(.*?)</div>', s, re.S)) if x],
            'linkedin': html.unescape(linkedin.group(1)) if linkedin else '',
            'quote': quote,
            'bio': bio,
        })

os.makedirs(OUT, exist_ok=True)
for name, data in (('articles', articles), ('companies', companies), ('people', people)):
    with open(os.path.join(OUT, f'{name}.json'), 'w', encoding='utf-8') as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write('\n')
    print(name, len(data))
