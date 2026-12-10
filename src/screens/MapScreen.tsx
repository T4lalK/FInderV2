import { useState } from 'react';

import { nextStop } from '../algorithms/routeOptimizer';
import DrawRoute from '../components/DrawRoute';
import StoreMap from '../components/StoreMap';
import { type Screen } from '../components/TabBar';
import { PRODUCTS, sectionById, sectionsFor } from '../data/storeData';
import { type FinderData } from '../hooks/useFinderData';
import styles from './Screens.module.css';

interface MapScreenProps {
  data: FinderData;
  onNavigate: (screen: Screen) => void;
}

export default function MapScreen({ data, onNavigate }: MapScreenProps) {
  // Where you are in the store: the entrance at first, then the section where you last
  // ticked off a product.
  const [from, setFrom] = useState('entrance');
  // Sections where you have picked up something, to number the stops 1, 2, 3 …
  const [visited, setVisited] = useState<string[]>([]);

  const pending = data.list.filter((item) => !item.done).map((item) => item.id);
  const wanted = sectionsFor(pending);

  // The route goes one stop at a time: only to the nearest section that is left.
  // When nothing is left, it goes to the checkout.
  const next = nextStop(from, wanted);
  const later = wanted.filter((section) => section.id !== next.section?.id);
  // Still the same stop if you have already picked something up in the next section.
  const stopNumber =
    next.section !== null && visited.includes(next.section.id)
      ? visited.length
      : visited.length + 1;

  function pickUp(productId: string, sectionId: string) {
    const section = sectionById(sectionId);
    if (section) {
      setFrom(section.accessNode[0]);
      setVisited((ids) => (ids.includes(section.id) ? ids : [...ids, section.id]));
    }
    data.toggleItem(productId);
  }

  function productsIn(sectionId: string) {
    return PRODUCTS.filter(
      (product) => product.section === sectionId && pending.includes(product.id)
    );
  }

  return (
    <>
      <StoreMap>
        <DrawRoute
          path={next.path}
          stopNumber={next.section === null ? undefined : stopNumber}
        />
      </StoreMap>

      {next.section === null ? (
        <p className={styles.empty}>
          {from === 'entrance'
            ? 'Inga varor kvar. '
            : 'Allt är hämtat. Följ linjen till kassan. '}
          <button
            type="button"
            className={styles.linkButton}
            onClick={() => {
              onNavigate('list');
            }}
          >
            Lägg till varor
          </button>
        </p>
      ) : (
        <ol className={styles.steps}>
          {[next.section, ...later].map((section, index) => (
            <li key={section.id} className={styles.step}>
              <p className={styles.stepHeading}>
                <span className={styles.badge}>{stopNumber + index}</span>
                {index === 0 ? `Nästa: ${section.name}` : section.name}
              </p>
              <ul className={styles.stepProducts}>
                {productsIn(section.id).map((product) => (
                  <li key={product.id}>
                    <label className={styles.stepProduct}>
                      <input
                        type="checkbox"
                        className={styles.smallCheckbox}
                        onChange={() => {
                          pickUp(product.id, section.id);
                        }}
                      />
                      {product.emoji} {product.name}
                    </label>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
