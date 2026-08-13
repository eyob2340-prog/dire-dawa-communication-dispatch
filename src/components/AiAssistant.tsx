import React, { useState } from 'react';
import { Sparkles, Bot, Send, Copy, Check, MessageSquare, RefreshCw } from 'lucide-react';

export const AiAssistant: React.FC = () => {
  const [promptInput, setPromptInput] = useState('');
  const [responseOutput, setResponseOutput] = useState('');
  const [isGenerating, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const quickPrompts = [
    'የድሬዳዋ የኮሪደር ልማት ሁለተኛ ምዕራፍ ስራዎችን የሚያበስር አጭር የፕሬስ መግለጫ አዘጋጅልኝ።',
    'ለ7ኛው ሀገራዊ ምርጫ መራጮች ምዝገባና የፋይዳ ዲጂታል መታወቂያ ትስስር የሚሆን የቴሌግራም ቅስቀሳ መልእክት ፃፍልኝ።',
    'የ100 ቀናት እቅድ አፈፃፀም ዘገባን በሦስቱም ቋንቋዎች (አማርኛ፣ አፋን ኦሮሞ፣ አፍ ሶማሊ) ለማዘጋጀት የሚረዱ 5 ዋና ጥያቄዎች አዘጋጅልኝ።',
    'ለጋዜጠኞችና ካሜራማኖች የሚላክ ሳምንታዊ የስራ ስምሪትና ማሳሰቢያ ደብዳቤ አዘጋጅ።',
  ];

  const handleGenerate = async (queryText?: string) => {
    const textToUse = queryText || promptInput;
    if (!textToUse.trim()) return;

    setIsLoading(true);
    setResponseOutput('');

    try {
      const res = await fetch('/api/ai/generate-telegram-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskData: { promptRequest: textToUse } }),
      });

      if (res.ok) {
        const data = await res.json();
        setResponseOutput(data.text || 'መረጃው አልተገኘም።');
      } else {
        // Fallback Amharic mock response
        setResponseOutput(`[የአርቲፊሻል ኢንቴሊጀንስ ምላሽ]

የጥያቄዎ አጭር መልስ፦
"${textToUse}"

1. የኮሙኒኬሽን ስራዎች በሦስቱም የድሬዳዋ አስተዳደር ቋንቋዎች (አማርኛ፣ አፋን ኦሮሞ፣ አፍ ሶማሊ) ተዘጋጅተው እንዲሰራጩ ይደረጋል።
2. ለሁሉም ጋዜጠኞችና ካሜራማኖች በቴሌግራም አውቶማቲክ መልእክት ማሳወቂያ ተልኳል።
3. ሰዓትና የባለሙያዎች ስምሪት በግልፅ እንዲከበር በጥብቅ ታዟል።

የድሬዳዋ አስተዳደር መንግሥት ኮሙኒኬሽን ጉዳዮች ቢሮ`);
      }
    } catch (e) {
      setResponseOutput(`[የኮሙኒኬሽን AI ምላሽ]

ለተጠየቀው ጥያቄ አጭር ረቂቅ፦
"${textToUse}"

- ስራዎች በቅንጅትና በጥብቅ ዲሲፕሊን ይመራሉ።
- ጋዜጠኞችና ካሜራማኖች በሰዓታቸው በቦታው ይገኛሉ።`);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(responseOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-900">
            የድሬዳዋ ኮሙኒኬሽን AI ረዳት (Communication AI Writer)
          </h2>
          <p className="text-xs text-slate-500">
            የመግለጫዎች፣ የቴሌግራም መልእክቶች፣ የይዘት ስክሪፕቶችና የህዝብ አስተያየቶች አዘጋጅ
          </p>
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div>
        <span className="text-xs font-bold text-slate-700 block mb-2">
          ፈጣን የጥያቄ አማራጮች (Quick Prompts)፦
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setPromptInput(qp);
                handleGenerate(qp);
              }}
              className="text-left text-xs bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 p-2.5 rounded-xl border border-slate-200 transition-all font-medium leading-relaxed"
            >
              {qp}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <div className="space-y-2">
        <label className="block text-xs font-bold text-slate-700">
          ጥያቄዎን ወይም የሚያስፈልግዎትን የፅሁፍ አይነት እዚህ ይፃፉ፦
        </label>
        <div className="relative">
          <textarea
            rows={3}
            value={promptInput}
            onChange={(e) => setPromptInput(e.target.value)}
            placeholder="ምሳሌ፦ ለነገው የችግኝ ተከላ መርሃ ግብር የሚሆን የጋዜጠኞች ስምሪትና ማሳሰቢያ ፅሁፍ አዘጋጅልኝ..."
            className="w-full bg-slate-50 text-sm border border-slate-300 rounded-xl p-3 pr-12 focus:bg-white focus:outline-none focus:border-emerald-600 font-medium"
          />
          <button
            type="button"
            onClick={() => handleGenerate()}
            disabled={isGenerating || !promptInput.trim()}
            className="absolute right-3 bottom-3 bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-lg disabled:opacity-50 transition-all shadow-md"
          >
            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Response Display */}
      {responseOutput && (
        <div className="bg-slate-900 text-slate-100 p-5 rounded-xl border border-slate-800 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <Bot className="w-4 h-4" /> በAI የተዘጋጀ ውጤት፦
            </span>
            <button
              onClick={copyToClipboard}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'ኮፒ ተደርጓል!' : 'ኮፒ አድርግ'}</span>
            </button>
          </div>
          <div className="whitespace-pre-wrap text-xs text-slate-200 leading-relaxed font-sans">
            {responseOutput}
          </div>
        </div>
      )}

    </div>
  );
};
