import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Camera, Monitor, Shield, AppWindow, Eye, Shuffle, Ban, Pause, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — D4EXAM" },
      {
        name: "description",
        content:
          "Secure examination environment: live camera, screen share, tab violation control, officer monitoring and integrity rules on D4EXAM.",
      },
      { property: "og:title", content: "About Us — D4EXAM" },
      {
        property: "og:description",
        content:
          "How D4EXAM exam security, monitoring, screen share and tab violations work for schools.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.d4exam.name.ng/about" }],
  }),
  component: Page,
});

function Shot({ title, points }: { title: string; points: string[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 bg-gradient-to-r from-slate-900 to-slate-800 px-4 py-3">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">Platform preview</p>
        <h3 className="text-sm font-extrabold text-white sm:text-base">{title}</h3>
      </div>
      <div className="space-y-2 bg-slate-50 p-4">
        {points.map((p) => (
          <div key={p} className="flex gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <span>{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Page() {
  return (
    <PublicLayout>
      <div className="mx-auto w-full max-w-[1100px] px-4 py-14 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">About D4EXAM</p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Smart. Secure. Seamless.</h1>
        <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">
          D4EXAM is a professional computer-based testing platform for schools, colleges and universities.
          This page explains how the examination environment, security settings, live monitoring and
          integrity rules work — so institutions know exactly what students and officers experience.
        </p>

        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Examination security (teacher settings)</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            When a teacher creates or configures an examination, they choose integrity rules that apply
            for every student writing that paper. Typical controls include:
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: Camera, t: "Live camera", d: "Student camera can be required so officers see the candidate during the attempt." },
              { icon: Monitor, t: "Screen share", d: "Student may be required to share their screen so the exam environment is visible on the monitoring page." },
              { icon: AppWindow, t: "Tab violation limit", d: "Leaving the exam tab counts as a violation. Teachers set how many times is allowed." },
              { icon: Pause, t: "Consequences", d: "At the limit the system can pause, warn, hold result, or terminate — using the teacher’s configured consequence, not hard-coded values." },
              { icon: Shuffle, t: "Question bank", d: "Questions are drawn from the teacher’s bank; options can shuffle per student." },
              { icon: Ban, t: "Answer lock after leave", d: "Questions already answered can be locked (greyed) so they cannot be changed after a tab leave; unanswered items can be replaced from the bank." },
            ].map((x) => (
              <div key={x.t} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <x.icon className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-slate-900">{x.t}</p>
                  <p className="mt-1 text-sm text-slate-600">{x.d}</p>
                </div>
              </div>
            ))}
          </div>
          <Shot
            title="Security configuration (exam setup)"
            points={[
              "Camera / screen share: off, optional, or required",
              "Tab leave limit + consequence (pause duration, terminate, etc.)",
              "Fullscreen / focus mode expectations during writing",
              "Randomisation and marking rules for the paper",
            ]}
          />
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">During the examination (student view)</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Students enter through the security gate (permissions), then the live exam UI: timer, question
            navigator, and integrity banners. The attempt is continuous — leaving and returning resumes
            the same attempt with the server timer, not a reset clock.
          </p>
          <Shot
            title="Student examination environment"
            points={[
              "Countdown timer tied to the attempt end time",
              "Question numbers stay visible; answered items can lock after violations",
              "Banner when the officer pauses: waiting for release",
              "Camera PIP / screen share stay active while the rules require them",
            ]}
          />
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            <p className="font-bold">Tab leave behaviour</p>
            <p className="mt-1 leading-relaxed">
              Each time a student leaves the exam tab, a violation is recorded. When the teacher’s limit
              is reached, the configured consequence runs immediately. Already answered questions can stay
              visible but greyed out so they cannot be re-answered; remaining questions may swap to other
              items from the selected question bank, with options reshuffled.
            </p>
          </div>
        </section>

        <section className="mt-12 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Live monitoring (teacher & departmental officer)</h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Officers and teachers open a full-page live monitor (no side menu) to see every student
            currently writing. Cards show identity, timer, answered count, camera and screen-share feeds.
            Card density can be resized (about 4–12 per row) so more candidates fit on screen.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: Eye, t: "Focus student", d: "Open one candidate to see camera, screen, activity timeline and officer actions." },
              { icon: Shield, t: "Officer actions", d: "Pause / release, terminate, submit, warn, post or hold result — applied live to that attempt." },
              { icon: Camera, t: "Camera & screen", d: "Live frames from the student device; open full view for detail." },
              { icon: Monitor, t: "Activity timeline", d: "Answers, tab leaves, warnings and integrity events for that attempt appear as they happen." },
            ].map((x) => (
              <div key={x.t} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <x.icon className="h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-slate-900">{x.t}</p>
                  <p className="mt-1 text-sm text-slate-600">{x.d}</p>
                </div>
              </div>
            ))}
          </div>
          <Shot
            title="Monitoring wall"
            points={[
              "Full-page grid of student cards (resizable density)",
              "Back control returns to the role dashboard",
              "Focus mode: feeds + timeline + actions in one scrollable panel",
              "LIVE badge and filters for warnings / offline / violations",
            ]}
          />
        </section>

        <section className="mt-12 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
          <h2 className="text-lg font-bold">Roles in plain language</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            <li><span className="font-semibold text-white">School Admin</span> — school setup, structure, staff and overall configuration.</li>
            <li><span className="font-semibold text-white">Teacher / Examiner</span> — papers, question banks, security settings, results.</li>
            <li><span className="font-semibold text-white">Departmental Officer</span> — live invigilation and integrity actions during exams.</li>
            <li><span className="font-semibold text-white">Student</span> — writes under the rules of each paper; progress is saved and resumable.</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/features" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-900">Features</Link>
            <Link to="/pricing" className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white">Pricing</Link>
            <Link to="/login" className="rounded-full border border-emerald-400/50 bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-200">Login</Link>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
