import { Resend } from "resend";
import { buildFullReportText, getProfile, PersonalityType, formatPetName } from "@/lib/personality";

let resendClient: Resend | null = null;

type SendReportEmailParams = {
  to: string;
  type: PersonalityType;
  petName?: string;
  species?: string;
};

export function hasEmailConfig() {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendReportEmail({
  to,
  type,
  petName,
  species
}: SendReportEmailParams) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return {
      skipped: true,
      reason: "RESEND_API_KEY is not configured."
    };
  }

  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }

  const profile = getProfile(type);
  const displayName = formatPetName(petName);
  const text = buildFullReportText({ type, petName, species });
  const html = renderReportHtml({
    profileName: profile.name,
    type,
    petName: displayName,
    species,
    text
  });

  const result = await resendClient.emails.send({
    from: process.env.REPORT_FROM_EMAIL || "Pet MBTI <onboarding@resend.dev>",
    to,
    subject: `${displayName}'s Pet MBTI Full Report: ${type}`,
    html,
    text
  });

  if (result.error) {
    throw new Error(result.error.message);
  }

  return {
    skipped: false,
    id: result.data?.id
  };
}

function renderReportHtml({
  profileName,
  type,
  petName,
  species,
  text
}: {
  profileName: string;
  type: PersonalityType;
  petName: string;
  species?: string;
  text: string;
}) {
  const escapedText = escapeHtml(text).replaceAll("\n", "<br />");
  const speciesLabel = species ? ` · ${escapeHtml(species)}` : "";

  return `
    <div style="font-family:Arial,'Noto Sans SC',sans-serif;background:#fff8ef;color:#2f261f;padding:28px;">
      <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #ead8bf;border-radius:8px;padding:28px;">
        <p style="margin:0 0 8px;color:#a65f2b;font-size:13px;letter-spacing:.08em;text-transform:uppercase;">Pet MBTI Report</p>
        <h1 style="margin:0 0 10px;font-size:28px;line-height:1.2;">${escapeHtml(petName)}${speciesLabel}: ${type} ${escapeHtml(profileName)}</h1>
        <p style="margin:0 0 24px;color:#6e5b49;">Thanks for purchasing the full report. You can save this email or forward it to anyone who helps care for your pet.</p>
        <div style="line-height:1.72;font-size:15px;">${escapedText}</div>
      </div>
    </div>
  `;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
