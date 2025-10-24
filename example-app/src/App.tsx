import { useState } from 'react'
import { Sparkles, Heart, Star, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import './App.css'

function App() {
  const [clicks, setClicks] = useState(0)
  const [selectedIcon, setSelectedIcon] = useState<string>('sparkles')

  const icons = [
    { name: 'sparkles', Icon: Sparkles, color: 'text-yellow-500' },
    { name: 'heart', Icon: Heart, color: 'text-red-500' },
    { name: 'star', Icon: Star, color: 'text-blue-500' },
    { name: 'zap', Icon: Zap, color: 'text-purple-500' },
  ]

  const handleClick = () => {
    setClicks(clicks + 1)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Interactive Example
          </CardTitle>
          <CardDescription className="text-lg">
            Click the button and choose your favorite icon
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-center gap-4">
            {icons.map(({ name, Icon, color }) => (
              <button
                key={name}
                onClick={() => setSelectedIcon(name)}
                className={`p-3 rounded-lg transition-all ${
                  selectedIcon === name
                    ? 'bg-purple-600 scale-110'
                    : 'bg-slate-700 hover:bg-slate-600'
                }`}
              >
                <Icon className={selectedIcon === name ? 'text-white' : color} size={24} />
              </button>
            ))}
          </div>

          <div className="text-center space-y-4">
            <div className="flex justify-center">
              {icons.find(i => i.name === selectedIcon) && (
                <div className="animate-bounce">
                  {(() => {
                    const { Icon, color } = icons.find(i => i.name === selectedIcon)!
                    return <Icon className={color} size={64} />
                  })()}
                </div>
              )}
            </div>

            <Button
              onClick={handleClick}
              size="lg"
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              Click Me!
            </Button>

            <div className="text-2xl font-bold text-center">
              Clicks: <span className="text-purple-400">{clicks}</span>
            </div>
          </div>

          <div className="text-center text-sm text-slate-400">
            {clicks === 0 && "Try clicking the button above!"}
            {clicks > 0 && clicks < 5 && "Great start! Keep going!"}
            {clicks >= 5 && clicks < 10 && "You're on fire! 🔥"}
            {clicks >= 10 && clicks < 20 && "Amazing! You're a clicking master!"}
            {clicks >= 20 && "Legendary status achieved! 🏆"}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default App
