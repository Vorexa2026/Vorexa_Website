import Shell from "@/components/launch/shell";
export default function NotFound() {
  return <Shell><section className="headline"><div className="wrap">
    <p className="small index">Page not found</p><h1>This page has moved.</h1>
    <p className="intro">Return to the homepage or find what we build.</p>
    <div className="actions"><a className="cta" href="/">Back to Vorexa</a><a className="link" href="/capabilities">Explore capabilities</a></div>
  </div></section></Shell>;
}
