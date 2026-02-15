"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'

interface OutcomeData {
  name: string
  value: number
  percentage: number
  color: string
}

interface AdverseReactionData {
  reaction: string
  frequency: number
  percentage: number
}

interface DemographicData {
  ageGroup: string
  cured: number
  improved: number
  stable: number
  worsened: number
  dead: number
}

interface RiskFactorData {
  factor: string
  oddsRatio: number
  significance: string
}

const COLORS = {
  cured: '#10b981',
  improved: '#3b82f6',
  stable: '#f59e0b',
  worsened: '#f97316',
  dead: '#ef4444'
}

interface OutcomeChartProps {
  data: {
    outcomes: {
      cured: number
      improved: number
      stable: number
      worsened: number
      dead: number
    }
    percentages: {
      cured: number
      improved: number
      stable: number
      worsened: number
      dead: number
    }
    adverseReactions: {
      common: AdverseReactionData[]
      severe: AdverseReactionData[]
    }
    demographicAnalysis: {
      ageGroups: Record<string, DemographicData>
    }
    riskFactors: RiskFactorData[]
  }
}

export function OutcomeDistributionChart({ data }: OutcomeChartProps) {
  const outcomeData: OutcomeData[] = [
    { name: 'Cured', value: data.outcomes.cured, percentage: data.percentages.cured, color: COLORS.cured },
    { name: 'Improved', value: data.outcomes.improved, percentage: data.percentages.improved, color: COLORS.improved },
    { name: 'Stable', value: data.outcomes.stable, percentage: data.percentages.stable, color: COLORS.stable },
    { name: 'Worsened', value: data.outcomes.worsened, percentage: data.percentages.worsened, color: COLORS.worsened },
    { name: 'Deceased', value: data.outcomes.dead, percentage: data.percentages.dead, color: COLORS.dead }
  ]

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={outcomeData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percentage }) => `${name}: ${percentage}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {outcomeData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number, name: string) => [
            `${value} patients`,
            name
          ]} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function AdverseReactionsChart({ data }: OutcomeChartProps) {
  const commonReactions = data.adverseReactions.common.map(reaction => ({
    ...reaction,
    type: 'Common'
  }))
  
  const severeReactions = data.adverseReactions.severe.map(reaction => ({
    ...reaction,
    type: 'Severe'
  }))

  const allReactions = [...commonReactions, ...severeReactions]

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={allReactions}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="reaction" 
            angle={-45}
            textAnchor="end"
            height={100}
            interval={0}
            tick={{ fontSize: 12 }}
          />
          <YAxis />
          <Tooltip 
            formatter={(value: number, name: string) => [
              `${value} patients`,
              name
            ]}
            labelFormatter={(label) => `Reaction: ${label}`}
          />
          <Legend />
          <Bar 
            dataKey="frequency" 
            fill="#8884d8"
            name="Number of Cases"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function DemographicAnalysisChart({ data }: OutcomeChartProps) {
  const ageGroupData = Object.entries(data.demographicAnalysis.ageGroups).map(([ageGroup, outcomes]) => ({
    ageGroup,
    ...outcomes,
    total: outcomes.cured + outcomes.improved + outcomes.stable + outcomes.worsened + outcomes.dead
  }))

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={ageGroupData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="ageGroup" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="cured" stackId="a" fill={COLORS.cured} name="Cured" />
          <Bar dataKey="improved" stackId="a" fill={COLORS.improved} name="Improved" />
          <Bar dataKey="stable" stackId="a" fill={COLORS.stable} name="Stable" />
          <Bar dataKey="worsened" stackId="a" fill={COLORS.worsened} name="Worsened" />
          <Bar dataKey="dead" stackId="a" fill={COLORS.dead} name="Deceased" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function RiskFactorsChart({ data }: OutcomeChartProps) {
  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data.riskFactors} layout="horizontal">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis dataKey="factor" type="category" width={120} />
          <Tooltip 
            formatter={(value: number, name: string) => [
              name === 'oddsRatio' ? `${value}x` : value,
              name === 'oddsRatio' ? 'Odds Ratio' : 'Significance'
            ]}
          />
          <Bar dataKey="oddsRatio" fill="#f97316" name="Odds Ratio" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function SuccessRateTrendChart() {
  const trendData = [
    { month: 'Jan', rate: 68.5 },
    { month: 'Feb', rate: 71.2 },
    { month: 'Mar', rate: 69.8 },
    { month: 'Apr', rate: 73.4 },
    { month: 'May', rate: 75.1 },
    { month: 'Jun', rate: 74.6 },
    { month: 'Jul', rate: 76.2 },
    { month: 'Aug', rate: 77.8 },
    { month: 'Sep', rate: 76.9 },
    { month: 'Oct', rate: 78.3 },
    { month: 'Nov', rate: 79.1 },
    { month: 'Dec', rate: 80.5 }
  ]

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip 
            formatter={(value: number) => [`${value}%`, 'Success Rate']}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="rate" 
            stroke="#10b981" 
            strokeWidth={2}
            name="Success Rate %"
            dot={{ fill: '#10b981' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
