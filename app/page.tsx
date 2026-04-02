import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-purple-50 to-white py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-lg sm:text-3xl lg:text-2xl font-bold text-gray-900 mb-6 animate-fade-in">
              <span className="gradient-text">CUDA for Apple Neural Engine</span>
            </h1>
            <p className="text-xl sm:text-lg text-gray-600 mb-6 max-w-3xl mx-auto animate-slide-up">
              Open-source SDK that enables developers to harness Apple Neural Engine the way CUDA enabled NVIDIA GPU development
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link href="/docs/getting-started" className="button-primary inline-flex items-center">
                Get Started
                <svg className="ml-2 w-2 h-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="https://github.com/rdreilly58/momo-kiji"
                target="_blank"
                className="button-secondary inline-flex items-center"
              >
                <svg className="mr-2 w-2 h-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                View on GitHub
              </Link>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-lg font-bold text-gray-900 mb-4">
                The Problem We Solve
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Apple Neural Engine is powerful, but inaccessible. Billions of devices have ANE, 
                yet developers have no official SDK to harness its 10-100x efficiency advantage.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card text-center">
                <div className="text-lg mb-4">📦</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Black Box CoreML</h3>
                <p className="text-gray-600">
                  Developers must use CoreML's black box interface with limited control and mysterious performance.
                </p>
              </div>
              <div className="card text-center">
                <div className="text-lg mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Documentation</h3>
                <p className="text-gray-600">
                  No official ANE SDK or documentation exists. Developers resort to reverse-engineering private APIs.
                </p>
              </div>
              <div className="card text-center">
                <div className="text-lg mb-4">📊</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Debugging Tools</h3>
                <p className="text-gray-600">
                  Without profilers or debuggers, performance issues are impossible to diagnose or optimize.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-lg font-bold text-gray-900 mb-4">
                The Solution: momo-kiji SDK
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We're building the missing ANE SDK with clear APIs, comprehensive documentation, 
                and the debugging tools developers need.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-8 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Unified API</h4>
                  <p className="text-gray-600">Clear abstractions like CUDA kernels for ANE development</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Open Compiler</h4>
                  <p className="text-gray-600">Transparent optimization with intermediate representation</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Debug Tools</h4>
                  <p className="text-gray-600">Profiler, debugger, and analyzer to understand performance</p>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">For Developers</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-2 h-2 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Python-like API for easy learning</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-2 h-2 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Full control over ANE optimization</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-2 h-2 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Clear error messages and debugging</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-2 h-2 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Community knowledge sharing</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">For the Ecosystem</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-2 h-2 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>10-100x efficiency for inference</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-2 h-2 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Privacy-first local ML processing</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-2 h-2 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Billions of ANE devices unlocked</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-2 h-2 text-green-500 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>Open-source innovation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Performance Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-lg font-bold text-gray-900 mb-4">
                Why ANE Matters
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Apple Neural Engine delivers incredible efficiency for AI inference, 
                but its potential remains locked behind black-box interfaces.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card bg-gradient-to-br from-purple-50 to-white text-center">
                <div className="text-xl font-bold text-purple-600 mb-2">10-100x</div>
                <p className="text-gray-600">More efficient than GPU for inference</p>
              </div>
              <div className="card bg-gradient-to-br from-indigo-50 to-white text-center">
                <div className="text-xl font-bold text-indigo-600 mb-2">Billions</div>
                <p className="text-gray-600">Of devices with ANE capability</p>
              </div>
              <div className="card bg-gradient-to-br from-blue-50 to-white text-center">
                <div className="text-xl font-bold text-blue-600 mb-2">Privacy</div>
                <p className="text-gray-600">Local ML without cloud dependencies</p>
              </div>
              <div className="card bg-gradient-to-br from-green-50 to-white text-center">
                <div className="text-xl font-bold text-green-600 mb-2">0 SDK</div>
                <p className="text-gray-600">Official ANE SDK until now</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-xl sm:text-lg font-bold text-gray-900 mb-4">
              Join the ANE Revolution
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Be part of democratizing Apple Neural Engine development. 
              Whether you're a developer, researcher, or enthusiast, there's a place for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/roadmap" className="button-primary inline-flex items-center">
                View Roadmap
                <svg className="ml-2 w-2 h-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link href="/research" className="button-secondary inline-flex items-center">
                Read Research
                <svg className="ml-2 w-2 h-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}