// reactArrowFunctionComponentExport    rafce

import { useState } from 'react'
import NaavBar from '../components/NaavBar'

const LoginPage = () => {

  //hooks
  const [data, setData] = useState(0)

  const nameChange = () => {
    setData(data+1)
  }

  const minus = () => {
    setData(data-1)
  }


  const resset = () => {
    setData(0)
  }
  // nameChange()

  const a = 444

  return (
    <div>
      <NaavBar />
      <h1>this is login pg {a}</h1>
      <h1>{data}</h1>
      <button onClick={nameChange}>+</button>
      <button onClick={minus}>-</button>
      <button onClick={resset}>reset</button>
    </div>
  )
}

export default LoginPage
