import { useEffect, useMemo, useState } from "react";
import {
  EDITION,
  allLessons,
  chapterById,
  chapters,
  lessonById,
  lessonCount,
  moduleMap,
  walks,
} from "@/data/atlas";
import { PRESS_HOME, pressShelves } from "@/data/books";
import { useProgress } from "@/state/progress";

type Route =
  | { view: "home" }
  | { view: "chapter"; chapterId: string }
  | { view: "lesson"; lessonId: string }
  | { view: "walk"; walkId: string }
  | { view: "map" }
  | { view: "shelf" }
  | { view: "search"; query: string };

function parseHash(hash: string): Route {
  const raw = hash.replace(/^#\/?/, "");
  const [head, tail] = raw.split("/");
  if (head === "chapter" && tail && chapterById(tail)) return { view: "chapter", chapterId: tail };
  if (head === "lesson" && tail && lessonById(tail)) return { view: "lesson", lessonId: tail };
  if (head === "walk" && tail && walks.some((walk) => walk.id === tail)) return { view: "walk", walkId: tail };
  if (head === "map") return { view: "map" };
  if (head === "shelf") return { view: "shelf" };
  if (head === "search") return { view: "search", query: decodeURIComponent(tail ?? "") };
  return { view: "home" };
}

function go(path: string) {
  window.location.hash = path;
}

export function AtlasApp() {
  const [route, setRoute] = useState<Route>({ view: "home" });
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const read = useProgress((state) => state.read);
  const mark = useProgress((state) => state.mark);

  useEffect(() => {
    setMounted(true);
    const sync = () => setRoute(parseHash(window.location.hash));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  const studied = mounted ? read : [];
  const total = lessonCount();
  const done = studied.filter((id) => lessonById(id)).length;

  return (
    <div className="atlas">
      <header className="atlas-top">
        <button className="atlas-brand" type="button" onClick={() => go("/")}>
          <span className="atlas-mark" aria-hidden="true" />
          <span>
            <strong>S/4HANA Illustrated</strong>
            <em>
              {EDITION.release} · scope {EDITION.version}
            </em>
          </span>
        </button>
        <nav className="atlas-nav" aria-label="Atlas">
          <button type="button" onClick={() => go("/")}>
            Chapters
          </button>
          <button type="button" onClick={() => go("/map")}>
            Module map
          </button>
          <button type="button" onClick={() => go("/shelf")}>
            Reading
          </button>
        </nav>
        <form
          className="atlas-search"
          onSubmit={(event) => {
            event.preventDefault();
            go(`/search/${encodeURIComponent(query.trim())}`);
          }}
        >
          <label className="sr-only" htmlFor="atlas-q">
            Search lessons
          </label>
          <input
            id="atlas-q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search a module, table, or app"
          />
        </form>
        <p className="atlas-progress" aria-live="polite">
          {done} of {total} studied
        </p>
      </header>

      {route.view === "home" && <Home studied={studied} />}
      {route.view === "chapter" && <ChapterView chapterId={route.chapterId} studied={studied} />}
      {route.view === "lesson" && (
        <LessonView lessonId={route.lessonId} studied={studied} onMark={mark} />
      )}
      {route.view === "walk" && <WalkView walkId={route.walkId} />}
      {route.view === "map" && <MapView />}
      {route.view === "shelf" && <ShelfView />}
      {route.view === "search" && <SearchView query={route.query} />}

      <footer className="atlas-foot">
        <p>
          Scope follows the {EDITION.document} for {EDITION.product} {EDITION.release}, version{" "}
          {EDITION.version}, {EDITION.date}. Enhanced functions are marked where a license may differ.
        </p>
        <p>
          <a href={EDITION.help}>SAP Help Portal</a>
          {" · "}
          <a href={EDITION.fsd}>Feature Scope Description</a>
        </p>
      </footer>
    </div>
  );
}

function Home({ studied }: { studied: string[] }) {
  return (
    <main>
      <section className="atlas-hero">
        <p className="atlas-kicker">A field guide to the operational system</p>
        <h1>Every module, and the document that ties it to the journal.</h1>
        <p className="atlas-lead">
          Nineteen chapters cover Enterprise Management, the enhanced line-of-business functions, and
          the industry map. Each lesson says what the process does, which objects the system writes,
          and where an ECC habit no longer applies.
        </p>
        <dl className="atlas-edition">
          <div>
            <dt>Release</dt>
            <dd>{EDITION.release}</dd>
          </div>
          <div>
            <dt>Feature package</dt>
            <dd>FPS02, {EDITION.fps02}</dd>
          </div>
          <div>
            <dt>Scope document</dt>
            <dd>
              Version {EDITION.version}, {EDITION.date}
            </dd>
          </div>
        </dl>
      </section>

      <section className="atlas-spine" aria-label="How a posting travels">
        <h2>One chain, many departments</h2>
        <ol>
          <li>
            <span>01</span>
            Master data
            <small>Partner, product, plant</small>
          </li>
          <li>
            <span>02</span>
            Business document
            <small>Order, delivery, confirmation</small>
          </li>
          <li>
            <span>03</span>
            Goods or service
            <small>Quantity, batch, status</small>
          </li>
          <li>
            <span>04</span>
            Universal Journal
            <small>ACDOCA line</small>
          </li>
        </ol>
      </section>

      <section className="atlas-section">
        <div className="atlas-section-head">
          <h2>Chapters</h2>
          <p>Open any chapter. Nothing is locked.</p>
        </div>
        <div className="atlas-grid">
          {chapters.map((chapter) => {
            const readHere = chapter.lessons.filter((lesson) => studied.includes(lesson.id)).length;
            return (
              <button
                key={chapter.id}
                type="button"
                className="atlas-card"
                style={{ ["--tone" as string]: chapter.tone }}
                onClick={() => go(`/chapter/${chapter.id}`)}
              >
                <span className="atlas-card-num">{chapter.number}</span>
                <span className="atlas-card-kicker">{chapter.kicker}</span>
                <strong>{chapter.name}</strong>
                <span className="atlas-card-mod">{chapter.modules}</span>
                <span className="atlas-card-blurb">{chapter.blurb}</span>
                <span className="atlas-card-count">
                  {readHere}/{chapter.lessons.length} lessons
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="atlas-section">
        <div className="atlas-section-head">
          <h2>Process walks</h2>
          <p>Follow one chain across chapters.</p>
        </div>
        <div className="atlas-walks">
          {walks.map((walk) => (
            <button key={walk.id} type="button" className="atlas-walk" onClick={() => go(`/walk/${walk.id}`)}>
              <strong>{walk.name}</strong>
              <span>{walk.summary}</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

function ChapterView({ chapterId, studied }: { chapterId: string; studied: string[] }) {
  const chapter = chapterById(chapterId);
  if (!chapter) return null;
  return (
    <main className="atlas-chapter">
      <button type="button" className="atlas-back" onClick={() => go("/")}>
        All chapters
      </button>
      <p className="atlas-kicker" style={{ color: chapter.tone }}>
        Chapter {chapter.number} · {chapter.kicker}
      </p>
      <h1>{chapter.name}</h1>
      <p className="atlas-lead">{chapter.blurb}</p>
      <p className="atlas-modules">{chapter.modules}</p>
      <ol className="atlas-lessons">
        {chapter.lessons.map((lesson, index) => (
          <li key={lesson.id}>
            <button type="button" onClick={() => go(`/lesson/${lesson.id}`)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>
                <strong>{lesson.title}</strong>
                <em>{lesson.area}</em>
                <small>{lesson.lead}</small>
              </span>
              {studied.includes(lesson.id) ? <b>Studied</b> : <b className="is-open">Open</b>}
            </button>
          </li>
        ))}
      </ol>
    </main>
  );
}

function LessonView({
  lessonId,
  studied,
  onMark,
}: {
  lessonId: string;
  studied: string[];
  onMark: (id: string) => void;
}) {
  const found = lessonById(lessonId);
  if (!found) return null;
  const { chapter, lesson } = found;
  const index = chapter.lessons.findIndex((item) => item.id === lesson.id);
  const previous = chapter.lessons[index - 1];
  const next = chapter.lessons[index + 1];
  const nextChapter = chapters[chapters.findIndex((item) => item.id === chapter.id) + 1];

  return (
    <main className="atlas-reader">
      <article>
        <p className="atlas-kicker" style={{ color: chapter.tone }}>
          {chapter.name} · {lesson.area}
        </p>
        <h1>{lesson.title}</h1>
        <p className="atlas-lead">{lesson.lead}</p>
        {lesson.detail.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <section className="atlas-facts">
          <h2>In the system</h2>
          <ul>
            {lesson.system.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <dl className="atlas-work">
          {lesson.fiori && (
            <div>
              <dt>Fiori</dt>
              <dd>
                {lesson.fiori}
                {lesson.appId ? ` · ${lesson.appId}` : ""}
              </dd>
            </div>
          )}
          {lesson.tcode && (
            <div>
              <dt>Classic</dt>
              <dd>{lesson.tcode}</dd>
            </div>
          )}
        </dl>
        {lesson.ecc && (
          <aside className="atlas-note">
            <h2>Coming from ECC</h2>
            <p>{lesson.ecc}</p>
          </aside>
        )}
        {lesson.note && (
          <aside className="atlas-note is-watch">
            <h2>Check before you rely on it</h2>
            <p>{lesson.note}</p>
          </aside>
        )}
        <div className="atlas-pager">
          <button type="button" onClick={() => onMark(lesson.id)} disabled={studied.includes(lesson.id)}>
            {studied.includes(lesson.id) ? "Studied" : "Mark as studied"}
          </button>
          {previous && (
            <button type="button" onClick={() => go(`/lesson/${previous.id}`)}>
              Previous
            </button>
          )}
          {next ? (
            <button type="button" className="is-next" onClick={() => go(`/lesson/${next.id}`)}>
              Next lesson
            </button>
          ) : nextChapter ? (
            <button type="button" className="is-next" onClick={() => go(`/chapter/${nextChapter.id}`)}>
              {nextChapter.name}
            </button>
          ) : null}
        </div>
      </article>
      <aside className="atlas-rail">
        <button type="button" className="atlas-back" onClick={() => go(`/chapter/${chapter.id}`)}>
          {chapter.name}
        </button>
        <ol>
          {chapter.lessons.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={item.id === lesson.id ? "is-current" : undefined}
                onClick={() => go(`/lesson/${item.id}`)}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ol>
      </aside>
    </main>
  );
}

function WalkView({ walkId }: { walkId: string }) {
  const walk = walks.find((item) => item.id === walkId);
  if (!walk) return null;
  return (
    <main className="atlas-chapter">
      <button type="button" className="atlas-back" onClick={() => go("/")}>
        All chapters
      </button>
      <p className="atlas-kicker">Process walk</p>
      <h1>{walk.name}</h1>
      <p className="atlas-lead">{walk.summary}</p>
      <ol className="atlas-steps">
        {walk.steps.map((step, index) => {
          const chapter = chapterById(step.chapterId);
          return (
            <li key={`${step.chapterId}-${index}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <button type="button" onClick={() => chapter && go(`/chapter/${chapter.id}`)}>
                  {chapter?.name}
                </button>
                <p>{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </main>
  );
}

function MapView() {
  return (
    <main className="atlas-chapter">
      <p className="atlas-kicker">If you learned the old module names</p>
      <h1>Where each ECC module lives now</h1>
      <p className="atlas-lead">
        The transactions often kept their names. The module boundary moved. Use this map to find the
        chapter, then read the lesson before you trust an old procedure.
      </p>
      <div className="atlas-table-wrap">
        <table className="atlas-table">
          <thead>
            <tr>
              <th>ECC name</th>
              <th>Now taught as</th>
              <th>What changed</th>
            </tr>
          </thead>
          <tbody>
            {moduleMap.map((row) => (
              <tr key={row.ecc}>
                <td>{row.ecc}</td>
                <td>
                  <button type="button" onClick={() => go(`/chapter/${row.chapterId}`)}>
                    {row.livesIn}
                  </button>
                </td>
                <td>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

function ShelfView() {
  return (
    <main className="atlas-chapter">
      <p className="atlas-kicker">Further reading</p>
      <h1>SAP PRESS shelf</h1>
      <p className="atlas-lead">
        These books are Rheinwerk titles, not SAP Help. They teach the product in more depth than a
        lesson can. Confirm the edition against the release you run.
      </p>
      {pressShelves.map((shelf) => (
        <section key={shelf.area} className="atlas-shelf">
          <h2>{shelf.area}</h2>
          <ul>
            {shelf.books.map((book) => (
              <li key={book.href}>
                <a href={book.href}>{book.title}</a>
                <span>{book.authors}</span>
                <small>{book.note}</small>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p>
        <a href={PRESS_HOME}>sap-press.com</a>
      </p>
    </main>
  );
}

function SearchView({ query }: { query: string }) {
  const hits = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return allLessons().filter(({ chapter, lesson }) => {
      const hay = [
        chapter.name,
        chapter.modules,
        lesson.title,
        lesson.area,
        lesson.lead,
        lesson.fiori,
        lesson.appId,
        lesson.tcode,
        ...lesson.detail,
        ...lesson.system,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(needle);
    });
  }, [query]);

  return (
    <main className="atlas-chapter">
      <p className="atlas-kicker">Search</p>
      <h1>{query ? `Results for “${query}”` : "Type a search"}</h1>
      <p className="atlas-lead">{hits.length} lessons</p>
      <ol className="atlas-lessons">
        {hits.map(({ chapter, lesson }) => (
          <li key={lesson.id}>
            <button type="button" onClick={() => go(`/lesson/${lesson.id}`)}>
              <span>{chapter.number}</span>
              <span>
                <strong>{lesson.title}</strong>
                <em>{chapter.name}</em>
                <small>{lesson.lead}</small>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </main>
  );
}
