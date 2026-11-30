export function showScreen(phone: Element, key: string, order: string[]): void {
  phone.querySelectorAll<HTMLElement>(".scr").forEach((s) => {
    const k = s.dataset.k!;
    s.classList.toggle("on", k === key);
    s.classList.toggle("left", order.indexOf(k) < order.indexOf(key));
  });
}
