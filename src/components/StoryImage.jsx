import PropTypes from 'prop-types';

export default function StoryImage({ alt, priority = false, sizes = '100vw' }) {
  return <picture>
    <source type="image/webp" srcSet="/reserve-operations-story-640.webp 640w, /reserve-operations-story-1024.webp 1024w, /reserve-operations-story-1774.webp 1774w" sizes={sizes} />
    <img src="/reserve-operations-story.jpg" width="1774" height="887" alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />
  </picture>;
}
StoryImage.propTypes = { alt: PropTypes.string.isRequired, priority: PropTypes.bool, sizes: PropTypes.string };
