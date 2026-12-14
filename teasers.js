const player = document.createElement('iframe');
player.allow = 'autoplay; encrypted-media; picture-in-picture';
player.allowFullscreen = true;
player.addEventListener('load', () => {
  // Enter the player controls unless the visitor has already tabbed away.
  if (document.activeElement === player) player.contentWindow.focus();
});
let activeButton;

for (const figure of document.querySelectorAll('#teasers figure')) {
  const title = `Rate Limit Break: ${figure.querySelector('strong').textContent}`;
  const videoPath = figure.querySelector('a').pathname;
  const play = document.createElement('button');
  play.type = 'button';
  play.setAttribute('aria-label', `Play ${title} using YouTube`);
  figure.prepend(play);
  play.append(figure.querySelector('img'));

  play.addEventListener('click', () => {
    if (activeButton) player.replaceWith(activeButton);
    player.title = title;
    player.src = `https://www.youtube-nocookie.com/embed${videoPath}?autoplay=1&playsinline=1`;
    play.replaceWith(player);
    activeButton = play;
    player.focus();
  });
}
