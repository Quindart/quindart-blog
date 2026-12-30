"use client";

import { useRef } from "react";
import {
  Bold,
  Code,
  Heading2,
  Image as ImageIcon,
  Italic,
  Link as LinkIcon,
  List,
  Quote,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const TOOLS = [
  { label: "Heading", icon: Heading2, before: "<h2>", after: "</h2>" },
  { label: "Bold", icon: Bold, before: "<strong>", after: "</strong>" },
  { label: "Italic", icon: Italic, before: "<em>", after: "</em>" },
  {
    label: "Link",
    icon: LinkIcon,
    before: '<a href="https://">',
    after: "</a>",
  },
  { label: "List", icon: List, before: "<ul>\n  <li>", after: "</li>\n</ul>" },
  {
    label: "Quote",
    icon: Quote,
    before: "<blockquote>",
    after: "</blockquote>",
  },
  {
    label: "Code block",
    icon: Code,
    before: "<pre><code>",
    after: "</code></pre>",
  },
  {
    label: "Image",
    icon: ImageIcon,
    before: '<img src="https://',
    after: '" alt="" />',
  },
];

// Post content is stored as HTML and shown on the site exactly as written here.
export default function HtmlEditor({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const textarea = useRef<HTMLTextAreaElement>(null);

  function wrap(before: string, after: string) {
    const el = textarea.current;
    if (!el) return;
    const { selectionStart, selectionEnd } = el;
    const selected = el.value.slice(selectionStart, selectionEnd);
    el.focus();
    // Deprecated, but the only way to change the text that Ctrl+Z can take back.
    document.execCommand("insertText", false, before + selected + after);
    const start = selectionStart + before.length;
    el.setSelectionRange(start, start + selected.length);
  }

  return (
    <Tabs defaultValue="write" className="overflow-hidden rounded-xl border">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/50 p-2">
        <TabsList>
          <TabsTrigger value="write">Write</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>
        <div
          role="toolbar"
          aria-label="Insert HTML"
          className="flex flex-wrap items-center"
        >
          {TOOLS.map(({ label, icon: Icon, before, after }) => (
            <button
              key={label}
              type="button"
              title={label}
              aria-label={label}
              onClick={() => wrap(before, after)}
              className="grid size-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Icon size={16} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      {/* Kept mounted while previewing, so the undo history and the toolbar survive. */}
      <TabsContent
        value="write"
        forceMount
        className="mt-0 data-[state=inactive]:hidden"
      >
        <Textarea
          id={id}
          ref={textarea}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          placeholder="<p>Start writing…</p>"
          className="min-h-[28rem] resize-y rounded-none border-0 bg-background p-5 font-mono leading-7 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
      </TabsContent>
      <TabsContent
        value="preview"
        lang="vi"
        className="mt-0 min-h-[28rem] bg-background p-5 md:p-8"
      >
        {value.trim() ? (
          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: value }}
          />
        ) : (
          <p className="text-sm text-muted-foreground">
            Nothing to preview yet.
          </p>
        )}
      </TabsContent>
    </Tabs>
  );
}
