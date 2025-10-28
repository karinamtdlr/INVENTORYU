import { useState } from 'react';
import { Calculator, Upload, Copy, CheckCircle } from 'lucide-react';

function App() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [copied, setCopied] = useState(false);

  const convertToCases = () => {
    if (!inputText.trim()) {
      return;
    }

    const lines = inputText.split('\n');
    const results: string[] = [];

    lines.forEach(line => {
      const trimmedLine = line.trim();
      if (!trimmedLine) return;

      const caseSizeMatch = trimmedLine.match(/#(\d+)/);
      const allNumbers = trimmedLine.match(/\d+[\d,]*\.?\d*/g);

      if (caseSizeMatch && allNumbers && allNumbers.length > 0) {
        const lastNumber = allNumbers[allNumbers.length - 1];
        const pounds = parseFloat(lastNumber.replace(/,/g, ''));
        const caseSize = parseInt(caseSizeMatch[1]);
        const cases = (pounds / caseSize).toFixed(1);

        results.push(`${trimmedLine} = ${cases} cases`);
      } else {
        results.push(trimmedLine);
      }
    });

    setOutputText(results.join('\n'));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setInputText(text);
      };
      reader.readAsText(file);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calculator className="w-10 h-10 text-slate-700" />
            <h1 className="text-4xl font-bold text-slate-800">Inventory Converter AI</h1>
          </div>
          <p className="text-slate-600 text-lg">
            Convert your inventory data from pounds to cases instantly
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-800">Input Data</h2>
              <label className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer transition-colors">
                <Upload className="w-4 h-4" />
                <span className="text-sm font-medium">Upload File</span>
                <input
                  type="file"
                  accept=".txt,.csv"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your inventory data here...&#10;&#10;Example:&#10;16/20 WHT COCO #40    1,868.00&#10;21/25 ECUA NATURAL#40    320.00"
              className="w-full h-96 p-4 border-2 border-slate-200 rounded-lg focus:border-slate-400 focus:outline-none font-mono text-sm resize-none"
            />
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-800">Results</h2>
              {outputText && (
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-600">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span className="text-sm font-medium">Copy</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <textarea
              value={outputText}
              readOnly
              placeholder="Converted results will appear here..."
              className="w-full h-96 p-4 border-2 border-slate-200 rounded-lg bg-slate-50 font-mono text-sm resize-none"
            />
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={convertToCases}
            className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 flex items-center gap-3"
          >
            <Calculator className="w-5 h-5" />
            Convert to Cases
          </button>
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-3">How it works:</h3>
          <ul className="space-y-2 text-slate-600">
            <li className="flex items-start gap-2">
              <span className="font-semibold text-slate-800">1.</span>
              <span>Paste your inventory data with format: "Product Name #CaseSize Pounds"</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-semibold text-slate-800">2.</span>
              <span>Example: "16/20 WHT COCO #40 1,868.00" (1,868 pounds ÷ 40 = 46.7 cases)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-semibold text-slate-800">3.</span>
              <span>Click "Convert to Cases" to calculate the number of cases for each line</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
