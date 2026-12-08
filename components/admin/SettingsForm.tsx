import { saveSettings } from "@/app/admin/actions";
import { Field, TextArea, FormSection } from "./Fields";
import SubmitButton from "./SubmitButton";
import type { SiteSettings } from "@/lib/supabase/types";

export default function SettingsForm({ settings }: { settings: SiteSettings }) {
  return (
    <form action={saveSettings} className="space-y-5">
      <FormSection title="Contact details" hint="Shown in the Contact house">
        <Field label="Phone" name="phone" defaultValue={settings.phone} placeholder="+251 9…" />
        <Field
          label="WhatsApp number"
          name="whatsapp"
          defaultValue={settings.whatsapp}
          placeholder="+251 9…"
        />
        <Field label="Email" name="email" type="email" defaultValue={settings.email} />
        <Field label="Address" name="address" defaultValue={settings.address} />
      </FormSection>

      <FormSection title="Social media" hint="Full links, e.g. https://instagram.com/…">
        <Field label="Instagram" name="instagram" defaultValue={settings.instagram} />
        <Field label="Facebook" name="facebook" defaultValue={settings.facebook} />
        <Field label="TikTok" name="tiktok" defaultValue={settings.tiktok} />
      </FormSection>

      <FormSection title="About GridX" hint="The story shown in the About house">
        <TextArea label="About text" name="about_text" defaultValue={settings.about_text} rows={6} />
      </FormSection>

      <SubmitButton>Save settings</SubmitButton>
    </form>
  );
}
