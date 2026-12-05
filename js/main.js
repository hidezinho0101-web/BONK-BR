(() => {
  const invite = "https://discord.gg/jMUjcYHcrB";
  let redirected = false;
  const goToDiscord = () => {
    if (redirected) return;
    redirected = true;
    window.location.href = invite;
  };
  document.querySelector(".discord-link")?.addEventListener("click", (event) => {
    event.preventDefault();
    goToDiscord();
  });
  window.setTimeout(goToDiscord, 2500);
})();