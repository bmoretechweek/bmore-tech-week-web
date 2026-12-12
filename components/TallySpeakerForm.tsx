"use client";

import { useEffect } from "react";

const tallyEmbedUrl =
  "https://tally.so/embed/PRAY8d?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";
const tallyScriptUrl = "https://tally.so/widgets/embed.js";

export function TallySpeakerForm() {
  useEffect(() => {
    const tallyWindow = window as Window & {
      Tally?: { loadEmbeds: () => void };
    };

    if (tallyWindow.Tally) {
      tallyWindow.Tally.loadEmbeds();
      return;
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${tallyScriptUrl}"]`,
    );
    const loadEmbeds = () => tallyWindow.Tally?.loadEmbeds();

    if (existingScript) {
      existingScript.addEventListener("load", loadEmbeds);
      return () => existingScript.removeEventListener("load", loadEmbeds);
    }

    const script = document.createElement("script");
    script.src = tallyScriptUrl;
    script.async = true;
    script.onload = loadEmbeds;
    script.onerror = () => {
      const iframe = document.querySelector<HTMLIFrameElement>(
        "iframe[data-tally-src]",
      );
      if (iframe) iframe.src = tallyEmbedUrl;
    };
    document.body.appendChild(script);
  }, []);

  return (
    <div className="speak-tally">
      <iframe
        data-tally-src={tallyEmbedUrl}
        title="Bmore Tech Week speaker application"
        loading="lazy"
        width="100%"
        height="200"
        style={{ border: 0, display: "block", width: "100%" }}
      />
      <noscript>
        <p>
          <a href="https://tally.so/r/PRAY8d">Open the speaker application</a>
        </p>
      </noscript>
    </div>
  );
}
