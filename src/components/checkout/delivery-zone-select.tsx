import { deliveryPolicyNotes, deliveryZones } from "@/lib/mock-data/delivery";
import { formatCurrency } from "@/lib/utils/format";

interface DeliveryZoneSelectProps {
  value: string;
  onChange: (zoneId: string) => void;
}

export function DeliveryZoneSelect({ value, onChange }: DeliveryZoneSelectProps) {
  const selectedZone = deliveryZones.find((zone) => zone.id === value);

  return (
    <div className="mt-5">
      <label htmlFor="deliveryZone" className="mb-1 block text-sm font-medium text-ink">
        พื้นที่จัดส่ง
      </label>
      <select
        id="deliveryZone"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-2.5 text-sm focus:border-terracotta focus:outline-none"
      >
        {deliveryZones.map((zone) => (
          <option key={zone.id} value={zone.id}>
            {zone.label} — {formatCurrency(zone.fee)}
          </option>
        ))}
      </select>
      {selectedZone && <p className="mt-1 text-xs text-ink-soft">ครอบคลุม: {selectedZone.areas}</p>}
      <ul className="mt-3 list-inside list-disc space-y-1 text-xs text-ink-soft">
        {deliveryPolicyNotes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}
