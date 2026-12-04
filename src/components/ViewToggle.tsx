"use client";
import { Icon } from "@/components/icons";

// Admin only (Nasim 2026-12-02): switch the cabinet on a computer between the phone column and the
// wide layout. The choice lives in the cookie "haaks_view" (wide | phone) for a year.
export function ViewToggle({ wide, className }: { wide: boolean; className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        document.cookie = `haaks_view=${wide ? "phone" : "wide"}; path=/; max-age=31536000; samesite=lax`;
        window.location.reload();
      }}
    >
      <Icon name={wide ? "phone" : "monitor"} className="ic" /> {wide ? "Вид телефона" : "Широкий вид"}
    </button>
  );
}
