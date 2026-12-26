# LIS carousel 2026-12-26: onboarding new clients
import os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'build'))
CSS = open('style.css').read()
def page(i, body, cls=''):
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body class="{cls}">
<div class="sweep"></div><div class="sweep b"></div><div class="frame"></div><div class="frame2"></div>
<div class="count">{i}/7</div>{body}
<div class="foot"><img src="logo.png"><span>LIS BUSINESS INTELLIGENCE</span></div></body></html>'''
def task(n, title, why, prompt, tip):
    return f'''<div class="wrap">
<div class="tag">STEP {n}</div>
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
<div class="h1">ONBOARD<br>NEW CLIENTS<br>LIKE A PRO</div>
<div class="bar"><span>4 AI PROMPTS, ZERO CHAOS</span></div>
<div class="sub">For small-business owners &amp; healthcare professionals</div>
<div class="swipe">Swipe for the prompts &nbsp;→</div>
</div>'''
S[2] = '''<div class="wrap">
<div class="tag">WHY THIS MATTERS</div>
<div class="t">First days<br>set the tone.</div>
<div class="body">In <b>27 years in the nursing profession</b>, I learned that a calm, organized admission shapes the whole stay. People relax when they know what happens next.</div>
<div class="body">Your clients are no different. A clear onboarding system builds trust from day one, and AI can draft every piece of it for you.</div>
<div class="banner">Clear first steps.<br>Confident clients.</div>
</div>'''
S[3] = task(1, "Send a warm welcome", "The first message tells them they chose well.",
 "Write a warm welcome email for a new client of my [type of business]. Thank them, explain what happens in the first 7 days and tell them how to reach me. Under 150 words.",
 "Save it as a template so every client gets the same great start.")
S[4] = task(2, "Build your intake checklist", "Missing details now means delays later.",
 "List everything I should collect from a new client before we start working together as a [type of business]. Group it into a simple checklist I can send.",
 "Turn the list into a short online form so answers arrive organized.")
S[5] = task(3, "Answer questions before they ask", "Clear expectations prevent most frustration.",
 "Write a one-page \u201cWhat to Expect\u201d guide for new clients of my [service]. Cover timelines, how to contact me, response times and their first steps.",
 "Send it with your welcome email and pin it in your client portal.")
S[6] = '''<div class="wrap">
<div class="tag">STEP 4</div>
<div class="t">A one-week check-in</div>
<div class="why">A quick check-in catches small worries early.</div>
<div class="pl">COPY THIS PROMPT</div>
<div class="prompt">Write a short, friendly check-in message for a client who started with me a week ago. Ask how it is going and invite one question.</div>
<div class="rule"><div class="rh">GROUND RULE</div><div class="rb">Never paste private patient, client or financial details into a public AI tool. Use placeholders like [Client Name] instead.</div></div>
</div>'''
S[7] = '''<div class="wrap c">
<img class="logo" src="logo.png">
<div class="h1 s7">WANT THESE WORKING<br>FOR YOU, AUTOMATICALLY?</div>
<div class="body ctr">Picture welcome emails, forms and check-ins that go out on their own. That's what we build at Limitless Intelligence Systems.</div>
<div class="cta"><div class="ct1">COMMENT</div><div class="ct2">SYSTEMS</div></div>
<div class="body ctr sm2">and I'll send you something to get started.</div>
<div class="save">\U0001F516 Save this post so the prompts are always here.</div>
</div>'''
for i in range(1,8):
    open(f's{i}.html','w').write(page(i, S[i], 'cover' if i in (1,7) else ''))
