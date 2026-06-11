'use client'

export default function PythonBlock({ code }: { code: string }) {
  return (
    <div className="overflow-hidden rounded-md border border-gray-700">
      <div className="flex items-center justify-between bg-gray-800 px-3 py-1.5 text-xs text-gray-300">
        <span className="font-mono">dataset generator · Python</span>
        <span className="text-gray-500">read-only</span>
      </div>
      <pre className="overflow-x-auto bg-gray-900 p-4 text-sm leading-relaxed">
        <code className="language-python text-green-300">{code}</code>
      </pre>
    </div>
  )
}
