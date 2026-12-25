// Runs before the first paint, on full page loads only, so moving between pages never replays the opening.
// Without JavaScript the page simply appears finished.
export const introScript = `(function(){
  var root = document.documentElement;
  root.dataset.intro = "wait";
  addEventListener("DOMContentLoaded", function () {
    var photos = [].slice.call(document.querySelectorAll(".hero-me"));
    if (!photos.length) return void delete root.dataset.intro;
    // Start once the photo can be shown, but never keep anyone waiting for it.
    Promise.race([
      Promise.all(photos.map(function (img) { return img.decode().catch(function () {}); })),
      new Promise(function (done) { setTimeout(done, 1200); })
    ]).then(function () {
      root.dataset.intro = "play";
      setTimeout(function () { delete root.dataset.intro; }, 2400);
    });
  });
})()`;
