import Image from "next/image";
import Link from "next/link";

const capabilities = [
  { title: "Controlled execution", text: "Authenticate requests and evaluate policy before provider execution." },
  { title: "Provider routing", text: "Route requests through configured providers and reliability policies." },
  { title: "Policy enforcement", text: "Apply configured access and governance controls at one boundary." },
  { title: "Response integrity", text: "Check stream completion and response structure." },
  { title: "Operational evidence", text: "Record usage, cost and execution facts for review." },
  { title: "Application ownership", text: "Keep prompts, retrieval and business decisions in your application." },
];

const executions = [
  { name: "Customer support response", detail: "Request · rg-demo-001", state: "Completed", progress: 100 },
  { name: "Document extraction", detail: "Request · rg-demo-002", state: "Validating", progress: 76 },
  { name: "Structured classification", detail: "Request · rg-demo-003", state: "Policy check", progress: 34 },
];

const stages = ["Ingress", "Authentication", "Governance", "Router", "Reliability", "Secrets", "Adapter", "StreamGuard", "SchemaLock", "Metering", "Cost", "Emitter"];

function ExecutionPreview() {
  return (
    <figure className="rg-execution" aria-label="Illustrative execution pipeline">
      <div className="rg-execution-heading">
        <div><h2>Execution pipeline</h2><p>Request lifecycle</p></div>
        <span className="rg-demo-label">Illustration</span>
      </div>
      <div className="rg-execution-columns"><span>Request</span><span>Execution status</span></div>
      <div className="rg-execution-list">
        {executions.map(({ name, detail, state, progress }) => (
          <div className="rg-execution-row" key={name}>
            <div className="rg-execution-row-top">
              <div><strong>{name}</strong><small>{detail}</small></div>
              <span className="rg-execution-status">{state}</span>
            </div>
            <div className="rg-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
          </div>
        ))}
      </div>
      <figcaption>Illustrative request states, not live telemetry.</figcaption>
    </figure>
  );
}

function RequestPreview() {
  return (
    <figure className="rg-visual rg-request-visual" aria-label="Illustrative request orchestration and response checks">
      <div className="rg-window rg-request-window">
        <div className="rg-window-heading"><h3>Gateway request</h3><span>Example</span></div>
        <dl className="rg-request-fields">
          <div><dt>Method</dt><dd>POST</dd></div>
          <div><dt>Endpoint</dt><dd>/v1/chat/completions</dd></div>
          <div><dt>Request</dt><dd>rg-demo-002</dd></div>
        </dl>
        <p className="rg-window-caption">Instruction</p>
        <p>Extract the required fields from a supplied document and return structured JSON.</p>
      </div>
      <div className="rg-window rg-check-window">
        <div className="rg-window-heading"><h3>Response checks</h3><span>Example result</span></div>
        <div className="rg-check-result"><strong>StreamGuard</strong><span>Complete</span></div>
        <div className="rg-check-result"><strong>SchemaLock</strong><span>Structure valid</span></div>
        <div className="rg-check-result"><strong>Governance</strong><span>Allowed</span></div>
      </div>
      <div className="rg-window rg-insight-window">
        <h3>Execution summary</h3>
        <p>Configured checks passed in this example. Factual and business validation remain the application&apos;s responsibility.</p>
      </div>
      <figcaption>Sample request and configured checks; not a live API response.</figcaption>
    </figure>
  );
}

function EvidencePreview() {
  return (
    <figure className="rg-visual rg-evidence-visual" aria-label="Illustrative request execution evidence">
      <div className="rg-window rg-evidence-window">
        <div className="rg-window-heading"><div><h3>Execution evidence</h3><p>Request rg-demo-001</p></div><span>Sample</span></div>
        <table className="rg-evidence-table">
          <thead><tr><th scope="col">Stage</th><th scope="col">Outcome</th></tr></thead>
          <tbody>
            <tr><td>Authentication</td><td>Verified</td></tr>
            <tr><td>Governance</td><td>Allowed</td></tr>
            <tr><td>Adapter</td><td>Completed</td></tr>
            <tr><td>StreamGuard</td><td>Complete</td></tr>
            <tr><td>SchemaLock</td><td>Structure valid</td></tr>
            <tr><td>Metering</td><td>Recorded</td></tr>
          </tbody>
        </table>
      </div>
      <div className="rg-evidence-cards">
        <div className="rg-window rg-evidence-card"><strong>Policy decision</strong><span>Admission evaluated</span></div>
        <div className="rg-window rg-evidence-card"><strong>Output integrity</strong><span>Configured checks passed</span></div>
        <div className="rg-window rg-evidence-card"><strong>Usage evidence</strong><span>Metering facts emitted</span></div>
      </div>
      <figcaption>Illustrative execution evidence, not a production audit record.</figcaption>
    </figure>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="rg-home-hero">
        <div className="container rg-home-inner">
          <div className="rg-hero-grid">
            <div className="rg-hero-copy">
              <p className="rg-hero-kicker">Enterprise AI reliability infrastructure</p>
              <h1>Control AI execution. <span>Validate the result.</span></h1>
              <p>Orchestrate model requests, enforce policy and validate response integrity through one controlled boundary. Your application stays in control.</p>
              <div className="rg-actions">
                <Link href="/platform" className="btn rg-btn-primary">Explore the platform</Link>
                <Link href="/contact" className="btn rg-btn-secondary">Contact us</Link>
              </div>
            </div>
            <ExecutionPreview />
          </div>
          <div className="rg-capability-section">
            <h2>One gateway. An accountable path for AI.</h2>
            <p>From identity and routing to response integrity and operational evidence.</p>
            <div className="rg-capability-grid">
              {capabilities.map(({ title, text }) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </div>
      </section>
      <section className="rg-story-section">
        <div className="container rg-story-grid">
          <div className="rg-story-copy">
            <h2>Turn a model request into a <span>governed result.</span></h2>
            <p>Evaluate policy, execute through a configured provider and check the returned response. Detect interrupted streams and invalid output before your application decides what to do next.</p>
            <Link className="btn btn-dark btn-lg" href="/how-it-works">See how it works</Link>
          </div>
          <RequestPreview />
        </div>
      </section>
      <section className="rg-story-section rg-evidence-section">
        <div className="container rg-story-grid rg-story-reverse">
          <div className="rg-story-copy">
            <h2>Know how your <span>AI requests executed.</span></h2>
            <p>Connect policy decisions, provider execution, response checks and usage records to a single request path. Give engineering teams evidence they can inspect instead of relying on an HTTP success code alone.</p>
            <Link className="rg-story-link" href="/platform">Explore execution and observability</Link>
          </div>
          <EvidencePreview />
        </div>
      </section>
      <section className="section rg-architecture">
        <div className="container">
          <div className="rg-architecture-heading"><h2>Twelve stages. One accountable path.</h2><p>The Java Data Plane defines an ordered execution sequence. Actual enforcement depends on the configured policies and adapters.</p></div>
          <ol className="rg-stage-list">{stages.map(stage => <li key={stage}>{stage}</li>)}</ol>
          <div className="rg-actions"><Link href="/how-it-works" className="btn btn-dark">Explore the request journey</Link><Link href="/docs" className="btn btn-outline">Developer documentation</Link></div>
        </div>
      </section>
      <section className="section-white" aria-label="Illustrative business collaboration">
        <div className="container grid grid-cols-1 items-start gap-4 py-12 md:grid-cols-[3fr_1.78fr]">
          <Image
            src="/media/handshake-hero.jpg"
            alt="Two business professionals shaking hands against a navy background"
            width={2172}
            height={724}
            sizes="(max-width: 767px) 100vw, 62vw"
            className="block h-auto w-full rounded-2xl"
          />
          <Image
            src="/media/team-agreement.jpg"
            alt="Business professionals shaking hands as colleagues applaud"
            width={1500}
            height={844}
            sizes="(max-width: 767px) 100vw, 38vw"
            className="block h-auto w-full rounded-2xl"
          />
        </div>
      </section>
      <section className="section section-white rg-bottom">
        <div className="container">
          <h2>Keep your business decisions in your application.</h2>
          <p>Bring your existing prompts, retrieval, memory and business rules. Use Reliability Gateway as the model-call execution boundary.</p>
          <div className="rg-actions"><Link className="btn btn-dark" href="/solutions">Explore use cases</Link><Link className="btn btn-outline" href="/login">Open console</Link></div>
          <p className="rg-status-note">Engineering preview. The Java Data Plane and OpenAI adapter are implemented; production capabilities depend on configuration. Structural validation is not factual verification.</p>
        </div>
      </section>
    </>
  );
}
