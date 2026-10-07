import { Link } from "react-router";
import { PageFooter, PageNav } from "../components/PageChrome";
import { journalEntries } from "../content";
import { StarRating } from "../components/StarRating";

export default function JournalPage() {
  return (
    <div className="interior-page journal-page">
      <PageNav />
      <main>
        <section className="writing-hero">
          <span className="eyebrow">Not about code</span>
          <h1>Off-beat<br /><em>journal.</em></h1>
          <p>Movies, sports, and whatever else is on my mind when I'm not building things.</p>
        </section>
        <section className="writing-index">
          <div className="index-labels"><span>Entry</span><span>Journal</span><span>Filed under</span></div>
          {journalEntries.map((entry) => (
            <Link className="writing-card" to={`/journal/${entry.slug}`} key={entry.slug}>
              <span className="writing-number">{entry.index}</span>
              <div>
                {(entry.date || entry.rating !== undefined) && (
                  <div className="post-meta">
                    {entry.date && <span>{entry.date}</span>}
                    {entry.rating !== undefined && <StarRating value={entry.rating} className="list-rating" />}
                  </div>
                )}
                <h2>{entry.title || "Untitled"}</h2>
                {entry.excerpt && <p>{entry.excerpt}</p>}
              </div>
              <span className="writing-category">{entry.category}</span>
              <span className="writing-go">↗</span>
            </Link>
          ))}
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
