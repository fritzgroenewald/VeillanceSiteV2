import Link from 'next/link';
export const metadata = { title: 'Run your whole operation from the office — miles from the bins' };
export default function Post() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "linear-gradient(rgba(10,15,26,0.74), rgba(10,15,26,0.86)), url('/assets/img/services/networking-link.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span>Wireless links</div>
          <h1>Run your whole operation from the office — miles from the bins</h1>
        </div>
      </section>
      <section><div className="container"><article className="article">
        <img className="article-hero" src="/assets/img/services/networking-link.jpg" alt="Technician installing a point-to-point wireless link antenna on a grain bin" />
        <p className="meta">Wireless Links &amp; Networking · For farms and ranches across southwest Kansas</p>
        <p>Picture your setup. The office is here. You&apos;ve got a bin site twenty miles one way, another five miles the other way, maybe a shop and a few outbuildings in between. When the augers are running and trucks are rolling, you can&apos;t be in three places at once — but you need to know what&apos;s happening at all of them. Running fiber or cable across that many miles of section ground isn&apos;t realistic. So most folks just drive out and check, or fly blind.</p>
        <p>There&apos;s a better way, and it&apos;s something we do a lot of out here: a <strong>point-to-point wireless link</strong>.</p>
        <h2>What a point-to-point link actually is</h2>
        <p>A point-to-point link is a pair of small directional antennas — one at the office, one at the bin site — aimed straight at each other across the open country. With a clear line of sight, a single link reliably carries a connection <strong>several miles</strong>, and with the right gear it&apos;ll reach the far corners of a big operation. We build these with professional-grade equipment like <strong>Ubiquiti</strong> and <strong>MikroTik</strong>, the same hardware that carries serious data loads — we&apos;re talking hundreds of megabits up to a gigabit on a good link, plenty for cameras, controls, and internet all at once.</p>
        <p>No trenching. No cable strung across a mile of wheat. Just a clean radio shot from point A to point B.</p>
        <h2>One link, three jobs</h2>
        <p>Here&apos;s what makes this worth doing: that single link does three things at the same time.</p>
        <h2>1. Eyes on every site — cameras</h2>
        <p>Put cameras at the bin site — on the augers, the driveway, the fuel tank, the gate — and their video rides the link back to your office. From one screen (or your phone) you watch the twenty-mile bins and the five-mile bins like they&apos;re in the next room. See the truck pull in. Watch the auger run. Check the yard at 2 a.m. without leaving the house. No monthly per-camera fee, no cloud subscription — it&apos;s your network, carrying your cameras.</p>
        <h2>2. Hands on every site — automation</h2>
        <p>This is where it gets powerful. Because the link is a real network connection, it doesn&apos;t just carry pictures — it carries <em>control</em>. We tie your automation into the same link, so from the office you can <strong>start and stop equipment remotely</strong>: kick on the auger or the leg that runs grain up into the bin, switch fans and aeration on or off, run the dryer, open a gate. You sit in your chair, you see it on camera, and you control it — miles away. Combined with our cameras, you&apos;re not guessing; you watch the bin fill and shut it down at the right moment without driving out.</p>
        <h2>3. Internet out at the bins</h2>
        <p>The same link that carries your cameras and controls also carries <strong>internet</strong> to the bin site. Your office connection rides out to the remote location, so the bins, the shop, the scale — whatever&apos;s out there — get online through the link. One connection at the office becomes connectivity across the whole operation. That means grain-bin monitors, moisture sensors, and any smart equipment out there can phone home too.</p>
        <h2>Why this beats the alternatives</h2>
        <p>You could put a separate cellular plan or a satellite dish at every site — and pay a monthly bill for each one, forever, with data caps and weather hiccups. A point-to-point link is gear <strong>you own</strong>. We install it once, it carries everything, and there&apos;s no recurring per-site fee for the link itself. For an operation spread across miles of southwest Kansas, that math adds up fast.</p>
        <h2>What it takes</h2>
        <p>The main requirement is <strong>line of sight</strong> — a clear shot between the antennas. Around here, mounting one end up on a grain bin, a pole, or a tower usually gives us the height we need to clear the terrain. We come out, survey the path between your sites, figure out where the antennas go, and design a link that holds up in Kansas wind and weather. Then we wire your cameras and automation into it and set you up to see and run it all from one place.</p>
        <p>If your operation is spread out and you&apos;re tired of driving to check on bins you can&apos;t see, this is exactly what we build. Let&apos;s map out your sites and put your whole place on one screen.</p>
        <div style={{ marginTop: '30px' }}><Link href="/quote" className="btn btn-primary">Get a Free Quote</Link></div>
      </article></div></section>
    </>
  );
}
