"use client";

import { useState, useCallback } from "react";
import { CopyIcon, CheckIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

// ─── Tokenizer ───────────────────────────────────────────────────────────────

type TokenType =
  | "keyword"
  | "builtin"
  | "string"
  | "comment"
  | "number"
  | "function"
  | "decorator"
  | "operator"
  | "variable"
  | "prompt"
  | "plain";

interface Token {
  type: TokenType;
  value: string;
}

// VS Code Dark+ palette
const TOKEN_COLORS: Record<TokenType, string> = {
  keyword:   "#569cd6",
  builtin:   "#4ec9b0",
  string:    "#ce9178",
  comment:   "#6a9955",
  number:    "#b5cea8",
  function:  "#dcdcaa",
  decorator: "#c586c0",
  operator:  "#d4d4d4",
  variable:  "#9cdcfe",
  prompt:    "#40e0d0",
  plain:     "#d4d4d4",
};

const PYTHON_KEYWORDS = new Set([
  "False","None","True","and","as","assert","async","await","break","class",
  "continue","def","del","elif","else","except","finally","for","from",
  "global","if","import","in","is","lambda","nonlocal","not","or","pass",
  "raise","return","try","while","with","yield",
]);

const PYTHON_BUILTINS = new Set([
  "print","range","len","list","dict","tuple","set","str","int","float",
  "bool","type","isinstance","enumerate","zip","map","filter","sorted",
  "reversed","sum","min","max","abs","round","input","open","super",
  "object","property","staticmethod","classmethod","hasattr","getattr",
  "setattr","delattr","vars","dir","id","hash","repr","format","hex","oct",
  "bin","chr","ord","next","iter","callable","any","all","exec","eval",
  "threading","time","multiprocessing","concurrent",
]);

const JS_KEYWORDS = new Set([
  "break","case","catch","class","const","continue","debugger","default",
  "delete","do","else","export","extends","finally","for","function","if",
  "import","in","instanceof","let","new","return","static","super","switch",
  "this","throw","try","typeof","var","void","while","with","yield","async",
  "await","of","from","type","interface","enum","implements","abstract",
  "declare","namespace","module","keyof","readonly","as","satisfies",
]);

const JS_BUILTINS = new Set([
  "console","window","document","process","global","Math","JSON","Array",
  "Object","String","Number","Boolean","Symbol","BigInt","Promise","Error",
  "Map","Set","WeakMap","WeakSet","Date","RegExp","null","undefined","true",
  "false","NaN","Infinity","setTimeout","setInterval","clearTimeout",
  "clearInterval","fetch","require","module","exports",
]);

function tokenizePython(code: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < code.length) {
    // Comment
    if (code[i] === "#") {
      let j = i;
      while (j < code.length && code[j] !== "\n") j++;
      tokens.push({ type: "comment", value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Triple-quoted strings
    if (
      (code[i] === '"' && code.slice(i, i + 3) === '"""') ||
      (code[i] === "'" && code.slice(i, i + 3) === "'''")
    ) {
      const quote = code.slice(i, i + 3);
      let j = i + 3;
      while (j < code.length && code.slice(j, j + 3) !== quote) {
        if (code[j] === "\\") j++;
        j++;
      }
      j += 3;
      tokens.push({ type: "string", value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Single/double quoted strings (f-strings, b-strings, r-strings)
    const strPrefixMatch = code.slice(i).match(/^[fFbBrRuU]{0,2}("|')/);
    if (strPrefixMatch) {
      const quote = strPrefixMatch[1];
      const prefixLen = strPrefixMatch[0].length - 1;
      let j = i + prefixLen + 1;
      while (j < code.length && code[j] !== quote && code[j] !== "\n") {
        if (code[j] === "\\") j++;
        j++;
      }
      j++;
      tokens.push({ type: "string", value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Decorator
    if (code[i] === "@") {
      let j = i + 1;
      while (j < code.length && /[\w.]/.test(code[j])) j++;
      tokens.push({ type: "decorator", value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Number
    if (/[0-9]/.test(code[i]) || (code[i] === "." && /[0-9]/.test(code[i + 1] ?? ""))) {
      let j = i;
      while (j < code.length && /[0-9_.xXoObBeEjJ]/.test(code[j])) j++;
      tokens.push({ type: "number", value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier (keyword / builtin / function / variable)
    if (/[a-zA-Z_]/.test(code[i])) {
      let j = i;
      while (j < code.length && /[\w]/.test(code[j])) j++;
      const word = code.slice(i, j);

      // Look ahead for function call
      const afterWord = code.slice(j).trimStart();
      const isCall = afterWord.startsWith("(");
      const isDef = tokens.length >= 2 && tokens[tokens.length - 1]?.value === "def";

      if (PYTHON_KEYWORDS.has(word)) {
        tokens.push({ type: "keyword", value: word });
      } else if (PYTHON_BUILTINS.has(word)) {
        tokens.push({ type: "builtin", value: word });
      } else if (isDef || isCall) {
        tokens.push({ type: "function", value: word });
      } else {
        tokens.push({ type: "plain", value: word });
      }
      i = j;
      continue;
    }

    // Operators & punctuation
    if (/[+\-*/%=<>!&|^~:,[\]{}();.]/.test(code[i])) {
      tokens.push({ type: "operator", value: code[i] });
      i++;
      continue;
    }

    // Whitespace and newlines
    tokens.push({ type: "plain", value: code[i] });
    i++;
  }

  return tokens;
}

function tokenizeJS(code: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < code.length) {
    // Single-line comment
    if (code.slice(i, i + 2) === "//") {
      let j = i;
      while (j < code.length && code[j] !== "\n") j++;
      tokens.push({ type: "comment", value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Multi-line comment
    if (code.slice(i, i + 2) === "/*") {
      let j = i + 2;
      while (j < code.length - 1 && code.slice(j, j + 2) !== "*/") j++;
      j += 2;
      tokens.push({ type: "comment", value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Template literals
    if (code[i] === "`") {
      let j = i + 1;
      while (j < code.length && code[j] !== "`") {
        if (code[j] === "\\") j++;
        j++;
      }
      j++;
      tokens.push({ type: "string", value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Strings
    if (code[i] === '"' || code[i] === "'") {
      const quote = code[i];
      let j = i + 1;
      while (j < code.length && code[j] !== quote && code[j] !== "\n") {
        if (code[j] === "\\") j++;
        j++;
      }
      j++;
      tokens.push({ type: "string", value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Number
    if (/[0-9]/.test(code[i])) {
      let j = i;
      while (j < code.length && /[0-9_.xXoObBeEn]/.test(code[j])) j++;
      tokens.push({ type: "number", value: code.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier
    if (/[a-zA-Z_$]/.test(code[i])) {
      let j = i;
      while (j < code.length && /[\w$]/.test(code[j])) j++;
      const word = code.slice(i, j);
      const afterWord = code.slice(j).trimStart();

      if (JS_KEYWORDS.has(word)) {
        tokens.push({ type: "keyword", value: word });
      } else if (JS_BUILTINS.has(word)) {
        tokens.push({ type: "builtin", value: word });
      } else if (afterWord.startsWith("(")) {
        tokens.push({ type: "function", value: word });
      } else {
        tokens.push({ type: "plain", value: word });
      }
      i = j;
      continue;
    }

    tokens.push({ type: "plain", value: code[i] });
    i++;
  }

  return tokens;
}

function tokenizeBash(code: string): Token[] {
  const tokens: Token[] = [];
  const lines = code.split("\n");

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];

    if (lineIdx > 0) tokens.push({ type: "plain", value: "\n" });

    // Shell prompt lines
    if (line.trimStart().startsWith("$")) {
      const promptIdx = line.indexOf("$");
      if (promptIdx > 0) tokens.push({ type: "plain", value: line.slice(0, promptIdx) });
      tokens.push({ type: "prompt", value: "$ " });
      tokens.push({ type: "function", value: line.slice(promptIdx + 2) });
      continue;
    }

    // Comments
    if (line.trimStart().startsWith("#")) {
      tokens.push({ type: "comment", value: line });
      continue;
    }

    // Plain output with keyword highlighting
    let i = 0;
    while (i < line.length) {
      if (/[a-zA-Z_]/.test(line[i])) {
        let j = i;
        while (j < line.length && /[\w]/.test(line[j])) j++;
        const word = line.slice(i, j);
        tokens.push({ type: "plain", value: word });
        i = j;
        continue;
      }

      if (/[0-9]/.test(line[i])) {
        let j = i;
        while (j < line.length && /[0-9.,_]/.test(line[j])) j++;
        tokens.push({ type: "number", value: line.slice(i, j) });
        i = j;
        continue;
      }

      tokens.push({ type: "plain", value: line[i] });
      i++;
    }
  }

  return tokens;
}

function tokenize(code: string, language: string): Token[] {
  const lang = language.toLowerCase();
  if (lang === "python" || lang === "py") return tokenizePython(code);
  if (["typescript", "javascript", "ts", "tsx", "js", "jsx"].includes(lang)) return tokenizeJS(code);
  if (["bash", "shell", "sh", "zsh", "terminal", "console"].includes(lang)) return tokenizeBash(code);
  // Fallback: render as plain
  return [{ type: "plain", value: code }];
}

// ─── Component ───────────────────────────────────────────────────────────────

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
}

export function CodeBlock({ code, language = "text", filename, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [code]);

  const tokens = tokenize(code, language);

  const langLabel =
    language === "bash" || language === "shell" || language === "terminal"
      ? "terminal"
      : language.toLowerCase();

  return (
    <div className={cn("my-7 rounded-card overflow-hidden border border-(--color-border) shadow-card", className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1a1a1a] border-b border-white/10">
        <div className="flex items-center gap-3">
          {/* Traffic lights */}
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          {filename && (
            <span className="font-mono text-[12px] text-[#8b8b8b]">{filename}</span>
          )}
          {!filename && (
            <span className="font-mono text-[12px] text-[#555] uppercase tracking-wider">{langLabel}</span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[12px] text-[#666] hover:text-[#aaa] transition-colors duration-200 cursor-pointer"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <CheckIcon size={14} weight="duotone" className="text-[#a5a6f6]" />
              <span className="text-[#a5a6f6]">Copied</span>
            </>
          ) : (
            <>
              <CopyIcon size={14} weight="duotone" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <div className="bg-[#1e1e1e] overflow-x-auto">
        <pre className="p-5 text-[13.5px] leading-[1.7] font-mono whitespace-pre">
          <code>
            {tokens.map((token, i) => (
              <span key={i} style={{ color: TOKEN_COLORS[token.type] }}>
                {token.value}
              </span>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
