if (self !== top) { try { top.location = self.location; } catch (e) { document.documentElement.style.display = 'none'; } }
