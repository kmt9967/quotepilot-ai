const dateOnly = (date: Date) => date.toISOString().slice(0, 10);
export interface DemoAvailability { requestedStartDate: string; nearestAvailableStartDate: string; estimatedDeliveryDate: string; label: "Demo availability"; }
export function checkAvailability(desiredStartDate: string, deliveryWeeks: number): DemoAvailability {
  const requested = new Date(`${desiredStartDate}T12:00:00Z`); if (Number.isNaN(requested.getTime())) throw new Error("Invalid desired start date.");
  const minimum = new Date(); minimum.setUTCDate(minimum.getUTCDate() + 7); minimum.setUTCHours(12,0,0,0);
  const start = requested > minimum ? requested : minimum; while ([0,6].includes(start.getUTCDay())) start.setUTCDate(start.getUTCDate()+1);
  const delivery = new Date(start); delivery.setUTCDate(delivery.getUTCDate() + deliveryWeeks * 7);
  return { requestedStartDate: desiredStartDate, nearestAvailableStartDate: dateOnly(start), estimatedDeliveryDate: dateOnly(delivery), label: "Demo availability" };
}
