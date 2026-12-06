import { saveSettings } from "@/app/admin/actions";
import { Field, TextArea } from "./Fields";
import type { SiteSettings } from "@/lib/supabase/types";

export default function SettingsForm({ settings }: { settings: SiteSettings }) {
  return (
    <form action={saveSettings} className="grid gap-3 sm:grid-cols-2">
      <Field label="Phone" name="phone" defaultValue={settings.phone} />
      <Field label="WhatsApp number" name="whatsapp" defaultValue={settings.whatsapp} />
      <Field label="Email" name="email" defaultValue={settings.email} />
      <Field label="Address" name="address" defaultValue={settings.address} />
      <Field label="Instagram URL" name="instagram" defaultValue={settings.instagram} />
      <Field label="Facebook URL" name="facebook" defaultValue={settings.facebook} />
      <Field label="TikTok URL" name="tiktok" defaultValue={settings.tiktok} />
      <TextArea label="About text (shown in the About house)" name="about_text" defaultValue={settings.about_text} rows={4} />
      <button
        type="submit"
        className="w-fit rounded-full bg-gx-orange px-5 py-2 text-sm font-semibold text-gx-navy-deep hover:brightness-110 sm:col-span-2"
      >
        Save settings
      </button>
    </form>
  );
}
