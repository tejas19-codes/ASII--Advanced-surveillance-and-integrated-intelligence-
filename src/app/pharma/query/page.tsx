"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FlaskConical, Search, Filter, Download, BarChart3, Users, TrendingUp, Clock } from "lucide-react"

export default function PharmaQuery() {
  const [activeTab, setActiveTab] = useState('builder')
  const [queryData, setQueryData] = useState({
    disease: '',
    medicines: [] as string[],
    ageMin: '',
    ageMax: '',
    gender: '',
    regions: [] as string[],
    includeGenetic: false,
    timePeriod: ''
  })

  const diseases = [
    'Community Acquired Pneumonia',
    'Dengue Fever',
    'Typhoid',
    'Malaria',
    'Tuberculosis',
    'Diabetes Type 2',
    'Hypertension',
    'COVID-19'
  ]

  const medicines = [
    'Amoxicillin',
    'Levofloxacin',
    'Azithromycin',
    'Ceftriaxone',
    'Doxycycline',
    'Chloroquine',
    'Metformin',
    'Amlodipine'
  ]

  const regions = [
    'Maharashtra',
    'Karnataka',
    'Tamil Nadu',
    'Uttar Pradesh',
    'West Bengal',
    'Gujarat',
    'Rajasthan',
    'Madhya Pradesh'
  ]

  const handleMedicineToggle = (medicine: string) => {
    setQueryData(prev => ({
      ...prev,
      medicines: prev.medicines.includes(medicine)
        ? prev.medicines.filter(m => m !== medicine)
        : [...prev.medicines, medicine]
    }))
  }

  const handleRegionToggle = (region: string) => {
    setQueryData(prev => ({
      ...prev,
      regions: prev.regions.includes(region)
        ? prev.regions.filter(r => r !== region)
        : [...prev.regions, region]
    }))
  }

  const mockResults = {
    cohortSize: 1247,
    successRate: 89.3,
    sideEffectRate: 12.4,
    avgRecoveryTime: 7.2,
    mortalityRate: 1.8,
    costPerOutcome: 2450
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <FlaskConical className="h-8 w-8 text-purple-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Pharma Research Portal</h1>
                <p className="text-sm text-gray-600">Cohort Analysis & Real-World Evidence</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">Export History</Button>
              <Button>API Documentation</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex space-x-1 mb-6 bg-white rounded-lg p-1 shadow-sm">
          {['builder', 'analysis', 'results', 'export', 'usage'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-purple-600 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'builder' && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Search className="h-5 w-5" />
                    <span>Cohort Builder</span>
                  </CardTitle>
                  <CardDescription>
                    Define your patient cohort parameters for analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Primary Disease *
                    </label>
                    <select 
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      value={queryData.disease}
                      onChange={(e) => setQueryData(prev => ({...prev, disease: e.target.value}))}
                    >
                      <option value="">Select Disease</option>
                      {diseases.map(disease => (
                        <option key={disease} value={disease}>{disease}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Medicines to Compare
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {medicines.map(medicine => (
                        <label key={medicine} className="flex items-center space-x-2 p-2 border rounded hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={queryData.medicines.includes(medicine)}
                            onChange={() => handleMedicineToggle(medicine)}
                            className="rounded text-purple-600"
                          />
                          <span className="text-sm">{medicine}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Age Range
                      </label>
                      <div className="flex space-x-2">
                        <input
                          type="number"
                          placeholder="Min"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                          value={queryData.ageMin}
                          onChange={(e) => setQueryData(prev => ({...prev, ageMin: e.target.value}))}
                        />
                        <input
                          type="number"
                          placeholder="Max"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                          value={queryData.ageMax}
                          onChange={(e) => setQueryData(prev => ({...prev, ageMax: e.target.value}))}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gender
                      </label>
                      <select 
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                        value={queryData.gender}
                        onChange={(e) => setQueryData(prev => ({...prev, gender: e.target.value}))}
                      >
                        <option value="">All</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Geographic Regions
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {regions.map(region => (
                        <label key={region} className="flex items-center space-x-2 p-2 border rounded hover:bg-gray-50 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={queryData.regions.includes(region)}
                            onChange={() => handleRegionToggle(region)}
                            className="rounded text-purple-600"
                          />
                          <span className="text-sm">{region}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={queryData.includeGenetic}
                        onChange={(e) => setQueryData(prev => ({...prev, includeGenetic: e.target.checked}))}
                        className="rounded text-purple-600"
                      />
                      <span className="text-sm font-medium text-gray-700">Include Genetic Factors</span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Time Period
                    </label>
                    <select 
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      value={queryData.timePeriod}
                      onChange={(e) => setQueryData(prev => ({...prev, timePeriod: e.target.value}))}
                    >
                      <option value="">Select Time Period</option>
                      <option value="3months">Last 3 Months</option>
                      <option value="6months">Last 6 Months</option>
                      <option value="1year">Last 1 Year</option>
                      <option value="2years">Last 2 Years</option>
                      <option value="all">All Available Data</option>
                    </select>
                  </div>

                  <div className="flex space-x-4">
                    <Button className="flex-1 bg-purple-600 hover:bg-purple-700">
                      Run Analysis
                    </Button>
                    <Button variant="outline">
                      Save Query
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Filter className="h-5 w-5" />
                    <span>Query Summary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Disease:</span>
                      <span className="font-medium">{queryData.disease || 'Not selected'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Medicines:</span>
                      <span className="font-medium">{queryData.medicines.length || 0} selected</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Age Range:</span>
                      <span className="font-medium">
                        {queryData.ageMin && queryData.ageMax ? `${queryData.ageMin}-${queryData.ageMax}` : 'Not set'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Regions:</span>
                      <span className="font-medium">{queryData.regions.length || 0} selected</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Genetic Data:</span>
                      <span className="font-medium">{queryData.includeGenetic ? 'Yes' : 'No'}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Users className="h-8 w-8 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-600">Total Patients</p>
                        <p className="text-lg font-bold">45,678</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <BarChart3 className="h-8 w-8 text-green-600" />
                      <div>
                        <p className="text-sm text-gray-600">Active Studies</p>
                        <p className="text-lg font-bold">127</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Download className="h-8 w-8 text-purple-600" />
                      <div>
                        <p className="text-sm text-gray-600">Data Exports</p>
                        <p className="text-lg font-bold">89</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'analysis' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Advanced Analysis</CardTitle>
                <CardDescription>Access ML-powered outcome analysis and genetic insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <FlaskConical className="h-16 w-16 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">ML-Powered Analysis Portal</h3>
                  <p className="text-gray-600 mb-4">Comprehensive treatment outcome analysis with genetic insights</p>
                  <Link href="/pharma/analysis">
                    <Button className="bg-purple-600 hover:bg-purple-700">
                      Open Advanced Analysis
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'results' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Analysis Results</CardTitle>
                <CardDescription>Cohort analysis for Community Acquired Pneumonia</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-blue-600">{mockResults.cohortSize.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Cohort Size</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">{mockResults.successRate}%</p>
                    <p className="text-sm text-gray-600">Success Rate</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-orange-600">{mockResults.avgRecoveryTime} days</p>
                    <p className="text-sm text-gray-600">Avg Recovery</p>
                  </div>
                </div>

                <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center mb-6">
                  <p className="text-gray-600">Charts and visualizations would be rendered here</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Medicine Comparison</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="font-medium">Amoxicillin</span>
                          <div className="text-right">
                            <p className="font-bold text-green-600">92.3%</p>
                            <p className="text-xs text-gray-500">Success Rate</p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="font-medium">Levofloxacin</span>
                          <div className="text-right">
                            <p className="font-bold text-green-600">87.1%</p>
                            <p className="text-xs text-gray-500">Success Rate</p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="font-medium">Azithromycin</span>
                          <div className="text-right">
                            <p className="font-bold text-yellow-600">78.4%</p>
                            <p className="text-xs text-gray-500">Success Rate</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Demographic Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="font-medium">18-45 years</span>
                          <span className="font-bold">45%</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="font-medium">46-60 years</span>
                          <span className="font-bold">35%</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                          <span className="font-medium">60+ years</span>
                          <span className="font-bold">20%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'export' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Export Anonymized Dataset</CardTitle>
                <CardDescription>Download cohort data for further analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Export Format
                    </label>
                    <div className="grid grid-cols-3 gap-4">
                      <Button variant="outline" className="h-16 flex-col">
                        <Download className="h-6 w-6 mb-2" />
                        CSV
                      </Button>
                      <Button variant="outline" className="h-16 flex-col">
                        <Download className="h-6 w-6 mb-2" />
                        NDJSON
                      </Button>
                      <Button variant="outline" className="h-16 flex-col">
                        <Download className="h-6 w-6 mb-2" />
                        Parquet
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Data Fields to Include
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="rounded text-purple-600" />
                        <span className="text-sm">Patient Anonymous ID</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="rounded text-purple-600" />
                        <span className="text-sm">Age Group (Bucketed)</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="rounded text-purple-600" />
                        <span className="text-sm">Gender</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" defaultChecked className="rounded text-purple-600" />
                        <span className="text-sm">Pincode</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded text-purple-600" />
                        <span className="text-sm">Genetic Markers (if consented)</span>
                      </label>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">
                      <strong>Data Use Agreement:</strong> By exporting this dataset, you agree to use it only for the specified research purpose and comply with all applicable privacy regulations.
                    </p>
                  </div>

                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Generate Export
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Export History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 border rounded">
                    <div>
                      <p className="font-medium">CAP Cohort Analysis</p>
                      <p className="text-sm text-gray-500">CSV • 1,247 records • 2.3 MB</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">Download</Button>
                      <Button variant="outline" size="sm">Details</Button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 border rounded">
                    <div>
                      <p className="font-medium">Dengue Treatment Study</p>
                      <p className="text-sm text-gray-500">NDJSON • 892 records • 1.8 MB</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">Download</Button>
                      <Button variant="outline" size="sm">Details</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'usage' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>API Usage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Calls this month</span>
                      <span className="font-medium">847 / 1000</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '84.7%'}}></div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Cost per query</span>
                      <span className="font-medium">₹50</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total spend</span>
                      <span className="font-medium">₹42,350</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Data Access</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Unique patients</span>
                      <span className="font-medium">12,456</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Records exported</span>
                      <span className="font-medium">3,892</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Export size</span>
                      <span className="font-medium">45.2 GB</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Billing</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Current plan</span>
                      <span className="font-medium">Pro</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Monthly cost</span>
                      <span className="font-medium">₹50,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Next billing</span>
                      <span className="font-medium">Feb 1, 2024</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
