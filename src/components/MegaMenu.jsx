import React, { useState, useRef, useEffect } from 'react';
import { CATEGORY_KEYS, CATEGORY_META, countIn } from '../data/catalog';
import Img from './Img';
import { ArrowRightIcon } from './Icons';

const PER_VIEW = 3;
const GROUPS = Array.from({ length: Math.ceil(CATEGORY_KEYS.length / PER_VIEW) }, (_, i) =>
  CATEGORY_KEYS.slice(i * PER_VIEW, i * PER_VIEW + PER_VIEW)
);
const piecesIn = (key) => `${countIn(key)} ${countIn(key) === 1 ? 'piece' : 'pieces'}`;

/**
 * The "Our Products" panel: every category by name on the left, three photos on the right.
 * Pointing at a name brings its photo into view.
 */
export default function MegaMenu({ open, onSelectCategory, onOpenCustom, onPointerEnter, onPointerLeave }) {
  const [active, setActive] = useState(CATEGORY_KEYS[0]);
  const [pointed, setPointed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const intent = useRef(null);
  const last = useRef({ x: 0, y: 0 });

  // Photos load the first time the menu opens, not with the page
  useEffect(() => {
    if (open) setMounted(true);
    else setPointed(false);
  }, [open]);
  useEffect(() => () => clearTimeout(intent.current), []);

  const waiting = useRef(null);
  const point = (key, wait = 0) => {
    clearTimeout(intent.current);
    waiting.current = key;
    intent.current = setTimeout(() => {
      waiting.current = null;
      setActive(key);
      setPointed(true);
    }, wait);
  };
  const stopWaiting = () => {
    clearTimeout(intent.current);
    waiting.current = null;
  };
  /** While the mouse heads right, towards the photos, names it crosses on the way are ignored */
  const watchHeading = (e) => {
    const dx = e.clientX - last.current.x;
    const dy = Math.abs(e.clientY - last.current.y);
    if (dx === 0 && dy === 0) return;
    last.current = { x: e.clientX, y: e.clientY };
    if (waiting.current && dx > 0 && dx >= dy * 0.4) point(waiting.current, 340);
  };
  const activeGroup = Math.floor(CATEGORY_KEYS.indexOf(active) / PER_VIEW);

  return (
    <div
      id="products-menu"
      className={`mega-menu ${open ? 'is-open' : ''}`}
      onPointerEnter={onPointerEnter}
      onPointerLeave={(e) => {
        stopWaiting();
        onPointerLeave(e);
      }}
      data-lenis-prevent
    >
      <div className="mega-list" onPointerMove={watchHeading} onPointerLeave={stopWaiting}>
        <ul>
          {CATEGORY_KEYS.map((key) => (
            <li key={key}>
              <button
                type="button"
                className={pointed && active === key ? 'is-active' : ''}
                onPointerEnter={() => point(key, 110)}
                onFocus={() => point(key)}
                onClick={() => onSelectCategory(key)}
              >
                {CATEGORY_META[key].label}
              </button>
            </li>
          ))}
        </ul>
        <ul className="mega-list-more">
          <li>
            <button type="button" onClick={() => onSelectCategory('ALL')}>
              All Pieces <ArrowRightIcon size={14} strokeWidth={1.5} />
            </button>
          </li>
          <li>
            <button type="button" onClick={onOpenCustom}>
              Custom Furniture <ArrowRightIcon size={14} strokeWidth={1.5} />
            </button>
          </li>
        </ul>
      </div>

      <div className={`mega-photos ${pointed ? 'is-pointed' : ''}`}>
        {mounted &&
          GROUPS.map((group, i) => (
            <div key={group[0]} className={`mega-photo-row ${i === activeGroup ? 'is-shown' : ''}`}>
              {group.map((key) => (
                <button
                  key={key}
                  type="button"
                  tabIndex={-1}
                  className={`mega-photo ${active === key ? 'is-active' : ''}`}
                  onPointerEnter={() => point(key)}
                  onClick={() => onSelectCategory(key)}
                  aria-hidden="true"
                >
                  <Img
                    name={CATEGORY_META[key].menuTile || CATEGORY_META[key].tile || CATEGORY_META[key].cover}
                    sizes="28vw"
                    max={960}
                    eager
                    style={{ objectPosition: CATEGORY_META[key].tileFocus }}
                  />
                  <span className="mega-photo-copy">
                    <span className="mega-photo-name">{CATEGORY_META[key].label}</span>
                    <span className="mega-photo-count">{piecesIn(key)}</span>
                  </span>
                </button>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
}
