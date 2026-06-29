import Link from 'next/link';
export const metadata = { title: 'How many security cameras do I actually need?' };
export default function Post() {
  return (
    <>
      <section className="page-hero"><div className="container">
        <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span>How many cameras</div>
        <h1>How many security cameras do I actually need?</h1>
      </div></section>
      <section><div className="container"><article className="article">
        <img className="article-hero" src="/assets/img/services/cam2.jpg" alt="Residential dome security camera install" />
        <p className="meta">Cameras · A practical guide for Garden City homes &amp; businesses</p>
        <p>It&apos;s the first question almost everyone asks us, and the honest answer is: fewer than a salesperson will tell you, and more than a DIY two-pack will give you. The right number isn&apos;t about filling a package — it&apos;s about covering the spots that actually matter. Here&apos;s the simple method we use when we walk a property.</p>
        <h2>Start with entry points, not rooms</h2>
        <p>Burglars don&apos;t teleport. They come in through doors, windows, and gates. So we start by counting <strong>every way in</strong>: the front door, back door, garage, side gate, and any ground-floor window that&apos;s easy to reach. Each main entry point deserves a camera that clearly captures a face and what someone&apos;s carrying.</p>
        <h2>Add the approaches</h2>
        <p>Next, think about the paths to those entries — the driveway, the walkway, the alley behind a business. A camera here gives you warning and a wider story: the vehicle, the direction, the timing. For a typical Garden City home, that&apos;s often one camera on the driveway and one covering the backyard approach.</p>
        <h2>Cover the high-value spots</h2>
        <p>For a home, that might be the garage where the tools and bikes live. For a business, it&apos;s the register, the stockroom, the loading dock, and anywhere cash or inventory changes hands. These cameras protect against the quieter losses — the ones that don&apos;t involve a broken window.</p>
        <h2>A rough starting point</h2>
        <p>Most homes land between <strong>4 and 8 cameras</strong>: entries, driveway, backyard, garage. Small businesses usually start around <strong>6 to 12</strong>, depending on square footage and how many doors and tills you&apos;re covering. A warehouse or multi-building site is its own conversation — that&apos;s where a proper walk-through pays off.</p>
        <h2>Why placement beats quantity</h2>
        <p>Ten cameras pointed at the wrong angles are worth less than four placed well. Mounting height, lens angle, and lighting matter more than the sticker on the box. A camera that&apos;s too high only films the tops of heads; one staring into the afternoon sun gives you a silhouette. This is the part where experience saves you money — we&apos;d rather install four cameras that do the job than sell you eight that don&apos;t.</p>
        <p>Want a straight answer for your specific property? We&apos;ll walk it with you and map out exactly what goes where — with a clear, itemized quote before we leave.</p>
        <div style={{ marginTop: '30px' }}><Link href="/quote" className="btn btn-primary">Get a Free Quote</Link></div>
      </article></div></section>
    </>
  );
}
