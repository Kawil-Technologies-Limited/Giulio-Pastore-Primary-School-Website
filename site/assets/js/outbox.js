// The outbox keeps forms that could not be sent, then sends them later.
// Both the pages and service-worker.js load this file.
(() => {
  const open = () => new Promise((resolve, reject) => {
    const request = indexedDB.open('school-outbox', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('forms', { keyPath: 'id', autoIncrement: true });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  const run = async (mode, action) => {
    const db = await open();
    try {
      return await new Promise((resolve, reject) => {
        const transaction = db.transaction('forms', mode);
        const request = action(transaction.objectStore('forms'));
        transaction.oncomplete = () => resolve(request.result);
        transaction.onerror = transaction.onabort = () => reject(transaction.error);
      });
    } finally {
      db.close();
    }
  };

  // Resolves to true when sent. Throws when it is worth trying again later.
  // Resolves to false when the form service refuses the message for good.
  const post = async ({ url, entries }) => {
    const body = new FormData();
    for (const [name, value] of entries) body.append(name, value);
    const response = await fetch(url, { method: 'POST', body, headers: { Accept: 'application/json' } });
    if (response.ok) return true;
    if (response.status >= 500 || response.status === 408 || response.status === 429) throw new Error(`Form service answered ${response.status}`);
    return false;
  };

  const sendWaiting = async () => {
    const result = { sent: 0, refused: 0 };
    for (const form of await run('readonly', (store) => store.getAll())) {
      if (form.refused) continue;
      if (await post(form)) {
        await run('readwrite', (store) => store.delete(form.id));
        result.sent++;
      } else {
        await run('readwrite', (store) => store.put({ ...form, refused: true }));
        result.refused++;
      }
    }
    return result;
  };

  self.outbox = {
    post,
    add: (form) => run('readwrite', (store) => store.add(form)),
    all: () => run('readonly', (store) => store.getAll()),
    clear: () => run('readwrite', (store) => store.clear()),
    // One sender at a time, so a page and the background worker never send the same form twice
    sendAll: () => (navigator.locks ? navigator.locks.request('school-outbox', sendWaiting) : sendWaiting()),
  };
})();
