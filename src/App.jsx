import { useState, useRef, useCallback, useEffect } from 'react';
import { fetchPair, searchCharacters, MAX_ID } from './api.js';
import SearchBar from './components/SearchBar.jsx';
import CharacterPanel from './components/CharacterPanel.jsx';
import Ship from './components/Ship.jsx';

export default function App() {
  const [chars, setChars] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [exhausted, setExhausted] = useState(false);
  const [searched, setSearched] = useState(false);

  // mutable pagination cursors (never rendered)
  const cursor = useRef({ mode: 'browse', nextId: 1, nextPageUrl: null, pool: [] });
  const busy = useRef(false);
  const scrollRef = useRef(null);
  const shipRef = useRef(null);
  const debounce = useRef(null);

  const loadMore = useCallback(async () => {
    if (busy.current) return;
    const c = cursor.current;
    busy.current = true;
    setLoading(true);
    try {
      if (c.pool.length === 0) {
        if (c.mode === 'browse') {
          if (c.nextId > MAX_ID) { setExhausted(true); return; }
          c.pool = await fetchPair(c.nextId);
          c.nextId += 2;
        } else {
          if (!c.nextPageUrl) { setExhausted(true); return; }
          const { results, next } = await searchCharacters(null, c.nextPageUrl);
          c.pool = results;
          c.nextPageUrl = next;
        }
      }
      const take = c.pool.splice(0, 2);
      setChars((prev) => [...prev, ...take]);
      if (c.pool.length === 0 && ((c.mode === 'browse' && c.nextId > MAX_ID) || (c.mode === 'search' && !c.nextPageUrl))) {
        setExhausted(true);
      }
    } catch { /* network hiccup — sentinel stays, user can scroll again */ }
    finally { busy.current = false; setLoading(false); }
  }, []);

  useEffect(() => { loadMore(); }, [loadMore]);

  const runSearch = useCallback(async (q) => {
    scrollRef.current?.scrollTo({ top: 0 });
    const c = cursor.current;
    if (!q.trim()) {
      Object.assign(c, { mode: 'browse', nextId: 1, nextPageUrl: null, pool: [] });
      setChars([]); setExhausted(false); setSearched(false);
      loadMore();
      return;
    }
    Object.assign(c, { mode: 'search', pool: [], nextPageUrl: null });
    setChars([]); setExhausted(false); setSearched(true); setLoading(true);
    const { results, next } = await searchCharacters(q.trim());
    c.pool = results.slice(2);
    c.nextPageUrl = next;
    setChars(results.slice(0, 2));
    setExhausted(results.length <= 2 && !next);
    setLoading(false);
  }, [loadMore]);

  const onQueryChange = (q) => {
    setQuery(q);
    clearTimeout(debounce.current);
    debounce.current = setTimeout(() => runSearch(q), 450);
  };

  const onScroll = (e) => {
    const el = e.target;
    if (shipRef.current) {
      const p = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
      const x = -(window.innerWidth * 0.55) * Math.abs(Math.sin(p * Math.PI * 3));
      const y = el.clientHeight * 0.5 * Math.sin(p * Math.PI * 6) * 0.4;
      shipRef.current.style.transform = `translate(${x}px, ${y}px)`;
    }
    if (!exhausted && el.scrollTop + el.clientHeight > el.scrollHeight - 300) loadMore();
  };

  const empty = searched && !loading && chars.length === 0;

  return (
    <div className="app">
      <div className="stars" />
      <header className="header">
        <div className="logo"><strong>Multiverse</strong><span>Index</span></div>
        <SearchBar query={query} onChange={onQueryChange} />
      </header>
      <div className="scroller" ref={scrollRef} onScroll={onScroll}>
        {empty && (
          <section className="empty">
            <h2>Lost in a dead dimension</h2>
            <p>No beings match “{query}”. Try another name.</p>
          </section>
        )}
        {chars.map((c, i) => <CharacterPanel key={`${c.id}-${i}`} character={c} index={i} />)}
        {!exhausted && chars.length > 0 && (
          <div className="sentinel">{loading ? 'Opening portal…' : 'Scroll for next subject'}</div>
        )}
      </div>
      <Ship shipRef={shipRef} />
    </div>
  );
}
