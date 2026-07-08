"use client";

import { useRef, useState } from "react";

type CampaignForm = {
  campaignName: string;
  campaignType: string;
  campaignGoal: string;
  region: string;
  industry: string;
  persona: string;
  targetAudience: string;
  funnelStage: string;
  product: string;
  cta: string;
  eventDate: string;
  campaignOwner: string;
  notes: string;
};

type SectionValue = string | number | boolean | Record<string, unknown> | unknown[];

type CampaignResult = {
  campaignStrategy: SectionValue;
  email1: SectionValue;
  email2: SectionValue;
  reminderEmail: SectionValue;
  landingPage: SectionValue;
  marketoSetup: SectionValue;
  qaChecklist: SectionValue;
  reportingPlan: SectionValue;
  executiveSummary: SectionValue;
};

export default function Home() {
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [openSection, setOpenSection] = useState<string>("Campaign Strategy");
  const [aiResult, setAiResult] = useState<CampaignResult | null>(null);

  const resultsRef = useRef<HTMLDivElement | null>(null);

  const [form, setForm] = useState<CampaignForm>({
    campaignName: "",
    campaignType: "",
    campaignGoal: "",
    region: "",
    industry: "",
    persona: "",
    targetAudience: "",
    funnelStage: "",
    product: "",
    cta: "",
    eventDate: "",
    campaignOwner: "",
    notes: "",
  });

  function updateField(field: keyof CampaignForm, value: string) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  async function generateCampaign() {
    setIsLoading(true);
    setShowResults(false);
    setAiResult(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate campaign");
      }

      setAiResult(data);
      setShowResults(true);
      setOpenSection("Campaign Strategy");

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    } catch (error) {
      console.error(error);
      alert("Something went wrong while generating the campaign.");
    } finally {
      setIsLoading(false);
    }
  }

  function formatForDownload(value: SectionValue): string {
    if (typeof value === "string") return value;
    if (typeof value === "number" || typeof value === "boolean") {
      return String(value);
    }
    return JSON.stringify(value, null, 2);
  }

  function downloadMarkdown() {
    if (!aiResult) return;

    const campaignText = `
# ${form.campaignName || "Marketing Campaign Package"}

## Campaign Strategy
${formatForDownload(aiResult.campaignStrategy)}

## Email 1
${formatForDownload(aiResult.email1)}

## Email 2
${formatForDownload(aiResult.email2)}

## Reminder Email
${formatForDownload(aiResult.reminderEmail)}

## Landing Page
${formatForDownload(aiResult.landingPage)}

## Marketo Setup
${formatForDownload(aiResult.marketoSetup)}

## QA Checklist
${formatForDownload(aiResult.qaChecklist)}

## Reporting Plan
${formatForDownload(aiResult.reportingPlan)}

## Executive Summary
${formatForDownload(aiResult.executiveSummary)}
`;

    const blob = new Blob([campaignText], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${form.campaignName || "campaign-package"}.md`;
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
            Portfolio Project
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            AI Marketing Operations Copilot
          </h1>

          <p className="mt-4 max-w-3xl text-lg text-slate-300">
            Generate AI-powered campaign launch packages for Marketing Operations
            teams, including email copy, landing page content, Marketo setup
            guidance, QA checklists, and reporting plans.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-800 bg-white p-8 text-slate-900 shadow-2xl">
            <h2 className="text-2xl font-bold">Campaign Brief</h2>
            <p className="mt-2 text-slate-500">
              Select from suggestions or type your own details.
            </p>

            <div className="mt-8">
              <h3 className="mb-4 text-lg font-bold text-slate-800">
                Campaign Information
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  label="Campaign Name"
                  placeholder="AI in Marketing Ops Webinar"
                  value={form.campaignName}
                  onChange={(value) => updateField("campaignName", value)}
                />

                <SmartInput
                  label="Campaign Type"
                  placeholder="Select or type campaign type"
                  value={form.campaignType}
                  onChange={(value) => updateField("campaignType", value)}
                  options={[
                    "Webinar",
                    "Email Campaign",
                    "Nurture Campaign",
                    "Product Launch",
                    "Customer Newsletter",
                    "Event Promotion",
                    "ABM Campaign",
                    "Re-engagement Campaign",
                    "Lead Nurture",
                    "Content Syndication",
                    "Paid Media Campaign",
                    "Partner Marketing",
                  ]}
                />

                <SmartInput
                  label="Campaign Goal"
                  placeholder="Select or type campaign goal"
                  value={form.campaignGoal}
                  onChange={(value) => updateField("campaignGoal", value)}
                  options={[
                    "Generate MQLs",
                    "Drive Registrations",
                    "Increase Product Awareness",
                    "Improve Customer Engagement",
                    "Reactivate Cold Leads",
                    "Drive Demo Requests",
                    "Promote Event Attendance",
                    "Influence Pipeline",
                  ]}
                />

                <SmartInput
                  label="Region"
                  placeholder="Select or type region"
                  value={form.region}
                  onChange={(value) => updateField("region", value)}
                  options={["North America", "EMEA", "APAC", "LATAM", "Global"]}
                />
              </div>
            </div>

            <div className="mt-8">
              <h3 className="mb-4 text-lg font-bold text-slate-800">
                Audience
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <SmartInput
                  label="Industry"
                  placeholder="Select or type industry"
                  value={form.industry}
                  onChange={(value) => updateField("industry", value)}
                  options={[
                    "SaaS",
                    "Technology",
                    "Financial Services",
                    "Healthcare",
                    "Education",
                    "Retail",
                    "Manufacturing",
                    "Public Sector",
                  ]}
                />

                <SmartInput
                  label="Persona"
                  placeholder="Select or type persona"
                  value={form.persona}
                  onChange={(value) => updateField("persona", value)}
                  options={[
                    "Marketing Operations Manager",
                    "Demand Generation Manager",
                    "Marketing Director",
                    "Revenue Operations Manager",
                    "Sales Leader",
                    "IT Decision Maker",
                    "Executive Buyer",
                  ]}
                />

                <Input
                  label="Target Audience"
                  placeholder="B2B Marketing Leaders"
                  value={form.targetAudience}
                  onChange={(value) => updateField("targetAudience", value)}
                />

                <SmartInput
                  label="Funnel Stage"
                  placeholder="Select or type funnel stage"
                  value={form.funnelStage}
                  onChange={(value) => updateField("funnelStage", value)}
                  options={["TOFU", "MOFU", "BOFU", "Customer", "Re-engagement"]}
                />
              </div>
            </div>

            <div className="mt-8">
              <h3 className="mb-4 text-lg font-bold text-slate-800">
                Marketing Details
              </h3>

              <div className="grid gap-5 md:grid-cols-2">
                <Input
                  label="Product / Service"
                  placeholder="Adobe Marketo Consulting"
                  value={form.product}
                  onChange={(value) => updateField("product", value)}
                />

                <Input
                  label="CTA"
                  placeholder="Register Now"
                  value={form.cta}
                  onChange={(value) => updateField("cta", value)}
                />

                <DateInput
                  label="Event Date"
                  value={form.eventDate}
                  onChange={(value) => updateField("eventDate", value)}
                />

                <Input
                  label="Campaign Owner"
                  placeholder="Enter campaign owner"
                  value={form.campaignOwner}
                  onChange={(value) => updateField("campaignOwner", value)}
                />
              </div>

              <div className="mt-5">
                <label className="text-sm font-semibold text-slate-700">
                  Additional Notes
                </label>

                <textarea
                  className="mt-2 min-h-28 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  placeholder="Add campaign context, messaging direction, compliance requirements, or reporting expectations."
                  value={form.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                />
              </div>
            </div>

            <button
              onClick={generateCampaign}
              disabled={isLoading}
              className="mt-8 w-full rounded-2xl bg-blue-600 px-6 py-4 text-lg font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
            >
              {isLoading
                ? "Generating Campaign Package..."
                : "Generate Campaign Package"}
            </button>

            {isLoading && (
              <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-5 text-blue-900">
                <p className="font-bold">AI Agent is working...</p>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>✅ Reading campaign brief</li>
                  <li>✅ Building campaign strategy</li>
                  <li>✅ Writing email sequence</li>
                  <li>✅ Creating landing page copy</li>
                  <li>✅ Generating Marketo setup</li>
                  <li>✅ Creating QA checklist</li>
                  <li>✅ Building reporting plan</li>
                </ul>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
            <h2 className="text-2xl font-bold">What this generates</h2>

            <div className="mt-6 space-y-4">
              <Feature
                title="Email Sequence"
                text="Email 1, Email 2, and reminder email copy."
              />
              <Feature
                title="Landing Page"
                text="Headline, subheadline, benefits, CTA, and thank-you message."
              />
              <Feature
                title="Marketo Setup"
                text="Program type, channel, tokens, smart lists, and flow logic."
              />
              <Feature
                title="QA Checklist"
                text="Links, tokens, forms, GDPR, mobile, and Salesforce sync checks."
              />
              <Feature
                title="Reporting Plan"
                text="KPIs for engagement, registrations, MQLs, pipeline, and ROI."
              />
            </div>
          </div>
        </div>

        {showResults && aiResult && (
          <section ref={resultsRef} className="mt-10 grid gap-6">
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="text-2xl font-bold text-white">
                Campaign Package Generated
              </h2>
              <p className="mt-2 text-slate-300">
                Review each AI-generated section below or download the full
                campaign package.
              </p>

              <button
                onClick={downloadMarkdown}
                className="mt-4 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
              >
                Download Campaign Package
              </button>
            </div>

            <AccordionResult
              title="Campaign Strategy"
              openSection={openSection}
              setOpenSection={setOpenSection}
            >
              {aiResult.campaignStrategy}
            </AccordionResult>

            <AccordionResult
              title="Email 1"
              openSection={openSection}
              setOpenSection={setOpenSection}
            >
              {aiResult.email1}
            </AccordionResult>

            <AccordionResult
              title="Email 2"
              openSection={openSection}
              setOpenSection={setOpenSection}
            >
              {aiResult.email2}
            </AccordionResult>

            <AccordionResult
              title="Reminder Email"
              openSection={openSection}
              setOpenSection={setOpenSection}
            >
              {aiResult.reminderEmail}
            </AccordionResult>

            <AccordionResult
              title="Landing Page"
              openSection={openSection}
              setOpenSection={setOpenSection}
            >
              {aiResult.landingPage}
            </AccordionResult>

            <AccordionResult
              title="Marketo Setup"
              openSection={openSection}
              setOpenSection={setOpenSection}
            >
              {aiResult.marketoSetup}
            </AccordionResult>

            <AccordionResult
              title="QA Checklist"
              openSection={openSection}
              setOpenSection={setOpenSection}
            >
              {aiResult.qaChecklist}
            </AccordionResult>

            <AccordionResult
              title="Reporting Plan"
              openSection={openSection}
              setOpenSection={setOpenSection}
            >
              {aiResult.reportingPlan}
            </AccordionResult>

            <AccordionResult
              title="Executive Summary"
              openSection={openSection}
              setOpenSection={setOpenSection}
            >
              {aiResult.executiveSummary}
            </AccordionResult>
          </section>
        )}
      </section>
    </main>
  );
}

function Input({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <input
        className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function DateInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
      />
    </div>
  );
}

function SmartInput({
  label,
  placeholder,
  value,
  onChange,
  options,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  const listId = label.replace(/\s+/g, "-").toLowerCase();

  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <input
        list={listId}
        className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <datalist id={listId}>
        {options.map((option) => (
          <option key={option} value={option} />
        ))}
      </datalist>
    </div>
  );
}

function Feature({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-5">
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-300">{text}</p>
    </div>
  );
}

function AccordionResult({
  title,
  children,
  openSection,
  setOpenSection,
}: {
  title: string;
  children: SectionValue;
  openSection: string;
  setOpenSection: (title: string) => void;
}) {
  const isOpen = openSection === title;

  return (
    <div className="rounded-2xl border border-slate-800 bg-white text-slate-900 shadow-xl">
      <button
        onClick={() => setOpenSection(isOpen ? "" : title)}
        className="flex w-full items-center justify-between p-6 text-left"
      >
        <h2 className="text-xl font-bold">{title}</h2>
        <span className="text-2xl">{isOpen ? "−" : "+"}</span>
      </button>

      {isOpen && (
        <div className="whitespace-pre-wrap border-t border-slate-200 p-6 pt-4 text-slate-700">
          <SafeRender value={children} />
        </div>
      )}
    </div>
  );
}

function SafeRender({ value }: { value: SectionValue }) {
  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return <>{String(value)}</>;
  }

  if (Array.isArray(value)) {
    return (
      <ul className="list-disc space-y-2 pl-6">
        {value.map((item, index) => (
          <li key={index}>
            {typeof item === "string" ||
            typeof item === "number" ||
            typeof item === "boolean"
              ? String(item)
              : JSON.stringify(item, null, 2)}
          </li>
        ))}
      </ul>
    );
  }

  if (value && typeof value === "object") {
    return (
      <div className="space-y-4">
        {Object.entries(value).map(([key, item]) => (
          <div key={key}>
            <p className="font-bold capitalize text-slate-900">
              {key.replace(/([A-Z])/g, " $1")}
            </p>
            <p className="mt-1 text-slate-700">
              {typeof item === "string" ||
              typeof item === "number" ||
              typeof item === "boolean"
                ? String(item)
                : JSON.stringify(item, null, 2)}
            </p>
          </div>
        ))}
      </div>
    );
  }

  return null;
}