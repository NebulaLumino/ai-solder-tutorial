import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { skillLevel, projectType, hasSolderingIron, ironTemp, componentTypes, workspaceVentilation } = await req.json();

    const prompt = `You are an expert electronics manufacturing technician and safety instructor. Generate a comprehensive soldering tutorial and safety protocol guide for makers.

**User Profile:**
- Skill Level: ${skillLevel || 'Beginner'}
- Project Type: ${projectType || 'Through-hole electronics'}
- Has Soldering Iron: ${hasSolderingIron || 'Yes, temperature adjustable'}
- Iron Temperature: ${ironTemp || '350°C (standard)'}
- Component Types: ${componentTypes || 'Resistors, capacitors, ICs'}
- Workspace Ventilation: ${workspaceVentilation || 'Basic (open window)'}

Generate a detailed tutorial covering:

## 1. Safety Protocols (MANDATORY FIRST)
Comprehensive safety guidelines:
- Personal protective equipment (PPE) requirements
- Eye protection importance
- Ventilation and fume extraction
- Fire safety and extinguisher requirements
- First aid for burns
- Lead exposure prevention
- ESD (electrostatic discharge) precautions

## 2. Equipment Setup
- Soldering iron selection and tip types
- Temperature calibration for ${ironTemp}
- Solder types (60/40 vs 63/37 leaded, lead-free alternatives)
- Flux types and when to use
- Tip tinning procedure
- Station setup and grounding

## 3. Soldering Fundamentals (${skillLevel} level)
Step-by-step technique guides:
- Heat transfer principles (what good joint looks like)
- Feeding technique (solder to iron vs iron to board)
- Pad and component prep
- Drag soldering basics
- Through-hole soldering sequence

## 4. Component-Specific Soldering Guide
For ${componentTypes}:
- Soldering order and technique
- Common mistakes to avoid
- Inspection criteria for good joints

## 5. Through-Hole Soldering Tutorial (Step by Step)
Detailed 10-step process with descriptions for each step.

## 6. Surface Mount Soldering Basics (if applicable)
Basic SMD techniques relevant to skill level.

## 7. Common Problems & Solutions
- Cold joints: causes and fixes
- Solder bridges: prevention and removal
- Lifted pads: recovery techniques
- Excessive solder: desoldering methods

## 8. Desoldering & Repair
- Using solder wick (desoldering braid)
- Heat gun technique
- IC removal (if applicable to skill level)

## 9. Quality Inspection Checklist
What to look for in a good solder joint.

## 10. Practice Exercises
Recommended practice projects for ${skillLevel} level, starting with simple projects before advancing.

Format with numbered steps, clear section headers, and safety warnings prominently marked. Be thorough and technically accurate.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: 'You are an expert electronics manufacturing technician and safety instructor.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      return NextResponse.json({ error: `DeepSeek API error: ${response.status}` }, { status: response.status });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || 'No response generated.';

    return NextResponse.json({ result: content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}