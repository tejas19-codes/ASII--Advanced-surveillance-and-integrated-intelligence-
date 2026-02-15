import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Shield, Users, BarChart3, MapPin, FlaskConical } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">SehatCare</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="outline">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Healthcare Analytics for
            <span className="text-blue-600"> Modern India</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Comprehensive platform integrating patient health data, treatment outcomes, 
            and real-time analytics for patients, governments, and pharmaceutical companies.
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/login/patient">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Patient Portal
              </Button>
            </Link>
            <Link href="/login/government">
              <Button size="lg" variant="outline">
                Government Dashboard
              </Button>
            </Link>
            <Link href="/login/pharma">
              <Button size="lg" variant="outline">
                Pharma Research
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <Users className="h-12 w-12 text-blue-600 mb-4" />
              <CardTitle>For Patients</CardTitle>
              <CardDescription>
                Unified health records with Ayushman Bharat integration
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Complete health timeline</li>
                <li>• Blood reports & DNA analysis</li>
                <li>• AI-powered health insights</li>
                <li>• Medicine tracking & recommendations</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <MapPin className="h-12 w-12 text-green-600 mb-4" />
              <CardTitle>For Governments</CardTitle>
              <CardDescription>
                Real-time disease surveillance and outbreak detection
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Geographic disease mapping</li>
                <li>• LSTM-based outbreak alerts</li>
                <li>• Population health analytics</li>
                <li>• Medicine efficacy comparison</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <FlaskConical className="h-12 w-12 text-purple-600 mb-4" />
              <CardTitle>For Pharma Companies</CardTitle>
              <CardDescription>
                Real-world evidence and clinical trial insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Interactive cohort analysis</li>
                <li>• Genetic disease correlations</li>
                <li>• Anonymized data exports</li>
                <li>• Clinical trial recruitment</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">1000+</div>
              <div className="text-gray-600">Patient Records</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">50+</div>
              <div className="text-gray-600">Diseases Tracked</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600">Real-time Monitoring</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600 mb-2">99.9%</div>
              <div className="text-gray-600">Platform Uptime</div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Transform Healthcare Analytics?
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of healthcare professionals leveraging data-driven insights
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Start Your Free Trial
            </Button>
          </Link>
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-6 w-6" />
                <span className="text-xl font-bold">SehatCare</span>
              </div>
              <p className="text-gray-400">
                Empowering healthcare with data-driven insights for a healthier India.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Solutions</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Patient Portal</li>
                <li>Government Analytics</li>
                <li>Pharma Research</li>
                <li>API Access</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Documentation</li>
                <li>API Reference</li>
                <li>Case Studies</li>
                <li>Support</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Careers</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SehatCare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
