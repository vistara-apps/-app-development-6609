import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import DocumentUploader from './components/DocumentUploader'
import SummaryViewer from './components/SummaryViewer'
import Checklist from './components/Checklist'
import UserAuthForm from './components/UserAuthForm'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [showAuth, setShowAuth] = useState(false)
  const [documents, setDocuments] = useState([])
  const [currentDocument, setCurrentDocument] = useState(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    setShowAuth(false)
  }

  const handleLogout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setDocuments([])
    setCurrentDocument(null)
  }

  const handleDocumentProcessed = (processedDoc) => {
    const newDoc = {
      ...processedDoc,
      id: Date.now(),
      uploadTimestamp: new Date().toISOString()
    }
    setDocuments(prev => [newDoc, ...prev])
    setCurrentDocument(newDoc)
    setIsProcessing(false)
  }

  const handleTaskUpdate = (taskId, updates) => {
    if (!currentDocument) return
    
    const updatedTasks = currentDocument.checklist.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    )
    
    const updatedDoc = { ...currentDocument, checklist: updatedTasks }
    setCurrentDocument(updatedDoc)
    
    setDocuments(prev => prev.map(doc => 
      doc.id === updatedDoc.id ? updatedDoc : doc
    ))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <Header 
        isAuthenticated={isAuthenticated}
        user={user}
        onLogin={() => setShowAuth(true)}
        onLogout={handleLogout}
      />
      
      <main className="max-w-6xl mx-auto px-4 md:px-6">
        {!isAuthenticated && !currentDocument && (
          <Hero onGetStarted={() => setShowAuth(true)} />
        )}
        
        {(isAuthenticated || currentDocument) && (
          <div className="py-8 space-y-8">
            <DocumentUploader 
              onDocumentProcessed={handleDocumentProcessed}
              isProcessing={isProcessing}
              setIsProcessing={setIsProcessing}
            />
            
            {currentDocument && (
              <div className="grid lg:grid-cols-2 gap-8">
                <SummaryViewer 
                  document={currentDocument}
                  isProcessing={isProcessing}
                />
                <Checklist 
                  document={currentDocument}
                  onTaskUpdate={handleTaskUpdate}
                  isProcessing={isProcessing}
                />
              </div>
            )}
            
            {documents.length > 1 && (
              <div className="card">
                <h3 className="text-xl font-semibold mb-4">Recent Documents</h3>
                <div className="space-y-2">
                  {documents.slice(1).map(doc => (
                    <button
                      key={doc.id}
                      onClick={() => setCurrentDocument(doc)}
                      className="w-full text-left p-3 rounded-md hover:bg-gray-50 transition-colors"
                    >
                      <div className="font-medium">{doc.fileName}</div>
                      <div className="text-sm text-gray-500">
                        {new Date(doc.uploadTimestamp).toLocaleDateString()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
      
      {showAuth && (
        <UserAuthForm 
          onLogin={handleLogin}
          onClose={() => setShowAuth(false)}
        />
      )}
    </div>
  )
}

export default App