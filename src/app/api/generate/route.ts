import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, specialization, targetRole, rawExperience, rawProjects } = body;

    // Construct a tight system prompt to enforce strict JSON structure and ATS vocabulary
    const systemPrompt = `You are an expert ATS resume compiler. You rewrite raw work details into impact-driven sentences using professional vocabulary, metrics, and strong action verbs.
    You MUST respond ONLY with a raw JSON object matching this schema exactly. Do not include markdown wraps, backticks, or conversational text.
    
    Schema:
    {
      "personalInfo": {
        "name": "${name}",
        "title": "${targetRole}",
        "specialization": "${specialization}"
      },
      "experience": [
        { "company": "Company Name", "role": "Role Title", "duration": "Dates", "points": ["Bullet 1", "Bullet 2"] }
      ],
      "projects": [
        { "title": "Project Name", "technologies": ["Tech 1"], "points": ["Bullet 1"] }
      ]
    }`;

    const userPrompt = `Optimize this raw profile data into the JSON schema:
    Specialization: ${specialization}
    Target Role: ${targetRole}
    Raw Experience/History: ${rawExperience}
    Raw Project Details: ${rawProjects}`;

    // Query your local Ollama instance running on your machine
    const response = await fetch('http://127.0.0.1:11434/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gemma4:e4b', // Change this to gemma, mistral, or llama3.2 depending on what you run
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        format: 'json', // Force Ollama to outputs strict parseable JSON
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama instance connection error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Parse the inner message response content delivered by Ollama
    const resumeJson = JSON.parse(data.message.content);
    return NextResponse.json(resumeJson);

  } catch (error: any) {
    console.error('AI Processing Failure:', error);
    return NextResponse.json({ error: error.message || 'Failed local hardware compilation' }, { status: 500 });
  }
}