import {
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
  useState
} from 'react';
import { type ReactNode } from 'react';

import mapUrl from '../assets/storeMap.svg';
import Icon from './Icon';
import styles from './StoreMap.module.css';

// The store map is a ready-made picture (src/assets/storeMap.svg). This component only
// shows it and lets you zoom and move it; nothing of the map is drawn here.

/** Size of the picture (its viewBox): the floor plan in floor tiles plus a small margin. */
const IMAGE_W = 139;
const IMAGE_H = 87;
const MAX_ZOOM = 6;

/** Zoom level and the centre of the view, as a fraction (0–1) of the whole picture. */
interface View {
  k: number;
  fx: number;
  fy: number;
}

const START: View = { k: 1, fx: 0.5, fy: 0.5 };

function clampView(v: View): View {
  const k = Math.min(MAX_ZOOM, Math.max(1, v.k));
  const half = 0.5 / k;
  return {
    k,
    fx: Math.min(1 - half, Math.max(half, v.fx)),
    fy: Math.min(1 - half, Math.max(half, v.fy))
  };
}

interface StoreMapProps {
  children?: ReactNode;
}

export default function StoreMap({ children }: StoreMapProps) {
  const [view, setView] = useState<View>(START);
  const [frame, setFrame] = useState({ w: IMAGE_W, h: IMAGE_H });
  const frameRef = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());

  // The whole picture fits the frame at zoom 1; zooming scales it up from there.
  const fit = Math.min(frame.w / IMAGE_W, frame.h / IMAGE_H);
  const width = IMAGE_W * fit * view.k;
  const height = IMAGE_H * fit * view.k;
  const left = frame.w / 2 - view.fx * width;
  const top = frame.h / 2 - view.fy * height;

  /** Zooms by `factor`, keeping the point (clientX, clientY) of the picture in place. */
  function zoomAt(factor: number, clientX: number, clientY: number) {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) {
      return;
    }
    setView((v) => {
      const w = IMAGE_W * fit * v.k;
      const h = IMAGE_H * fit * v.k;
      const px = clientX - rect.left - rect.width / 2;
      const py = clientY - rect.top - rect.height / 2;
      const ax = v.fx + px / w;
      const ay = v.fy + py / h;
      const k = Math.min(MAX_ZOOM, Math.max(1, v.k * factor));
      return clampView({
        k,
        fx: ax - px / (w * (k / v.k)),
        fy: ay - py / (h * (k / v.k))
      });
    });
  }

  function zoomButton(factor: number) {
    const rect = frameRef.current?.getBoundingClientRect();
    if (rect) {
      zoomAt(factor, rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  }

  // Follow the frame's size, so the picture always fits it.
  useEffect(() => {
    const element = frameRef.current;
    if (!element) {
      return;
    }
    const observer = new ResizeObserver(() => {
      const rect = element.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setFrame({ w: rect.width, h: rect.height });
      }
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, []);

  // Ctrl + scroll (or a trackpad pinch) zooms. A plain scroll still scrolls the page.
  useEffect(() => {
    const element = frameRef.current;
    if (!element) {
      return;
    }
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) {
        return;
      }
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const factor = Math.exp(-event.deltaY * 0.01);
      const px = event.clientX - rect.left - rect.width / 2;
      const py = event.clientY - rect.top - rect.height / 2;
      setView((v) => {
        const scale = Math.min(rect.width / IMAGE_W, rect.height / IMAGE_H);
        const w = IMAGE_W * scale * v.k;
        const h = IMAGE_H * scale * v.k;
        const k = Math.min(MAX_ZOOM, Math.max(1, v.k * factor));
        const grow = k / v.k;
        return clampView({
          k,
          fx: v.fx + px / w - px / (w * grow),
          fy: v.fy + py / h - py / (h * grow)
        });
      });
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      element.removeEventListener('wheel', onWheel);
    };
  }, []);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) {
      return;
    }
    const current = { x: event.clientX, y: event.clientY };
    const others = [...pointers.current.entries()].filter(
      ([id]) => id !== event.pointerId
    );
    pointers.current.set(event.pointerId, current);

    if (others.length === 0) {
      // One finger or the mouse: drag the picture.
      const dx = current.x - previous.x;
      const dy = current.y - previous.y;
      setView((v) =>
        clampView({
          k: v.k,
          fx: v.fx - dx / (IMAGE_W * fit * v.k),
          fy: v.fy - dy / (IMAGE_H * fit * v.k)
        })
      );
      return;
    }
    // Two fingers: pinch to zoom around the point between them.
    const other = others[0][1];
    const before = Math.hypot(previous.x - other.x, previous.y - other.y);
    const after = Math.hypot(current.x - other.x, current.y - other.y);
    if (before > 0 && after > 0) {
      zoomAt(after / before, (current.x + other.x) / 2, (current.y + other.y) / 2);
    }
  }

  function onPointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
  }

  return (
    <div className={styles.map}>
      <div
        ref={frameRef}
        className={styles.frame}
        style={{ touchAction: view.k > 1 ? 'none' : 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onDoubleClick={(event) => {
          zoomAt(2, event.clientX, event.clientY);
        }}
      >
        <div className={styles.layer} style={{ left, top, width, height }}>
          <img
            src={mapUrl}
            alt="Karta över ICA Nära Strömmen"
            className={styles.image}
            draggable={false}
          />
          {children}
        </div>
      </div>

      <div className={styles.bar}>
        <div className={styles.legend}>
          <span>
            <i className={styles.legendDot} /> Ingång
          </span>
        </div>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.control}
            aria-label="Zooma in"
            disabled={view.k >= MAX_ZOOM}
            onClick={() => {
              zoomButton(1.6);
            }}
          >
            <Icon name="plus" size={20} />
          </button>
          <button
            type="button"
            className={styles.control}
            aria-label="Zooma ut"
            disabled={view.k <= 1}
            onClick={() => {
              zoomButton(1 / 1.6);
            }}
          >
            <Icon name="minus" size={20} />
          </button>
          <button
            type="button"
            className={styles.control}
            aria-label="Visa hela kartan"
            disabled={view.k <= 1}
            onClick={() => {
              setView(START);
            }}
          >
            <Icon name="fit" size={20} />
          </button>
        </div>
      </div>
      <p className={styles.hint}>
        Nyp eller dubbeltryck för att zooma. Dra för att flytta kartan.
      </p>
    </div>
  );
}
