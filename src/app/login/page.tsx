import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, ArrowLeft } from "lucide-react"

export default function Login() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Heart className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">SehatCare</h1>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-gray-600">Choose your portal to access healthcare analytics</p>
        </div>

        <div className="space-y-4">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/login/patient">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 font-semibold">P</span>
                  </div>
                  <span>Patient Portal</span>
                </CardTitle>
                <CardDescription>
                  Access your personal health records, timeline, and AI-powered insights
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600">
                  <p>• View health timeline & records</p>
                  <p>• Track medicines & appointments</p>
                  <p>• AI health recommendations</p>
                </div>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/login/government">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-green-600 font-semibold">G</span>
                  </div>
                  <span>Government Dashboard</span>
                </CardTitle>
                <CardDescription>
                  Monitor disease surveillance, outbreaks, and regional health analytics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600">
                  <p>• Real-time disease mapping</p>
                  <p>• Outbreak detection alerts</p>
                  <p>• Population health insights</p>
                </div>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/login/pharma">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-purple-600 font-semibold">P</span>
                  </div>
                  <span>Pharma Research</span>
                </CardTitle>
                <CardDescription>
                  Access real-world evidence, cohort analysis, and clinical trial insights
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600">
                  <p>• Interactive cohort builder</p>
                  <p>• Genetic disease correlations</p>
                  <p>• Real-world evidence reports</p>
                </div>
              </CardContent>
            </Link>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-600">
            Don't have an account?{" "}
            <Link href="/signup" className="text-blue-600 hover:text-blue-700 font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
