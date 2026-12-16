import { useState } from "react"



function App() {
  const [items, setItems] = useState([ 'Rock', 'Scissors', 'Paper', ])

  return (
    <>
      <main className="min-h-screen flex flex-col bg-slate-900 text-white">
        <section className="flex justify-between">
          <h1>RSP</h1>
{/*// TODO  add icon  */}
          <button>Settings</button> 
        </section> 

        <section className="flex flex-col ">
          <h2 className="text-center">Choise youre move</h2>
          <div className="grid grid-cols-3">
              <button>
                <p>Rock</p>
              </button>
          </div>
          
        </section>

        <section className="flex justify-between">
          
              <p>score <span>0:0</span></p>
              <button>Make move</button>
          
            
        </section>

      </main>
    </>
  )
}

export default App
