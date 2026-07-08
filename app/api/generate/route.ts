import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const form = await request.json();

    const prompt = `
You are a Senior Marketing Operations Manager with deep expertise in Adobe Marketo, Salesforce, HubSpot, demand generation, lifecycle marketing, campaign operations, and campaign QA.

Create a complete professional campaign launch package based on this campaign brief:

${JSON.stringify(form, null, 2)}

Follow these rules:
- Use Adobe Marketo best practices.
- Include Salesforce Campaign sync recommendations.
- Include smart list logic, program statuses, tokens, and flow steps.
- Write polished B2B marketing copy.
- Keep the output specific to the campaign brief.
- Make the QA checklist practical and detailed.
- Make reporting metrics useful for Marketing Operations and leadership.

Return only valid JSON in this exact structure:

{
  "campaignStrategy": "",
  "email1": {
    "subject": "",
    "previewText": "",
    "body": "",
    "cta": ""
  },
  "email2": {
    "subject": "",
    "previewText": "",
    "body": "",
    "cta": ""
  },
  "reminderEmail": {
    "subject": "",
    "previewText": "",
    "body": "",
    "cta": ""
  },
  "landingPage": {
    "headline": "",
    "subheadline": "",
    "benefits": [],
    "cta": "",
    "thankYouMessage": ""
  },
  "marketoSetup": {
    "programType": "",
    "channel": "",
    "programStatuses": [],
    "tokens": [],
    "smartLists": [],
    "flowSteps": []
  },
  "qaChecklist": [],
  "reportingPlan": [],
  "executiveSummary": ""
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;

    return Response.json(JSON.parse(content || "{}"));
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: "Failed to generate campaign package." },
      { status: 500 }
    );
  }
}