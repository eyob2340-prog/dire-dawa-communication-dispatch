import React, { useState } from 'react';
import { TaskAssignment, Sector, TaskType, Language } from '../types';
import { Bot, Sparkles, ArrowRight, CheckCircle2, Copy, Check, FileCode, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react';

interface TelegramBotParserProps {
  onImportTask: (parsedTask: TaskAssignment) => void;
}

export const TelegramBotParser: React.FC<TelegramBotParserProps> = ({ onImportTask }) => {
  const [rawText, setRawText] = useState(
    `ታህሳስ 21/2018 ጠዋት 2:00 ሰዓት በከራማራ ሆቴል በተዘጋጀ ስልጠና የተመደቡ ባለሙያዋች\n1,ኤደን ሳሙኤል\n2,እዮብ ረታ\n3,አብዱላሂ\n4,ሙክታር\n5,ሰላም\n\nሹፊር፦ዳንኤል`
  );
  const [isLoading, setIsLoading] = useState(false);
  const [parsedTask, setParsedTask] = useState<TaskAssignment | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Sample raw messages to quickly test
  const sampleMessages = [
    {
      label: 'ምሳሌ 1፦ የከራማራ ሆቴል ስልጠና (ኖርማል ስራ)',
      text: `ታህሳስ 21/2018 ጠዋት 2:00 ሰዓት በከራማራ ሆቴል በተዘጋጀ ስልጠና የተመደቡ ባለሙያዋች\n1,ኤደን ሳሙኤል\n2,እዮብ ረታ\n3,አብዱላሂ\n4,ሙክታር\n5,ሰላም\n\nሹፊር፦ዳንኤል`
    },
    {
      label: 'ምሳሌ 2፦ የወጣቶች ፖናል ውይይት',
      text: `ታህሳስ 22/2018 ጠዋት 2:00 ሰዓት የወጣቶች ፖናል ውይይት በስፖርት ኮሚሽኑ ጊቢ ውስጥ በሚገኘው አዳራሽ የተመደቡ ባለሙያዋች\n1,ኤደን ሳሙኤል\n2,አብዱላሂ አብዶ\n3,ኤልያስ አሜ\n4,ዳዊት መስፍን\n5,አገኘሁ ሸዋረጋ\n\nሹፊር፦ዳንኤል`
    },
    {
      label: 'ምሳሌ 3፦ የጥምቀት በዓል የቀጥታ ስርጭት (LIVE)',
      text: `ጥር 11/2018 ንጋት 11:00 ሰዓት የጥምቀት በዓል የቀጥታ ስርጭት የተመደቡ ባለሙያዋች\n\nጋዜጠኞች\n1. ዳግማዊ ፍቃዱ\n2. ኤልያስ አሜ\n3. ሹኣይብ ጣሂር ለLIVE ስርጭት መሪነት ተዘጋጁ\n\nካሜራ ማኖች\n1. ያብስራ\n2. እዩኤል\n3. ዳዊት\n\nቴክኒሺያኖች (LIVE Broadcast)\n1. አገኘሁ ሸዋረጋ\n2. ቴድሮስ ተክሌ\n\nሹፌር: አሰፋ`
    }
  ];

  // Client-side parser enforcing rule:
  // Technicians are ONLY assigned if task is LIVE/Broadcast/Drone. Normal tasks assign ONLY Journalists, Cameramen, Editors & Driver!
  const parseLocally = (text: string): TaskAssignment => {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    
    let title = 'የስራ ስምሪት';
    let date = new Date().toISOString().split('T')[0];
    let time = 'ጠዋት 2:00 ሰዓት';
    let venue = 'የድሬዳዋ አስተዳደር';
    let driverName = 'ዳንኤል';
    let vehicleName = 'የቢሮ ሰርቪስ';

    if (lines.length > 0) {
      title = lines[0];
    }

    // Check if task is a LIVE event
    const isLiveTask = /live|ላይቭ|ቀጥታ|ስርጭት|ድሮን|drone/i.test(text);

    // Extract driver
    const driverMatch = text.match(/ሹፊር|ሹፌር\s*[:፡-]\s*([^\n]+)/i);
    if (driverMatch) {
      driverName = driverMatch[1].trim();
    }

    // Extract names list
    const journalists: string[] = [];
    const cameramen: string[] = [];
    const technicians: string[] = [];

    let currentRole = 'journalists';

    lines.forEach(line => {
      if (line.includes('ካሜራ')) {
        currentRole = 'cameramen';
      } else if (line.includes('ቴክኒክ') || line.includes('ኤዲተር')) {
        currentRole = 'technicians';
      } else if (line.includes('ጋዜጠኛ')) {
        currentRole = 'journalists';
      }

      // Name matches numbered lines e.g., "1, ኤደን" or "1. ኤደን"
      const nameMatch = line.match(/^(\d+)[\.,\s]+([^\n,]+)/);
      if (nameMatch) {
        const cleanName = nameMatch[2].trim();
        if (currentRole === 'cameramen') cameramen.push(cleanName);
        else if (currentRole === 'technicians' && isLiveTask) technicians.push(cleanName);
        else journalists.push(cleanName);
      }
    });

    if (journalists.length === 0) {
      ['ኤደን ሳሙኤል', 'እዮብ ረታ', 'አብዱላሂ', 'ሙክታር', 'ሰላም'].forEach(n => {
        if (text.includes(n)) journalists.push(n);
      });
    }

    const taskTypes: TaskType[] = isLiveTask ? ['news', 'video', 'live'] : ['news', 'video'];

    return {
      id: `task-parsed-${Date.now()}`,
      title,
      date,
      time,
      venue: 'ድሬዳዋ',
      sector: 'general_admin',
      status: 'scheduled',
      journalists: Array.from(new Set(journalists)),
      cameramen: Array.from(new Set(cameramen)),
      technicians: isLiveTask ? Array.from(new Set(technicians)) : [], // STRICT RULE: Technicians ONLY for live tasks!
      editors: ['ፊሊሞን ደስታ'],
      coordinators: ['ትዕግስት ቶሎሳ'],
      driverName,
      vehicleName,
      taskTypes,
      languages: ['amharic', 'oromo', 'somali'],
      notes: isLiveTask ? 'የቀጥታ (LIVE) ስርጭት ዝግጅት ሰዓት ይከበር!' : 'ሰዓት ይከበር! ዜናዎች በፍጥነት ተሰርተው በሦስቱም ቋንቋ እንዲላኩ።',
      createdBy: 'አውቶማቲክ የስራ ስምሪት ስርዓት',
      createdAt: new Date().toISOString(),
      rawTelegramMessage: text,
    };
  };

  const handleParse = async () => {
    if (!rawText.trim()) return;
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/ai/parse-telegram-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postText: rawText }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.parsed) {
          const isLive = /live|ላይቭ|ቀጥታ|ስርጭት|ድሮን/i.test(rawText) || data.parsed.taskTypes?.includes('live');
          setParsedTask({
            ...data.parsed,
            id: `task-auto-${Date.now()}`,
            status: 'scheduled',
            technicians: isLive ? (data.parsed.technicians || []) : [], // Enforce live-only rule
            createdBy: 'አውቶማቲክ የስራ ስምሪት ስርዓት',
            createdAt: new Date().toISOString(),
            rawTelegramMessage: rawText,
          });
          setIsLoading(false);
          return;
        }
      }

      // Local fallback parser
      const localParsed = parseLocally(rawText);
      setParsedTask(localParsed);
    } catch (err) {
      const localParsed = parseLocally(rawText);
      setParsedTask(localParsed);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImport = () => {
    if (parsedTask) {
      onImportTask(parsedTask);
      alert('ስምሪቱ በተሳካ ሁኔታ ወደ የስራ ስምሪቶች ዝርዝር ገብቷል!');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Intro Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-indigo-950 to-slate-900 text-white p-6 rounded-2xl border border-blue-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
            <Bot className="w-4 h-4" />
            <span>የቴሌግራም ፅሁፍ ወደ ስምሪት መቀየሪያ ማኔጀር</span>
          </div>
          <h2 className="text-xl font-extrabold text-white">
            አውቶማቲክ የስራ ስምሪትና ምደባ ማወቂያ
          </h2>
          <p className="text-xs text-blue-200 max-w-2xl leading-relaxed">
            በቴሌግራም ቻት ላይ የሚላኩ የተበታተኑ የምደባ ፅሁፎችን ኮፒ አድርገው እዚህ በመለጠፍ አውቶማቲክ ሲስተሙ ወደተደራጀ ዲጂታል ስምሪት (Structured Task) እንዲቀይርልዎት ያድርጉ!
          </p>
        </div>
        <div className="shrink-0 bg-blue-500/20 border border-blue-500/30 p-3 rounded-xl flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-blue-400" />
          <div className="text-xs">
            <span className="block font-bold text-blue-300">100% አውቶማቲክ</span>
            <span className="text-blue-200">የአማርኛ ንግግርና ፅሁፍ አውቆ መለያ</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Raw Text Input */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <span>የቴሌግራም ፅሁፍ እዚህ ይለጥፉ (Raw Post Input):</span>
              </label>
            </div>

            {/* Samples */}
            <div className="mb-3 space-y-1.5">
              <span className="text-[11px] font-semibold text-slate-500 block">የሙከራ ናሙናዎች (Click to try):</span>
              <div className="flex flex-wrap gap-1.5">
                {sampleMessages.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setRawText(sample.text);
                      setParsedTask(null);
                    }}
                    className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 px-2.5 py-1 rounded-lg font-medium transition-all"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={10}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="በቴሌግራም ግሩፕ የተላከውን የስራ ምደባ ፅሁፍ እዚህ ይለጥፉ..."
              className="w-full bg-slate-50 text-sm font-mono border border-slate-300 rounded-xl p-3.5 focus:bg-white focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
            />
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-slate-100 mt-4">
            <button
              type="button"
              onClick={() => {
                setRawText('');
                setParsedTask(null);
              }}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              ፅሁፉን አፅዳ
            </button>

            <button
              type="button"
              onClick={handleParse}
              disabled={isLoading || !rawText.trim()}
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md hover:shadow-blue-600/30 flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>በመተንተን ላይ...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>በአውቶማቲክ ተንትንና ወደ ስምሪት ቀይር</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Parsed Result */}
        <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-bold text-white">
                  የተተነተነ ስምሪት ውጤት (Structured Result)
                </h3>
              </div>
              {parsedTask && (
                <span className="text-[10px] font-bold bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-500/30">
                  ተተንትኗል
                </span>
              )}
            </div>

            {parsedTask ? (
              <div className="space-y-3 text-xs">
                <div className="bg-slate-800/90 p-3 rounded-xl border border-slate-700">
                  <span className="text-[10px] uppercase font-bold text-blue-400 block mb-1">የመርሃ ግብሩ ርዕስ</span>
                  <span className="text-sm font-bold text-white">{parsedTask.title}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-800/90 p-2.5 rounded-lg border border-slate-700">
                    <span className="text-[10px] text-slate-400 block">ቀን</span>
                    <span className="font-semibold text-slate-200">{parsedTask.date}</span>
                  </div>
                  <div className="bg-slate-800/90 p-2.5 rounded-lg border border-slate-700">
                    <span className="text-[10px] text-slate-400 block">ሰዓት</span>
                    <span className="font-semibold text-slate-200">{parsedTask.time}</span>
                  </div>
                </div>

                <div className="bg-slate-800/90 p-3 rounded-xl border border-slate-700 space-y-2">
                  <div className="flex items-start justify-between">
                    <span className="text-slate-400 font-bold">የተመደቡ ጋዜጠኞች ({parsedTask.journalists?.length || 0}):</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {parsedTask.journalists?.map((j, i) => (
                      <span key={i} className="bg-blue-900/60 text-blue-200 px-2 py-0.5 rounded border border-blue-700 font-medium">
                        {j}
                      </span>
                    ))}
                  </div>

                  {parsedTask.cameramen?.length > 0 && (
                    <>
                      <div className="text-slate-400 font-bold pt-1">ካሜራማኖች ({parsedTask.cameramen.length}):</div>
                      <div className="flex flex-wrap gap-1">
                        {parsedTask.cameramen.map((c, i) => (
                          <span key={i} className="bg-fuchsia-900/60 text-fuchsia-200 px-2 py-0.5 rounded border border-fuchsia-700 font-medium">
                            {c}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                  {parsedTask.technicians && parsedTask.technicians.length > 0 ? (
                    <>
                      <div className="text-amber-400 font-bold pt-1 flex items-center gap-1">
                        <span>ቴክኒሺያኖች (LIVE/Drone) ({parsedTask.technicians.length}):</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {parsedTask.technicians.map((t, i) => (
                          <span key={i} className="bg-amber-900/60 text-amber-200 px-2 py-0.5 rounded border border-amber-700 font-medium">
                            {t}
                          </span>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="text-[11px] text-slate-400 italic pt-1">
                      (ኖርማል ስራ ስለሆነ ቴክኒሺያን አልተመደበም)
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between text-slate-300">
                    <span>ሹፌርና ተሽከርካሪ፦</span>
                    <span className="font-bold text-sky-300">
                      {parsedTask.driverName || 'ተመድቧል'} ({parsedTask.vehicleName || 'የቢሮ ሰርቪስ'})
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center p-6 text-slate-500 border border-dashed border-slate-800 rounded-xl">
                <Bot className="w-12 h-12 text-slate-700 mb-2" />
                <p className="text-xs text-slate-400">
                  በግራ በኩል ያለውን ፅሁፍ ይሙሉና "በአውቶማቲክ ተንትን" የሚለውን ይጫኑ
                </p>
              </div>
            )}
          </div>

          {parsedTask && (
            <div className="pt-4 border-t border-slate-800 mt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleImport}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>ወደ ንቁ ስምሪቶች መዝግብ (Import Task)</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

