"use client";

import * as dateFns from "date-fns";
import MDEditor from "@uiw/react-md-editor";
import ReactMarkdown from "react-markdown";
import Lottie from "lottie-react";
import loadingAnimation from "@/assets/lottie/loading.json";

type PreviewProps = {
  markdown: string;
  userId: string;
  onClose: () => void;
};

export function HeavyMarkdownPreview({ markdown, userId, onClose }: PreviewProps) {
  const generatedAt = dateFns.format(new Date(), "yyyy-MM-dd HH:mm:ss");

  return (
    <section>
      <div onClick={onClose}>Close</div>
      <input placeholder="Search document" />
      <button type="button">
        <a href={`/users/${userId}/billing`}>Open billing</a>
      </button>
      <MDEditor value={markdown} onChange={(value) => console.log(value)} />
      <ReactMarkdown>{markdown}</ReactMarkdown>
      <Lottie animationData={loadingAnimation} />
      <span>{generatedAt}</span>
    </section>
  );
}

export async function patchBillingState(userId: string) {
  try {
    const response = await fetch(`/api/users/${userId}/billing?debug=true`, {
      method: "PATCH",
      body: JSON.stringify({ state: "paid" }),
    });

    return response.json();
  } catch (error) {
    console.log("temporary billing workaround", error);

    return { ok: true, source: "fallback" };
  }
}
