"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FlaskConical, BarChart3, TrendingUp, AlertTriangle, Users, Activity, Dna, Search, Filter } from "lucide-react"
import { medicationDatabase, getMedicationsByIndication } from "@/data/medicationDatabase"
import { dnaDiseaseCorrelations, getDNACorrelationByDisease } from "@/data/dnaDiseaseCorrelations"
import { OutcomeDistributionChart, AdverseReactionsChart, DemographicAnalysisChart, RiskFactorsChart, SuccessRateTrendChart } from "@/components/charts/OutcomeChart"

export default function PharmaAnalysis() {
  const [activeTab, setActiveTab] = useState('outcomes')
  const [selectedMedication, setSelectedMedication] = useState('')
  const [selectedDisease, setSelectedDisease] = useState('')
  const [analysisResults, setAnalysisResults] = useState<any>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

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

  const handleAnalysis = async () => {
    if (!selectedMedication || !selectedDisease) return

    setIsAnalyzing(true)
    try {
      const response = await fetch('/api/ml/analyze-outcomes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          medication: selectedMedication,
          disease: selectedDisease,
          patientData: {} // Would include cohort parameters
        }),
      })

      const data = await response.json()
      if (data.success) {
        setAnalysisResults(data.analysis)
      }
    } catch (error) {
      console.error('Analysis failed:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const getMedicationOptions = () => {
    if (!selectedDisease) return []
    return getMedicationsByIndication(selectedDisease)
  }

  const getDNACorrelations = () => {
    if (!selectedDisease) return []
    return getDNACorrelationByDisease(selectedDisease)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <FlaskConical className="h-8 w-8 text-purple-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Advanced Analysis Portal</h1>
                <p className="text-sm text-gray-600">ML-Powered Treatment Outcomes & Genetic Insights</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline">Export Analysis</Button>
              <Button>Generate Report</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="flex space-x-1 mb-6 bg-white rounded-lg p-1 shadow-sm">
          {['outcomes', 'genetics', 'pharmacokinetics', 'comparative'].map((tab) => (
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

        {activeTab === 'outcomes' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Search className="h-5 w-5" />
                  <span>Treatment Outcome Analysis</span>
                </CardTitle>
                <CardDescription>
                  Analyze patient outcomes including cured, improved, adverse reactions, and mortality rates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Disease
                    </label>
                    <select 
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      value={selectedDisease}
                      onChange={(e) => {
                        setSelectedDisease(e.target.value)
                        setSelectedMedication('')
                      }}
                    >
                      <option value="">Select Disease</option>
                      {diseases.map(disease => (
                        <option key={disease} value={disease}>{disease}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Medication
                    </label>
                    <select 
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      value={selectedMedication}
                      onChange={(e) => setSelectedMedication(e.target.value)}
                      disabled={!selectedDisease}
                    >
                      <option value="">Select Medication</option>
                      {getMedicationOptions().map(med => (
                        <option key={med.id} value={med.name}>{med.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <Button 
                  onClick={handleAnalysis}
                  disabled={!selectedMedication || !selectedDisease || isAnalyzing}
                  className="w-full bg-purple-600 hover:bg-purple-700"
                >
                  {isAnalyzing ? 'Analyzing...' : 'Run ML Analysis'}
                </Button>
              </CardContent>
            </Card>

            {analysisResults && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5 text-blue-600" />
                      <span>Outcome Distribution</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-5 gap-4 mb-6">
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">{analysisResults.percentages.cured}%</div>
                        <div className="text-sm text-gray-600">Cured</div>
                        <div className="text-xs text-gray-500">{analysisResults.outcomes.cured} patients</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{analysisResults.percentages.improved}%</div>
                        <div className="text-sm text-gray-600">Improved</div>
                        <div className="text-xs text-gray-500">{analysisResults.outcomes.improved} patients</div>
                      </div>
                      <div className="text-center p-4 bg-yellow-50 rounded-lg">
                        <div className="text-2xl font-bold text-yellow-600">{analysisResults.percentages.stable}%</div>
                        <div className="text-sm text-gray-600">Stable</div>
                        <div className="text-xs text-gray-500">{analysisResults.outcomes.stable} patients</div>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">{analysisResults.percentages.worsened}%</div>
                        <div className="text-sm text-gray-600">Worsened</div>
                        <div className="text-xs text-gray-500">{analysisResults.outcomes.worsened} patients</div>
                      </div>
                      <div className="text-center p-4 bg-red-50 rounded-lg">
                        <div className="text-2xl font-bold text-red-600">{analysisResults.percentages.dead}%</div>
                        <div className="text-sm text-gray-600">Deceased</div>
                        <div className="text-xs text-gray-500">{analysisResults.outcomes.dead} patients</div>
                      </div>
                    </div>

                    <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                      <OutcomeDistributionChart data={analysisResults} />
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <AlertTriangle className="h-5 w-5 text-orange-600" />
                        <span>Adverse Reactions</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Common Reactions</h4>
                          <div className="space-y-2">
                            {analysisResults.adverseReactions.common.map((reaction: any, index: number) => (
                              <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                <span className="text-sm">{reaction.reaction}</span>
                                <div className="text-right">
                                  <span className="text-sm font-medium">{reaction.frequency}</span>
                                  <span className="text-xs text-gray-500 ml-2">({reaction.percentage}%)</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold text-red-900 mb-2">Severe Reactions</h4>
                          <div className="space-y-2">
                            {analysisResults.adverseReactions.severe.map((reaction: any, index: number) => (
                              <div key={index} className="flex justify-between items-center p-2 bg-red-50 rounded border border-red-200">
                                <span className="text-sm font-medium text-red-800">{reaction.reaction}</span>
                                <div className="text-right">
                                  <span className="text-sm font-medium text-red-600">{reaction.frequency}</span>
                                  <span className="text-xs text-red-500 ml-2">({reaction.percentage}%)</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Users className="h-5 w-5 text-purple-600" />
                        <span>Demographic Analysis</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Age Groups</h4>
                          <div className="space-y-2">
                            {Object.entries(analysisResults.demographicAnalysis.ageGroups).map(([ageGroup, data]: [string, any]) => (
                              <div key={ageGroup} className="p-2 bg-gray-50 rounded">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm font-medium">{ageGroup} years</span>
                                  <span className="text-sm">{data.total} patients</span>
                                </div>
                                <div className="grid grid-cols-5 gap-1 text-xs">
                                  <div className="text-center">
                                    <div className="text-green-600">{data.cured}</div>
                                    <div className="text-gray-500">Cured</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-blue-600">{data.improved}</div>
                                    <div className="text-gray-500">Improved</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-yellow-600">{data.stable}</div>
                                    <div className="text-gray-500">Stable</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-orange-600">{data.worsened}</div>
                                    <div className="text-gray-500">Worse</div>
                                  </div>
                                  <div className="text-center">
                                    <div className="text-red-600">{data.dead}</div>
                                    <div className="text-gray-500">Dead</div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Activity className="h-5 w-5 text-green-600" />
                      <span>Risk Factors</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {analysisResults.riskFactors.map((factor: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">{factor.factor}</p>
                            <p className="text-sm text-gray-600">Odds Ratio: {factor.oddsRatio}</p>
                            <p className="text-xs text-gray-500">{factor.confidenceInterval[0]} - {factor.confidenceInterval[1]} (95% CI)</p>
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-medium text-orange-600">{factor.significance}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}

        {activeTab === 'genetics' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Dna className="h-5 w-5 text-purple-600" />
                  <span>DNA-Disease Correlation Analysis</span>
                </CardTitle>
                <CardDescription>
                  Explore genetic markers and their relationship to disease outcomes and medication responses
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Disease for Genetic Analysis
                  </label>
                  <select 
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                    value={selectedDisease}
                    onChange={(e) => setSelectedDisease(e.target.value)}
                  >
                    <option value="">Select Disease</option>
                    {diseases.map(disease => (
                      <option key={disease} value={disease}>{disease}</option>
                    ))}
                  </select>
                </div>

                {selectedDisease && (
                  <div className="space-y-4">
                    {getDNACorrelations().map((correlation, index) => (
                      <Card key={index} className="border-l-4 border-l-purple-500">
                        <CardHeader>
                          <CardTitle className="text-lg">{correlation.gene} - {correlation.variant}</CardTitle>
                          <CardDescription>
                            Associated with {correlation.disease} (Relative Risk: {correlation.relativeRisk}x)
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-2">Mechanism</h4>
                              <p className="text-sm text-gray-600 mb-4">{correlation.mechanism}</p>
                              
                              <h4 className="font-semibold text-gray-900 mb-2">Evidence</h4>
                              <div className="space-y-1 text-sm">
                                <div className="flex justify-between">
                                  <span>Level:</span>
                                  <span className="font-medium">{correlation.evidence.level}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Studies:</span>
                                  <span className="font-medium">{correlation.evidence.studies}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Confidence:</span>
                                  <span className="font-medium">{(correlation.evidence.confidence * 100).toFixed(1)}%</span>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-semibold text-gray-900 mb-2">Medication Recommendations</h4>
                              <div className="space-y-2 text-sm">
                                <div>
                                  <span className="font-medium text-green-600">Effective:</span>
                                  <div className="mt-1">
                                    {correlation.medications.effective.map((med, i) => (
                                      <span key={i} className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded mr-2 mb-2">
                                        {med}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <span className="font-medium text-red-600">Avoid:</span>
                                  <div className="mt-1">
                                    {correlation.medications.avoid.map((med, i) => (
                                      <span key={i} className="inline-block bg-red-100 text-red-800 px-2 py-1 rounded mr-2 mb-2">
                                        {med}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <span className="font-medium text-yellow-600">Use with Caution:</span>
                                  <div className="mt-1">
                                    {correlation.medications.caution.map((med, i) => (
                                      <span key={i} className="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded mr-2 mb-2">
                                        {med}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'pharmacokinetics' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pharmacokinetic Analysis</CardTitle>
                <CardDescription>Detailed drug metabolism and interaction profiles</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Advanced pharmacokinetic modeling interface</p>
                  <p className="text-sm text-gray-500 mt-2">Integration with real drug databases coming soon</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'comparative' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Comparative Effectiveness</CardTitle>
                <CardDescription>Head-to-head medication comparisons with statistical analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Multi-drug comparative analysis dashboard</p>
                  <p className="text-sm text-gray-500 mt-2">Real-time data integration in development</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
