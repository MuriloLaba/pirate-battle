// The game's title plate from the atlas, as the page's main heading.
import { uiArt } from '../../../content/ui/ui-art';
import { uiFrameUrl } from './ui-asset-url';

export function TitleBanner() {
  return (
    <h1 className="title-banner">
      <img
        src={uiFrameUrl(uiArt.title)}
        srcSet={`${uiFrameUrl(uiArt.title)} 1x, ${uiFrameUrl(uiArt.title, 'retina')} 2x`}
        alt="Pirate Battle"
        width={384}
        height={128}
      />
    </h1>
  );
}
