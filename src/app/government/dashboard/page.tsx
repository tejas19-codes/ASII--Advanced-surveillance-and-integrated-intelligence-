"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, AlertTriangle, TrendingUp, Users, Activity, BarChart3, Calendar } from "lucide-react"

export default function GovernmentDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [selectedDisease, setSelectedDisease] = useState('all')

  const kpiStats = [
    { title: "Total Cases", value: "24,567", change: "+12%", icon: Users, color: "text-blue-600" },
    { title: "Active Outbreaks", value: "8", change: "-2", icon: AlertTriangle, color: "text-red-600" },
    { title: "Recovery Rate", value: "94.2%", change: "+2.1%", icon: TrendingUp, color: "text-green-600" },
    { title: "New Cases (24h)", value: "342", change: "+8%", icon: Activity, color: "text-orange-600" }
  ]

  const outbreakAlerts = [
    { 
      id: 1, 
      disease: "Dengue", 
      location: "Mumbai (400001-400050)", 
      severity: "high", 
      cases: 156, 
      baseline: 45,
      trend: "increasing"
    },
    { 
      id: 2, 
      disease: "Malaria", 
      location: "Rural Karnataka", 
      severity: "medium", 
      cases: 89, 
      baseline: 62,
      trend: "stable"
    },
    { 
      id: 3, 
      disease: "Cholera", 
      location: "Kolkata (700001-700020)", 
      severity: "critical", 
      cases: 234, 
      baseline: 78,
      trend: "increasing"
    }
  ]

  const topDiseases = [
    { name: "Respiratory Infections", cases: 8934, change: "+5%", mortality: "2.1%" },
    { name: "Gastrointestinal", cases: 5672, change: "+12%", mortality: "0.8%" },
    { name: "Vector-borne", cases: 3456, change: "+18%", mortality: "1.2%" },
    { name: "Water-borne", cases: 2341, change: "-3%", mortality: "0.5%" }
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default: return 'bg-green-100 text-green-800 border-green-200'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <MapPin className="h-8 w-8 text-green-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Government Dashboard</h1>
                <p className="text-sm text-gray-600">Maharashtra State Health Analytics</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">Export Report</Button>
              <Button>Emergency Response</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex space-x-1 mb-6 bg-white rounded-lg p-1 shadow-sm">
          {['overview', 'surveillance', 'outbreaks', 'medicine', 'population', 'reports'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-green-600 text-white'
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
              {kpiStats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className={`text-xs mt-1 ${
                          stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {stat.change} from last week
                        </p>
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
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    <span>Active Outbreak Alerts</span>
                  </CardTitle>
                  <CardDescription>Real-time disease outbreak monitoring</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {outbreakAlerts.map((alert) => (
                      <div key={alert.id} className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)}`}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{alert.disease}</h4>
                          <span className="text-xs px-2 py-1 rounded-full bg-white/50">
                            {alert.severity.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm mb-2">{alert.location}</p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-medium">Cases:</span> {alert.cases} (Baseline: {alert.baseline})
                          </div>
                          <div>
                            <span className="font-medium">Trend:</span> {alert.trend}
                          </div>
                        </div>
                        <div className="mt-3 flex space-x-2">
                          <Button size="sm" variant="outline">View Details</Button>
                          <Button size="sm">Take Action</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                    <span>Top Diseases This Month</span>
                  </CardTitle>
                  <CardDescription>Most prevalent conditions by case count</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topDiseases.map((disease, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{disease.name}</p>
                            <p className="text-sm text-gray-500">Mortality: {disease.mortality}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">{disease.cases.toLocaleString()}</p>
                          <p className={`text-xs ${disease.change.startsWith('+') ? 'text-red-600' : 'text-green-600'}`}>
                            {disease.change}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Regional Heatmap</CardTitle>
                <CardDescription>Disease distribution across Maharashtra</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">Interactive Map View</p>
                    <p className="text-sm text-gray-500 mt-2">Mapbox integration required for geographic visualization</p>
                    <Button className="mt-4" variant="outline">Enable Map View</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'surveillance' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Disease Trends Analysis</CardTitle>
                <CardDescription>Historical data and forecasting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-4 mb-6">
                  <select className="px-3 py-2 border rounded-md" value={selectedDisease} onChange={(e) => setSelectedDisease(e.target.value)}>
                    <option value="all">All Diseases</option>
                    <option value="respiratory">Respiratory Infections</option>
                    <option value="gastrointestinal">Gastrointestinal</option>
                    <option value="vector-borne">Vector-borne</option>
                  </select>
                  <Button variant="outline">Date Range</Button>
                  <Button variant="outline">Granularity</Button>
                </div>
                <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                  <p className="text-gray-600">Chart visualization would be rendered here</p>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Demographic Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>0-18 years</span>
                        <span>22%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{width: '22%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>19-45 years</span>
                        <span>45%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{width: '45%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>46-60 years</span>
                        <span>23%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-600 h-2 rounded-full" style={{width: '23%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>60+ years</span>
                        <span>10%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-red-600 h-2 rounded-full" style={{width: '10%'}}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Comparative Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-sm">This year vs Last year</span>
                      <span className="text-sm font-medium text-green-600">+15.3%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-sm">Region vs State average</span>
                      <span className="text-sm font-medium text-orange-600">-2.1%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <span className="text-sm">7-day forecast</span>
                      <span className="text-sm font-medium text-blue-600">+8.7%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'outbreaks' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Outbreak Detection System</CardTitle>
                <CardDescription>LSTM-powered anomaly detection and alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <AlertTriangle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-red-600">3</p>
                    <p className="text-sm text-gray-600">Critical Alerts</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <Activity className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-orange-600">5</p>
                    <p className="text-sm text-gray-600">Monitoring</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">12</p>
                    <p className="text-sm text-gray-600">Resolved This Week</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'medicine' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Medicine Efficacy Comparison</CardTitle>
                <CardDescription>Real-world effectiveness analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <select className="px-3 py-2 border rounded-md mr-4">
                    <option>Select Disease</option>
                    <option>Community Acquired Pneumonia</option>
                    <option>Dengue Fever</option>
                    <option>Typhoid</option>
                  </select>
                  <Button>Analyze</Button>
                </div>
                <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                  <p className="text-gray-600">Medicine comparison charts would be rendered here</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'population' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Vaccination Coverage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">BCG</span>
                      <span className="text-sm font-medium">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '92%'}}></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">DTP</span>
                      <span className="text-sm font-medium">87%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-600 h-2 rounded-full" style={{width: '87%'}}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Genetic Disease Prevalence</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Sickle Cell Anemia</span>
                      <span className="font-medium">1.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Thalassemia</span>
                      <span className="font-medium">3.4%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>G6PD Deficiency</span>
                      <span className="font-medium">2.1%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Health Reports</CardTitle>
                <CardDescription>Generate and download comprehensive health analytics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex-col">
                    <Calendar className="h-6 w-6 mb-2" />
                    Monthly Surveillance Report
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <BarChart3 className="h-6 w-6 mb-2" />
                    Quarterly Disease Trends
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <TrendingUp className="h-6 w-6 mb-2" />
                    Annual Health Assessment
                  </Button>
                  <Button variant="outline" className="h-20 flex-col">
                    <AlertTriangle className="h-6 w-6 mb-2" />
                    Outbreak Analysis Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
