import { useEffect, useState } from 'react';
import JsonInputPane from './components/JsonInputPane.jsx';
import PreviewPane from './components/PreviewPane.jsx';
import { registerAllComponents } from './components/registerComponents.js';
import { SAMPLE_JSON_STRING } from './samples/sampleJson.js';
import { parseJsonInput } from './utils/jsonParser.js';

registerAllComponents();

export default function App() {
  const [rawInput, setRawInput] = useState('');
  const [parseResult, setParseResult] = useState(() => parseJsonInput(''));
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setParseResult(parseJsonInput(rawInput));
    }, 150);

    return () => clearTimeout(timer);
  }, [rawInput]);

  const handleLoadExample = () => {
    setRawInput(SAMPLE_JSON_STRING);
    setParseResult(parseJsonInput(SAMPLE_JSON_STRING));
    setActiveTab(0);
  };

  const handleClear = () => {
    setRawInput('');
    setParseResult(parseJsonInput(''));
    setActiveTab(0);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
              JSON to UI
            </h1>
            <p className="text-xs text-slate-500">
              Turn AI assistant JSON into a clean, readable mobile screen
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
          <JsonInputPane
            value={rawInput}
            onChange={(nextValue) => {
              setRawInput(nextValue);
              setActiveTab(0);
            }}
            onLoadExample={handleLoadExample}
            onClear={handleClear}
            error={parseResult.error}
          />
          <PreviewPane
            parseResult={parseResult}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </main>
    </div>
  );
}
