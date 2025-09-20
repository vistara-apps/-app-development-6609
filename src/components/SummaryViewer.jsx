import React from 'react'
import { FileText, Loader2, Clock, User } from 'lucide-react'

const SummaryViewer = ({ document, isProcessing }) => {
  if (isProcessing) {
    return (
      <div className="card animate-slide-up">
        <div className="flex items-center space-x-3 mb-6">
          <FileText className="h-6 w-6 text-primary" />
          <h3 className="text-xl font-semibold">Document Summary</h3>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
            <p className="text-gray-600">Analyzing document and generating summary...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!document) {
    return (
      <div className="card">
        <div className="flex items-center space-x-3 mb-6">
          <FileText className="h-6 w-6 text-primary" />
          <h3 className="text-xl font-semibold">Document Summary</h3>
        </div>
        <div className="text-center py-12 text-gray-500">
          Upload a document to see its AI-generated summary
        </div>
      </div>
    )
  }

  return (
    <div className="card animate-slide-up">
      <div className="flex items-center space-x-3 mb-6">
        <FileText className="h-6 w-6 text-primary" />
        <h3 className="text-xl font-semibold">Document Summary</h3>
      </div>
      
      <div className="space-y-6">
        <div className="border-b pb-4">
          <h4 className="font-semibold text-lg mb-2">{document.fileName}</h4>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{new Date(document.uploadTimestamp).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <User className="h-4 w-4" />
              <span>Processed by AI</span>
            </div>
          </div>
        </div>
        
        <div>
          <h5 className="font-semibold mb-3 text-gray-800">Executive Summary</h5>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed">{document.summary}</p>
          </div>
        </div>
        
        {document.keyPoints && document.keyPoints.length > 0 && (
          <div>
            <h5 className="font-semibold mb-3 text-gray-800">Key Points</h5>
            <ul className="space-y-2">
              {document.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default SummaryViewer