export default function Letter() {
  return (
    <section className="letter" id="about" aria-labelledby="about-title">
      <h2 id="about-title" className="h-section" data-reveal>Hello, I&apos;m Rainy</h2>
      <div className="letter-body">
        <p data-reveal>
          I&apos;m a QA automation engineer at QuantumBot. Most days I am trying to make a chatbot or a
          voicebot <mark>say the wrong thing</mark>, so that a customer never hears it.
        </p>
        <p data-reveal>
          On SalesBot and VoiceBot I test conversation flows, intent recognition, response accuracy and
          what happens when someone says something nobody planned for. I ask the same question ten ways
          and check that the answer holds.
        </p>
        <p data-reveal>
          Around every bot sit ordinary web and mobile apps, and they get the same care: test plans, test
          cases, regression and end-to-end runs, API checks in Postman and load tests in JMeter.
        </p>
        <p data-reveal>
          Before QuantumBot I spent five months at NicheTech automating critical flows in Cypress, which
          took a lot of repeated manual checking off the team.
        </p>
        <p data-reveal>
          I finished my BCA in 2025. I&apos;m looking for a QA role where a stable release is the point,
          and I&apos;d like to hear about yours.
        </p>
        <div className="sign" data-reveal>
          <p className="sign-name">Rainy Bhatt</p>
          <p className="sign-role">SDET, AI automation engineer, AI/LLM testing</p>
        </div>
      </div>
    </section>
  );
}
