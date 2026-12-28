// Keep the public share control compatible with the consent-based loader.
window.ClassicaArticleAnalytics = {
  track(name) {
    if (name === 'share') window.minaTrack?.('share',{method:'copy'});
  }
};
