# LIS carousel 2027-01-02: turn what's in your head into SOPs
import os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build'))
CSS = open('style.css').read()
def page(i, body, cls=''):
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body class="{cls}">
<div class="sweep"></div><div class="sweep b"></div><div class="frame"></div><div class="frame2"></div>
<div class="count">{i}/7</div>{body}
<div class="foot"><img src="logo.png"><span>LIS BUSINESS INTELLIGENCE</span></div></body></html>'''
def task(n, title, why, prompt, extra):
    return f'''<div class="wrap">
<div class="tag">STEP {n}</div>
<div class="t">{title}</div>
<div class="why">{why}</div>
<div class="pl">COPY THIS PROMPT</div>
<div class="prompt">{prompt}</div>
{extra}
</div>'''
def tip(t): return f'<div class="tip"><b>Pro tip:</b> {t}</div>'
S = {}
S[1] = '''<div class="wrap c">
<img class="logo" src="logo.png">
<div class="bi"><i></i>BUSINESS INTELLIGENCE<i></i></div>
<div class="h1">GET IT OUT<br>OF YOUR HEAD<br>&amp; ON PAPER</div>
<div class="bar"><span>4 AI PROMPTS FOR YOUR SOPs</span></div>
<div class="sub">Step-by-step guides anyone on your team can follow</div>
<div class="swipe">Swipe for the prompts &nbsp;→</div>
</div>'''
S[2] = '''<div class="wrap">
<div class="tag">WHY THIS MATTERS</div>
<div class="t">Good systems<br>protect people.</div>
<div class="body">In <b>27 years in the nursing profession</b>, from infection control to leading nursing teams, I saw it daily: clear written procedures keep care steady, even on the busiest shift.</div>
<div class="body">Your business needs the same. If a process lives only in your head, the business can't run without you.</div>
<div class="banner">Write it once.<br>Do it right every time.</div>
</div>'''
S[3] = task(1, "List what you repeat", "You can't write down what you haven't named.",
 "I run a [type of business]. List the 10 tasks I most likely repeat every week, grouped into client work, admin and marketing.",
 tip("Start with the task that causes the most mistakes or questions."))
S[4] = task(2, "Turn notes into steps", "You already know how. AI just organizes it.",
 "Here are my rough notes on how I [task]: [paste notes]. Turn them into a numbered SOP with its purpose, who does it and the tools needed.",
 tip("Record a voice memo while you do the task, then paste the transcript."))
S[5] = task(3, "Add a done-right checklist", "Checklists catch what memory misses.",
 "Create a short checklist to confirm this SOP was done right. Add the 3 most common mistakes and how to avoid them.",
 tip("Keep each checklist to one page so people actually use it."))
S[6] = task(4, "Test it with<br>fresh eyes", "A good SOP works for someone who's never done the task.",
 "Read this SOP as a brand-new assistant. List any unclear steps and questions, then rewrite it in plain language.",
 '<div class="rule"><div class="rh">GROUND RULE</div><div class="rb">Never paste private patient, client or financial details into a public AI tool. Use placeholders like [Client Name] instead.</div></div>')
S[7] = '''<div class="wrap c">
<img class="logo" src="logo.png">
<div class="h1 s7">WANT THESE WORKING<br>FOR YOU, AUTOMATICALLY?</div>
<div class="body ctr">Picture SOPs that feed your training, checklists and reminders without you chasing them. That's what we build at Limitless Intelligence Systems.</div>
<div class="cta"><div class="ct1">COMMENT</div><div class="ct2">SYSTEMS</div></div>
<div class="body ctr sm2">and I'll send you something to get started.</div>
<div class="save">\U0001F516 Save this post so the prompts are always here.</div>
</div>'''
for i in range(1,8):
    open(f's{i}.html','w').write(page(i, S[i], 'cover' if i in (1,7) else ''))
