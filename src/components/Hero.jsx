import React from 'react'
import { ArrowRight, FileText, CheckSquare, Users } from 'lucide-react'

const Hero = ({ onGetStarted }) => {
  return (
    <div className="py-20 lg:py-28">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl lg:text-6xl font-bold text-text mb-6 leading-tight">
          Transform Documents into
          <span className="text-primary"> Actionable Insights</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-3xl mx-auto">
          Upload any document and instantly receive AI-powered summaries and actionable checklists. 
          Save hours of reading and never miss important action items again.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={onGetStarted}
            className="btn-primary flex items-center justify-center space-x-2"
          >
            <span>Get Started Free</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <button className="btn-secondary">
            View Demo
          </button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI Summarization</h3>
            <p className="text-gray-600">
              Get concise summaries of any document in seconds with advanced AI
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckSquare className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Action Checklists</h3>
            <p className="text-gray-600">
              Convert insights into actionable tasks and trackable checklists
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Team Collaboration</h3>
            <p className="text-gray-600">
              Share insights and assign tasks seamlessly with your team
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero