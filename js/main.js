(() => {
  const invite = "https://discord.gg/jMUjcYHcrB";

  // Se a primeira tentativa não sair da página, tenta novamente após 2 segundos.
  window.setTimeout(() => {
    window.location.href = invite;
  }, 2000);

  window.location.replace(invite);
})();