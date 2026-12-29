"use client";

import { useEffect, useRef } from "react";
import { startStack } from "./engine";
import "./stack.css";

/**
 * The home page: five layers of AI in a company, and one audit trail beside
 * them. The words are here, so they are in the HTML a search engine or a screen
 * reader gets; engine.js draws the rest. Footage sources are in SOURCES.md.
 */
export default function StackHome() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => startStack(root.current!), []);

  return (
    <main id="track" className="aic-stack" ref={root}>
      <div id="stage">
        <div id="film" aria-hidden="true" />
        <canvas
          id="c"
          role="img"
          aria-label="Five see-through planes stacked front to back: Operation, Orchestration, Model, Data, Infrastructure. The AIC Audit Trail runs beside them and every plane feeds into it."
        />
        <div id="words">
          <section className="c hero">
            <h1>The AIC stack</h1>
            <p>Five layers of AI in a company, and one audit trail designed to run alongside.</p>
          </section>
          <section className="c">
            <h2>Every layer, one trail</h2>
            <p>From the work people do each day, down to the foundation it runs on.</p>
          </section>
          <section className="l">
            <div className="eye">Layer 1 of 5</div>
            <h2>Operation</h2>
            <p>AI is now part of your team’s daily work, and some of what it decides falls under the law. AIC helps you set it up, shows you which rules apply, and helps you name who answers for each decision.</p>
            <button className="go" type="button">Next layer down</button>
          </section>
          <section className="r">
            <div className="eye">Layer 2 of 5</div>
            <h2>Orchestration</h2>
            <p>This is where AI goes from answering to acting. AIC sets the limits with you: what it may do alone, what needs a person’s approval, and where it must stop.</p>
            <button className="go" type="button">Next layer down</button>
          </section>
          <section className="l">
            <div className="eye">Layer 3 of 5</div>
            <h2>Model</h2>
            <p>Every model comes with terms, limits and risks that few people read. AIC goes through them with you, helps you choose the right model, and checks it again when it changes.</p>
            <button className="go" type="button">Next layer down</button>
          </section>
          <section className="r">
            <div className="eye">Layer 4 of 5</div>
            <h2>Data</h2>
            <p>Your data carries duties you may not know you have. AIC helps you find them, then settle what your AI may use, who may see it, and whether its answers hold up.</p>
            <button className="go" type="button">Next layer down</button>
          </section>
          <section className="l">
            <div className="eye">Layer 5 of 5</div>
            <h2>Infrastructure</h2>
            <p>Where your AI runs can decide whose laws apply. AIC helps you choose the right place, and builds the rules in before anything goes live.</p>
            <button className="go" type="button">See the trail</button>
          </section>
          <section className="r">
            <div className="eye">Alongside</div>
            <h2>One audit trail. Every layer.</h2>
            <p>Designed to turn your own records into training for your own AI systems, with governance and regulation built in from the start. It helps you catch problems before they become fines, with recommendations at every step.</p>
            <button className="go" type="button">Back to the start</button>
          </section>
        </div>
        <div id="cue" aria-hidden="true">
          Scroll to explore
          <i />
        </div>
        <div id="brand" aria-hidden="true">
          AIC
        </div>
        <nav aria-label="Layers" />
      </div>
    </main>
  );
}
