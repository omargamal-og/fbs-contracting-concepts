import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { MediaRef } from '../v2/content/model'
import { V3Image } from './Image'
import { Arrow } from './icons'

export type MenuPreviewItem = {
  label: string
  to: string
  image: string
  caption?: string
  media?: MediaRef
}

export default function SharedMegaMenu({ title, items, onFollow }: {
  title: string
  items: MenuPreviewItem[]
  onFollow: () => void
}) {
  const [selected, setSelected] = useState(0)
  const [displayed, setDisplayed] = useState(0)
  const ready = useRef(new Set<number>())

  function select(index: number) {
    setSelected(index)
    if (ready.current.has(index)) setDisplayed(index)
  }

  function imageReady(index: number) {
    ready.current.add(index)
    if (index === selected) setDisplayed(index)
  }

  return <div className="v3-shared-menu">
    <div className="v3-shared-menu-heading">
      <h2>{title}</h2>
    </div>
    <div className="v3-shared-menu-body">
      <nav className="v3-shared-menu-links" aria-label={title}>
        {items.map((item, index) => <Link
          key={item.to}
          to={item.to}
          className={'v3-shared-menu-link' + (selected === index ? ' is-active' : '')}
          data-v3-menu-link
          onMouseEnter={() => select(index)}
          onFocus={() => select(index)}
          onClick={onFollow}
        >
          <span className="v3-shared-menu-number" aria-hidden="true" dir="ltr">{String(index + 1).padStart(2, '0')}</span>
          <span className="v3-shared-menu-link-label">{item.label}</span>
          <Arrow />
        </Link>)}
      </nav>
      <div className="v3-shared-menu-preview" aria-hidden="true">
        {/* Images share one fixed frame. Preload the layers and keep the current
            image visible until the requested image is ready to crossfade. */}
        {items.map((item, index) => <div
          key={item.to}
          className={'v3-shared-menu-frame' + (displayed === index ? ' is-visible' : '')}
          onLoadCapture={() => imageReady(index)}
          onErrorCapture={() => imageReady(index)}
        >
          <V3Image media={item.media} src={item.image} alt="" eager />
        </div>)}
        <span className="v3-shared-menu-gradient" />
        {items[displayed].caption&&<span className="v3-shared-menu-caption">{items[displayed].caption}</span>}
        <span key={items[displayed].to} className="v3-shared-menu-title">{items[displayed].label}</span>
      </div>
    </div>
  </div>
}
