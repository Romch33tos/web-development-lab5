module.exports = (req, res, next) => {
  const isMutating = ['POST', 'PATCH', 'PUT', 'DELETE'].includes(req.method);
  if (!isMutating) return next();

  const delay = 500 + Math.floor(Math.random() * 1000);

  setTimeout(() => {
    if (Math.random() < 0.3) {
      console.log(`chaos: ${req.method} ${req.url} → 500`);
      return res.status(500).json({ error: 'Искусственный сбой сервера' });
    }
    console.log(`chaos: ${req.method} ${req.url} → ok (${delay}ms)`);
    next();
  }, delay);
};
