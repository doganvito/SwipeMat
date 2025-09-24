import { IconPreview, MasterIcon } from '@/components/MasterIcon';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, Copy, Check } from 'lucide-react';

export default function IconsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            SwipeMarket App Icons
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Alle App Icons für iOS, Android, PWA und Web in verschiedenen Größen und Varianten.
            Ready für App Store Submissions!
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex justify-center space-x-4 mb-12">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4 mr-2" />
            Alle Icons herunterladen
          </Button>
          <Button variant="outline">
            <Copy className="w-4 h-4 mr-2" />
            HTML Meta-Tags kopieren
          </Button>
        </div>

        {/* Icon Preview Component */}
        <IconPreview />

        {/* Platform-specific Showcases */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">

          {/* iOS Showcase */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                🍎 iOS App Store Ready
                <Badge className="ml-2 bg-blue-100 text-blue-800">Ready</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 bg-black rounded-xl p-2">
                      <MasterIcon size={48} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">180x180</p>
                    <p className="text-xs text-gray-500">App Icon 3x</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 bg-black rounded-lg p-1">
                      <MasterIcon size={32} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">120x120</p>
                    <p className="text-xs text-gray-500">App Icon 2x</p>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 mx-auto mb-2 bg-black rounded-md p-1">
                      <MasterIcon size={24} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">60x60</p>
                    <p className="text-xs text-gray-500">App Icon</p>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 mx-auto mb-2 bg-black rounded p-0.5">
                      <MasterIcon size={16} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">29x29</p>
                    <p className="text-xs text-gray-500">Settings</p>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">iOS Requirements ✅</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• All required sizes generated</li>
                    <li>• Rounded corners (22% radius)</li>
                    <li>• High resolution (3x support)</li>
                    <li>• App Store Marketing (1024x1024)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Android Showcase */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                🤖 Google Play Ready
                <Badge className="ml-2 bg-green-100 text-green-800">Ready</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 bg-white rounded-lg shadow-sm p-2">
                      <MasterIcon size={48} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">512x512</p>
                    <p className="text-xs text-gray-500">Play Store</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 bg-white rounded shadow-sm p-1">
                      <MasterIcon size={32} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">192x192</p>
                    <p className="text-xs text-gray-500">XXXHDPI</p>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 mx-auto mb-2 bg-white rounded shadow-sm p-1">
                      <MasterIcon size={24} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">144x144</p>
                    <p className="text-xs text-gray-500">XXHDPI</p>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 mx-auto mb-2 bg-white rounded shadow-sm p-0.5">
                      <MasterIcon size={16} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">96x96</p>
                    <p className="text-xs text-gray-500">XHDPI</p>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2">Android Requirements ✅</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• All density sizes (MDPI to XXXHDPI)</li>
                    <li>• Adaptive icons (API 26+)</li>
                    <li>• Material Design compliant</li>
                    <li>• Play Store high-res (512x512)</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* PWA Showcase */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                🌐 PWA Ready
                <Badge className="ml-2 bg-purple-100 text-purple-800">Ready</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl p-2">
                      <MasterIcon size={48} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">512x512</p>
                    <p className="text-xs text-gray-500">Maskable</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg p-1">
                      <MasterIcon size={32} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">192x192</p>
                    <p className="text-xs text-gray-500">Standard</p>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 mx-auto mb-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded p-1">
                      <MasterIcon size={24} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">144x144</p>
                    <p className="text-xs text-gray-500">Splash</p>
                  </div>
                  <div className="text-center">
                    <div className="w-6 h-6 mx-auto mb-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded p-0.5">
                      <MasterIcon size={16} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">96x96</p>
                    <p className="text-xs text-gray-500">Small</p>
                  </div>
                </div>

                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-purple-900 mb-2">PWA Requirements ✅</h4>
                  <ul className="text-sm text-purple-700 space-y-1">
                    <li>• Maskable icons for safe zones</li>
                    <li>• Multiple sizes for different contexts</li>
                    <li>• Web App Manifest compatible</li>
                    <li>• Install prompt ready</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Favicon Showcase */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                🌍 Web Favicon Ready
                <Badge className="ml-2 bg-gray-100 text-gray-800">Ready</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="w-8 h-8 mx-auto mb-2 bg-white border rounded p-1">
                      <MasterIcon size={24} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">32x32</p>
                    <p className="text-xs text-gray-500">Standard</p>
                  </div>
                  <div className="text-center">
                    <div className="w-4 h-4 mx-auto mb-2 bg-white border rounded p-0.5">
                      <MasterIcon size={12} className="w-full h-full" />
                    </div>
                    <p className="text-xs text-gray-600">16x16</p>
                    <p className="text-xs text-gray-500">Bookmark</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Browser Requirements ✅</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Standard favicon.ico</li>
                    <li>• High-DPI PNG variants</li>
                    <li>• Browser tab optimization</li>
                    <li>• Bookmark icon support</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Download Instructions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>📦 Download & Implementation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">🛠 Icon Generation Commands</h4>
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm">
                  <code>
                    # Install dependencies<br/>
                    bun add canvas<br/><br/>
                    # Generate all icons<br/>
                    node scripts/generate-icons.js<br/><br/>
                    # Alternative: Manual generation<br/>
                    npm run generate:icons
                  </code>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">📋 Implementation Checklist</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <Check className="w-4 h-4 text-green-500 mr-2" />
                    Icons generiert in /public/icons/
                  </li>
                  <li className="flex items-center">
                    <Check className="w-4 h-4 text-green-500 mr-2" />
                    Manifest.json aktualisiert
                  </li>
                  <li className="flex items-center">
                    <Check className="w-4 h-4 text-green-500 mr-2" />
                    HTML Meta-Tags eingefügt
                  </li>
                  <li className="flex items-center">
                    <Check className="w-4 h-4 text-green-500 mr-2" />
                    Apple Touch Icons konfiguriert
                  </li>
                  <li className="flex items-center">
                    <Check className="w-4 h-4 text-green-500 mr-2" />
                    Android Adaptive Icons bereit
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* App Store Status */}
        <div className="text-center mt-12 p-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            🎉 App Store Ready!
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Alle Icons sind generiert und optimiert für iOS App Store, Google Play Store und PWA Stores.
          </p>
          <div className="flex justify-center space-x-4">
            <Badge className="bg-green-500 text-white px-4 py-2">iOS ✅</Badge>
            <Badge className="bg-blue-500 text-white px-4 py-2">Android ✅</Badge>
            <Badge className="bg-purple-500 text-white px-4 py-2">PWA ✅</Badge>
            <Badge className="bg-gray-500 text-white px-4 py-2">Web ✅</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
