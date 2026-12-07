# Builds demo.html and partners.html, reusing the homepage's head, header, CTA band and footer.
import os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'mockup'))
s = open('index.html').read()
head = s[:s.index('<header class="nav">')]
header = s[s.index('<header class="nav">'):s.index('</header>') + 9]
footer = s[s.index('<footer>'):s.index('</footer>') + 9]
final = s[s.index('<div class="final">'):s.index('<footer>')]
for a in ('features', 'solutions', 'pricing'):
    header = header.replace(f'href="#{a}"', f'href="index.html#{a}"')

def page(title, active, body, fin=True):
    h = head.replace('<title>Paytram | Payments inside Salesforce</title>', f'<title>{title} | Paytram</title>')
    hd = header.replace(f'<a href="{active}">', f'<a class="on" href="{active}">')
    return h + hd + '\n' + body + '\n' + (final if fin else '') + footer + '\n<div class="mock-note">Mockup v2</div>\n</body>\n</html>\n'

demo = '''
<section class="page-hero" style="padding-bottom:40px">
  <div class="wrap">
    <p class="eyebrow">Demo</p>
    <h1>See Paytram in action.</h1>
    
  </div>
</section>
<section style="padding-top:0">
  <div class="wrap" style="max-width:980px">
    <div class="video"><iframe id="vid" src="https://player.vimeo.com/video/1150383992?dnt=1&title=0&byline=0&portrait=0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Paytram demo"></iframe></div>
    <div class="chapters">
      <button class="chapter" data-t="0"><b>0:00</b><span>The payment experience your customers see</span></button>
      <button class="chapter" data-t="308"><b>5:08</b><span>The admin configuration behind it</span></button>
    </div>
    <div class="path alt" style="margin-top:48px;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap">
      <div><h3>Want to see it with your own data model?</h3><p style="margin-top:6px">Book 15 minutes and we'll walk through your use case.</p></div>
      <a class="btn btn-primary arrow" href="https://cal.com/sruly/15" style="margin-top:0">Book a demo</a>
    </div>
  </div>
</section>
<script>
document.querySelectorAll('.chapter').forEach(b=>b.onclick=()=>{
  document.getElementById('vid').src='https://player.vimeo.com/video/1150383992?dnt=1&title=0&byline=0&portrait=0&autoplay=1#t='+b.dataset.t+'s';
});
</script>
'''
open('demo.html', 'w').write(page('Demo', 'demo.html', demo, fin=False))

faq = [('About Paytram', [
    ('What is Paytram?', 'Paytram is a native Salesforce payment layer. Salesforce admins, developers and SIs use it to deliver payments inside Salesforce without building or maintaining custom integrations.'),
    ('What kinds of payment workflows does Paytram support?', 'Billing and invoicing, donations and pledges, membership payments, recurring transactions, payment portals and subscriptions.'),
    ('Do I need to build a custom integration?', 'No. Paytram is reusable infrastructure you deploy across engagements. There is no payment integration to build or maintain.'),
    ('Does Paytram work with our existing Salesforce architecture?', 'Yes. It works with any object model, uses your existing data structures, and extends through standard tools like Flow.'),
    ('Do clients need external systems or APIs?', "No. Paytram runs entirely inside Salesforce. Your client needs an account with one of the supported gateways. If they don't have one yet, we can help them set it up."),
    ('What does Paytram cost?', '$2,500 per org. All features, one price. No per-transaction fees and no per-user fees.'),
    ('How is Paytram different from other payment tools for Salesforce?', 'Most payment tools impose their own data model or move workflows outside Salesforce. Paytram adapts to how you built the implementation, so it fits customized orgs.')]),
  ('About the Partner Program', [
    ('Who is the Partner Program for?', 'Salesforce implementation partners: consultants, ISVs and system integrators who deliver payment features in client projects.'),
    ('Can we use Paytram across multiple client engagements?', 'Each license covers one org. The flows you design can be reused across your whole practice.'),
    ('What benefits do partners get?', 'Dedicated onboarding, ongoing training as the product changes, and a priority support channel. You also get partner materials and implementation resources.'),
    ('Is there a cost to join?', 'No. There is no joining fee and no program fee. The only cost is the per-org license, which you cover or pass to your client.'),
    ('Do you share revenue with partners?', 'No. There are no referral fees or revenue sharing. You own the client relationship, the support and the follow-on work.'),
    ('How are partners onboarded?', 'A 1-on-1 session on the Paytram architecture, implementation patterns and how to position it with clients. After that you have a direct line to our team.'),
    ('What support can partners expect?', 'A dedicated channel with priority response.')])]
faqhtml = ''.join(f'<h3>{g}</h3>' + ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in qs) for g, qs in faq)

partners = f'''
<section class="page-hero">
  <div class="wrap">
    <p class="eyebrow">Partners</p>
    <h1>The native payment layer for Salesforce implementation partners.</h1>
    <p class="lead">Say yes when a client needs payments. Deliver them inside Salesforce, on the client's own data model, without building a custom integration.</p>
    <div class="actions">
      <a class="btn btn-primary arrow" href="https://cal.com/sruly/15">Book a partner call</a>
      <a class="btn btn-ghost" href="#faq">Partner FAQ</a>
    </div>
  </div>
</section>

<section style="padding-top:56px">
  <div class="wrap split">
    <div>
      <h2>Flexibility. Affordability. Compatibility.</h2>
      <p class="muted" style="margin-top:18px;font-size:17px">Deploy flow-based payment infrastructure that works with your existing data models and client environments.</p>
    </div>
    <ul class="check-list">
      <li>Say yes to payment requirements</li>
      <li>Reduce implementation risk</li>
      <li>Avoid custom payment integrations</li>
      <li>Deliver fully native Salesforce solutions</li>
      <li>Expand service opportunities</li>
      <li>All features. One price. No surprise fees.</li>
    </ul>
  </div>
</section>

<section class="clouds">
  <div class="wrap">
    <div class="sec-head">
      <div>
        <p class="eyebrow">Engagement value</p>
        <h2>Payments open up more of the project.</h2>
      </div>
      <p>Payment requirements lead to workflow design, architecture, process automation, integration strategy and ongoing managed services.</p>
    </div>
    <div class="chips" style="justify-content:flex-start;margin:0 0 40px">
      <span class="chip">Billing and invoicing</span><span class="chip">Donations and pledges</span><span class="chip">Memberships and subscriptions</span><span class="chip">Recurring transactions</span><span class="chip">Payment portals</span>
    </div>
    <div class="feat-grid">
      <div class="card"><div class="icon"><svg viewBox="0 0 24 24"><path d="M4 7h16v12H4zM4 7l2-3h12l2 3"/></svg></div><h3>Fully native Salesforce</h3><p>No external systems, no third-party portals and no data sync. Salesforce stays the system of record.</p></div>
      <div class="card"><div class="icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 17.5h7M17.5 14v7"/></svg></div><h3>Built around your implementation</h3><p>Works with any object model and highly customized orgs. No architecture changes forced on the client.</p></div>
      <div class="card"><div class="icon"><svg viewBox="0 0 24 24"><path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H7"/></svg></div><h3>Lower cost for your clients</h3><p>ACH support, flat pricing and card surcharging cut transaction costs. That makes your proposal easier to approve.</p></div>
      <div class="card"><div class="icon"><svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg></div><h3>Less risk</h3><p>Deploy proven payment infrastructure without owning or running payment systems yourself.</p></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="qs" style="max-width:none;margin:0;border-style:solid;background:#fff">
      <div><span class="badge">Per org</span><div class="amt">$2,500<small>All features, one price</small></div></div>
      <div><h3>Simple pricing your clients can approve.</h3><p>About 50% less than competing products. No per-transaction fees. No per-user fees. Joining the partner program is free.</p></div>
      <a class="btn btn-primary arrow" href="https://cal.com/sruly/15">Become a partner</a>
    </div>
  </div>
</section>

<section id="faq" style="padding-top:0">
  <div class="wrap">
    <p class="eyebrow">FAQ</p>
    <h2 style="margin-top:12px">Questions partners ask.</h2>
    <div class="faq">{faqhtml}</div>
  </div>
</section>
'''
open('partners.html', 'w').write(page('Partners', 'partners.html', partners))
print('wrote demo.html, partners.html')
