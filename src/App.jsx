import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Main from './components/Main'
import WeatherProvider from './context/WeatherProvider'

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70">
      <WeatherProvider>
        <Navbar />

      <div className="flex flex-1 p-3 sm:p-4 lg:p-6">
        <Sidebar />

        <main className="flex-1 min-w-0 px-2 sm:px-4 lg:px-6 xl:px-8">
          <Main />
        </main>
      </div>
      </WeatherProvider>
    </div>
  )
}

export default App