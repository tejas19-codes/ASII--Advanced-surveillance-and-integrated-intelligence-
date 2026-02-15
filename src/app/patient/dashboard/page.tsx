"use client"

import { useState } from "react"
import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Calendar, Activity, Pill, FileText, TrendingUp, AlertCircle, Clock } from "lucide-react"
import { useAuth } from '@/contexts/AuthContext'
import dynamic from 'next/dynamic'

const DNAUpload = dynamic(() => import('@/components/dna-upload'), { ssr: false })

function DNAUploadWrapper() {
  const { user } = useAuth()
  return <DNAUpload patientId={user?.id} />
}

export default function PatientDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  const quickStats = [
    { title: "Active Conditions", value: "2", icon: Activity, color: "text-blue-600" },
    { title: "Current Medications", value: "3", icon: Pill, color: "text-green-600" },
    { title: "Last Checkup", value: "5 days ago", icon: Calendar, color: "text-purple-600" },
    { title: "Upcoming Follow-ups", value: "2", icon: Clock, color: "text-orange-600" }
  ]

  const recentActivities = [
    { type: "diagnosis", title: "Community Acquired Pneumonia", date: "2024-01-15", status: "improving" },
    { type: "report", title: "Blood Report - Complete", date: "2024-01-14", status: "normal" },
    { type: "medicine", title: "Amoxicillin Started", date: "2024-01-13", status: "active" },
    { type: "outcome", title: "Treatment Progress Update", date: "2024-01-12", status: "positive" }
  ]

  const healthInsights = [
    { title: "Condition Improved", description: "Your pneumonia has improved 23% in the last 30 days", type: "positive" },
    { title: "Follow-up Recommended", description: "Schedule a follow-up with your pulmonologist in 7 days", type: "warning" },
    { title: "Medicine Alternative", description: "Consider switching to Levofloxacin for better efficacy", type: "info" }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Heart className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Patient Dashboard</h1>
                <p className="text-sm text-gray-600">Welcome back, Rajesh Kumar</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">Settings</Button>
              <Button>Emergency Contact</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex space-x-1 mb-6 bg-white rounded-lg p-1 shadow-sm">
          {['overview', 'timeline', 'records', 'medicines', 'insights'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-4 gap-4">
              {quickStats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      </div>
                      <stat.icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5" />
                    <span>Recent Activities</span>
                  </CardTitle>
                  <CardDescription>Your latest health events and updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                          <p className="text-xs text-gray-500">{activity.date}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          activity.status === 'positive' ? 'bg-green-100 text-green-800' :
                          activity.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                          activity.status === 'active' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {activity.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>AI Health Insights</span>
                  </CardTitle>
                  <CardDescription>Personalized recommendations based on your health data</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {healthInsights.map((insight, index) => (
                      <div key={index} className={`p-3 rounded-lg border-l-4 ${
                        insight.type === 'positive' ? 'bg-green-50 border-green-500' :
                        insight.type === 'warning' ? 'bg-yellow-50 border-yellow-500' :
                        'bg-blue-50 border-blue-500'
                      }`}>
                        <div className="flex items-start space-x-2">
                          <AlertCircle className={`h-4 w-4 mt-0.5 ${
                            insight.type === 'positive' ? 'text-green-600' :
                            insight.type === 'warning' ? 'text-yellow-600' :
                            'text-blue-600'
                          }`} />
                          <div>
                            <p className="text-sm font-medium text-gray-900">{insight.title}</p>
                            <p className="text-xs text-gray-600 mt-1">{insight.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'timeline' && (
          <Card>
            <CardHeader>
              <CardTitle>Health Timeline</CardTitle>
              <CardDescription>Your complete health journey at a glance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center space-x-4 pb-4 border-b">
                  <Button variant="outline" size="sm">Filter</Button>
                  <Button variant="outline" size="sm">Date Range</Button>
                  <Button variant="outline" size="sm">Disease</Button>
                  <Button variant="outline" size="sm">Medicine</Button>
                </div>
                
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        D
                      </div>
                      <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">Diagnosis: Community Acquired Pneumonia</h4>
                          <span className="text-sm text-gray-500">Jan 15, 2024</span>
                        </div>
                        <p className="text-sm text-gray-600">Confirmed by Dr. Sharma at City Hospital. Chest X-ray shows infiltrates in right lower lobe.</p>
                        <div className="mt-3 flex items-center space-x-2">
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Respiratory</span>
                          <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Active</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        M
                      </div>
                      <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">Medicine Started: Amoxicillin</h4>
                          <span className="text-sm text-gray-500">Jan 13, 2024</span>
                        </div>
                        <p className="text-sm text-gray-600">500mg, 3 times daily for 7 days. Prescribed by Dr. Sharma.</p>
                        <div className="mt-3 flex items-center space-x-2">
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Antibiotic</span>
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Active</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        R
                      </div>
                      <div className="flex-1 bg-white p-4 rounded-lg shadow-sm border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">Blood Report</h4>
                          <span className="text-sm text-gray-500">Jan 14, 2024</span>
                        </div>
                        <p className="text-sm text-gray-600">Complete blood count done. WBC count elevated (12,000/cu.mm). Other parameters normal.</p>
                        <div className="mt-3 flex items-center space-x-2">
                          <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Lab Test</span>
                          <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">Completed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'records' && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Blood Reports</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">Complete Blood Count</p>
                        <p className="text-sm text-gray-500">Jan 14, 2024</p>
                      </div>
                      <Button variant="outline" size="sm">View</Button>
                    </div>
                  </div>
                  <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">Liver Function Test</p>
                        <p className="text-sm text-gray-500">Dec 20, 2023</p>
                      </div>
                      <Button variant="outline" size="sm">View</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>DNA Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Activity className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Genetic Analysis</h4>
                  <p className="text-sm text-gray-600 mb-4">Upload your raw DNA file (VCF or 23andMe) to generate a genetic profile</p>
                  <div className="max-w-md mx-auto">
                    {/* DNAUpload is a client component that needs patientId from auth */}
                    <React.Suspense fallback={<div>Loading...</div>}>
                      {/* @ts-ignore */}
                      <DNAUploadWrapper />
                    </React.Suspense>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'medicines' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Medications</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">Amoxicillin</h4>
                      <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">Active</span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Dosage: 500mg</p>
                        <p className="text-gray-600">Frequency: 3 times daily</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Started: Jan 13, 2024</p>
                        <p className="text-gray-600">Ends: Jan 20, 2024</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Similar Patients (Anonymized)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">92% of CAP patients on Amoxicillin recovered</p>
                    <p className="text-xs text-gray-600 mt-1">Based on 1,247 similar cases</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">Average recovery time: 7 days</p>
                    <p className="text-xs text-gray-600 mt-1">For your age group and condition</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Health Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <p className="text-lg font-semibold text-gray-900">Improving</p>
                  <p className="text-sm text-gray-600">Your condition is showing positive response to treatment</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
