module.exports = {
  content: ["_site/**/*.html", "_site/assets/js/profile.js"],
  css: ["_site/assets/css/bootstrap.min.css", "_site/assets/css/main.css", "_site/assets/css/academicons.min.css"],
  safelist: { standard: ["show", "collapsed", "fixed-top"], greedy: [/data-theme/] },
  output: "_site/assets/css/",
  skippedContentGlobs: ["_site/assets/**/*.html"],
};
