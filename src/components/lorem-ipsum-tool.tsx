"use client";

import { useState, useEffect, useCallback } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ToolEvents } from "@/lib/analytics";

const LOREM_WORDS = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
  "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
  "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
  "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
  "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
  "velit", "esse", "cillum", "eu", "fugiat", "nulla", "pariatur", "excepteur",
  "sint", "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui",
  "officia", "deserunt", "mollit", "anim", "id", "est", "laborum", "perspiciatis",
  "unde", "omnis", "iste", "natus", "error", "voluptatem", "accusantium",
  "doloremque", "laudantium", "totam", "rem", "aperiam", "eaque", "ipsa", "quae",
  "ab", "illo", "inventore", "veritatis", "quasi", "architecto", "beatae", "vitae",
  "dicta", "explicabo", "nemo", "ipsam", "quia", "voluptas", "aspernatur", "aut",
  "odit", "fugit", "consequuntur", "magni", "dolores", "eos", "ratione",
  "sequi", "nesciunt", "neque", "porro", "quisquam", "dolorem", "numquam",
  "eius", "modi", "tempora", "incidunt", "magnam", "aliquam", "quaerat",
  "minima", "nostrum", "exercitationem", "ullam", "corporis", "suscipit",
  "laboriosam", "aliquid", "commodi", "maxime", "placeat", "facere", "possimus",
  "assumenda", "repellendus", "temporibus", "autem", "quibusdam", "officiis",
  "debitis", "rerum", "necessitatibus", "saepe", "eveniet", "voluptates",
  "repudiandae", "recusandae", "itaque", "earum", "hic", "tenetur", "sapiente",
  "delectus", "reiciendis", "voluptatibus", "maiores", "alias", "perferendis",
  "doloribus", "asperiores", "repellat",
];

function generateWords(count: number): string {
  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
  }
  return words.join(" ");
}

function generateSentence(): string {
  const wordCount = Math.floor(Math.random() * 10) + 8; // 8–17 words
  const words = generateWords(wordCount);
  return words.charAt(0).toUpperCase() + words.slice(1) + ".";
}

function generateParagraph(): string {
  const sentenceCount = Math.floor(Math.random() * 4) + 3; // 3–6 sentences
  return Array.from({ length: sentenceCount }, generateSentence).join(" ");
}

function generateText(
  type: "paragraphs" | "sentences" | "words" | "list",
  count: number,
  startWithLorem: boolean
): string[] {
  const items: string[] = [];
  if (type === "paragraphs") {
    for (let i = 0; i < count; i++) items.push(generateParagraph());
  } else if (type === "sentences") {
    for (let i = 0; i < count; i++) items.push(generateSentence());
  } else if (type === "words") {
    items.push(generateWords(count));
  } else if (type === "list") {
    for (let i = 0; i < count; i++) items.push(generateSentence());
  }
  if (startWithLorem && items.length > 0) {
    items[0] = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " + items[0];
  }
  return items;
}

function formatOutput(
  items: string[],
  type: string,
  format: "plain" | "html" | "markdown"
): string {
  if (format === "plain") {
    return type === "list" ? items.map((i) => `• ${i}`).join("\n") : items.join("\n\n");
  }
  if (format === "html") {
    return type === "list"
      ? `<ul>\n${items.map((i) => `  <li>${i}</li>`).join("\n")}\n</ul>`
      : items.map((i) => `<p>${i}</p>`).join("\n");
  }
  if (format === "markdown") {
    return type === "list" ? items.map((i) => `- ${i}`).join("\n") : items.join("\n\n");
  }
  return items.join("\n\n");
}

type OutputType = "paragraphs" | "sentences" | "words" | "list";
type Format = "plain" | "html" | "markdown";

const OUTPUT_TYPE_OPTIONS: { value: OutputType; label: string }[] = [
  { value: "paragraphs", label: "Paragraphs" },
  { value: "sentences", label: "Sentences" },
  { value: "words", label: "Words" },
  { value: "list", label: "List" },
];

const FORMAT_OPTIONS: { value: Format; label: string }[] = [
  { value: "plain", label: "Plain Text" },
  { value: "html", label: "HTML" },
  { value: "markdown", label: "Markdown" },
];

export function LoremIpsumTool() {
  const [outputType, setOutputType] = useState<OutputType>("paragraphs");
  const [count, setCount] = useState(3);
  const [format, setFormat] = useState<Format>("plain");
  const [startWithLorem, setStartWithLorem] = useState(true);
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const maxCount = outputType === "words" ? 500 : 50;

  const generate = useCallback(() => {
    const items = generateText(outputType, count, startWithLorem);
    setOutput(formatOutput(items, outputType, format));
    ToolEvents.toolUsed("generate");
  }, [outputType, count, format, startWithLorem]);

  useEffect(() => {
    generate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outputType, count, format, startWithLorem]);

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      ToolEvents.resultCopied();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const el = document.createElement("textarea");
      el.value = output;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val)) {
      setCount(Math.max(1, Math.min(maxCount, val)));
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-lg border border-border/50">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl font-semibold text-foreground">
          Lorem Ipsum Generator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Controls */}
        <div className="space-y-4">
          {/* Output Type */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground w-28 shrink-0">
              Output Type
            </span>
            <div className="flex flex-wrap gap-2">
              {OUTPUT_TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setOutputType(opt.value)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                    outputType === opt.value
                      ? "bg-sky-500 text-white border-sky-500"
                      : "bg-transparent text-muted-foreground border-border hover:border-sky-400 hover:text-sky-500"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Count */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground w-28 shrink-0">
              Count
            </span>
            <Input
              type="number"
              min={1}
              max={maxCount}
              value={count}
              onChange={handleCountChange}
              className="w-28 text-center"
              aria-label="Count"
            />
            <span className="text-xs text-muted-foreground">
              (1–{maxCount}{" "}
              {outputType === "words" ? "words" : outputType})
            </span>
          </div>

          {/* Format */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground w-28 shrink-0">
              Format
            </span>
            <div className="flex flex-wrap gap-2">
              {FORMAT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setFormat(opt.value)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                    format === opt.value
                      ? "bg-sky-500 text-white border-sky-500"
                      : "bg-transparent text-muted-foreground border-border hover:border-sky-400 hover:text-sky-500"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Start with Lorem ipsum toggle */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground w-28 shrink-0">
              Classic Start
            </span>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <div
                onClick={() => setStartWithLorem((v) => !v)}
                className={`relative w-10 h-5 rounded-full transition-colors ${
                  startWithLorem ? "bg-sky-500" : "bg-muted-foreground/30"
                }`}
                role="switch"
                aria-checked={startWithLorem}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setStartWithLorem((v) => !v);
                  }
                }}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    startWithLorem ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </div>
              <span className="text-sm text-foreground">
                Start with &ldquo;Lorem ipsum&hellip;&rdquo;
              </span>
            </label>
          </div>
        </div>

        {/* Generate button */}
        <div className="flex justify-end">
          <Button
            onClick={generate}
            className="gap-2 bg-gradient-to-r from-sky-500 to-sky-400 text-white hover:from-sky-600 hover:to-sky-500 shadow-md shadow-sky-500/25"
          >
            <RefreshCw className="h-4 w-4" />
            Generate
          </Button>
        </div>

        {/* Output */}
        <div className="space-y-2">
          <textarea
            readOnly
            value={output}
            className="w-full font-mono text-sm bg-muted/40 border border-border rounded-lg p-4 resize-y min-h-60 focus:outline-none focus:ring-2 focus:ring-sky-500/50 scrollbar-thin"
            aria-label="Generated lorem ipsum text"
            style={{ minHeight: "240px" }}
          />
        </div>

        {/* Copy button */}
        <div className="flex items-center justify-end gap-3">
          {copied && (
            <span className="text-sm text-sky-500 font-medium flex items-center gap-1">
              <Check className="h-4 w-4" />
              Copied!
            </span>
          )}
          <Button
            onClick={handleCopy}
            variant="outline"
            className="gap-2 border-sky-400 text-sky-500 hover:bg-sky-50 hover:text-sky-600 dark:hover:bg-sky-950/30"
          >
            <Copy className="h-4 w-4" />
            Copy to Clipboard
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
