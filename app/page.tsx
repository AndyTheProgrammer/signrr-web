import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Smartphone, FolderOpen, ArrowRight, CheckCircle, Star } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/90 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-black rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-black bg-clip-text text-transparent">
              signRR
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Sign in
            </Link>
            <Button
              asChild
              className="bg-gradient-to-r from-gray-900 to-black hover:from-gray-800 hover:to-gray-900 shadow-lg"
            >
              <Link href="/signup">Get started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center relative">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gray-200/40 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-300/30 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-gray-300 rounded-full px-6 py-2 mb-8">
            <Star className="w-4 h-4 text-gray-800 fill-current" />
            <span className="text-sm font-medium text-gray-700">Trusted by 10,000+ professionals</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 max-w-5xl mx-auto leading-tight">
            Transform your document{" "}
            <span className="font-serif italic bg-gradient-to-r from-gray-800 to-black bg-clip-text text-transparent">
              signing
            </span>{" "}
            experience
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Upload any PDF and we'll automatically convert it to a secure document you can{" "}
            <span className="font-serif italic text-gray-800">sign</span>, edit, and share with confidence
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              asChild
              className="bg-gradient-to-r from-gray-900 to-black hover:from-gray-800 hover:to-gray-900 shadow-xl text-lg px-8 py-4"
            >
              <Link href="/signup">
                Start signing documents
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-2 border-gray-300 hover:border-gray-400 text-lg px-8 py-4 bg-transparent hover:bg-gray-50"
            >
              <Link href="/demo">Watch demo</Link>
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 mb-20 opacity-60">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-gray-700" />
              <span className="text-sm font-medium">Bank-level security</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-gray-700" />
              <span className="text-sm font-medium">GDPR compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-gray-700" />
              <span className="text-sm font-medium">99.9% uptime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="container mx-auto px-6 pb-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why choose{" "}
            <span className="font-serif italic bg-gradient-to-r from-gray-800 to-black bg-clip-text text-transparent">
              signRR
            </span>
            ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience the future of document signing with our cutting-edge platform
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-white to-gray-50 hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
            <CardHeader className="pb-6">
              <div className="w-full h-56 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-200/50 to-gray-300/50"></div>
                <div className="relative z-10 w-20 h-20 bg-gradient-to-br from-gray-800 to-black rounded-2xl flex items-center justify-center shadow-xl">
                  <Shield className="w-10 h-10 text-white" />
                </div>
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                <span className="font-serif italic">Secure</span> upload
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600 text-lg leading-relaxed">
                Enterprise-grade encryption ensures your documents remain private and protected at all times
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
            <CardHeader className="pb-6">
              <div className="w-full h-56 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-300/50 to-gray-400/50"></div>
                <div className="relative z-10 w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl flex items-center justify-center shadow-xl">
                  <Smartphone className="w-10 h-10 text-white" />
                </div>
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                <span className="font-serif italic">Sign</span> on the go
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600 text-lg leading-relaxed">
                Access your documents anywhere, anytime with our responsive design and mobile-first approach
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl bg-gradient-to-br from-gray-100 to-gray-200 hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
            <CardHeader className="pb-6">
              <div className="w-full h-56 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-300/50 to-gray-400/50"></div>
                <div className="relative z-10 w-20 h-20 bg-gradient-to-br from-gray-600 to-gray-800 rounded-2xl flex items-center justify-center shadow-xl">
                  <FolderOpen className="w-10 h-10 text-white" />
                </div>
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                Stay <span className="font-serif italic">organized</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600 text-lg leading-relaxed">
                Intelligent document management keeps all your files organized and easily searchable
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-gray-900 to-black py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to revolutionize your <span className="font-serif italic">workflow</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join thousands of professionals who trust signRR for their document signing needs
          </p>
          <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 shadow-xl text-lg px-10 py-4" asChild>
            <Link href="/signup">
              Get started for free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-2xl font-bold">signRR</span>
          </div>
          <p className="text-gray-400 mb-6">The future of document signing is here</p>
          <div className="flex justify-center gap-8 text-sm text-gray-400">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
