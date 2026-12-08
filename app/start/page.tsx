import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Section } from "@/components/primitives";
import { JsonLd, breadcrumb } from "@/components/JsonLd";

const APP = "https://app.e-biz.co.ke";
const SIGNUP = `${APP}/signup`;
const FEE = "3%";

export const metadata: Metadata = {
  title: "Start your online shop — no monthly fee",
  description:
    "Open an online shop on E-biz in under a minute: your own address, a designed storefront, M-Pesa and card payments with no gateway to set up, and payouts to your M-Pesa. No monthly fee, just 3% per online payment.",
  alternates: { canonical: "https://e-biz.co.ke/start" },
  openGraph: {
    title: "Start your online shop on E-biz",
    description: "Your shop online in under a minute. No monthly fee, 3% per online payment, paid out to your M-Pesa.",
    url: "https://e-biz.co.ke/start",
  },
};

const STEPS = [
  { n: "1", title: "Create your account", body: "An email and a password. We send a link to confirm the email is yours; that's the only check." },
  { n: "2", title: "Name your shop", body: "Type your shop's name and it becomes your address, like amina.e-biz.co.ke. It's live the moment you press Create." },
  { n: "3", title: "Pick a look", body: "Start from a ready-made design, change the colours, fonts and sections, preview it privately, then publish." },
  { n: "4", title: "Add products and share", body: "Add products with photos, prices and stock, tell us where to pay you, and share your link. Customers can pay straight away." },
];

const FEATURES: Array<{ title: string; body: string; tint: string; soon?: boolean }> = [
  { title: "A storefront on your own address", body: "Every shop gets its own address on e-biz.co.ke, served over HTTPS, with fast pages built on the server so they load quickly on any phone.", tint: "var(--accent)" },
  { title: "Designs you can make your own", body: "Two starter designs to begin with, thirteen kinds of section (hero, product rails, category grids, banners, FAQs, testimonials, store locator, countdown and more), eleven typefaces, your colours. Change anything, preview it, publish it, roll back if you change your mind.", tint: "var(--violet)" },
  { title: "Found on Google", body: "Each shop gets its own sitemap, search-engine rules, product and business structured data, clean addresses and page titles. Your shop is hidden from search until it has products, so nobody finds an empty page.", tint: "var(--blue)" },
  { title: "The full E-biz back office", body: "Products and variants, categories, stock, orders, customers, coupons, delivery zones and fees, emails, and an activity log. The same admin our managed stores use, on its own address for your shop.", tint: "var(--teal)" },
  { title: "Your team, with the right access", body: "Invite staff by email. Start them as Manager or Staff and each person signs in with their own account, so you always know who changed what.", tint: "var(--green)" },
  { title: "Payments with nothing to set up", body: "Customers pay by M-Pesa or card through E-biz. You don't open a payment-gateway account, wait for approval or paste any keys.", tint: "var(--pink)" },
  { title: "Your own domain", body: "Point your existing domain (yourshop.com) at your E-biz shop, with the security certificate handled for you.", tint: "var(--accent)", soon: true },
  { title: "AI that edits your design", body: "Describe the change you want (“make it feel like a bakery”) and see it in a preview before anything goes live.", tint: "var(--violet)", soon: true },
];

const MONEY = [
  { k: "No monthly fee", v: "Open your shop and keep it open without paying anything until you sell." },
  { k: `${FEE} per online payment`, v: "Taken from each M-Pesa or card payment. It covers payment processing too; there is no second fee from a gateway." },
  { k: "Paid to your M-Pesa", v: "Your share goes to the M-Pesa number or till you give us. Each sale waits 24 hours before it can be paid out, in case a payment is reversed." },
  { k: "See every shilling", v: "Settings → Payments shows each payment, the fee, what you get, what's waiting and every payout." },
];

const FAQS: Array<{ q: string; a: string }> = [
  { q: "What does it cost?", a: `Nothing a month. When a customer pays online, E-biz keeps ${FEE} of the payment and the rest is yours. That ${FEE} includes card and M-Pesa processing.` },
  { q: "How and when do I get paid?", a: "To the M-Pesa number or till you save in Settings → Payments. A sale can be paid out 24 hours after it's made, and we send payouts once at least KES 100 is ready. If you change your payout number, nothing goes to the new number for 24 hours, so a stolen login can't redirect your money." },
  { q: "Do I need a payment-gateway account?", a: "No. Payments are taken on E-biz's account and your share is paid to you. You never handle gateway keys." },
  { q: "Can customers pay cash on delivery?", a: "Not on self-serve shops yet. Online payment by M-Pesa or card is what's available today." },
  { q: "Can I use my own domain?", a: "It's coming soon. Your shop works on its e-biz.co.ke address from day one, and you'll be able to point your own domain at it without moving anything." },
  { q: "Who can see my shop's data?", a: "You and the team members you invite. Every shop's data is kept in its own separate space in our database, so one shop can never read another's." },
  { q: "Can I change the design myself?", a: "Yes. Colours, fonts, buttons, header and footer styles, and the sections on your home page, with a private preview link before you publish. Earlier versions are kept so you can go back." },
  { q: "I run a bigger business. Is this right for me?", a: "Self-serve is for getting online fast. If you need several branches, your own server, ERP or POS integrations, or a fully custom storefront, our managed E-biz plans are built for that." },
  { q: "Can I earn by recommending E-biz shops?", a: "Yes. With an E-biz account you can join the affiliate programmes of E-biz shops, share your links, and see all your earnings in one place." },
];

const card: React.CSSProperties = { padding: 26, borderRadius: 20, border: "1px solid var(--line-soft)", background: "var(--bg)" };

function ShopPicture() {
  const tiles = ["var(--violet)", "var(--blue)", "var(--teal)", "var(--green)", "var(--pink)", "var(--accent)"];
  return (
    <div aria-hidden style={{ position: "relative", maxWidth: 480, width: "100%", margin: "0 auto" }}>
      <div style={{ borderRadius: 22, background: "var(--bg)", border: "1px solid var(--line-soft)", boxShadow: "0 40px 90px -40px rgba(0,0,0,.45)", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 16px", borderBottom: "1px solid var(--line-softer)" }}>
          <span style={{ width: 9, height: 9, borderRadius: 9, background: "var(--accent)" }} />
          <span style={{ width: 9, height: 9, borderRadius: 9, background: "var(--line-soft)" }} />
          <span style={{ width: 9, height: 9, borderRadius: 9, background: "var(--line-soft)" }} />
          <span className="mono" style={{ marginLeft: 10, flex: 1, fontSize: 12, padding: "5px 12px", borderRadius: 99, background: "var(--accent-soft)", color: "var(--accent-ink)" }}>
            amina.e-biz.co.ke
          </span>
        </div>
        <div style={{ padding: 16 }}>
          <div style={{ borderRadius: 14, padding: "18px 20px", background: "var(--accent)", color: "#15110F" }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", opacity: 0.7 }}>New this week</div>
            <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 24, letterSpacing: "-.02em", marginTop: 4 }}>Fresh from the kitchen</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 12 }}>
            {tiles.map((c, i) => (
              <div key={i}>
                <div style={{ aspectRatio: "1", borderRadius: 12, background: `color-mix(in oklab, ${c} 16%, transparent)`, display: "grid", placeItems: "center" }}>
                  <span style={{ width: "46%", height: "46%", borderRadius: i % 2 ? 10 : 99, background: c }} />
                </div>
                <div style={{ height: 6, width: "80%", borderRadius: 6, background: "var(--line-soft)", marginTop: 8 }} />
                <div style={{ height: 6, width: "40%", borderRadius: 6, background: c, opacity: 0.6, marginTop: 5 }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", right: -14, bottom: -20, display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 16, background: "var(--ink)", color: "var(--bg)", boxShadow: "0 20px 50px -20px rgba(0,0,0,.5)" }}>
        <span style={{ width: 34, height: 34, borderRadius: 99, background: "var(--good)", display: "grid", placeItems: "center", color: "#fff", fontWeight: 700 }}>✓</span>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14 }}>KES 3,450 paid</div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>KES 3,346.50 to your M-Pesa</div>
        </div>
      </div>
    </div>
  );
}

export default function StartPage() {
  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }, { name: "Start your shop", path: "/start" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <Nav />
      <main>
        <Section id="start-top" ariaLabel="Start your online shop">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 56, alignItems: "center" }}>
            <div>
              <span className="eyebrow">Self-serve shops</span>
              <h1 style={{ fontFamily: "var(--display)", fontWeight: 600, fontSize: "clamp(38px, 5vw, 66px)", lineHeight: 1.02, letterSpacing: "-0.03em", margin: "16px 0 0", textWrap: "balance" }}>
                Your shop, <span style={{ color: "var(--accent-ink)" }}>online in a minute.</span>
              </h1>
              <p className="section-lede" style={{ marginTop: 20 }}>
                Pick a name and you get a live shop on its own address. Choose a design, add your products and share
                the link. Customers pay by M-Pesa or card, and your money goes to your M-Pesa.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
                <a href={SIGNUP} className="btn btn-primary" style={{ fontSize: 16, padding: "14px 26px" }}>
                  Create your shop <span className="arrow">→</span>
                </a>
                <a href="#how" className="btn btn-ghost" style={{ fontSize: 16, padding: "14px 26px" }}>
                  How it works
                </a>
              </div>
              <p style={{ color: "var(--ink-3)", fontSize: 14, marginTop: 16 }}>
                No monthly fee · {FEE} per online payment · No card needed to start
              </p>
            </div>
            <ShopPicture />
          </div>
        </Section>

        <Section id="how" ariaLabel="How it works" style={{ background: "var(--bg-2)" }}>
          <span className="eyebrow">How it works</span>
          <h2 className="section-title" style={{ marginBottom: 44 }}>
            Four steps. <em>No developer.</em>
          </h2>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 22 }}>
            {STEPS.map((s) => (
              <li key={s.n} style={card}>
                <span aria-hidden style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: 12, background: "var(--accent)", color: "#15110F", fontFamily: "var(--display)", fontWeight: 700, fontSize: 18 }}>
                  {s.n}
                </span>
                <h3 style={{ fontSize: 18, margin: "16px 0 8px", letterSpacing: "-0.01em" }}>{s.title}</h3>
                <p style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.65, margin: 0 }}>{s.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="features" ariaLabel="What you get">
          <span className="eyebrow">What you get</span>
          <h2 className="section-title" style={{ marginBottom: 44 }}>
            Everything a shop needs, <em>from the first day.</em>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22 }}>
            {FEATURES.map((f) => (
              <div key={f.title} style={card}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                  <span aria-hidden style={{ width: 40, height: 40, borderRadius: 12, background: `color-mix(in oklab, ${f.tint} 18%, transparent)`, display: "grid", placeItems: "center" }}>
                    <span style={{ width: 14, height: 14, borderRadius: 99, background: f.tint }} />
                  </span>
                  {f.soon && <span className="tag mono" style={{ fontSize: 11 }}>Coming soon</span>}
                </div>
                <h3 style={{ fontSize: 18, margin: "16px 0 10px", letterSpacing: "-0.01em" }}>{f.title}</h3>
                <p style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.65, margin: 0 }}>{f.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="pricing" ariaLabel="Pricing and payouts" style={{ background: "var(--bg-2)" }}>
          <span className="eyebrow">Pricing</span>
          <h2 className="section-title">
            You pay when you sell. <em>Not before.</em>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28, marginTop: 44, alignItems: "start" }}>
            <div style={{ ...card, padding: 32 }}>
              <div className="mono" style={{ fontSize: 12, color: "var(--ink-3)", letterSpacing: ".1em", textTransform: "uppercase" }}>Self-serve shop</div>
              <div style={{ fontFamily: "var(--display)", fontSize: 64, fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1, marginTop: 14 }}>{FEE}</div>
              <div style={{ color: "var(--ink-2)", marginTop: 6 }}>of each online payment. No monthly fee.</div>
              <div style={{ marginTop: 24, padding: 18, borderRadius: 14, background: "var(--accent-soft)" }}>
                <div style={{ fontSize: 13, color: "var(--ink-2)" }}>A customer pays</div>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600, marginTop: 4 }}><span>Order</span><span>KES 1,000</span></div>
                <div style={{ display: "flex", justifyContent: "space-between", color: "var(--ink-2)", fontSize: 14, marginTop: 6 }}><span>E-biz fee ({FEE})</span><span>− KES 30</span></div>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, marginTop: 10, paddingTop: 10, borderTop: "1px solid var(--line-soft)" }}><span>To your M-Pesa</span><span>KES 970</span></div>
              </div>
              <a href={SIGNUP} className="btn btn-primary" style={{ marginTop: 24, width: "100%", justifyContent: "center" }}>
                Create your shop <span className="arrow">→</span>
              </a>
            </div>
            <dl style={{ margin: 0, display: "grid", gap: 18 }}>
              {MONEY.map((m) => (
                <div key={m.k} style={{ display: "flex", gap: 14 }}>
                  <span aria-hidden style={{ flexShrink: 0, width: 26, height: 26, borderRadius: 99, background: "var(--good)", color: "#fff", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 700, marginTop: 2 }}>✓</span>
                  <div>
                    <dt style={{ fontWeight: 600, fontSize: 17 }}>{m.k}</dt>
                    <dd style={{ margin: "4px 0 0", color: "var(--ink-2)", lineHeight: 1.6 }}>{m.v}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="trust" ariaLabel="Safety">
          <span className="eyebrow">Built to be trusted</span>
          <h2 className="section-title" style={{ marginBottom: 44 }}>
            Your shop and your money, <em>kept safe.</em>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 22 }}>
            {[
              ["Every shop kept apart", "Each shop's products, orders and customers live in their own separate space in our database. One shop can never see another's."],
              ["Real people only", "Sign-up checks you're human and confirms your email before a shop can be created."],
              ["Payments checked twice", "A sale only counts once we've confirmed it with the payment provider, for the right shop and the right amount."],
              ["Payout number protection", "Change where you're paid and nothing goes to the new number for 24 hours, so a stolen password can't redirect your money."],
            ].map(([t, b]) => (
              <div key={t} style={card}>
                <h3 style={{ fontSize: 17, margin: "0 0 8px" }}>{t}</h3>
                <p style={{ color: "var(--ink-2)", fontSize: 15, lineHeight: 1.65, margin: 0 }}>{b}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="compare" ariaLabel="Self-serve or managed" style={{ background: "var(--bg-2)" }}>
          <span className="eyebrow">Self-serve or managed</span>
          <h2 className="section-title" style={{ marginBottom: 36 }}>
            Start small. <em>Grow into more.</em>
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 560, fontSize: 15 }}>
              <thead>
                <tr style={{ textAlign: "left", color: "var(--ink-3)" }}>
                  <th style={{ padding: "12px 10px", fontWeight: 500 }} />
                  <th style={{ padding: "12px 10px", fontWeight: 600, color: "var(--ink)" }}>Self-serve shop</th>
                  <th style={{ padding: "12px 10px", fontWeight: 600, color: "var(--ink)" }}>Managed E-biz</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Set up", "You, in a minute", "Our team, with you"],
                  ["Cost", `No monthly fee, ${FEE} per online payment`, "A monthly plan"],
                  ["Payments", "Through E-biz, paid to your M-Pesa", "Your own gateways (M-Pesa, Paystack, Pesapal, cash on delivery and more)"],
                  ["Storefront", "Designs you customise", "A fully custom storefront"],
                  ["Branches, POS, ERP, WhatsApp shop", "Not yet", "Yes"],
                  ["Hosting", "Shared, run by us", "Your own server"],
                ].map(([k, a, b]) => (
                  <tr key={k} style={{ borderTop: "1px solid var(--line-soft)" }}>
                    <td style={{ padding: "14px 10px", color: "var(--ink-3)" }}>{k}</td>
                    <td style={{ padding: "14px 10px" }}>{a}</td>
                    <td style={{ padding: "14px 10px" }}>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ color: "var(--ink-2)", marginTop: 20 }}>
            Need the managed setup? <a href="/get-started" style={{ color: "var(--accent-ink)" }}>Tell us about your business</a>.
          </p>
        </Section>

        <Section id="affiliates" ariaLabel="Earn as an affiliate">
          <div style={{ ...card, padding: 36, background: "var(--accent-soft)", border: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28, alignItems: "center" }}>
            <div>
              <span className="eyebrow">Not selling? Earn anyway.</span>
              <h2 style={{ fontFamily: "var(--display)", fontWeight: 600, fontSize: "clamp(28px, 3.4vw, 42px)", letterSpacing: "-0.025em", lineHeight: 1.05, margin: "14px 0 0" }}>
                Promote E-biz shops and see every shilling you earn in one place.
              </h2>
            </div>
            <div>
              <p style={{ color: "var(--ink-2)", lineHeight: 1.65, margin: 0 }}>
                One E-biz account lets you join the affiliate programmes of E-biz shops, get your own link for each, and
                follow your clicks, sales and earnings from every shop on one dashboard. Each shop pays you for its own
                sales.
              </p>
              <a href={`${APP}/signup?next=/affiliate`} className="btn btn-primary" style={{ marginTop: 20 }}>
                Become an affiliate <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </Section>

        <Section id="faq" ariaLabel="Questions" style={{ background: "var(--bg-2)" }}>
          <span className="eyebrow">Questions</span>
          <h2 className="section-title" style={{ marginBottom: 36 }}>
            Good to know.
          </h2>
          <div style={{ display: "grid", gap: 12, maxWidth: 860 }}>
            {FAQS.map((f) => (
              <details key={f.q} style={{ ...card, padding: "18px 22px" }}>
                <summary style={{ cursor: "pointer", fontWeight: 600, fontSize: 17 }}>{f.q}</summary>
                <p style={{ color: "var(--ink-2)", lineHeight: 1.65, margin: "12px 0 0" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <Section id="start-cta" ariaLabel="Create your shop">
          <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto" }}>
            <h2 className="section-title" style={{ margin: "0 auto" }}>
              Your shop could be live <em>before your tea cools.</em>
            </h2>
            <p className="section-lede" style={{ margin: "20px auto 0" }}>No monthly fee. No gateway forms. Just your shop, on its own address.</p>
            <a href={SIGNUP} className="btn btn-primary" style={{ marginTop: 28, fontSize: 16, padding: "14px 28px" }}>
              Create your shop <span className="arrow">→</span>
            </a>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
