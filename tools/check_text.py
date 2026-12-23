"""Check chapter sources and the built site for problems the build does not catch.

  python3 tools/check_text.py [site_dir] [files...]

Source checks (zh/**/*.md, or the files given; chapters at status outline are skipped):
  - an @-reference glued to a Chinese character ("见@sec-theory"), which renders as literal text
  - em dashes, straight double quotes in Chinese prose, leftover plan text
  - words that show the writing process, an author speaking of himself, a reader told what
    to feel, "obviously"
  - the first edition's coinages, jargon, and the "not X but Y" turn
Checks of the English edition (en/**/*.md):
  - Chinese characters or punctuation, em dashes
  - the same headings, figures, citations and tables as the Chinese page
  - words that show the writing process or tell the reader what to feel, and filler
Built-site checks (site_dir, default _site):
  - a literal "@sec-", "@fig-", ... or a citation key left in a page's text
  - a literal "**" left in a page's text (a bold that did not close)
Exit status 1 when anything is reported.
"""
import re, sys, os, glob, html

args = sys.argv[1:]
site = args[0] if args and os.path.isdir(args[0]) else '_site'
files = [a for a in args if a.endswith('.md')] or sorted(glob.glob('zh/**/*.md', recursive=True))
problems = 0

def report(where, msg, text=''):
    global problems
    problems += 1
    print(f'{where}: {msg}' + (f'  «{text.strip()[:70]}»' if text else ''))

# Words that show the writing process, the author, or a verdict handed to the reader.
VOICE = [
    (r'大纲|工作稿|原目录|评审(?:者)?(?:建议|意见)|本讲原本|本章', 'the writing process shows through'),
    (r'笔者|我认为|我们认为|在我看来', 'the author speaking of himself; write 本书 or state the claim'),
    (r'不难看出|不难发现|毋庸置疑|毫无疑问', 'tells the reader a step is obvious; drop it or show the step'),
    (r'有趣的是|令人惊讶|令人吃惊|值得注意的是|值得一提的是|需要指出的是|不得不说', 'tells the reader what to feel or notice; state the fact'),
    (r'换句话说，|总而言之|综上所述|一言以蔽之', 'a filler connective; say the point'),
]
# The book's fixed words: one name for each thing, and none of the first edition's coinages.
TERMS = [
    (r'神谕|窄门|面孔|对策|限损|留痕|代理指标|回路', "a coinage of the first edition; say it in ordinary words"),
    (r'智能体', '程序、人工智能 or 软件; the word needs an explanation the book does not give'),
    (r'不是[^，。；]{1,24}，而是', 'the "not X but Y" turn; state Y'),
    (r'赋能|闭环|抓手|底层逻辑|本质上|某种意义上|范式', 'jargon; say what is meant'),
]


for f in files:
    src = open(f, encoding='utf8').read()
    status = re.search(r'^status:\s*(\w+)', src, re.M)
    if status and status.group(1) == 'outline':
        continue
    body = re.sub(r'^---\n.*?\n---\n', lambda m: '\n' * m.group(0).count('\n'), src, count=1, flags=re.S)
    in_code = False
    for i, line in enumerate(body.split('\n'), 1):
        if re.match(r'\s*(```|~~~)', line):
            in_code = not in_code
            continue
        if in_code:
            continue
        text = re.sub(r'`[^`]*`', '', line)
        text = re.sub(r'\$[^$]*\$', '', text)
        where = f'{f}:{i}'
        if re.search(r'[一-鿿A-Za-z0-9_.\-]@[a-z]', text):
            report(where, '@-reference glued to the text before it; put a space before @', text)
        # A single dash joining two terms (组织—公众关系) is a connector, not a 破折号.
        # A dash inside a quoted title (《如虎添翼——记……》) is the title's own.
        bare = re.sub(r'《[^》]*》', '', text)
        if '——' in bare or re.search(r'(?<![一-鿿])—|—(?![一-鿿])', bare):
            report(where, 'em dash', text)
        if re.match(r'\s*计划：', text) or '计划中的图' in text or '（计划）' in text:
            report(where, 'leftover plan text', text)
        if not re.match(r'\s*(:::|\||<)', text) and re.search(r'[一-鿿]"|"[一-鿿]', text):
            report(where, 'straight double quote in Chinese prose; use “ ”', text)
        m = re.search(r'\[-?@[^\]]+\]\s*（\s*@(?:sec|fig|tbl|eq|exr|def|ex|thm|alg)-[^）]*）|（\s*@(?:sec|fig|tbl|eq|exr|def|ex|thm|alg)-[^）]*）\s*\[-?@[^\]]+\]', text)
        if m:
            report(where, 'cross-reference bracket next to a citation; move the cross-reference into the sentence', m.group(0))
        for pat, msg in VOICE:
            m = re.search(pat, text)
            if m:
                report(where, f'"{m.group(0)}": {msg}', text)
        for pat, want in TERMS:
            m = re.search(pat, text)
            # A line that uses the fixed term may name the other word while explaining it
            # (伪草根运动 takes its English name from a brand of 人造草皮).
            if m and want.split('（')[0] not in text:
                report(where, f'"{m.group(0)}": {want}', text)

VOICE_EN = r"(?i)\bin this chapter\b|\bas we (?:saw|have seen)\b|\bit is worth noting\b|\binterestingly\b|\bneedless to say\b|\bin other words\b|\bdelve\b|\bcrucial(?:ly)?\b|\bleverage\b|\brobust\b|\bnot just\b|\bnot only\b"

def marks(path):
    """What a page and its translation must share."""
    s = open(path, encoding='utf8').read()
    return {
        'section ids': re.findall(r'\{#([\w-]+)\}', s),
        'heading levels': re.findall(r'^(#+) ', s, re.M),
        'figures': re.findall(r'^//\| (?:figure|label): (\S+)', s, re.M),
        'references': sorted(set(re.findall(r'(?<![\w@])@([A-Za-z0-9_][\w:-]*\w)', s))),
        'table rows': len(re.findall(r'^\|', s, re.M)),
        'list items': len(re.findall(r'^(?:- |\d+\. )', s, re.M)),
        'status': re.findall(r'^status: (\w+)', s, re.M),
    }

if not [a for a in args if a.endswith('.md')]:
    for f in sorted(glob.glob('en/**/*.md', recursive=True)):
        for i, line in enumerate(open(f, encoding='utf8').read().split('\n'), 1):
            for pat, msg in [(r'[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]', 'Chinese character in the English edition'),
                             ('\u2014', 'em dash'), (VOICE_EN, 'filler, or the writing process showing')]:
                m = re.search(pat, line)
                if m:
                    report(f'{f}:{i}', f'"{m.group(0)}": {msg}', line)
        ours, theirs = marks(f), marks('zh' + f[2:])
        for what in ours:
            if ours[what] != theirs[what]:
                report(f, f'{what} differ from the Chinese page: {ours[what]} / {theirs[what]}')

for p in sorted(glob.glob(os.path.join(site, '**/*.html'), recursive=True)):
    s = open(p, encoding='utf8').read()
    s = re.sub(r'<(script|style|pre|code)\b.*?</\1>', '', s, flags=re.S)
    s = re.sub(r'<[^>]+>', ' ', s)
    s = html.unescape(s)
    for m in re.finditer(r'(?<![\w.])@(sec|exr|tbl|fig|eq|def|ex|thm|alg)-[\w-]+|(?<![\w.\-/])@[a-z][a-z0-9]+(?:1[5-9]|20)\d\d[a-z0-9]*', s):
        report(os.path.relpath(p, site), 'unresolved reference in page text', m.group(0))
    for m in re.finditer(r'.{0,12}\*\*.{0,12}', s):
        report(os.path.relpath(p, site), 'literal ** in page text; move 。？！ outside the bold', m.group(0))

if problems:
    print(f'{problems} problem(s)')
    sys.exit(1)
print('ok')
