"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Eye, EyeOff, Shield, FlaskConical, Key } from "lucide-react"

export default function PharmaLogin() {
  const [showPassword, setShowPassword] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)
  const [loginMethod, setLoginMethod] = useState<'credentials' | 'apikey'>('credentials')
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [apiKey, setApiKey] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    // Handle pharma login logic here
    if (loginMethod === 'credentials') {
      console.log("Pharma credentials login:", { email, password })
    } else {
      console.log("Pharma API key login:", { apiKey })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/login" className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Login Options</span>
          </Link>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <FlaskConical className="h-8 w-8 text-purple-600" />
            <h1 className="text-2xl font-bold text-gray-900">Pharma Research Portal</h1>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Research Access</h2>
          <p className="text-gray-600">Access real-world evidence and clinical insights</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-purple-600" />
              <span>Pharma Company Login</span>
            </CardTitle>
            <CardDescription>
              Choose your preferred authentication method
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-2 mb-6">
              <Button
                variant={loginMethod === 'credentials' ? 'default' : 'outline'}
                className="flex-1"
                onClick={() => setLoginMethod('credentials')}
              >
                Credentials
              </Button>
              <Button
                variant={loginMethod === 'apikey' ? 'default' : 'outline'}
                className="flex-1"
                onClick={() => setLoginMethod('apikey')}
              >
                API Key
              </Button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              {loginMethod === 'credentials' ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="research@pharma.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option value="">Select Company</option>
                      <option value="sun-pharma">Sun Pharma</option>
                      <option value="dr-reddys">Dr. Reddy's</option>
                      <option value="cipla">Cipla</option>
                      <option value="lupin">Lupin</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Enter your password"
                        required
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      API Key
                    </label>
                    <div className="relative">
                      <input
                        type={showApiKey ? "text" : "password"}
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 font-mono text-sm"
                        placeholder="sk_live_xxxxxxxxxxxxxxxx"
                        required
                      />
                      <button
                        type="button"
                        className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
                        onClick={() => setShowApiKey(!showApiKey)}
                      >
                        {showApiKey ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company ID
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="COMP_123456"
                      required
                    />
                  </div>
                </>
              )}

              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <Link href="/forgot-password" className="text-sm text-purple-600 hover:text-purple-700">
                  {loginMethod === 'credentials' ? 'Forgot password?' : 'Reset API key?'}
                </Link>
              </div>

              <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                {loginMethod === 'credentials' ? 'Sign In to Research Portal' : 'Access with API Key'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                New to SehatCare?{" "}
                <Link href="/signup/pharma" className="text-purple-600 hover:text-purple-700 font-medium">
                  Request Research Access
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 bg-purple-50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Key className="h-5 w-5 text-purple-600 mt-0.5" />
            <div className="text-sm text-purple-800">
              <p className="font-semibold mb-1">Research Data Access</p>
              <p>Access anonymized patient cohorts and real-world evidence for pharmaceutical research and clinical trials.</p>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            By accessing this portal, you agree to comply with all data usage agreements and privacy regulations.
          </p>
        </div>
      </div>
    </div>
  )
}
