import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Section } from "@/components/primitives";
import { JsonLd, breadcrumb } from "@/components/JsonLd";
import "./start.css";

const APP = "https://app.e-biz.co.ke";
const SIGNUP = `${APP}/signup`;
const AFFILIATE_SIGNUP = `${APP}/signup?next=/affiliate`;
const FEE = "3%";

/** Line icons (24px grid, drawn with the text colour). */
const ICONS = {
  bag: <><path d="M6 7h12l-1 13H7L6 7z" /><path d="M9 7a3 3 0 0 1 6 0" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  cash: <><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6.5 9.5h.01M17.5 14.5h.01" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  link: <><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1" /><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></>,
  phone: <><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18h2" /></>,
  box: <><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z" /><path d="M3 7.5L12 12l9-4.5M12 12v9" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6 6 0 0 1 3.5 6" /></>,
  zap: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></>,
  sparkles: <><path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z" /><path d="M19 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" /></>,
  database: <><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  userCheck: <><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0M16 11l2 2 4-4" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
};
type IconName = keyof typeof ICONS;
function Ico({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICONS[name]}
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Start your online shop — affiliates promote it, no monthly fee",
  description:
    "Open an online shop on E-biz in under a minute: your own address, a designed storefront, M-Pesa and card payments with nothing to set up, and affiliates across the E-biz network who promote your shop for a commission. No monthly fee, 3% per online payment.",
  alternates: { canonical: "https://e-biz.co.ke/start" },
  openGraph: {
    title: "Start your online shop on E-biz",
    description: "Your shop online in a minute, promoted by affiliates, paid out to your M-Pesa. No monthly fee.",
    url: "https://e-biz.co.ke/start",
  },
};

const P = (name: string) => `/products/${name}.jpg`;
const PEOPLE = ["/people/person-4.png", "/people/person-5.png", "/people/person-6.png", "/people/person-7.png"];

const FAQS: Array<{ q: string; a: string }> = [
  { q: "What does it cost?", a: `Nothing a month. When a customer pays online, E-biz keeps ${FEE} of the payment and the rest is yours. That ${FEE} includes card and M-Pesa processing.` },
  { q: "How do affiliates find my shop?", a: "Switch on affiliates in your shop and set your commission. Your shop then appears in the E-biz affiliate network, where anyone with an E-biz affiliate account can browse the shops, join your programme, get their own link and code, and start sharing it." },
  { q: "What do affiliates cost me?", a: "Only the commission you choose, and only on orders that come through an affiliate's link or code and are paid. No sale, no commission. You can also give customers who use an affiliate's code a discount, if you want to." },
  { q: "Can I control who promotes my shop?", a: "Yes. You can approve every affiliate yourself before their link works, set one commission for everyone or a special rate for your best people, and remove anyone at any time." },
  { q: "Is the affiliate network on every shop today?", a: "It's rolling out now. Managed E-biz shops are joining first, and self-serve shops get the switch in their Marketing settings next. Your shop keeps working as normal in the meantime." },
  { q: "How and when do I get paid?", a: "To the M-Pesa number or till you save in Settings → Payments. A sale can be paid out 24 hours after it's made, and we send payouts once at least KES 100 is ready. If you change your payout number, nothing goes to the new number for 24 hours, so a stolen login can't redirect your money." },
  { q: "Do I need a payment-gateway account?", a: "No. Payments are taken on E-biz's account and your share is paid to you. You never handle gateway keys." },
  { q: "Can customers pay cash on delivery?", a: "Not on self-serve shops yet. Online payment by M-Pesa or card is what's available today." },
  { q: "Can I use my own domain?", a: "It's coming soon. Your shop works on its e-biz.co.ke address from day one, and you'll be able to point your own domain at it without moving anything." },
  { q: "Who can see my shop's data?", a: "You and the team members you invite. Every shop's data is kept in its own separate space in our database, so one shop can never read another's." },
  { q: "I run a bigger business. Is this right for me?", a: "Self-serve is for getting online fast. If you need several branches, your own server, ERP or POS integrations, or a fully custom storefront, our managed E-biz plans are built for that." },
];

/* ---------- Hero art ---------- */
function HeroArt() {
  const items: Array<[string, string, string]> = [
    ["sneaker", "Runner Lite", "KES 4,200"],
    ["watch", "Classic Watch", "KES 6,900"],
    ["bag", "Tote Bag", "KES 2,450"],
    ["skincare", "Glow Serum", "KES 1,800"],
    ["headphones", "Studio Buds", "KES 3,450"],
    ["plant", "Desk Plant", "KES 950"],
  ];
  return (
    <div className="st-art" aria-hidden>
      <div className="st-browser">
        <div className="st-bar">
          <span className="d" /><span className="d" /><span className="d" />
          <span className="st-url">https://<b>amina</b>.e-biz.co.ke</span>
        </div>
        <div className="st-store">
          <div className="st-banner">
            <Image src={P("shirt2")} alt="" fill sizes="480px" priority />
            <div>
              <small>New this week</small>
              <strong>The weekend edit</strong>
            </div>
          </div>
          <div className="st-grid3">
            {items.map(([img, name, price]) => (
              <div className="st-prod" key={img}>
                <Image src={P(img)} alt="" width={160} height={160} />
                <p>{name}</p>
                <b>{price}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="st-phone">
        <div className="st-screen">
          <div className="notch" />
          <h4>Checkout</h4>
          <div className="amt">KES 3,450</div>
          <div className="st-pay">
            <div className="on"><i style={{ background: "oklch(0.58 0.12 150)" }}>M</i>M-Pesa</div>
            <div><i style={{ background: "#1A1F71" }}>V</i>Card</div>
          </div>
          <div className="st-paybtn">Pay now</div>
        </div>
      </div>

      <div className="st-toast st-t1">
        <span className="ic" style={{ background: "var(--accent)" }}><Ico name="bag" size={18} /></span>
        <div>New order #1042<small>Studio Buds · KES 3,450</small></div>
      </div>
      <div className="st-toast st-t3">
        <Image src={PEOPLE[1]} alt="" width={34} height={34} />
        <div>Wanjiku shared your shop<small>1 sale from her TikTok link</small></div>
      </div>
      <div className="st-toast st-t2">
        <span className="ic" style={{ background: "oklch(0.58 0.12 150)" }}><Ico name="check" size={18} /></span>
        <div>KES 3,346.50 to your M-Pesa<small>After the {FEE} fee</small></div>
      </div>
    </div>
  );
}

/* ---------- Affiliate network orbit ---------- */
const NODES: Array<{ img?: string; initials?: string; color?: string; where: string }> = [
  { img: PEOPLE[0], where: "WhatsApp" },
  { initials: "JK", color: "oklch(0.55 0.17 285)", where: "TikTok" },
  { img: PEOPLE[1], where: "Instagram" },
  { initials: "MO", color: "oklch(0.56 0.13 245)", where: "Facebook" },
  { img: PEOPLE[2], where: "YouTube" },
  { initials: "AW", color: "oklch(0.60 0.09 195)", where: "Blog" },
  { img: PEOPLE[3], where: "Telegram" },
  { initials: "BN", color: "oklch(0.62 0.17 352)", where: "X" },
];

function NetworkOrbit() {
  const R = 41;
  const pts = NODES.map((_, i) => {
    const a = (i / NODES.length) * Math.PI * 2 - Math.PI / 2;
    return { x: +(50 + R * Math.cos(a)).toFixed(2), y: +(50 + R * Math.sin(a)).toFixed(2) };
  });
  return (
    <div className="st-orbit" aria-hidden>
      <svg className="lines" viewBox="0 0 100 100">
        <circle className="ring" cx="50" cy="50" r={R} vectorEffect="non-scaling-stroke" />
        <circle className="ring" cx="50" cy="50" r={R * 0.62} vectorEffect="non-scaling-stroke" />
        {pts.map((p, i) => (
          <g key={i}>
            <line className="link" x1={p.x} y1={p.y} x2="50" y2="50" vectorEffect="non-scaling-stroke" />
            <circle className="flow" r="0.9">
              <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${i * 0.35}s`} repeatCount="indefinite" path={`M${p.x},${p.y} L50,50`} />
            </circle>
          </g>
        ))}
      </svg>
      <div className="st-core">
        <Image src={P("sneaker")} alt="" width={220} height={176} />
        <div>
          <b>Your shop</b>
          <small>8 affiliates sharing</small>
        </div>
      </div>
      {NODES.map((n, i) => (
        <div key={i} className="st-node" style={{ left: `${pts[i].x}%`, top: `${pts[i].y}%` }}>
          <span className="av" style={{ background: n.color }}>
            {n.img ? <Image src={n.img} alt="" width={58} height={58} /> : n.initials}
          </span>
          <span className="where">{n.where}</span>
        </div>
      ))}
      <div className="st-bubble" style={{ left: "-4%", top: "31%" }}>
        These sneakers are fire and they deliver same day: <u>amina.e-biz.co.ke/?ref=WANJIKU</u>
      </div>
      <div className="st-sale" style={{ right: "-3%", bottom: "16%" }}>
        <i>+</i>
        <div>
          <b>Sale via Kevin&apos;s link</b>
          <small>KES 4,200 · commission KES 420</small>
        </div>
      </div>
    </div>
  );
}

/* ---------- Affiliate's dashboard mock ---------- */
function AffiliateDash() {
  const rows: Array<[string, string, string, string]> = [
    ["skincare", "Glow Beauty", "12 sales this month", "KES 6,480"],
    ["sneaker", "Amina Kicks", "7 sales this month", "KES 4,940"],
    ["meal", "Mama's Kitchen", "21 sales this month", "KES 3,150"],
  ];
  const bars = [30, 44, 38, 58, 52, 70, 64, 82, 76, 92, 86, 100];
  return (
    <div className="st-dash" aria-hidden>
      <div className="st-dash-head">
        <b style={{ fontFamily: "var(--display)" }}>My affiliate earnings</b>
        <span className="tag mono" style={{ fontSize: 11 }}>3 shops</span>
      </div>
      <div className="st-dash-total">
        <div><small>Earned</small><b>KES 14,570</b></div>
        <div><small>Ready to withdraw</small><b>KES 8,200</b></div>
        <div><small>Clicks</small><b>2,318</b></div>
      </div>
      <div className="st-spark">{bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}</div>
      {rows.map(([img, shop, sub, amt]) => (
        <div className="st-dash-row" key={shop}>
          <Image src={P(img)} alt="" width={40} height={40} />
          <div><b>{shop}</b><small>{sub}</small></div>
          <b>{amt}</b>
        </div>
      ))}
    </div>
  );
}

/* ---------- Theme previews ---------- */
function ThemeCard({ name, dark, hero, title, prods, accent }: { name: string; dark?: boolean; hero: string; title: string; prods: string[]; accent: string }) {
  const bg = dark ? "#121110" : "#FBFAF6";
  const fg = dark ? "#FAFAF7" : "#0E0E0C";
  return (
    <div>
      <div className="st-theme" style={{ background: bg, color: fg }} aria-hidden>
        <div className="top">
          <span>{dark ? "SOUNDLAB" : "Mtaa Market"}</span>
          <span style={{ display: "flex", gap: 14, fontSize: 12, fontWeight: 500, opacity: 0.7 }}>
            <span>Shop</span><span>Deals</span><span>Cart (2)</span>
          </span>
        </div>
        <div className="hero">
          <Image src={P(hero)} alt="" fill sizes="600px" />
          <div>{title}</div>
        </div>
        <div className="row">
          {prods.map((p) => (
            <div key={p}>
              <Image src={P(p)} alt="" width={140} height={140} />
              <span style={{ background: accent }} />
            </div>
          ))}
        </div>
      </div>
      <div className="st-theme-meta">
        <div>
          <b style={{ fontSize: 18 }}>{name}</b>
          <p>{dark ? "Dark and bold, for tech, audio and fashion." : "Bright and roomy, for big catalogues and everyday goods."}</p>
        </div>
        <span style={{ display: "flex", gap: 6 }}>
          {[accent, fg, bg].map((c, i) => (
            <span key={i} style={{ width: 22, height: 22, borderRadius: 99, background: c, border: "1px solid var(--line-soft)" }} />
          ))}
        </span>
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
        {/* HERO */}
        <section className="st-hero" aria-label="Start your online shop">
          <div className="container">
            <div className="st-hero-grid">
              <div>
                <span className="eyebrow">Self-serve shops · E-biz</span>
                <h1 className="st-h1">
                  Open your shop in a minute. <span className="hl">Let affiliates</span> <span className="ul">sell it for you.</span>
                </h1>
                <p className="section-lede" style={{ fontSize: 19 }}>
                  A live shop on its own address, a design you can make your own, and M-Pesa and card payments with
                  nothing to set up. Switch on affiliates and people across the E-biz network share your shop with
                  their followers, and you only pay them when they bring a sale.
                </p>
                <div className="st-chips">
                  <span className="st-chip" style={{ ["--c" as string]: "var(--green)" }}><i />No monthly fee</span>
                  <span className="st-chip" style={{ ["--c" as string]: "var(--accent)" }}><i />{FEE} per online payment</span>
                  <span className="st-chip" style={{ ["--c" as string]: "var(--violet)" }}><i />Paid to your M-Pesa</span>
                </div>
                <div className="st-cta">
                  <a href={SIGNUP} className="btn btn-accent">Create your shop <span className="arrow">→</span></a>
                  <a href="#affiliates" className="btn btn-ghost">See how affiliates work</a>
                </div>
              </div>
              <HeroArt />
            </div>
          </div>
        </section>

        {/* NUMBERS */}
        <Section id="numbers" ariaLabel="At a glance" style={{ paddingTop: 0 }}>
          <div className="st-strip">
            <div><b>~60s</b><span>from sign-up to a live shop</span></div>
            <div><b>KES 0</b><span>a month, until you sell</span></div>
            <div><b>{FEE}</b><span>per online payment, processing included</span></div>
            <div><b>1 link</b><span>per affiliate, tracked to the sale</span></div>
          </div>
        </Section>

        {/* WHO */}
        <Section id="who" ariaLabel="Who it's for">
          <span className="eyebrow">Made for</span>
          <h2 className="section-title">Whatever you sell, <em>sell it here.</em></h2>
          <div className="st-who">
            {[
              ["shirt", "Fashion"],
              ["skincare", "Beauty"],
              ["meal", "Food"],
              ["headphones", "Electronics"],
              ["chair", "Home"],
              ["produce", "Fresh produce"],
            ].map(([img, label]) => (
              <figure key={img}>
                <Image src={P(img)} alt={label} width={220} height={220} />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </Section>

        {/* HOW */}
        <Section id="how" ariaLabel="How it works" style={{ background: "var(--bg-2)" }}>
          <span className="eyebrow">How it works</span>
          <h2 className="section-title">Four steps. <em>No developer.</em></h2>
          <ol className="st-steps" style={{ listStyle: "none", padding: 0 }}>
            <li className="st-step">
              <div className="viz" aria-hidden>
                <div style={{ width: "100%", display: "grid", justifyItems: "center" }}>
                  <div className="st-field"><label>Email</label>amina@mail.com</div>
                  <div className="st-field"><label>Password</label>••••••••••</div>
                </div>
              </div>
              <div className="txt"><span className="n">1</span><h3>Create your account</h3><p>An email and a password. We confirm the email is yours and that&apos;s the only check.</p></div>
            </li>
            <li className="st-step">
              <div className="viz" aria-hidden>
                <div className="st-field" style={{ width: "84%" }}>
                  <label>Your address</label>
                  <span className="st-type">amina</span><span style={{ fontFamily: "var(--mono)", color: "var(--ink-3)" }}>.e-biz.co.ke</span>
                </div>
              </div>
              <div className="txt"><span className="n">2</span><h3>Name your shop</h3><p>Your shop&apos;s name becomes its address. It&apos;s live the moment you press Create.</p></div>
            </li>
            <li className="st-step">
              <div className="viz" aria-hidden>
                <div className="st-swatches">
                  <span style={{ background: "var(--accent)" }} className="sel" />
                  <span style={{ background: "var(--violet)" }} />
                  <span style={{ background: "var(--teal)" }} />
                  <span style={{ background: "#121110" }} />
                </div>
              </div>
              <div className="txt"><span className="n">3</span><h3>Pick a look</h3><p>Start from a design, change colours, fonts and sections, preview privately, then publish.</p></div>
            </li>
            <li className="st-step">
              <div className="viz" aria-hidden>
                <div className="st-share">
                  <span style={{ background: "#25D366" }}>WA</span>
                  <span style={{ background: "#111" }}>TT</span>
                  <span style={{ background: "linear-gradient(135deg,#F58529,#DD2A7B,#8134AF)" }}>IG</span>
                  <span style={{ background: "#1877F2" }}>FB</span>
                </div>
              </div>
              <div className="txt"><span className="n">4</span><h3>Add products, share</h3><p>Add photos, prices and stock, tell us where to pay you, share your link, and let affiliates share it too.</p></div>
            </li>
          </ol>
        </Section>

        {/* AFFILIATE NETWORK */}
        <section id="affiliates" className="st-net" aria-label="The E-biz affiliate network">
          <div className="container">
            <div className="st-net-grid">
              <div>
                <span className="st-new">New · the E-biz affiliate network</span>
                <h2 className="section-title">Your shop, <em>shared by many.</em></h2>
                <p className="section-lede">
                  Switch on affiliates and your shop joins the E-biz affiliate network. Creators, resellers and fans
                  with an E-biz affiliate account browse every shop in the network, join the ones they like and share
                  their own link on WhatsApp, TikTok, Instagram and in their groups. Every order they bring is tracked
                  back to them.
                </p>
                <div className="st-benefits">
                  <div className="st-benefit">
                    <span className="ic" style={{ background: "oklch(0.58 0.12 150 / .22)" }}><Ico name="cash" /></span>
                    <div><h3>Pay only for sales</h3><p>No ads to buy and no fee to list. You pay the commission you chose, only on paid orders that came through an affiliate.</p></div>
                  </div>
                  <div className="st-benefit">
                    <span className="ic" style={{ background: "oklch(0.72 0.15 38 / .22)" }}><Ico name="target" /></span>
                    <div><h3>You set the rules</h3><p>Pick the commission, approve affiliates yourself, give your best people a special rate, and offer their followers a discount code.</p></div>
                  </div>
                  <div className="st-benefit">
                    <span className="ic" style={{ background: "oklch(0.72 0.16 285 / .22)" }}><Ico name="link" /></span>
                    <div><h3>Reach people you never could</h3><p>Every affiliate brings their own audience. One account lets them promote many shops, so they come looking for good ones like yours.</p></div>
                  </div>
                </div>
              </div>
              <NetworkOrbit />
            </div>

            <div className="st-flow">
              <div><b>1</b><h4>Switch on affiliates</h4><p>Set your commission and how you pay affiliates. That puts your shop in the network.</p></div>
              <div><b>2</b><h4>Affiliates join you</h4><p>They browse the shops, see your commission and products, and join yours in one tap.</p></div>
              <div><b>3</b><h4>They share their link</h4><p>Each affiliate gets a personal link and code for your shop to post anywhere.</p></div>
              <div><b>4</b><h4>Sales come in</h4><p>Orders are tracked to the affiliate. Commission is earned only once the order is paid.</p></div>
            </div>
          </div>
        </section>

        {/* EARN AS AFFILIATE */}
        <Section id="earn" ariaLabel="Earn as an affiliate">
          <div className="st-money" style={{ marginTop: 0 }}>
            <div>
              <span className="eyebrow" style={{ ["--eyebrow-color" as string]: "var(--violet)" }}>Not selling? Earn anyway.</span>
              <h2 className="section-title">Promote any shop. <em>One dashboard.</em></h2>
              <p className="section-lede">
                With one free E-biz account you see every shop in the E-biz affiliate network, join whichever you
                want, get a link for each, and follow your clicks, sales and earnings from all of them in one place.
                Each shop pays you for the sales you bring it.
              </p>
              <div className="st-cta">
                <a href={AFFILIATE_SIGNUP} className="btn btn-primary">Become an affiliate <span className="arrow">→</span></a>
              </div>
            </div>
            <AffiliateDash />
          </div>
        </Section>

        {/* DESIGNS */}
        <Section id="designs" ariaLabel="Designs" style={{ background: "var(--bg-2)" }}>
          <span className="eyebrow">Designs</span>
          <h2 className="section-title">Looks designed. <em>Feels like yours.</em></h2>
          <p className="section-lede">Start from a ready-made design, then make it yours: colours, fonts, buttons, header, footer and every section on your home page. Preview privately, publish when you&apos;re happy, roll back any time.</p>
          <div className="st-themes">
            <ThemeCard name="Market" hero="produce2" title="Fresh every morning" prods={["produce", "mug", "box", "plant"]} accent="oklch(0.62 0.16 35)" />
            <ThemeCard name="Nova" dark hero="headphones" title="Hear everything" prods={["camera", "watch2", "sunglasses", "backpack"]} accent="oklch(0.72 0.16 285)" />
          </div>
          <div className="st-pills">
            {["Hero banners", "Product rails", "Category grids", "Promo banners", "Brand strip", "Testimonials", "FAQs", "Rich text", "Image + text", "Newsletter", "Store locator", "Countdown deals", "Blog list"].map((s) => (
              <span key={s} className="tag">{s}</span>
            ))}
          </div>
        </Section>

        {/* FEATURES BENTO */}
        <Section id="features" ariaLabel="What you get">
          <span className="eyebrow">What you get</span>
          <h2 className="section-title">Everything a shop needs, <em>from day one.</em></h2>
          <div className="st-bento">
            <div className="st-tile w4">
              <span className="ic" style={{ background: "var(--blue-soft)" }}><Ico name="search" /></span>
              <h3>Found on Google</h3>
              <p>Every shop gets its own sitemap, product and business details search engines understand, clean addresses and page titles. It stays hidden from search until it has products.</p>
              <div className="st-serp" aria-hidden>
                <div className="u">amina.e-biz.co.ke › sneakers › runner-lite</div>
                <div className="t">Runner Lite Sneakers | Amina Kicks</div>
                <div className="s"><span className="st-stars">★★★★★</span> 4.8 · KES 4,200 · In stock · Same-day delivery in Nairobi</div>
              </div>
            </div>
            <div className="st-tile w2">
              <span className="ic" style={{ background: "var(--pink-soft)" }}><Ico name="phone" /></span>
              <h3>Payments, nothing to set up</h3>
              <p>M-Pesa and card through E-biz. No gateway account, no approval wait, no keys.</p>
            </div>
            <div className="st-tile w2">
              <span className="ic" style={{ background: "var(--teal-soft)" }}><Ico name="box" /></span>
              <h3>The full back office</h3>
              <p>Products and variants, stock, orders, customers, coupons, delivery zones and fees, emails.</p>
            </div>
            <div className="st-tile w2">
              <span className="ic" style={{ background: "var(--green-soft)" }}><Ico name="users" /></span>
              <h3>Your team, the right access</h3>
              <p>Invite staff as Manager or Staff. Everyone signs in as themselves, so you know who changed what.</p>
            </div>
            <div className="st-tile w2">
              <span className="ic" style={{ background: "var(--accent-soft)" }}><Ico name="zap" /></span>
              <h3>Fast on any phone</h3>
              <p>Pages are built on the server and served over HTTPS, so they open quickly even on a slow connection.</p>
            </div>
            <div className="st-tile w3">
              <span className="soon tag mono" style={{ fontSize: 11 }}>Coming soon</span>
              <span className="ic" style={{ background: "var(--accent-soft)" }}><Ico name="globe" /></span>
              <h3>Your own domain</h3>
              <p>Point yourshop.com at your E-biz shop, with the security certificate handled for you.</p>
            </div>
            <div className="st-tile w3">
              <span className="soon tag mono" style={{ fontSize: 11 }}>Coming soon</span>
              <span className="ic" style={{ background: "var(--violet-soft)" }}><Ico name="sparkles" /></span>
              <h3>AI that edits your design</h3>
              <p>Describe the change (“make it feel like a bakery”) and see it in a preview before anything goes live.</p>
            </div>
          </div>
        </Section>

        {/* MONEY */}
        <Section id="pricing" ariaLabel="Pricing and payouts" style={{ background: "var(--bg-2)" }}>
          <span className="eyebrow" style={{ ["--eyebrow-color" as string]: "var(--green)" }}>Pricing</span>
          <h2 className="section-title">You pay when you sell. <em>Not before.</em></h2>
          <div className="st-money">
            <div className="st-receipt">
              <div className="mono" style={{ fontSize: 12, color: "var(--ink-3)", letterSpacing: ".1em", textTransform: "uppercase" }}>A customer pays KES 1,000</div>
              <div className="st-split" aria-hidden>
                <div style={{ flex: 97, background: "var(--green)", color: "#fff" }}>KES 970 to you</div>
                <div style={{ flex: 3, minWidth: 54, background: "var(--accent)", color: "#15110F" }}>30</div>
              </div>
              <div className="st-legend"><span>Your M-Pesa</span><span>E-biz fee ({FEE})</span></div>
              <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0", display: "grid", gap: 14 }}>
                {[
                  ["No monthly fee", "Open your shop and keep it open without paying anything until you sell."],
                  ["Processing included", "The fee covers M-Pesa and card processing. No second fee from a gateway."],
                  ["Every shilling shown", "Settings → Payments lists each payment, the fee, what you get, what's waiting and every payout."],
                ].map(([k, v]) => (
                  <li key={k} style={{ display: "flex", gap: 12 }}>
                    <span aria-hidden style={{ flexShrink: 0, width: 24, height: 24, borderRadius: 99, background: "var(--good)", color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, marginTop: 2 }}><Ico name="check" size={14} /></span>
                    <span><b>{k}.</b> <span style={{ color: "var(--ink-2)" }}>{v}</span></span>
                  </li>
                ))}
              </ul>
              <a href={SIGNUP} className="btn btn-primary" style={{ marginTop: 26, width: "100%", justifyContent: "center" }}>Create your shop <span className="arrow">→</span></a>
            </div>
            <div className="st-sms" aria-hidden>
              <div className="scr">
                <div className="who"><b>M-PESA</b>Today</div>
                <div className="msg">Confirmed. You have received <b>Ksh 3,346.50</b> from E-BIZ PAYOUTS for amina.e-biz.co.ke sales.</div>
                <div className="msg">Confirmed. You have received <b>Ksh 1,940.00</b> from E-BIZ PAYOUTS for amina.e-biz.co.ke sales.</div>
                <div className="msg" style={{ background: "var(--accent-soft)", color: "var(--ink)" }}>Each sale is paid out 24 hours after it&apos;s made, once KES 100 or more is ready.</div>
              </div>
            </div>
          </div>
        </Section>

        {/* TRUST */}
        <Section id="trust" ariaLabel="Safety">
          <span className="eyebrow">Built to be trusted</span>
          <h2 className="section-title">Your shop and your money, <em>kept safe.</em></h2>
          <div className="st-trust">
            {[
              ["database", "var(--blue-soft)", "Every shop kept apart", "Each shop's products, orders and customers live in their own space in our database. One shop can never see another's."],
              ["userCheck", "var(--green-soft)", "Real people only", "Sign-up checks you're human and confirms your email before a shop can be created."],
              ["shield", "var(--accent-soft)", "Payments checked twice", "A sale only counts once the payment provider confirms it, for the right shop and the right amount."],
              ["lock", "var(--violet-soft)", "Payout number protection", "Change where you're paid and nothing goes to the new number for 24 hours."],
            ].map(([ic, bg, t, b]) => (
              <div key={t}>
                <span className="ic" style={{ background: bg }} aria-hidden><Ico name={ic as IconName} /></span>
                <h3>{t}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
          <p style={{ color: "var(--ink-2)", marginTop: 30 }}>
            Need branches, your own server, ERP or POS integrations, or a fully custom storefront?{" "}
            <a href="/get-started" style={{ color: "var(--accent-ink)", fontWeight: 600 }}>See managed E-biz →</a>
          </p>
        </Section>

        {/* FAQ */}
        <Section id="faq" ariaLabel="Questions" style={{ background: "var(--bg-2)" }}>
          <span className="eyebrow">Questions</span>
          <h2 className="section-title" style={{ marginBottom: 36 }}>Good to know.</h2>
          <div className="st-faq" style={{ display: "grid", gap: 12, maxWidth: 880 }}>
            {FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p style={{ color: "var(--ink-2)", lineHeight: 1.65, margin: "12px 0 0" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* FINAL CTA */}
        <Section id="start-cta" ariaLabel="Create your shop">
          <div className="st-final">
            <div>
              <h2>Your shop could be live before your tea cools.</h2>
              <p>No monthly fee. No gateway forms. Affiliates ready to share it.</p>
              <div className="st-cta">
                <a href={SIGNUP} className="btn btn-primary">Create your shop <span className="arrow">→</span></a>
                <a href={AFFILIATE_SIGNUP} className="btn btn-ghost" style={{ borderColor: "rgba(21,17,15,.3)", color: "#15110F" }}>Become an affiliate</a>
              </div>
            </div>
            <div className="stack" aria-hidden>
              <Image src={P("watch")} alt="" width={150} height={150} style={{ left: "6%", top: 10, transform: "rotate(-8deg)" }} />
              <Image src={P("skincare")} alt="" width={150} height={150} style={{ left: "36%", top: 60, transform: "rotate(5deg)" }} />
              <Image src={P("sneaker")} alt="" width={150} height={150} style={{ left: "58%", top: 0, transform: "rotate(-3deg)" }} />
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
