import html
CSS = open('style.css').read()
def page(i, body, cls=''):
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body class="{cls}">
<div class="sweep"></div><div class="sweep b"></div><div class="frame"></div><div class="frame2"></div>
<div class="count">{i}/7</div>{body}
<div class="foot"><img src="logo.png"><span>LIS BUSINESS INTELLIGENCE</span></div></body></html>'''
def task(n, title, why, prompt, tip):
    return f'''<div class="wrap">
<div class="tag">TASK {n}</div>
<div class="t">{title}</div>
<div class="why">{why}</div>
<div class="pl">COPY THIS PROMPT</div>
<div class="prompt">{prompt}</div>
<div class="tip"><b>Pro tip:</b> {tip}</div>
</div>'''
S = {}
S[1] = '''<div class="wrap c">
<img class="logo" src="logo.png">
<div class="bi"><i></i>BUSINESS INTELLIGENCE<i></i></div>
<div class="h1">STOP DOING<br>THESE 5 TASKS<br>BY HAND</div>
<div class="bar"><span>LET AI DO THEM THIS WEEK</span></div>
<div class="sub">For small-business owners &amp; healthcare professionals</div>
<div class="swipe">Copy-and-paste prompts inside &nbsp;→</div>
</div>'''
S[2] = '''<div class="wrap">
<div class="tag">WHY I TEACH THIS</div>
<div class="t">Systems beat stress.</div>
<div class="body">I've spent <b>27 years in the nursing profession</b>. Every unit that ran well ran on systems: checklists, clear handoffs, reliable follow-ups.</div>
<div class="body">Your business is no different. AI is simply your newest team member. Give it clear instructions and it handles the repeat work, so you can focus on the people only <b>you</b> can serve.</div>
<div class="banner">Clear instructions in.<br>Hours of your week back.</div>
</div>'''
S[3] = task(1, "Answer the questions you hear every day", "Same questions, over and over? Write the answers once.",
 "Here are the 10 questions my customers ask most: [paste]. Write a friendly, clear answer to each in under 60 words, in a warm, professional voice.", "Save the answers as quick replies for your DMs, email and website FAQ.")
S[4] = task(2, "Follow up without forgetting", "Most leads go cold from silence, not from a \u201cno.\u201d",
 "Write 3 short, warm follow-up messages for someone who asked about [my service] but didn't book. One for day 1, day 3 and day 7. No pressure, just helpful.", "Save them as templates on your phone or in your CRM so they are ready every time.")
S[5] = '''<div class="wrap">
<div class="tag">TASK 3</div>
<div class="t sm">Turn messy notes into an action list</div>
<div class="prompt sm">Turn these meeting notes into a clear list of action items, each with who owns it and a due date: [paste notes].</div>
<div class="tag" style="margin-top:34px">TASK 4</div>
<div class="t sm">Reply to long emails in minutes</div>
<div class="prompt sm">Read this email and draft a polite reply in 5 sentences or less that answers every question asked: [paste email].</div>
</div>'''
S[6] = '''<div class="wrap">
<div class="tag">TASK 5</div>
<div class="t sm">Plan a week of posts in one sitting</div>
<div class="prompt sm">I run [type of business] for [who I serve]. Give me 5 post ideas for Monday to Friday, each answering a real question my customers ask, with a one-line hook for each.</div>
<div class="rule"><div class="rh">GROUND RULE</div><div class="rb">Never paste private patient, client or financial details into a public AI tool. Use initials or remove names first.</div></div>
</div>'''
S[7] = '''<div class="wrap c">
<img class="logo" src="logo.png">
<div class="h1 s7">WANT THESE WORKING<br>FOR YOU, AUTOMATICALLY?</div>
<div class="body ctr">Prompts are step one. Systems that run on their own are step two. That's what we build at Limitless Intelligence Systems.</div>
<div class="cta"><div class="ct1">COMMENT</div><div class="ct2">SYSTEMS</div></div>
<div class="body ctr sm2">and I'll send you something to get started.</div>
<div class="save">\U0001F516 Save this post so the prompts are always here.</div>
</div>'''
for i in range(1,8):
    open(f's{i}.html','w').write(page(i, S[i], 'cover' if i in (1,7) else ''))
