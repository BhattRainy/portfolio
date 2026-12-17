// Cropped interface fragments, drawn in HTML. They show the shape of Rainy's daily tools;
// the figures in them are illustrative samples, not results from a client's system.

type Kind =
  | "case"
  | "cypress"
  | "cypress-e2e"
  | "postman"
  | "jmeter"
  | "transcript"
  | "ticket"
  | "plan"
  | "rx"
  | "salesbot";

export function Mark({ pass, label }: { pass: boolean; label?: string }) {
  return (
    <svg
      className={pass ? "ui-mark ui-ok" : "ui-mark ui-bad"}
      viewBox="0 0 12 12"
      width="12"
      height="12"
      role="img"
      aria-label={label ?? (pass ? "passed" : "failed")}
    >
      {pass ? (
        <path d="M1.5 6.5 4.5 9.5 10.5 2.5" fill="none" stroke="currentColor" strokeWidth="2" />
      ) : (
        <path d="M2 2l8 8M10 2l-8 8" fill="none" stroke="currentColor" strokeWidth="2" />
      )}
    </svg>
  );
}

function Pass() {
  return <Mark pass />;
}

export default function Fragment({ kind, label }: { kind: Kind; label: string }) {
  switch (kind) {
    case "case":
      return (
        <div data-ui className="ui ui-sheet" role="img" aria-label={label}>
          <div className="ui-bar"><b>Test cases</b><span>Streefi · Customer app</span></div>
          <table className="ui-table">
            <thead><tr><th>Case</th><th>Expected</th><th>Result</th></tr></thead>
            <tbody>
              <tr><td>Sign up with a valid mobile number</td><td>OTP sent, account created</td><td><span className="ui-tag ok">Pass</span></td></tr>
              <tr><td>Add three items from one vendor</td><td>Cart total updates</td><td><span className="ui-tag ok">Pass</span></td></tr>
              <tr><td>Add an item from a second vendor</td><td>Asked to start a new cart</td><td><span className="ui-tag ok">Pass</span></td></tr>
              <tr><td>Vendor goes offline mid-order</td><td>Customer notified, order held</td><td><span className="ui-tag bad">Fail</span></td></tr>
              <tr><td>Pay with UPI, then cancel</td><td>Refund initiated</td><td><span className="ui-tag ok">Pass</span></td></tr>
              <tr><td>Track order after app restart</td><td>Status is kept</td><td><span className="ui-tag ok">Pass</span></td></tr>
            </tbody>
          </table>
        </div>
      );
    case "cypress":
      return (
        <div data-ui className="ui ui-dark" role="img" aria-label={label}>
          <div className="ui-bar"><b>regression.cy.js</b><span>Chrome · headless</span></div>
          <div className="ui-run">
            <p className="ui-suite">Admin panel · vendor onboarding</p>
            <p><Pass /> lists pending vendors <em>412ms</em></p>
            <p><Pass /> approves a vendor with complete documents <em>1.2s</em></p>
            <p><Pass /> rejects a vendor without FSSAI number <em>880ms</em></p>
            <p className="ui-suite">Payments</p>
            <p><Pass /> settles a day&apos;s orders to the vendor <em>1.6s</em></p>
            <p><Pass /> shows failed payouts first <em>540ms</em></p>
            <p className="ui-sum"><span className="ok">5 passing</span><span>0 failing</span><span>4.6s</span></p>
          </div>
        </div>
      );
    case "cypress-e2e":
      return (
        <div data-ui className="ui ui-dark" role="img" aria-label={label}>
          <div className="ui-bar"><b>order-journey.cy.js</b><span>end to end</span></div>
          <div className="ui-run">
            <p className="ui-suite">Customer places an order, vendor fulfils it</p>
            <p><Pass /> customer finds a nearby vendor <em>1.1s</em></p>
            <p><Pass /> order reaches the vendor app <em>2.3s</em></p>
            <p><Pass /> vendor accepts, customer sees &quot;preparing&quot; <em>1.8s</em></p>
            <p><Pass /> admin panel shows the order live <em>960ms</em></p>
            <p><Pass /> delivered status closes the order everywhere <em>1.4s</em></p>
            <p className="ui-sum"><span className="ok">5 passing</span><span>0 failing</span><span>7.6s</span></p>
          </div>
        </div>
      );
    case "postman":
      return (
        <div data-ui className="ui ui-sheet" role="img" aria-label={label}>
          <div className="ui-bar"><b>POST</b><span className="ui-url">/api/v1/tickets</span><span className="ui-tag ok">201 Created</span></div>
          <div className="ui-cols">
            <div>
              <p className="ui-h">Body</p>
              <pre className="ui-code">{`{
  "channel": "whatsapp",
  "customer": "+91 98250 12345",
  "subject": "Order not received",
  "priority": "high"
}`}</pre>
            </div>
            <div>
              <p className="ui-h">Tests</p>
              <p><Pass /> status is 201</p>
              <p><Pass /> ticket id is returned</p>
              <p><Pass /> channel saved as whatsapp</p>
              <p><Pass /> response under 400 ms</p>
              <p className="ui-muted">4 of 4 passed · 212 ms</p>
            </div>
          </div>
        </div>
      );
    case "jmeter":
      return (
        <div data-ui className="ui ui-sheet" role="img" aria-label={label}>
          <div className="ui-bar"><b>Summary report</b><span>200 threads · 10 min ramp</span></div>
          <svg className="ui-chart" viewBox="0 0 320 120" aria-hidden="true">
            <polyline fill="none" stroke="currentColor" strokeWidth="2"
              points="0,104 20,100 40,96 60,92 80,90 100,86 120,84 140,80 160,78 180,74 200,72 220,66 240,58 260,46 280,40 300,34 320,30" />
            <line x1="0" x2="320" y1="40" y2="40" className="ui-limit" />
          </svg>
          <table className="ui-table">
            <thead><tr><th>Request</th><th>Avg</th><th>90%</th><th>Errors</th></tr></thead>
            <tbody>
              <tr><td>Login</td><td>184 ms</td><td>320 ms</td><td>0.0%</td></tr>
              <tr><td>Create ticket</td><td>242 ms</td><td>410 ms</td><td>0.2%</td></tr>
              <tr><td>Search tickets</td><td>390 ms</td><td>720 ms</td><td>0.0%</td></tr>
            </tbody>
          </table>
        </div>
      );
    case "transcript":
      return (
        <div data-ui className="ui ui-sheet" role="img" aria-label={label}>
          <div className="ui-bar"><b>Conversation test</b><span>edge cases</span></div>
          <div className="ui-chat">
            <p className="me">I want the price but I&apos;m not giving my number</p>
            <p className="bot">No problem. Plans start by team size; I can show them here instead.</p>
            <p className="ui-check"><Pass /> respects refusal, no second ask for the number</p>
            <p className="me">ok and does it work in gujarati?</p>
            <p className="bot">I can answer in Gujarati. Would you like to switch?</p>
            <p className="ui-check"><Pass /> language question answered, context kept</p>
          </div>
        </div>
      );
    case "ticket":
      return (
        <div data-ui className="ui ui-sheet" role="img" aria-label={label}>
          <div className="ui-bar"><b>Bug</b><span className="ui-tag bad">High</span><span>Open → In progress</span></div>
          <div className="ui-ticket">
            <p className="ui-title">VoiceBot repeats the menu when the caller says &quot;billing&quot; during the greeting</p>
            <p className="ui-h">Steps</p>
            <ol>
              <li>Call the test number</li>
              <li>Say &quot;billing&quot; before the greeting ends</li>
              <li>Listen to the response</li>
            </ol>
            <p><b>Expected:</b> routes to billing</p>
            <p><b>Actual:</b> greeting restarts from the top</p>
            <p className="ui-muted">Environment: staging · Attached: call recording, logs</p>
          </div>
        </div>
      );
    case "plan":
      return (
        <div data-ui className="ui ui-sheet" role="img" aria-label={label}>
          <div className="ui-bar"><b>Test plan</b><span>Rx Intel · release 2</span></div>
          <div className="ui-ticket">
            <p className="ui-title">Scope</p>
            <p>MR visit scheduling, daily call reports, product information, manager dashboards.</p>
            <p className="ui-h">Approach</p>
            <p>Functional and regression on web and mobile; API checks for report sync; load test on month-end reporting.</p>
            <p className="ui-h">Exit criteria</p>
            <p>No open high-severity defects; all critical paths pass on both platforms.</p>
          </div>
        </div>
      );
    case "rx":
      return (
        <div data-ui className="ui ui-sheet ui-big" role="img" aria-label={label}>
          <div className="ui-bar"><b>Rx Intel</b><span>MR schedule · Tuesday</span></div>
          <table className="ui-table">
            <thead><tr><th>Time</th><th>Doctor visit</th><th>Products</th><th>Report</th></tr></thead>
            <tbody>
              <tr><td>09:30</td><td>Dr. Mehta, Navrangpura</td><td>2</td><td><span className="ui-tag ok">Filed</span></td></tr>
              <tr><td>11:00</td><td>City Care Clinic</td><td>3</td><td><span className="ui-tag ok">Filed</span></td></tr>
              <tr><td>13:15</td><td>Dr. Shah, Paldi</td><td>1</td><td><span className="ui-tag ok">Filed</span></td></tr>
              <tr><td>15:00</td><td>Sunrise Hospital</td><td>4</td><td><span className="ui-tag">Due</span></td></tr>
              <tr><td>17:30</td><td>Dr. Patel, Maninagar</td><td>2</td><td><span className="ui-tag">Due</span></td></tr>
            </tbody>
          </table>
          <div className="ui-check-row">
            <p><Pass /> a visit moved to tomorrow keeps its products</p>
            <p><Pass /> reports filed offline sync when back online</p>
          </div>
        </div>
      );
    case "salesbot":
      return (
        <div data-ui className="ui ui-sheet ui-big" role="img" aria-label={label}>
          <div className="ui-bar"><b>SalesBot</b><span>context retention test</span></div>
          <div className="ui-chat">
            <p className="me">Hi, I&apos;m looking at the CRM for a team of 12</p>
            <p className="bot">Great. For a team of 12, would you like a demo or a quote?</p>
            <p className="me">a quote. also can it read whatsapp?</p>
            <p className="bot">Yes, WhatsApp messages become tickets. I&apos;ll add that to the quote for 12 seats.</p>
            <p className="ui-check"><Pass /> team size kept across three turns</p>
            <p className="ui-check"><Pass /> side question answered without losing the quote</p>
            <p className="ui-check"><Pass /> lead created with product, size and channel</p>
          </div>
        </div>
      );
  }
}
