const storageKey = "zerodha-demo-orders";

export function readDemoOrders() {
  try {
    return JSON.parse(sessionStorage.getItem(storageKey) || "[]");
  } catch {
    return [];
  }
}

export function saveDemoOrder(order) {
  const orders = readDemoOrders();
  orders.unshift({ ...order, id: Date.now(), time: new Date().toLocaleTimeString() });
  sessionStorage.setItem(storageKey, JSON.stringify(orders));
}
