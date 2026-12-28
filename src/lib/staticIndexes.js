const cache = new Map();

function fetchOnce(path) {
  if (!cache.has(path)) {
    cache.set(
      path,
      fetch(path)
        .then((r) => r.json())
        .catch(() => []),
    );
  }
  return cache.get(path);
}

export const getTrackIndex = () => fetchOnce('/track-index.json');
export const getLessonSequence = () => fetchOnce('/lesson-sequence.json');
export const getSearchIndex = () => fetchOnce('/search-index.json');
