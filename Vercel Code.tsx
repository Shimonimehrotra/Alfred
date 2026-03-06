Build a mobile‑first web application called "Alfred".
Alfred is a minimal productivity assistant that helps users start tasks when they feel stuck.

Users often already plan their tasks using tools like to‑do lists or calendars, but they struggle with starting work due to low motivation or overwhelm.

The purpose of Alfred is to help users start work using tiny steps and short focus sessions.

The design should be simple, calm, and distraction‑free.

Core UX Flow
The product should contain two main tabs:
Home
Progress

Use bottom navigation for switching tabs.

Home Screen
Minimal interface.
Top greeting text:

“Good morning. Something on your mind?” 

Main action button centered on screen:

“Very well. Let's begin.” 

Subtext below button:

“Let’s take one small step.”

Step 1 — Select Focus Area
When the user presses the main button, show a screen asking:
“What shall we focus on today?” 

Display selectable focus area cards:

Exercise
Study
Writing
Work Task
Side Project

Also allow custom text input for other tasks. "or something else entirely... "

Step 2 — Tiny Step Suggestion
After the user selects a task, Alfred suggests a very small first action.
Example card:

“Let’s start small.”

Suggested step:

“Open your notes and read one page.”

Buttons:

Start 5‑minute session
"That's rather a lot. Shall we simplify?"

If user presses the above button, show an even smaller step.

Example progression:

Read one page
Open the notes
Open the document

Step 3 — Focus Timer
When the user presses Start, display a 5‑minute countdown timer.
Minimal UI.

Text above timer:

“Just begin. Five minutes is enough.”

Step 4 — Momentum Check
When the timer finishes, ask:
“Did momentum start?”

Buttons:

Yes — I'm continuing
I made some progress
Still stuck

If the user selects the first two options, record a Momentum Session.

Progress Tab
The progress screen should show momentum instead of task completion.
Header:

Your Momentum

Subtext:

“Why do we fall, sir? So that we can learn to pick ourselves up.”

Weekly Momentum Bar
Display a simple weekly visualization.
Example:

This week
■■■□□□□
3 momentum sessions
Focus Area Breakdown
Show sessions per focus area:
Exercise — 2 sessions
Study — 3 sessions
Side Project — 1 session

Simple Stats
Display:
Momentum sessions this week
Times user continued working
Total focus minutes

Design System
Theme: Dark Alfred assistant style
Colors:

Background: #0F1115
Accent: muted gold #C7A86D
Secondary: #2A2E35
Text: #E6E6E6

UI principles:

minimal
calm
elegant
focused on one action
Important Constraints
Do NOT add:
task lists
streak systems
overdue tasks
complex productivity dashboards
This is a simple MVP focused on helping users start tasks.
Technical Requirements
Use:
Next.js
React
Tailwind CSS

Make it fully responsive and optimized for mobile use.

Store session data locally for the prototype.
