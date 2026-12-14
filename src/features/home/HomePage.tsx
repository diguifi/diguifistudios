import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSeo } from '../../shared/seo';
import { loadGamesCatalog } from './catalog';
import { GameCover } from './GameCover';
import { ArrowIcon } from '../../shared/Icons';
import oldKidsArtwork from '../../../assets/plates/old-kids-artwork.png';
import tinyLandArtwork from '../../../assets/plates/tiny-land-artwork.png';

export function HomePage() {
  const games = useMemo(() => loadGamesCatalog(), []);
  const [activeProject, setActiveProject] = useState(games[0]?.id ?? '');
  const indexRef = useRef<HTMLDivElement>(null);

  useSeo({
    title: 'Games, Tools & Interactive Art',
    description: 'Explore the games, browser experiments and personal projects of Diguifi Studios. Game development as art and self-expression.',
    path: '/',
    keywords: ['diguifi', 'diguifi studios', 'indie games', 'interactive art', 'game development', 'browser games', 'webradar'],
    schema: {
      '@context': 'https://schema.org', '@type': 'CollectionPage',
      name: 'Diguifi Studios Portfolio', url: 'https://diguifi.com/',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: games.map((game, index) => ({
          '@type': 'ListItem', position: index + 1,
          name: game.title, url: 'https://diguifi.com' + game.pageDetails.path
        }))
      }
    }
  });

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
      if (visible[0]) setActiveProject(visible[0].target.id.replace('project-', ''));
    }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
    document.querySelectorAll('.screening-entry').forEach(entry => observer.observe(entry));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const index = indexRef.current;
    const current = index?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!index || !current) return;
    const left = current.offsetLeft;
    if (left < index.scrollLeft || left + current.offsetWidth > index.scrollLeft + index.clientWidth) {
      index.scrollLeft = Math.max(0, left - index.clientWidth / 3);
    }
  }, [activeProject]);

  return (
    <div className="screening-program">
      <h1 className="sr-only">Diguifi Studios — games, tools and interactive art</h1>
      <nav className="project-index" aria-label="Project index">
        <span className="project-index-label">Projects</span>
        <div className="project-index-links" ref={indexRef}>
          {games.map(game => (
            <a key={game.id} href={'#project-' + game.id}
              aria-current={activeProject === game.id ? 'location' : undefined}
              onClick={() => setActiveProject(game.id)}>
              {game.title} <span>({game.releaseYear})</span>
            </a>
          ))}
        </div>
      </nav>
      <div className="screening-collection">
        {games.map((game, index) => {
          const artwork = game.id === 'were-just-old-kids' ? oldKidsArtwork
            : game.id === 'tiny-land' ? tinyLandArtwork : game.pageDetails.promoImgs[0];
          return (
            <article key={game.id} id={'project-' + game.id}
              className={'screening-entry' + (index === 0 ? ' screening-entry--opening' : '')}>
              <Link className="screening-artwork" to={game.pageDetails.path}
                aria-label={'Explore ' + game.title} tabIndex={-1}>
                {artwork ? <img src={artwork.startsWith('imgs/') ? '/' + artwork : artwork}
                  alt={'Screenshot from ' + game.title} loading={index < 2 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async" />
                  : <GameCover game={game} />}
              </Link>
              <div className="screening-caption">
                <h2>{game.title} <span>({game.releaseYear})</span></h2>
                <p>{game.tagline}</p>
                <Link className="screening-open" to={game.pageDetails.path}
                  aria-label={'Open project: ' + game.title}>
                  Open project <ArrowIcon />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <section className="studio-note" aria-labelledby="studio-note-title">
        <h2 id="studio-note-title">A little of me, in every project.</h2>
        <div>
          <p>Games, browser experiments, tools and ongoing ideas. For me, game development is art and self-expression.</p>
          <a href="https://diguifi.itch.io/" target="_blank" rel="noreferrer">Find more on itch.io <ArrowIcon /></a>
        </div>
      </section>
    </div>
  );
}
