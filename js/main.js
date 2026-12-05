(() => {
  const invite = "https://discord.gg/jMUjcYHcrB";

  const redirect = () => {
    window.location.replace(invite);
  };

  // Tenta imediatamente e repete a cada 2 segundos enquanto esta página continuar aberta.
  redirect();
  window.setInterval(redirect, 2000);
})();